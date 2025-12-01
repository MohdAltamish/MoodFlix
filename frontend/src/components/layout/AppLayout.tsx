'use client'

import { SidebarLeft } from './SidebarLeft'
import { SidebarRight } from './SidebarRight'

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-dark overflow-hidden">
      <SidebarLeft />
      <main className="flex-1 flex flex-col overflow-hidden">
        {children}
      </main>
      <SidebarRight />
    </div>
  )
}

