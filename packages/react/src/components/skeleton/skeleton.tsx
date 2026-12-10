'use client'

import { cn } from '@nerdfish/utils/class'
import { type ComponentProps } from 'react'

export interface SkeletonProps extends ComponentProps<'span'> {
	count?: number
}
export function Skeleton({ className, count = 1, ...props }: SkeletonProps) {
	return (
		<>
			{Array.from({ length: count }).map((_, index) => (
				<span
					{...props}
					key={index}
					className={cn(
						'bg-state-selected rounded-base inline-block h-lh w-full animate-pulse text-inherit',
						className,
					)}
				/>
			))}
		</>
	)
}
