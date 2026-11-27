'use client'

const levels = [
	{
		name: 'shadow-hairline',
		className: 'shadow-hairline',
		description:
			'Controls and cards that sit on a surface: inputs, outline buttons, toggles, the selected tab, cards.',
	},
	{
		name: 'shadow-raised',
		className: 'shadow-raised',
		description:
			'Groups and handles a step above the page: segmented tabs, slider thumbs, floating sidebars.',
	},
	{
		name: 'shadow-floating',
		className: 'shadow-floating',
		description:
			'Anything that floats above the page: menus, popovers, selects, tooltips.',
	},
	{
		name: 'shadow-overlay',
		className: 'shadow-overlay',
		description: 'Modal layers: dialogs, alert dialogs and sheets.',
	},
]

const states = [
	{
		name: 'bg-state-hover',
		className: 'bg-state-hover',
		description: 'Hovered rows and controls.',
	},
	{
		name: 'bg-state-selected',
		className: 'bg-state-selected',
		description: 'Selected or pressed items, such as an active toggle.',
	},
	{
		name: 'bg-state-active',
		className: 'bg-state-active',
		description: 'Selected items while hovered or pressed.',
	},
]

export default function ElevationPage() {
	return (
		<div className="gap-acquaintances mt-casual flex max-w-xl flex-col">
			<section className="gap-casual flex flex-col">
				<p className="typography-body">
					Elevation is a hairline border plus one soft shadow. The border
					separates the layer; the shadow only adds depth, and is stronger in
					dark mode where soft shadows disappear.
				</p>
				{levels.map((level) => (
					<div key={level.name} className="gap-best-friends flex flex-col">
						<div className="text-foreground-muted typography-title">
							{level.name}
						</div>
						<div className="typography-body">{level.description}</div>
						<div className="bg-background-muted rounded-container p-casual mt-best-friends">
							<div
								className={`bg-surface border-border rounded-base h-20 border ${level.className}`}
							/>
						</div>
					</div>
				))}
			</section>
			<section className="gap-casual flex flex-col">
				<h2 className="typography-heading-sm">Interaction states</h2>
				<p className="typography-body">
					Tints of the text color for hover, selected and pressed backgrounds.
					They work on every neutral surface.
				</p>
				{states.map((state) => (
					<div key={state.name} className="gap-best-friends flex flex-col">
						<div className="text-foreground-muted typography-title">
							{state.name}
						</div>
						<div className="typography-body">{state.description}</div>
						<div
							className={`rounded-compact px-friends py-best-friends mt-best-friends text-sm ${state.className}`}
						>
							Menu item
						</div>
					</div>
				))}
			</section>
		</div>
	)
}
