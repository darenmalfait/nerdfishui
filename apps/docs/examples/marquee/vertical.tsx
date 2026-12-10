'use client'

import { Avatar, AvatarFallback, AvatarImage } from '@nerdfish/react/avatar'
import { Card, CardContent } from '@nerdfish/react/card'
import { Marquee } from '@nerdfish/react/marquee'

const TESTIMONIALS = [
	{
		name: 'Ava Green',
		username: '@ava',
		body: 'We moved our invoices over in an afternoon.',
		img: 'https://randomuser.me/api/portraits/women/32.jpg',
	},
	{
		name: 'Ana Miller',
		username: '@ana',
		body: 'Reports that took a day now take ten minutes.',
		img: 'https://randomuser.me/api/portraits/women/68.jpg',
	},
	{
		name: 'Mateo Rossi',
		username: '@mat',
		body: 'The weekly summary is the only email I read.',
		img: 'https://randomuser.me/api/portraits/men/51.jpg',
	},
	{
		name: 'Maya Patel',
		username: '@maya',
		body: 'Our support team answers from one inbox now.',
		img: 'https://randomuser.me/api/portraits/women/53.jpg',
	},
	{
		name: 'Noah Smith',
		username: '@noah',
		body: 'Approvals no longer get stuck in someone’s inbox.',
		img: 'https://randomuser.me/api/portraits/men/33.jpg',
	},
	{
		name: 'Lucas Stone',
		username: '@luc',
		body: 'Setting up roles for the whole team took one call.',
		img: 'https://randomuser.me/api/portraits/men/22.jpg',
	},
	{
		name: 'Haruto Sato',
		username: '@haru',
		body: 'I check stock levels from my phone on the floor.',
		img: 'https://randomuser.me/api/portraits/men/85.jpg',
	},
	{
		name: 'Emma Lee',
		username: '@emma',
		body: 'Month-end close went from three days to one.',
		img: 'https://randomuser.me/api/portraits/women/45.jpg',
	},
	{
		name: 'Carlos Ray',
		username: '@carl',
		body: 'The CSV export opens cleanly in our accounting tool.',
		img: 'https://randomuser.me/api/portraits/men/61.jpg',
	},
]

function TestimonialCard({
	img,
	name,
	username,
	body,
}: (typeof TESTIMONIALS)[number]) {
	return (
		<Card className="w-64">
			<CardContent>
				<div className="flex items-center gap-2.5">
					<Avatar className="size-9">
						<AvatarImage src={img} alt="" />
						<AvatarFallback>{name[0]}</AvatarFallback>
					</Avatar>
					<div className="flex flex-col">
						<figcaption className="text-foreground flex items-center gap-1 text-sm font-medium">
							{name}
						</figcaption>
						<p className="text-foreground-muted text-xs font-medium">
							{username}
						</p>
					</div>
				</div>
				<blockquote className="text-foreground-muted mt-3 text-sm">
					{body}
				</blockquote>
			</CardContent>
		</Card>
	)
}

export default function MarqueeVerticalExample() {
	return (
		<div className="relative flex h-125 w-full flex-row items-center justify-center gap-1.5 overflow-hidden">
			<Marquee vertical pauseOnHover repeat={3} className="[--duration:40s]">
				{TESTIMONIALS.map((review) => (
					<TestimonialCard key={review.username} {...review} />
				))}
			</Marquee>
			<Marquee
				vertical
				pauseOnHover
				reverse
				repeat={3}
				className="[--duration:40s]"
			>
				{TESTIMONIALS.map((review) => (
					<TestimonialCard key={review.username} {...review} />
				))}
			</Marquee>
			<div className="from-background pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-linear-to-b" />
			<div className="from-background pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-t" />
		</div>
	)
}
