'use client'

import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from '@nerdfish/react/select'

const FRUITS = [
	{ label: 'Select a fruit', value: null },
	{ label: 'Apple', value: 'apple' },
	{ label: 'Banana', value: 'banana' },
	{ label: 'Blueberry', value: 'blueberry' },
	{ label: 'Grapes', value: 'grapes' },
	{ label: 'Pineapple', value: 'pineapple' },
]
export default function SelectExample() {
	return (
		<Select items={FRUITS}>
			<SelectTrigger className="w-45">
				<SelectValue />
			</SelectTrigger>
			<SelectContent>
				<SelectGroup>
					<SelectLabel>Fruits</SelectLabel>
					{FRUITS.map((fruit) => (
						<SelectItem key={fruit.value} value={fruit.value}>
							{fruit.label}
						</SelectItem>
					))}
				</SelectGroup>
			</SelectContent>
		</Select>
	)
}
