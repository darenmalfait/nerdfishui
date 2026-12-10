'use client'

import { type ComponentProps } from 'react'
import { cn } from '@nerdfish/utils/class'

export interface SkeletonProps extends ComponentProps<'span'> {
	count?: number
}
export function Skeleton({ className, count = 1, ...props }: SkeletonProps) {
	return (
		<>
			{Array.from({ length: count }).map((_, index) => (
				<span
					{...props}
					// eslint-disable-next-line react-x/no-array-index-key -- placeholders are identical and never reorder
					key={index}
					className={cn(
						'bg-state-selected rounded-base inline-block h-lh w-full text-inherit motion-safe:animate-pulse',
						className,
					)}
				/>
			))}
		</>
	)
}
