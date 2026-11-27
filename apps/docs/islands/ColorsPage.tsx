'use client'

import { ColorPalette } from '../lib/tokens/colors/color-palette'
import {
	type Color,
	type ColorPalette as ColorPaletteType,
} from '../lib/tokens/colors/types'

function toColor(name: string, foreground: string, utility = 'bg'): Color {
	return {
		name,
		className: `${utility}-${name}`,
		variable: `var(--color-${name})`,
		foreground: `var(--color-${foreground})`,
	}
}

function toStatusPalette(status: string): ColorPaletteType {
	return {
		name: status.charAt(0).toUpperCase() + status.slice(1),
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
		colors: [
			toColor('background', 'foreground'),
			toColor('background-muted', 'foreground'),
			toColor('background-secondary', 'foreground'),
		],
	},
	{
		name: 'Surface',
		colors: [
			toColor('surface', 'foreground'),
			toColor('surface-muted', 'foreground'),
			toColor('surface-strong', 'foreground'),
		],
	},
	{
		name: 'Foreground',
		colors: [
			toColor('foreground', 'background', 'text'),
			toColor('foreground-muted', 'background', 'text'),
			toColor('foreground-subtle', 'foreground', 'text'),
		],
	},
	{
		name: 'Inverse',
		colors: [
			toColor('inverse', 'on-inverse'),
			toColor('on-inverse', 'inverse'),
		],
	},
	{
		name: 'Accent',
		colors: [toColor('accent', 'on-accent'), toColor('on-accent', 'accent')],
	},
	toStatusPalette('destructive'),
	toStatusPalette('success'),
	toStatusPalette('info'),
	toStatusPalette('warning'),
	{
		name: 'Border',
		colors: [
			toColor('border', 'foreground', 'border'),
			toColor('border-strong', 'foreground', 'border'),
			toColor('ring', 'foreground', 'ring'),
		],
	},
	{
		name: 'State',
		colors: [
			toColor('state-hover', 'foreground'),
			toColor('state-selected', 'foreground'),
			toColor('state-active', 'foreground'),
		],
	},
	{
		name: 'Chart',
		colors: [1, 2, 3, 4, 5].map((step) =>
			toColor(`chart-${step}`, 'foreground'),
		),
	},
]

export default function ColorsPage() {
	return (
		<div>
			<div className="grid gap-8 lg:gap-16 xl:gap-20">
				{colors.map((colorPalette) => (
					<ColorPalette key={colorPalette.name} colorPalette={colorPalette} />
				))}
			</div>
		</div>
	)
}
