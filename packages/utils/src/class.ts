import { type ClassValue, clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// Keep in sync with the theme keys in @nerdfish/react/styles (tokens.css,
// radius.css, duration.css, easing.css). Without them, tailwind-merge can't
// tell that `p-bff` and `p-friends` conflict, and keeps both.
const SPACING = [
	'bff',
	'best-friends',
	'friends',
	'casual',
	'acquaintances',
	'distant',
	'strangers',
	'proximity',
	'proximity-1/4',
	'proximity-1/2',
	'proximity-1.5',
	'proximity-2',
	'proximity-3',
	'proximity-4',
	'proximity-5',
	'proximity-7.5',
	'popover',
	'popover-compact',
]

const RADIUS = ['compact', 'base', 'container', 'page', 'popover']

const twMerge = extendTailwindMerge<'nest-radius' | 'nest-inset'>({
	extend: {
		theme: {
			spacing: SPACING,
			radius: [...RADIUS, 'inner'],
			animate: [
				'accordion-down',
				'accordion-up',
				'caret-blink',
				'marquee',
				'marquee-vertical',
			],
			ease: ['standard'],
			shadow: ['hairline', 'raised', 'floating', 'overlay'],
		},
		classGroups: {
			duration: [
				{
					duration: [
						'fast-min',
						'fast',
						'fast-max',
						'medium-min',
						'medium',
						'medium-max',
						'slow-min',
						'slow',
						'slow-max',
					],
				},
			],
			'nest-radius': [{ 'nest-radius': RADIUS }],
			'nest-inset': [{ 'nest-inset': SPACING }],
		},
	},
})

export function cn(...args: ClassValue[]) {
	return twMerge(clsx(...args))
}

export function cx(...args: ClassValue[]) {
	console.warn(
		'cx is deprecated. Please use cn from @nerdfish/utils/class instead.',
	)
	return cn(...args)
}

export { type VariantProps, cva } from 'class-variance-authority'
