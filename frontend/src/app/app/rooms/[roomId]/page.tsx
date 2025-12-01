export default function RoomPage({ params }: { params: { roomId: string } }) {
  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 bg-dark-lighter rounded-lg p-4">
        <h2 className="text-2xl font-bold mb-4">Room: {params.roomId}</h2>
        <p className="text-text-secondary">Video player will be here</p>
      </div>
    </div>
  )
}

