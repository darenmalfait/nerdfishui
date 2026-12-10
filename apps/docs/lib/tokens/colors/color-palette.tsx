import { Color } from './color'
import { type ColorPalette } from './types'

export function ColorPalette({ colorPalette }: { colorPalette: ColorPalette }) {
	return (
		<div id={colorPalette.name} className="rounded-base scroll-mt-20">
			<div className="flex items-center">
				<div className="flex-1 pl-1 text-sm font-medium">
					<h2 className="typography-heading-sm">{colorPalette.name}</h2>
					{colorPalette.description ? (
						<p className="typography-body text-foreground-muted mt-best-friends max-w-xl font-normal">
							{colorPalette.description.split('`').map((part, index) =>
								index % 2 === 1 ? (
									// eslint-disable-next-line react-x/no-array-index-key -- split parts have no other identity
									<code key={index}>{part}</code>
								) : (
									part
								),
							)}
						</p>
					) : null}
				</div>
			</div>
			<div className="gap-friends py-friends sm:gap-best-friends flex flex-col sm:flex-row">
				{colorPalette.colors.map((color) => (
					<Color key={color.className} color={color} />
				))}
			</div>
		</div>
	)
}
