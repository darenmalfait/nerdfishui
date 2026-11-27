'use client'

import {
	createFilter,
	Filters,
	type Filter,
	type FilterFieldConfig,
} from '@nerdfish/react/filters'
import { CircleDotIcon } from 'lucide-react'
import { useState } from 'react'

const fields: FilterFieldConfig[] = [
	{
		key: 'status',
		label: 'Status',
		icon: <CircleDotIcon />,
		type: 'select',
		searchable: false,
		options: [
			{ value: 'open', label: 'Open' },
			{ value: 'closed', label: 'Closed' },
		],
	},
]

const rows = [
	{ variant: 'outline', size: 'md', radius: 'md' },
	{ variant: 'solid', size: 'md', radius: 'md' },
	{ variant: 'solid', size: 'md', radius: 'full' },
	{ variant: 'outline', size: 'lg', radius: 'full' },
] as const

function FiltersRow({ row }: { row: (typeof rows)[number] }) {
	const [filters, setFilters] = useState<Filter[]>(() => [
		createFilter('status', 'is', ['open']),
	])

	return (
		<div className="gap-best-friends flex flex-col">
			<span className="text-foreground-muted font-mono text-xs">
				variant=&quot;{row.variant}&quot; size=&quot;{row.size}&quot;
				radius=&quot;
				{row.radius}&quot;
			</span>
			<Filters
				filters={filters}
				fields={fields}
				variant={row.variant}
				size={row.size}
				radius={row.radius}
				onChange={setFilters}
			/>
		</div>
	)
}

export default function FiltersVariantsExample() {
	return (
		<div className="gap-casual flex flex-col">
			{rows.map((row) => (
				<FiltersRow
					key={`${row.variant}-${row.size}-${row.radius}`}
					row={row}
				/>
			))}
		</div>
	)
}
