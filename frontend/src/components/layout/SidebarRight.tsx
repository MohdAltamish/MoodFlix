'use client'

export function SidebarRight() {
  return (
    <aside className="w-80 bg-secondary flex flex-col">
      <div className="p-4 border-b border-dark-lighter">
        <h2 className="text-lg font-semibold">Chat</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="text-sm text-text-secondary">
          Chat messages will appear here
        </div>
      </div>

      <div className="p-4 border-t border-dark-lighter">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Type a message..."
            className="flex-1 px-4 py-2 bg-dark-lighter rounded-lg text-sm text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button className="px-4 py-2 bg-primary hover:bg-primary-hover rounded-lg text-sm font-medium transition-colors">
            Send
          </button>
        </div>
      </div>
    </aside>
  )
}

