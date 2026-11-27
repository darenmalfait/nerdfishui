'use client'

import {
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarProvider,
} from '@nerdfish/react/sidebar'
import { FileTextIcon, InboxIcon, SettingsIcon } from 'lucide-react'

export default function SidebarMenuButtonExample() {
	return (
		<SidebarProvider className="min-h-0! w-64">
			<div className="gap-casual flex w-full flex-col">
				<SidebarMenu>
					<SidebarMenuItem>
						<SidebarMenuButton isActive>
							<InboxIcon />
							<span>Active</span>
						</SidebarMenuButton>
					</SidebarMenuItem>
					<SidebarMenuItem>
						<SidebarMenuButton>
							<FileTextIcon />
							<span>Default</span>
						</SidebarMenuButton>
					</SidebarMenuItem>
					<SidebarMenuItem>
						<SidebarMenuButton variant="outline">
							<SettingsIcon />
							<span>Outline</span>
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
				<SidebarMenu>
					<SidebarMenuItem>
						<SidebarMenuButton size="sm">
							<FileTextIcon />
							<span>Small</span>
						</SidebarMenuButton>
					</SidebarMenuItem>
					<SidebarMenuItem>
						<SidebarMenuButton size="lg">
							<FileTextIcon />
							<span>Large</span>
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
			</div>
		</SidebarProvider>
	)
}
