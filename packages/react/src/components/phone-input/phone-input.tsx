'use client'

import {
	type ComponentProps,
	type Ref,
	useCallback,
	useMemo,
	useRef,
	useState,
} from 'react'
import {
	type CountryIso2,
	defaultCountries,
	parseCountry,
	usePhoneInput,
} from 'react-international-phone'
import { cn } from '@nerdfish/utils/class'
import { ChevronDownIcon } from 'lucide-react'

import {
	Combobox,
	ComboboxContent,
	ComboboxEmpty,
	ComboboxInput,
	ComboboxItem,
	ComboboxItemIndicator,
	ComboboxList,
	ComboboxTrigger,
} from '../combobox/combobox'
import { Input, inputVariants, type InputVariants } from '../input/input'

import { CountryFlag } from './country-flag'

export type CountryCode = CountryIso2

interface CountryOption {
	iso2: CountryIso2
	name: string
	dialCode: string
	searchText: string
}

function toSearchText(value: string) {
	return value
		.normalize('NFD')
		.replace(/\p{Diacritic}/gu, '')
		.toLowerCase()
}

function toCountryOptions({
	countries,
	preferredCountries,
	locale,
}: {
	countries?: CountryCode[]
	preferredCountries: CountryCode[]
	locale?: string
}): CountryOption[] {
	const displayNames = new Intl.DisplayNames(locale, { type: 'region' })
	const collator = new Intl.Collator(locale)

	const options = defaultCountries
		.map((data) => parseCountry(data))
		.filter((country) => !countries || countries.includes(country.iso2))
		.map((country) => {
			const localName = displayNames.of(country.iso2.toUpperCase())
			const name =
				localName && localName !== country.iso2.toUpperCase()
					? localName
					: country.name

			return {
				iso2: country.iso2,
				name,
				dialCode: country.dialCode,
				searchText: toSearchText(`${name} ${country.name} ${country.iso2}`),
			}
		})

	const preferred = preferredCountries
		.map((iso2) => options.find((option) => option.iso2 === iso2))
		.filter((option): option is CountryOption => option !== undefined)
	const rest = options
		.filter((option) => !preferredCountries.includes(option.iso2))
		.toSorted((a, b) => collator.compare(a.name, b.name))

	return [...preferred, ...rest]
}

function matchesCountry(option: CountryOption, query: string) {
	const search = toSearchText(query.trim()).replace(/^\+/, '')
	if (!search) return true

	return (
		option.searchText.includes(search) || option.dialCode.startsWith(search)
	)
}

function isSameCountry(a: CountryOption, b: CountryOption) {
	return a.iso2 === b.iso2
}

function toCountryLabel(option: CountryOption) {
	return option.name
}

const NO_PREFERRED_COUNTRIES: CountryCode[] = []

/** Inline arrays get a new identity each render; key the memo on their contents. */
function useStableCodes(codes: CountryCode[] | undefined) {
	const key = codes?.join(',')
	return useMemo(() => {
		if (key === undefined) return undefined
		if (key === '') return []
		return key.split(',')
	}, [key])
}

export interface PhoneInputProps
	extends
		Omit<
			ComponentProps<'input'>,
			'value' | 'defaultValue' | 'onChange' | 'type' | 'size'
		>,
		InputVariants {
	/** Phone number in E.164 format (`+32470123456`), or `''` when empty. */
	value?: string
	/** Called with the number in E.164 format, or `''` when only a dial code is left. */
	onChange?: (phone: string) => void
	/** ISO 3166-1 alpha-2 code, lowercase. */
	defaultCountry?: CountryCode
	/** Countries listed first in the picker, in this order. */
	preferredCountries?: CountryCode[]
	/** Limit the picker to these countries. */
	countries?: CountryCode[]
	/** Locale for country names. Defaults to the browser locale. */
	locale?: string
	searchPlaceholder?: string
	emptyText?: string
	popupClassName?: string
}

export function PhoneInput({
	ref,
	className,
	variant,
	size,
	disabled,
	value,
	onChange,
	defaultCountry = 'us',
	preferredCountries: preferredCountriesProp,
	countries: countriesProp,
	locale,
	searchPlaceholder = 'Search country or code',
	emptyText = 'No country found.',
	popupClassName,
	...props
}: PhoneInputProps) {
	const inputRef = useRef<HTMLInputElement | null>(null)
	const countries = useStableCodes(countriesProp)
	const preferredCountries =
		useStableCodes(preferredCountriesProp) ?? NO_PREFERRED_COUNTRIES

	const countryData = useMemo(
		() =>
			countries
				? defaultCountries.filter((data) =>
						countries.includes(parseCountry(data).iso2),
					)
				: defaultCountries,
		[countries],
	)

	const options = useMemo(
		() => toCountryOptions({ countries, preferredCountries, locale }),
		[countries, preferredCountries, locale],
	)

	const phoneInput = usePhoneInput({
		defaultCountry,
		value,
		countries: countryData,
		inputRef,
		onChange: ({ phone, country }) => {
			onChange?.(phone === `+${country.dialCode}` ? '' : phone)
		},
	})

	const selectedOption = options.find(
		(option) => option.iso2 === phoneInput.country.iso2,
	)

	const setInputRef = useCallback(
		(node: HTMLInputElement | null) => {
			inputRef.current = node
			assignRef(ref, node)
		},
		[ref],
	)

	return (
		<div data-slot="phone-input" className={cn('flex', className)}>
			<CountrySelect
				options={options}
				selectedOption={selectedOption}
				variant={variant}
				size={size}
				disabled={disabled}
				isInvalid={Boolean(props['aria-invalid'])}
				searchPlaceholder={searchPlaceholder}
				emptyText={emptyText}
				popupClassName={popupClassName}
				onSelect={(iso2) => phoneInput.setCountry(iso2, { focusOnInput: true })}
			/>
			<Input
				ref={setInputRef}
				type="tel"
				inputMode="tel"
				autoComplete="tel"
				variant={variant}
				size={size}
				disabled={disabled}
				value={phoneInput.inputValue}
				onChange={phoneInput.handlePhoneValueChange}
				className="min-w-0 flex-1 rounded-s-none focus-visible:z-1"
				{...props}
			/>
		</div>
	)
}

function assignRef<T>(ref: Ref<T> | undefined, node: T | null) {
	if (typeof ref === 'function') {
		ref(node)
		return
	}
	if (ref) {
		ref.current = node
	}
}

interface CountrySelectProps extends InputVariants {
	options: CountryOption[]
	selectedOption: CountryOption | undefined
	disabled?: boolean
	isInvalid: boolean
	searchPlaceholder: string
	emptyText: string
	popupClassName?: string
	onSelect: (iso2: CountryCode) => void
}

function CountrySelect({
	options,
	selectedOption,
	variant,
	size,
	disabled,
	isInvalid,
	searchPlaceholder,
	emptyText,
	popupClassName,
	onSelect,
}: CountrySelectProps) {
	const [query, setQuery] = useState('')

	return (
		<Combobox
			items={options}
			value={selectedOption ?? null}
			inputValue={query}
			filter={matchesCountry}
			itemToStringLabel={toCountryLabel}
			isItemEqualToValue={isSameCountry}
			onInputValueChange={(next, details) => {
				if (
					details.reason === 'input-change' ||
					details.reason === 'input-clear'
				) {
					setQuery(next)
				}
			}}
			onOpenChange={(isOpen) => {
				if (!isOpen) setQuery('')
			}}
			onValueChange={(option: CountryOption | null) => {
				if (option) onSelect(option.iso2)
			}}
		>
			<ComboboxTrigger
				render={
					<button
						type="button"
						disabled={disabled}
						aria-label={selectedOption?.name}
						aria-invalid={isInvalid || undefined}
						className={cn(
							inputVariants({ variant, size }),
							'group/phone-country gap-bff flex w-auto shrink-0 items-center rounded-e-none border-e-0 focus-visible:z-1',
						)}
					>
						{selectedOption ? <CountryFlag iso2={selectedOption.iso2} /> : null}
						<ChevronDownIcon className="text-foreground-muted group-hover/phone-country:text-foreground size-4" />
					</button>
				}
			/>
			<ComboboxContent
				className={cn('w-72 overflow-hidden p-0', popupClassName)}
			>
				<div className="border-border border-b">
					<ComboboxInput
						placeholder={searchPlaceholder}
						className="rounded-none border-0 bg-transparent focus-visible:ring-0"
					/>
				</div>
				<ComboboxEmpty>{emptyText}</ComboboxEmpty>
				<ComboboxList className="p-popover-compact max-h-72 overflow-y-auto">
					{(option: CountryOption) => (
						<ComboboxItem
							key={option.iso2}
							value={option}
							className="[contain-intrinsic-size:auto_2rem] [content-visibility:auto]"
						>
							<ComboboxItemIndicator />
							<CountryFlag iso2={option.iso2} />
							<span className="flex-1 truncate">{option.name}</span>
							<span className="text-foreground-muted tabular-nums">
								+{option.dialCode}
							</span>
						</ComboboxItem>
					)}
				</ComboboxList>
			</ComboboxContent>
		</Combobox>
	)
}
