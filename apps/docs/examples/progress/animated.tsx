'use client'

import { useEffect, useState } from 'react'
import { Progress } from '@nerdfish/react/progress'

export default function ProgressAnimatedExample() {
	const [progress, setProgress] = useState(0)

	useEffect(() => {
		const timer = setInterval(() => {
			setProgress((prev) => {
				if (prev >= 100) {
					return 0
				}
				return prev + Math.random() * 2 + 0.5
			})
		}, 200)

		return () => {
			clearInterval(timer)
		}
	}, [])

	return (
		<div className="gap-best-friends flex w-125 max-w-[calc(100vw-3rem)] flex-col">
			<Progress value={progress} aria-label="Import progress" />
			<div className="text-foreground-muted gap-best-friends inline-flex items-center text-xs">
				Importing contacts…
				<span>{Math.round(progress)}%</span>
			</div>
		</div>
	)
}
