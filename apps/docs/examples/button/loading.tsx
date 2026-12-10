'use client'

import { Button } from '@nerdfish/react/button'
import { Loader2 } from 'lucide-react'

export default function ButtonLoadingExample() {
	return (
		<Button disabled>
			<Loader2 className="mr-best-friends size-4 motion-safe:animate-spin" />
			Please wait
		</Button>
	)
}
