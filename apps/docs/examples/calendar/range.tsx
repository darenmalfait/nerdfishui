'use client'

import { useState } from 'react'
import { Calendar, type DateRange } from '@nerdfish/react/calendar'

export default function CalendarRangeExample() {
	const [range, setRange] = useState<DateRange | undefined>(() => ({
		from: new Date(),
		to: new Date(),
	}))

	return (
		<div className="max-w-sm">
			<Calendar
				mode="range"
				numberOfMonths={2}
				selected={range}
				onSelect={setRange}
				cellSize="32px"
				className="rounded-base border-border p-friends shadow-hairline border"
				captionLayout="dropdown"
			/>
		</div>
	)
}
