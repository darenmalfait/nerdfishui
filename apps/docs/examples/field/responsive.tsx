'use client'

import { useId } from 'react'
import {
	Field,
	FieldContent,
	FieldDescription,
	FieldGroup,
	FieldLabel,
} from '@nerdfish/react/field'
import { Input } from '@nerdfish/react/input'

export default function FieldResponsiveExample() {
	const id = useId()

	return (
		<FieldGroup className="w-full max-w-xl">
			<Field orientation="responsive">
				<FieldContent>
					<FieldLabel htmlFor={`${id}-name`}>Display name</FieldLabel>
					<FieldDescription>
						Shown on your profile and in comments.
					</FieldDescription>
				</FieldContent>
				<Input id={`${id}-name`} placeholder="Ada Lovelace" />
			</Field>
			<Field orientation="responsive">
				<FieldContent>
					<FieldLabel htmlFor={`${id}-email`}>Email</FieldLabel>
					<FieldDescription>
						Used for sign-in and notifications.
					</FieldDescription>
				</FieldContent>
				<Input id={`${id}-email`} type="email" placeholder="ada@example.com" />
			</Field>
		</FieldGroup>
	)
}
