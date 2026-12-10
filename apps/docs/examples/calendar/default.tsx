'use client'

import * as React from 'react'
import { Calendar } from '@nerdfish/react/calendar'

export default function CalendarExample() {
	const [date, setDate] = React.useState<Date | undefined>(() => new Date())

	return (
		<Calendar
			mode="single"
			selected={date}
			onSelect={setDate}
			className="rounded-base border-border p-friends shadow-hairline border"
			captionLayout="dropdown"
		/>
	)
}
