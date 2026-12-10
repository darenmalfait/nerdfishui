// forked from https://github.com/chriso/validator.js

export interface IFqdnOptions {
	requireTld?: boolean
	allowUnderscores?: boolean
	allowTrailingDot?: boolean
}

export interface IEmailOptions {
	allowDisplayName?: boolean
	requireDisplayName?: boolean
	allowUtf8LocalPart?: boolean
	requireTld?: boolean
}

const DEFAULT_FQDN_OPTIONS = {
	requireTld: true,
	allowUnderscores: false,
	allowTrailingDot: false,
}

const DEFAULT_EMAIL_OPTIONS = {
	allowDisplayName: false,
	requireDisplayName: false,
	allowUtf8LocalPart: true,
	requireTld: true,
}

const DISPLAY_NAME =
	/^[a-z\d!#$%&'*+\-/=?^_`{|}~.\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]+[a-z\d!#$%&'*+\-/=?^_`{|}~,.\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF\s]*<(.+)>$/i
const EMAIL_USER_PART = /^[a-z\d!#$%&'*+\-/=?^_`{|}~]+$/i
const QUOTED_EMAIL_USER =
	// eslint-disable-next-line no-control-regex
	/^([\s\x01-\x08\x0b\x0c\x0e-\x1f\x7f\x21\x23-\x5b\x5d-\x7e]|(\\[\x01-\x09\x0b\x0c\x0d-\x7f]))*$/i
const EMAIL_USER_UTF8_PART =
	/^[a-z\d!#$%&'*+\-/=?^_`{|}~\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]+$/i
const QUOTED_EMAIL_USER_UTF8 =
	// eslint-disable-next-line no-control-regex
	/^([\s\x01-\x08\x0b\x0c\x0e-\x1f\x7f\x21\x23-\x5b\x5d-\x7e\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]|(\\[\x01-\x09\x0b\x0c\x0d-\x7f\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))*$/i

function isByteLength(str: string, options?: { min?: number; max?: number }) {
	let min = 0
	let max: number | undefined
	const len = encodeURI(str).split(/%..|./).length - 1

	if (options) {
		min = Number(options.min) || 0
		max = Number(options.max)
	}

	return len >= min && (typeof max === 'undefined' || len <= max)
}

function isFQDN(str: string, options?: IFqdnOptions) {
	options = { ...DEFAULT_FQDN_OPTIONS, ...options }

	/* Remove the optional trailing dot before checking validity */
	if (options.allowTrailingDot && str.endsWith('.')) {
		str = str.substring(0, str.length - 1)
	}
	const parts = str.split('.')

	if (options.requireTld) {
		const tld: string = `${parts.pop()}`
		if (
			!parts.length ||
			!/^([a-z\u00a1-\uffff]{2,}|xn[a-z0-9-]{2,})$/i.test(tld)
		) {
			return false
		}
		// disallow spaces
		if (/[\s\u2002-\u200B\u202F\u205F\u3000\uFEFF\uDB40\uDC20]/u.test(tld)) {
			return false
		}
	}

	for (let part, i = 0; i < parts.length; i++) {
		part = parts[i]

		if (!part) {
			return false
		}

		if (options.allowUnderscores) {
			part = part.replace(/_/g, '')
		}
		if (!/^[a-z\u00a1-\uffff0-9-]+$/i.test(part)) {
			return false
		}
		// disallow full-width chars
		if (/[\uff01-\uff5e]/.test(part)) {
			return false
		}
		if (part.startsWith('-') || part.endsWith('-')) {
			return false
		}
	}
	return true
}

export function isEmail(str: string, options?: IEmailOptions) {
	options = { ...DEFAULT_EMAIL_OPTIONS, ...options }

	if (options.requireDisplayName || options.allowDisplayName) {
		const displayEmail = str.match(DISPLAY_NAME)
		if (displayEmail) {
			str = displayEmail[1] ?? ''
		} else if (options.requireDisplayName) {
			return false
		}
	}

	const parts: string[] = str.split('@')
	const domain: string = `${parts.pop()}`
	const lowerDomain = domain.toLowerCase()
	let user: string = parts.join('@')

	if (lowerDomain === 'gmail.com' || lowerDomain === 'googlemail.com') {
		user = user.replace(/\./g, '').toLowerCase()
	}

	if (!isByteLength(user, { max: 64 }) || !isByteLength(domain, { max: 254 })) {
		return false
	}

	if (!isFQDN(domain, { requireTld: options.requireTld })) {
		return false
	}

	if (user.startsWith('"')) {
		user = user.slice(1, user.length - 1)
		return options.allowUtf8LocalPart
			? QUOTED_EMAIL_USER_UTF8.test(user)
			: QUOTED_EMAIL_USER.test(user)
	}

	const pattern = options.allowUtf8LocalPart
		? EMAIL_USER_UTF8_PART
		: EMAIL_USER_PART
	const userParts = user.split('.')

	for (let i = 0; i < userParts.length; i++) {
		if (!pattern.test(userParts[i] ?? '')) {
			return false
		}
	}

	return true
}
