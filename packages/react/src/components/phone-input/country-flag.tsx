'use client'

import { useSyncExternalStore } from 'react'
import { cn } from '@nerdfish/utils/class'
import type * as Flags from 'country-flag-icons/react/3x2'

type FlagModule = typeof Flags
type FlagCode = Exclude<keyof FlagModule, 'default'>

/**
 * All flags load as one lazy chunk on first use, so the phone input itself
 * stays small. Per-flag imports would mean ~250 requests when the list opens.
 */
let flagModule: FlagModule | null = null
let flagModulePromise: Promise<void> | null = null
const listeners = new Set<() => void>()

function loadFlags() {
	flagModulePromise ??= import('country-flag-icons/react/3x2')
		.then((module) => {
			flagModule = module
			for (const listener of listeners) listener()
		})
		.catch(() => {
			flagModulePromise = null
		})
	return flagModulePromise
}

function subscribe(listener: () => void) {
	listeners.add(listener)
	void loadFlags()
	return () => {
		listeners.delete(listener)
	}
}

function getSnapshot() {
	return flagModule
}

function getServerSnapshot() {
	return null
}

export interface CountryFlagProps {
	iso2: string
	className?: string
}

export function CountryFlag({ iso2, className }: CountryFlagProps) {
	const flags = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
	const Flag = flags?.[iso2.toUpperCase() as FlagCode]

	return (
		<span
			data-slot="phone-input-flag"
			aria-hidden
			className={cn(
				'bg-background-muted rounded-compact flex h-3 w-4.5 shrink-0 overflow-hidden',
				className,
			)}
		>
			{Flag ? <Flag className="size-full" /> : null}
		</span>
	)
}
