'use client'

import { Toaster } from '@nerdfish/react/toast'

import { ColorPalette } from '../lib/tokens/colors/color-palette'
import {
	type Color,
	type ColorPalette as ColorPaletteType,
} from '../lib/tokens/colors/types'

// Swatches read the theme variables (`--accent`), which are always defined.
// The `--color-*` aliases only exist once a utility uses them.
const THEME_VARIABLES: Record<string, string> = {
	inverse: 'foreground',
	'on-inverse': 'background',
}

function toVariable(name: string) {
	return `var(--${THEME_VARIABLES[name] ?? name})`
}

function toColor(name: string, foreground: string, utility = 'bg'): Color {
	return {
		name,
		className: `${utility}-${name}`,
		variable: toVariable(name),
		foreground: toVariable(foreground),
	}
}

const STATUS_DESCRIPTIONS: Record<string, string> = {
	destructive: 'Errors and destructive actions.',
	success: 'Confirmations and completed states.',
	info: 'Neutral highlights, links to more detail, and badges like "today".',
	warning: 'States that need attention but are not errors.',
}

function toStatusPalette(status: string): ColorPaletteType {
	return {
		name: status.charAt(0).toUpperCase() + status.slice(1),
		description: `${STATUS_DESCRIPTIONS[status]} Use \`${status}\` with \`on-${status}\` for solid fills, and \`${status}-container\` with \`on-${status}-container\` for soft tints such as alerts and muted badges.`,
		colors: [
			toColor(status, `on-${status}`),
			toColor(`on-${status}`, status),
			toColor(`${status}-container`, `on-${status}-container`),
			toColor(`on-${status}-container`, `${status}-container`),
		],
	}
}

const colors: ColorPaletteType[] = [
	{
		name: 'Background',
		description:
			'The page and quiet fills. `background-muted` fills inputs and soft blocks; `canvas` sits behind white sheets in app shells such as the inset sidebar layout.',
		colors: [
			toColor('background', 'foreground'),
			toColor('background-muted', 'foreground'),
			toColor('background-secondary', 'foreground'),
			toColor('canvas', 'foreground'),
		],
	},
	{
		name: 'Surface',
		description:
			'Layers above the page: cards, popovers, menus and dialogs. `surface-muted` and `surface-strong` are one and two steps further from the page.',
		colors: [
			toColor('surface', 'foreground'),
			toColor('surface-muted', 'foreground'),
			toColor('surface-strong', 'foreground'),
		],
	},
	{
		name: 'Foreground',
		description:
			'Text and icons. These read on every neutral background and surface: `foreground` for body text, `foreground-muted` for secondary text, `foreground-subtle` for placeholders and decoration.',
		colors: [
			toColor('foreground', 'background', 'text'),
			toColor('foreground-muted', 'background', 'text'),
			toColor('foreground-subtle', 'foreground', 'text'),
		],
	},
	{
		name: 'Inverse',
		description:
			'A dark fill on a light page and the other way around, for tooltips and strong emphasis. Put `on-inverse` content on it.',
		colors: [
			toColor('inverse', 'on-inverse'),
			toColor('on-inverse', 'inverse'),
		],
	},
	{
		name: 'Accent',
		description:
			'The brand color, for primary actions and checked controls. `on-accent` is the readable color on top of it.',
		colors: [toColor('accent', 'on-accent'), toColor('on-accent', 'accent')],
	},
	toStatusPalette('destructive'),
	toStatusPalette('success'),
	toStatusPalette('info'),
	toStatusPalette('warning'),
	{
		name: 'Border',
		description:
			'`border` is the hairline around controls and layers, `border-strong` the hover or emphasized edge, and `ring` the focus ring.',
		colors: [
			toColor('border', 'foreground', 'border'),
			toColor('border-strong', 'foreground', 'border'),
			toColor('ring', 'foreground', 'ring'),
		],
	},
	{
		name: 'State',
		description:
			'Tints of the text color for interaction on any neutral surface: hover, selected or pressed, and selected while hovered.',
		colors: [
			toColor('state-hover', 'foreground'),
			toColor('state-selected', 'foreground'),
			toColor('state-active', 'foreground'),
		],
	},
	{
		name: 'Chart',
		description: 'An ordered series for data visualizations.',
		colors: [1, 2, 3, 4, 5].map((step) =>
			toColor(`chart-${step}`, 'foreground'),
		),
	},
]

export default function ColorsPage() {
	return (
		<div>
			<Toaster />
			<div className="grid gap-8 lg:gap-16 xl:gap-20">
				{colors.map((colorPalette) => (
					<ColorPalette key={colorPalette.name} colorPalette={colorPalette} />
				))}
			</div>
		</div>
	)
}
