'use client'

import { Radius } from '../lib/tokens/radius/radius'
import { type Radius as RadiusType } from '../lib/tokens/radius/types'

const radii: RadiusType[] = [
	{
		name: 'rounded-compact',
		variable: 'var(--radius-compact)',
		description:
			'Use for small elements, when the base border is getting almost full circle.',
	},
	{
		name: 'rounded-base',
		variable: 'var(--radius-base)',
		description: 'Use for most elements.',
	},
	{
		name: 'rounded-container',
		variable: 'var(--radius-container)',
		description:
			'Use for bigger elements, when the element contains other elements.',
	},
	{
		name: 'rounded-page',
		variable: 'var(--radius-page)',
		description: 'Use for sheets and dialogs: the largest layers on a page.',
	},
]

export default function RadiusPage() {
	return (
		<div>
			<div className="gap-casual mt-acquaintances flex max-w-xl flex-col">
				{radii.map((item) => (
					<Radius key={item.description} radius={item} />
				))}
			</div>
			<div className="gap-casual mt-acquaintances flex max-w-xl flex-col">
				<h2 className="typography-heading-sm mb-friends">Nested radii</h2>
				<p className="typography-body mb-friends">
					Inside a padded container, an element looks best when its radius is
					the container radius minus the padding. Declare both on the parent
					with <code>nest-radius-*</code> and <code>nest-inset-*</code>, then
					use <code>rounded-inner</code> on the child. Without a declaration,{' '}
					<code>rounded-inner</code> assumes a popover (
					<code>rounded-popover</code> + <code>p-popover-compact</code>), which
					is what menu items need.
				</p>
				<div className="rounded-container bg-inverse p-best-friends nest-radius-container nest-inset-best-friends w-full">
					<div className="text-foreground bg-background p-friends rounded-inner w-full font-mono text-sm">
						rounded-inner
					</div>
				</div>
			</div>
		</div>
	)
}
