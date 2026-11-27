'use client'

import {
	InputGroup,
	InputGroupAddon,
	InputGroupText,
	InputGroupTextarea,
} from '@nerdfish/react/input-group'
import { FileTextIcon } from 'lucide-react'

export default function InputGroupBlockStartExample() {
	return (
		<InputGroup className="w-80 max-w-[calc(100vw-3rem)]">
			<InputGroupAddon align="block-start" className="border-border border-b">
				<FileTextIcon />
				<InputGroupText>release-notes.md</InputGroupText>
			</InputGroupAddon>
			<InputGroupTextarea placeholder="Write the release notes…" />
		</InputGroup>
	)
}
