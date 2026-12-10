import { type ComponentProps } from 'react'
import { cn } from '@nerdfish/utils/class'
import { Loader2Icon } from 'lucide-react'

export type SpinnerProps = ComponentProps<'svg'>
export function Spinner({ className, ...props }: SpinnerProps) {
	return (
		<Loader2Icon
			role="status"
			aria-label="Loading"
			className={cn('size-4 motion-safe:animate-spin', className)}
			{...props}
		/>
	)
}
