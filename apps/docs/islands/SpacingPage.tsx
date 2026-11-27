'use client'

import { Spacing } from '../lib/tokens/spacing/spacing'
import { type Spacing as SpacingType } from '../lib/tokens/spacing/types'

const spacing: SpacingType[] = [
	{
		name: 'spacing-bff',
		variable: 'var(--spacing-bff)',
		description: '4px · tight gaps, icon-to-text, extra-small padding',
	},
	{
		name: 'spacing-best-friends',
		variable: 'var(--spacing-best-friends)',
		description: '8px · small gaps and padding, menu items, compact controls',
	},
	{
		name: 'spacing-friends',
		variable: 'var(--spacing-friends)',
		description: '16px · the default gap and padding',
	},
	{
		name: 'spacing-casual',
		variable: 'var(--spacing-casual)',
		description: '24px · between groups and inside dialogs',
	},
	{
		name: 'spacing-proximity-2',
		variable: 'var(--spacing-proximity-2)',
		description: '32px · between related sections',
	},
	{
		name: 'spacing-proximity-3',
		variable: 'var(--spacing-proximity-3)',
		description: '48px · between page sections',
	},
	{
		name: 'spacing-acquaintances',
		variable: 'var(--spacing-acquaintances)',
		description: '64px · large layout gaps',
	},
	{
		name: 'spacing-distant',
		variable: 'var(--spacing-distant)',
		description: '80px · page-level spacing',
	},
	{
		name: 'spacing-strangers',
		variable: 'var(--spacing-strangers)',
		description: '120px · hero and landing-page spacing',
	},
]

export default function SpacingPage() {
	return (
		<div>
			<div className="gap-casual mt-acquaintances flex max-w-xl flex-col">
				{spacing.map((item) => (
					<Spacing key={item.name} spacing={item} />
				))}
			</div>
		</div>
	)
}
