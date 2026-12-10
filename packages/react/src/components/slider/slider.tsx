'use client'

import { type ComponentProps, type ReactNode, useState } from 'react'
import {
	Slider as SliderPrimitive,
	type SliderRootChangeEventDetails,
} from '@base-ui/react/slider'
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from '@nerdfish/react/tooltip'
import { cn } from '@nerdfish/utils/class'

export type SliderProps = ComponentProps<typeof SliderPrimitive.Root> & {
	showTooltip?: boolean
	tooltipContent?: (value: number) => ReactNode
	tooltipVariant?: 'dark' | 'light'
}
export function Slider({
	className,
	defaultValue,
	value,
	min = 0,
	max = 100,
	showTooltip = false,
	tooltipContent,
	onValueChange,
	children,
	...props
}: SliderProps) {
	const [uncontrolledValues, setUncontrolledValues] = useState<
		readonly number[]
	>(Array.isArray(defaultValue) ? defaultValue : [min, max])
	const internalValues =
		value === undefined
			? uncontrolledValues
			: Array.isArray(value)
				? value
				: [value]

	const handleValueChange = (
		newValue: number | readonly number[],
		eventDetails: SliderRootChangeEventDetails,
	) => {
		const values = Array.isArray(newValue) ? [...newValue] : [newValue]
		setUncontrolledValues(values)
		if (onValueChange) {
			onValueChange(values, {
				...eventDetails,
				trigger: eventDetails.event.target as HTMLElement,
			})
		}
	}

	const [showTooltipState, setShowTooltipState] = useState(false)

	const handlePointerDown = () => {
		if (!showTooltip) return
		setShowTooltipState(true)
		document.addEventListener('pointerup', () => setShowTooltipState(false), {
			once: true,
		})
	}

	return (
		<SliderPrimitive.Root
			data-slot="slider"
			defaultValue={defaultValue}
			value={value}
			min={min}
			max={max}
			className={cn(
				'relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col',
				className,
			)}
			onValueChange={handleValueChange}
			{...props}
		>
			<SliderPrimitive.Control className="relative flex h-4 w-full touch-none items-center select-none data-[orientation=vertical]:h-full data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col">
				<SliderPrimitive.Track className="bg-background-muted relative h-1.5 w-full overflow-hidden rounded-full data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5">
					<SliderPrimitive.Indicator className="bg-info absolute h-full data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full" />
				</SliderPrimitive.Track>
				{showTooltip
					? internalValues.map((thumbValue, index) => (
							<SliderTooltipThumb
								// eslint-disable-next-line react-x/no-array-index-key -- thumbs are positional
								key={index}
								value={thumbValue}
								isOpen={showTooltipState}
								side={props.orientation === 'vertical' ? 'right' : 'top'}
								tooltipContent={tooltipContent}
								onPointerDown={handlePointerDown}
							/>
						))
					: children}
			</SliderPrimitive.Control>
		</SliderPrimitive.Root>
	)
}

interface SliderTooltipThumbProps {
	value: number
	isOpen: boolean
	side: 'right' | 'top'
	tooltipContent?: (value: number) => ReactNode
	onPointerDown: () => void
}

function SliderTooltipThumb({
	value,
	isOpen,
	side,
	tooltipContent,
	onPointerDown,
}: SliderTooltipThumbProps) {
	return (
		<TooltipProvider>
			<Tooltip open={isOpen}>
				<TooltipTrigger
					render={<SliderThumb onPointerDown={onPointerDown} />}
				/>
				<TooltipContent
					className="px-2 py-1 text-xs"
					sideOffset={8}
					side={side}
				>
					<p>{tooltipContent ? tooltipContent(value) : value}</p>
				</TooltipContent>
			</Tooltip>
		</TooltipProvider>
	)
}

export type SliderThumbProps = ComponentProps<typeof SliderPrimitive.Thumb>
export function SliderThumb({ className, ...props }: SliderThumbProps) {
	return (
		<SliderPrimitive.Thumb
			data-slot="slider-thumb"
			className={cn(
				'border-info bg-background ring-ring/20 shadow-raised block size-4 shrink-0 rounded-full border transition-[color,box-shadow] hover:ring-4 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 data-dragging:ring-4 data-focused:ring-4 data-touched:ring-4',
				className,
			)}
			{...props}
		/>
	)
}
