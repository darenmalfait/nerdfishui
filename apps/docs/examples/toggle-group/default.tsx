'use client'

import { ToggleGroup, ToggleGroupItem } from '@nerdfish/react/toggle-group'
import { BookmarkIcon, HeartIcon, StarIcon } from 'lucide-react'

export default function ToggleGroupExample() {
	return (
		<ToggleGroup multiple variant="outline" spacing={2} size="sm">
			<ToggleGroupItem
				value="star"
				aria-label="Toggle star"
				className="data-pressed:bg-transparent data-pressed:*:[svg]:fill-current"
			>
				<StarIcon />
				Star
			</ToggleGroupItem>
			<ToggleGroupItem
				value="heart"
				aria-label="Toggle heart"
				className="data-pressed:bg-transparent data-pressed:*:[svg]:fill-current"
			>
				<HeartIcon />
				Heart
			</ToggleGroupItem>
			<ToggleGroupItem
				value="bookmark"
				aria-label="Toggle bookmark"
				className="data-pressed:bg-transparent data-pressed:*:[svg]:fill-current"
			>
				<BookmarkIcon />
				Bookmark
			</ToggleGroupItem>
		</ToggleGroup>
	)
}
