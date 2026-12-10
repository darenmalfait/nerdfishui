'use client'

import { Tabs, TabsList, TabsTrigger } from '@nerdfish/react/tabs'

const SIZES = ['lg', 'md', 'sm', 'xs'] as const

export default function TabsSizesExample() {
	return (
		<div className="gap-casual flex flex-col items-start">
			{SIZES.map((size) => (
				<Tabs key={size} defaultValue="overview">
					<TabsList size={size}>
						<TabsTrigger value="overview">Overview</TabsTrigger>
						<TabsTrigger value="activity">Activity</TabsTrigger>
						<TabsTrigger value="settings">Settings</TabsTrigger>
					</TabsList>
				</Tabs>
			))}
		</div>
	)
}
