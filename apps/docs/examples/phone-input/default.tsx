'use client'

import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@nerdfish/react/button'
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
} from '@nerdfish/react/card'
import {
	Field,
	FieldError,
	FieldGroup,
	FieldLabel,
} from '@nerdfish/react/field'
import { type CountryCode, PhoneInput } from '@nerdfish/react/phone-input'
import { toast, Toaster } from '@nerdfish/react/toast'
import { z } from 'zod'

const validationSchema = z.object({
	phone: z.string().min(1, 'Enter a phone number.'),
})

type FormData = z.infer<typeof validationSchema>

const PREFERRED_COUNTRIES: CountryCode[] = ['be', 'nl', 'fr', 'de']

export default function PhoneInputExample() {
	const form = useForm<FormData>({
		resolver: zodResolver(validationSchema),
		defaultValues: {
			phone: '',
		},
	})

	function onSubmit(data: FormData) {
		toast.success(`Form submitted successfully: ${data.phone}`)
	}

	return (
		<Card className="w-87.5 max-w-[calc(100vw-3rem)]">
			<Toaster />
			<CardHeader>
				<CardTitle>Submit your phone</CardTitle>
			</CardHeader>
			<CardContent>
				<form
					id="form-phone-input"
					onSubmit={form.handleSubmit(onSubmit)}
					className="gap-friends flex flex-col"
					noValidate
				>
					<FieldGroup>
						<Controller
							name="phone"
							control={form.control}
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel htmlFor="form-phone-input-phone">
										Phone
									</FieldLabel>
									<PhoneInput
										id="form-phone-input-phone"
										defaultCountry="be"
										preferredCountries={PREFERRED_COUNTRIES}
										{...field}
										aria-invalid={fieldState.invalid}
									/>
									{fieldState.invalid ? (
										<FieldError errors={[fieldState.error]} />
									) : null}
								</Field>
							)}
						/>
					</FieldGroup>
				</form>
			</CardContent>
			<CardFooter>
				<Button type="submit" form="form-phone-input">
					Submit
				</Button>
			</CardFooter>
		</Card>
	)
}
