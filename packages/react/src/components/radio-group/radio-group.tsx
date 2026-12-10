'use client'

import { type ComponentProps, createContext, use, useMemo } from 'react'
import { Radio as RadioPrimitive } from '@base-ui/react/radio'
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group'
import { cva, cn, type VariantProps } from '@nerdfish/utils/class'
import { CircleIcon } from 'lucide-react'

import { type InputVariants } from '../input/input'

type SizeVariants = InputVariants['size']

export const radioItemVariants = cva<{
	size: {
		[key in NonNullable<SizeVariants>]: string
	}
}>(
	`
    peer border-border bg-background hover:border-border-strong data-checked:border-accent data-checked:bg-accent focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 
    aria-invalid:border-destructive aspect-square shrink-0 
    relative rounded-full border shadow-hairline transition-[color,background-color,box-shadow,border-color] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50
    disabled:[&+[data-slot=label]]:opacity-50
  `,
	{
		variants: {
			size: {
				xs: 'size-2 [&_svg]:size-1',
				sm: 'size-3 [&_svg]:size-1.5',
				md: 'size-4 [&_svg]:size-2',
				lg: 'size-5 [&_svg]:size-2.5',
				xl: 'size-6 [&_svg]:size-3',
			},
		},
		defaultVariants: {
			size: 'md',
		},
	},
)

const RadioGroupContext = createContext<{
	size: SizeVariants
}>({ size: 'md' })

export interface RadioGroupProps
	extends
		ComponentProps<typeof RadioGroupPrimitive>,
		VariantProps<typeof radioItemVariants> {}
export function RadioGroup({
	className,
	size = 'md',
	...props
}: RadioGroupProps) {
	const contextValue = useMemo(() => ({ size }), [size])

	return (
		<RadioGroupContext value={contextValue}>
			<RadioGroupPrimitive
				data-slot="radio-group"
				className={cn('gap-friends grid', className)}
				{...props}
			/>
		</RadioGroupContext>
	)
}

export interface RadioGroupItemProps
	extends
		ComponentProps<typeof RadioPrimitive.Root>,
		VariantProps<typeof radioItemVariants> {}
export function RadioGroupItem({
	className,
	size,
	...props
}: RadioGroupItemProps) {
	// Use the size from context if not provided at the item level.
	const { size: contextSize } = use(RadioGroupContext)
	const effectiveSize = size ?? contextSize

	return (
		<RadioPrimitive.Root
			data-slot="radio-group-item"
			className={cn(radioItemVariants({ size: effectiveSize }), className)}
			{...props}
		>
			<RadioPrimitive.Indicator
				data-slot="radio-group-indicator"
				className="relative flex size-full items-center justify-center"
			>
				<CircleIcon className="fill-on-accent stroke-on-accent" />
			</RadioPrimitive.Indicator>
		</RadioPrimitive.Root>
	)
}
