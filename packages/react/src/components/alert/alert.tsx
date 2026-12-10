import { type ComponentProps } from 'react'
import { cva, type VariantProps, cn } from '@nerdfish/utils/class'

const alertVariants = cva(
	'relative w-full rounded-base border border-transparent p-friends text-sm grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-friends gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current',
	{
		variants: {
			variant: {
				default: 'bg-background-muted text-foreground',
				info: 'bg-info-container text-on-info-container [&>svg]:text-current *:data-[slot=alert-description]:text-on-info-container/80',
				destructive:
					'bg-destructive-container text-on-destructive-container [&>svg]:text-current *:data-[slot=alert-description]:text-on-destructive-container/80',
				warning:
					'bg-warning-container text-on-warning-container [&>svg]:text-current *:data-[slot=alert-description]:text-on-warning-container/80',
				success:
					'bg-success-container text-on-success-container [&>svg]:text-current *:data-[slot=alert-description]:text-on-success-container/80',
			},
		},
		defaultVariants: {
			variant: 'default',
		},
	},
)

export interface AlertProps
	extends ComponentProps<'div'>, VariantProps<typeof alertVariants> {}
export function Alert({ className, variant, ...props }: AlertProps) {
	return (
		<div
			data-slot="alert"
			role="alert"
			className={cn(alertVariants({ variant }), className)}
			{...props}
		/>
	)
}

export type AlertTitleProps = ComponentProps<'div'>
export function AlertTitle({ className, ...props }: AlertTitleProps) {
	return (
		<div
			data-slot="alert-title"
			className={cn(
				'col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight',
				className,
			)}
			{...props}
		/>
	)
}

export type AlertDescriptionProps = ComponentProps<'div'>
export function AlertDescription({
	className,
	...props
}: AlertDescriptionProps) {
	return (
		<div
			data-slot="alert-description"
			className={cn(
				'text-foreground-muted gap-bff col-start-2 grid justify-items-start text-sm [&_p]:leading-relaxed',
				className,
			)}
			{...props}
		/>
	)
}
