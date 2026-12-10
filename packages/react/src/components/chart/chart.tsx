'use client'

import {
	type ComponentProps,
	createContext,
	use,
	type ComponentType,
	type ReactNode,
	useId,
	useMemo,
	type CSSProperties,
} from 'react'
import { cn } from '@nerdfish/utils/class'
import { Legend, ResponsiveContainer, Tooltip } from 'recharts'
import { type LegendPayload } from 'recharts/types/component/DefaultLegendContent'
import {
	type NameType,
	type ValueType,
} from 'recharts/types/component/DefaultTooltipContent'
import { type Props as LegendProps } from 'recharts/types/component/Legend'
import { type TooltipContentProps } from 'recharts/types/component/Tooltip'

// Format: { THEME_NAME: CSS_SELECTOR }
const THEMES = { light: '', dark: '.dark' } as const

export type ChartConfig = {
	[k in string]: {
		label?: ReactNode
		icon?: ComponentType
	} & (
		| { color?: string; theme?: never }
		| { color?: never; theme: Record<keyof typeof THEMES, string> }
	)
}

type ChartContextProps = {
	config: ChartConfig
}

export type ChartTooltipContentProps = TooltipContentProps<
	ValueType,
	NameType
> & {
	className?: string
	hideLabel?: boolean
	hideIndicator?: boolean
	indicator?: 'line' | 'dot' | 'dashed'
	nameKey?: string
	labelKey?: string
	labelClassName?: string
	color?: string
}

/** @deprecated Use `ChartTooltipContentProps`. */
export type CustomTooltipProps = ChartTooltipContentProps

export type ChartLegendContentProps = {
	className?: string
	hideIcon?: boolean
	verticalAlign?: LegendProps['verticalAlign']
	payload?: LegendPayload[]
	nameKey?: string
}

const ChartContext = createContext<ChartContextProps | null>(null)

function useChart() {
	const context = use(ChartContext)

	if (!context) {
		throw new Error('useChart must be used within a <ChartContainer />')
	}

	return context
}

export type ChartStyleProps = {
	id: string
	config: ChartConfig
}
export function ChartStyle({ id, config }: ChartStyleProps) {
	const colorConfig = Object.entries(config).filter(
		([, c]) => c.theme ?? c.color,
	)

	if (!colorConfig.length) {
		return null
	}

	return (
		<style
			dangerouslySetInnerHTML={{
				__html: Object.entries(THEMES)
					.map(
						([theme, prefix]) => `
            ${prefix} [data-chart=${id}] {
            ${colorConfig
							.map(([key, itemConfig]) => {
								const color =
									itemConfig.theme?.[theme as keyof typeof itemConfig.theme] ??
									itemConfig.color
								return color ? `  --color-${key}: ${color};` : null
							})
							.join('\n')}
            }
            `,
					)
					.join('\n'),
			}}
		/>
	)
}

export interface ChartContainerProps extends ComponentProps<'div'> {
	config: ChartConfig
	children: ComponentProps<typeof ResponsiveContainer>['children']
}
export function ChartContainer({
	id,
	className,
	children,
	config,
	...props
}: ChartContainerProps) {
	const uniqueId = useId()
	const chartId = `chart-${id ?? uniqueId.replace(/:/g, '')}`

	const contextValue = useMemo(() => ({ config }), [config])

	return (
		<ChartContext value={contextValue}>
			<div
				data-slot="chart"
				data-chart={chartId}
				className={cn(
					"[&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border [&_.recharts-surface]:focus-visible:ring-ring/50 flex aspect-video justify-center text-xs [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-hidden [&_.recharts-sector]:outline-hidden [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-surface]:outline-hidden [&_.recharts-surface]:focus-visible:ring-[3px]",
					className,
				)}
				{...props}
			>
				<ChartStyle id={chartId} config={config} />
				<ResponsiveContainer>{children}</ResponsiveContainer>
			</div>
		</ChartContext>
	)
}

export const ChartTooltip = Tooltip

export function ChartTooltipContent({
	active,
	payload,
	label,
	className,
	indicator = 'dot',
	hideLabel = false,
	hideIndicator = false,
	labelFormatter,
	formatter,
	labelClassName,
	color,
	nameKey,
	labelKey,
}: ChartTooltipContentProps) {
	const { config } = useChart()

	const tooltipLabel = useMemo(() => {
		if (hideLabel || !payload.length) {
			return null
		}

		const [item] = payload
		const key = `${labelKey ?? item?.dataKey ?? item?.name ?? 'value'}`
		const itemConfig = getPayloadConfigFromPayload(config, item, key)
		const value = (() => {
			const v =
				!labelKey && typeof label === 'string'
					? (config[label]?.label ?? label)
					: itemConfig?.label

			return typeof v === 'string' || typeof v === 'number' ? v : undefined
		})()

		if (labelFormatter) {
			return (
				<div className={cn('font-medium', labelClassName)}>
					{labelFormatter(value, payload)}
				</div>
			)
		}

		if (value == null || value === '') {
			return null
		}

		return <div className={cn('font-medium', labelClassName)}>{value}</div>
	}, [
		label,
		labelFormatter,
		payload,
		hideLabel,
		labelClassName,
		config,
		labelKey,
	])

	if (!active || !payload.length) {
		return null
	}

	const isNestLabel = payload.length === 1 && indicator !== 'dot'

	return (
		<div
			className={cn(
				'border-border bg-background-secondary rounded-compact gap-best-friends p-best-friends shadow-floating grid min-w-[8rem] items-start border text-xs',
				className,
			)}
		>
			{!isNestLabel ? tooltipLabel : null}
			<div className="gap-best-friends grid">
				{payload.map((item, index) => {
					const key = `${nameKey ?? item.name ?? item.dataKey ?? 'value'}`
					const itemConfig = getPayloadConfigFromPayload(config, item, key)
					const indicatorColor = color ?? item.payload.fill ?? item.color

					return (
						<div
							// eslint-disable-next-line react-x/no-array-index-key -- `key` repeats when nameKey is set
							key={`${key}-${index}`}
							className={cn(
								'[&>svg]:text-foreground-muted gap-best-friends flex w-full flex-wrap items-stretch [&>svg]:h-2.5 [&>svg]:w-2.5',
								indicator === 'dot' && 'items-center',
							)}
						>
							{formatter && item.value !== undefined && item.name ? (
								formatter(item.value, item.name, item, index, item.payload)
							) : (
								<ChartTooltipItemContent
									item={item}
									itemConfig={itemConfig}
									indicator={indicator}
									indicatorColor={indicatorColor}
									hideIndicator={hideIndicator}
									isNestLabel={isNestLabel}
									tooltipLabel={tooltipLabel}
								/>
							)}
						</div>
					)
				})}
			</div>
		</div>
	)
}

type ChartTooltipItem = ChartTooltipContentProps['payload'][number]

interface ChartTooltipItemContentProps {
	item: ChartTooltipItem
	itemConfig: ReturnType<typeof getPayloadConfigFromPayload>
	indicator: NonNullable<ChartTooltipContentProps['indicator']>
	indicatorColor: string | undefined
	hideIndicator: boolean
	isNestLabel: boolean
	tooltipLabel: ReactNode
}

function ChartTooltipItemContent({
	item,
	itemConfig,
	indicator,
	indicatorColor,
	hideIndicator,
	isNestLabel,
	tooltipLabel,
}: ChartTooltipItemContentProps) {
	return (
		<>
			{itemConfig?.icon ? (
				<itemConfig.icon />
			) : (
				!hideIndicator && (
					<div
						className={cn(
							'shrink-0 rounded-[2px] border-(--color-border) bg-(--color-bg)',
							{
								'h-2.5 w-2.5': indicator === 'dot',
								'w-1': indicator === 'line',
								'w-0 border-[1.5px] border-dashed bg-transparent':
									indicator === 'dashed',
								'my-0.5': isNestLabel && indicator === 'dashed',
							},
						)}
						style={
							{
								'--color-bg': indicatorColor,
								'--color-border': indicatorColor,
							} as CSSProperties
						}
					/>
				)
			)}
			<div
				className={cn(
					'flex flex-1 justify-between leading-none',
					isNestLabel ? 'items-end' : 'items-center',
				)}
			>
				<div className="gap-bff grid">
					{isNestLabel ? tooltipLabel : null}
					<span className="text-foreground-muted">
						{itemConfig?.label ?? item.name}
					</span>
				</div>
				{item.value != null && item.value !== '' ? (
					<span className="text-foreground font-mono font-medium tabular-nums">
						{item.value.toLocaleString()}
					</span>
				) : null}
			</div>
		</>
	)
}

export const ChartLegend = Legend

export function ChartLegendContent({
	className,
	hideIcon = false,
	payload,
	verticalAlign = 'bottom',
	nameKey,
}: ChartLegendContentProps) {
	const { config } = useChart()

	if (!payload?.length) {
		return null
	}

	return (
		<div
			className={cn(
				'gap-friends flex items-center justify-center',
				verticalAlign === 'top' ? 'pb-friends' : 'pt-friends',
				className,
			)}
		>
			{payload.map((item) => {
				const key = `${nameKey ?? item.dataKey ?? 'value'}`
				const itemConfig = getPayloadConfigFromPayload(config, item, key)

				return (
					<div
						key={item.value}
						className={cn(
							'[&>svg]:text-foreground-muted gap-best-friends flex items-center [&>svg]:h-3 [&>svg]:w-3',
						)}
					>
						{itemConfig?.icon && !hideIcon ? (
							<itemConfig.icon />
						) : (
							<div
								className="h-2 w-2 shrink-0 rounded-[2px]"
								style={{
									backgroundColor: item.color,
								}}
							/>
						)}
						{itemConfig?.label}
					</div>
				)
			})}
		</div>
	)
}

// Helper to extract item config from a payload.
function getPayloadConfigFromPayload(
	config: ChartConfig,
	payload: unknown,
	key: string,
) {
	if (typeof payload !== 'object' || payload === null) {
		return undefined
	}

	const payloadPayload =
		'payload' in payload &&
		typeof payload.payload === 'object' &&
		payload.payload !== null
			? payload.payload
			: undefined

	let configLabelKey: string = key

	if (
		key in payload &&
		typeof payload[key as keyof typeof payload] === 'string'
	) {
		configLabelKey = payload[key as keyof typeof payload]
	} else if (
		payloadPayload &&
		key in payloadPayload &&
		typeof payloadPayload[key as keyof typeof payloadPayload] === 'string'
	) {
		configLabelKey = payloadPayload[key as keyof typeof payloadPayload]
	}

	return configLabelKey in config ? config[configLabelKey] : config[key]
}
