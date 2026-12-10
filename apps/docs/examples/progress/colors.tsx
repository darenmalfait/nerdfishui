'use client'

import { Progress, ProgressValue } from '@nerdfish/react/progress'
import { useEffect, useState } from 'react'

export default function ProgressVariantsExample() {
	const [progress, setProgress] = useState(60)

	useEffect(() => {
		const timer = setTimeout(() => setProgress(85), 500)
		return () => clearTimeout(timer)
	}, [])

	return (
		<div className="space-y-casual w-125 max-w-[calc(100vw-3rem)]">
			<div className="space-y-best-friends">
				<h3 className="text-sm font-medium">Default</h3>
				<Progress value={progress}>
					<ProgressValue />
				</Progress>
			</div>

			<div className="space-y-best-friends">
				<h3 className="text-sm font-medium">Success</h3>
				<Progress
					value={progress}
					className="**:data-[slot=progress-indicator]:bg-success"
				>
					<ProgressValue />
				</Progress>
			</div>

			<div className="space-y-best-friends">
				<h3 className="text-sm font-medium">Warning</h3>
				<Progress
					value={progress}
					className="**:data-[slot=progress-indicator]:bg-warning"
				>
					<ProgressValue />
				</Progress>
			</div>

			<div className="space-y-best-friends">
				<h3 className="text-sm font-medium">Destructive</h3>
				<Progress
					value={progress}
					className="**:data-[slot=progress-indicator]:bg-destructive"
				>
					<ProgressValue />
				</Progress>
			</div>
		</div>
	)
}
