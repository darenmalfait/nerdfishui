'use client'

import {
	type ComponentProps,
	createContext,
	type CSSProperties,
	use,
	useMemo,
} from 'react'
import { Toggle as TogglePrimitive } from '@base-ui/react/toggle'
import { ToggleGroup as ToggleGroupPrimitive } from '@base-ui/react/toggle-group'
import { cn, type VariantProps } from '@nerdfish/utils/class'

import { toggleVariants } from '../toggle/toggle'

const ToggleGroupContext = createContext<
	VariantProps<typeof toggleVariants> & {
		spacing?: number
	}
>({
	size: 'default',
	variant: 'default',
	spacing: 0,
})

export interface ToggleGroupProps
	extends
		ComponentProps<typeof ToggleGroupPrimitive>,
		VariantProps<typeof toggleVariants> {
	spacing?: number
}
export function ToggleGroup({
	className,
	variant,
	size,
	children,
	spacing,
	style,
	...props
}: ToggleGroupProps) {
	const contextValue = useMemo(
		() => ({ variant, size, spacing }),
		[variant, size, spacing],
	)

	return (
		<ToggleGroupPrimitive
			data-slot="toggle-group"
			data-variant={variant}
			data-size={size}
			data-spacing={spacing}
			style={{ ...style, '--gap': spacing } as unknown as CSSProperties}
			className={cn(
				'group/toggle-group data-[variant=outline]:shadow-hairline flex items-center gap-1',
				'gap-[--spacing(var(--gap))]',
				className,
			)}
			{...props}
		>
			<ToggleGroupContext value={contextValue}>{children}</ToggleGroupContext>
		</ToggleGroupPrimitive>
	)
}

export interface ToggleGroupItemProps
	extends
		ComponentProps<typeof TogglePrimitive>,
		VariantProps<typeof toggleVariants> {
	value: string
}
export function ToggleGroupItem({
	className,
	children,
	variant,
	size,
	value,
	...props
}: ToggleGroupItemProps) {
	const context = use(ToggleGroupContext)

	return (
		<TogglePrimitive
			data-slot="toggle-group-item"
			data-variant={context.variant ?? variant}
			data-size={context.size ?? size}
			data-spacing={context.spacing ?? 0}
			value={value}
			className={cn(
				toggleVariants({
					variant: context.variant ?? variant,
					size: context.size ?? size,
				}),
				'px-best-friends w-auto min-w-0 shrink-0 focus:z-10 focus-visible:z-10 data-[spacing=0]:rounded-none',
				'data-[spacing=0]:first:rounded-l-compact! data-[spacing=0]:last:rounded-r-compact! data-[spacing=0]:shadow-none data-[spacing=0]:data-[variant=outline]:border-l-0 data-[spacing=0]:data-[variant=outline]:first:border-l',
				className,
			)}
			{...props}
		>
			{children}
		</TogglePrimitive>
	)
}
