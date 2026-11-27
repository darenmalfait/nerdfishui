'use client'

import {
	Field,
	FieldContent,
	FieldDescription,
	FieldLabel,
	FieldTitle,
} from '@nerdfish/react/field'
import { RadioGroup, RadioGroupItem } from '@nerdfish/react/radio-group'
import { useId } from 'react'

const options = [
	{
		value: 'standard',
		title: 'Standard delivery',
		description: 'Arrives in 3 to 5 working days.',
	},
	{
		value: 'express',
		title: 'Express delivery',
		description: 'Arrives the next working day.',
	},
]

export default function FieldChoiceCardExample() {
	const id = useId()

	return (
		<RadioGroup
			defaultValue="standard"
			className="w-80 max-w-[calc(100vw-3rem)]"
		>
			{options.map((option) => (
				<FieldLabel key={option.value} htmlFor={`${id}-${option.value}`}>
					<Field orientation="horizontal">
						<RadioGroupItem value={option.value} id={`${id}-${option.value}`} />
						<FieldContent>
							<FieldTitle>{option.title}</FieldTitle>
							<FieldDescription>{option.description}</FieldDescription>
						</FieldContent>
					</Field>
				</FieldLabel>
			))}
		</RadioGroup>
	)
}
