'use client'

import Link from 'next/link'
import { useState } from 'react'

export function SidebarLeft() {
  const [rooms] = useState([
    { id: '1', name: 'Movie Night', participants: 3 },
    { id: '2', name: 'Anime Club', participants: 5 },
  ])

  return (
    <aside className="w-60 bg-secondary flex flex-col">
      <div className="p-4 border-b border-dark-lighter">
        <h1 className="text-xl font-bold text-primary">MoodFlix</h1>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2">
        <div className="mb-4">
          <button className="w-full py-2 px-4 bg-primary hover:bg-primary-hover rounded-lg text-sm font-medium transition-colors">
            Create Room
          </button>
        </div>
        
        <div className="space-y-1">
          <h2 className="text-xs font-semibold text-text-muted uppercase px-2 py-2">
            Rooms
          </h2>
          {rooms.map((room) => (
            <Link
              key={room.id}
              href={`/app/rooms/${room.id}`}
              className="block px-2 py-2 rounded hover:bg-dark-lighter transition-colors"
            >
              <div className="text-sm font-medium text-text-primary">{room.name}</div>
              <div className="text-xs text-text-muted">{room.participants} watching</div>
            </Link>
          ))}
        </div>

        <div className="mt-4 space-y-1">
          <h2 className="text-xs font-semibold text-text-muted uppercase px-2 py-2">
            Friends
          </h2>
          <div className="px-2 py-2 text-sm text-text-secondary">
            Friends list coming soon
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-dark-lighter">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary"></div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-text-primary truncate">User</div>
            <div className="text-xs text-text-muted">Online</div>
          </div>
        </div>
      </div>
    </aside>
  )
}

