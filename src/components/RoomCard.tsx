import type { RoomCard as RoomCardType } from "../interfaces/Room.ts";

interface RoomCardProps {
  room: RoomCardType;
}

export default function RoomCard({ room }: RoomCardProps) {
  if (!room) return (
    <div>
      <h1 className="text-center text-red-500">Room info loading error</h1>
    </div>
  );

  return (
    <div className="p-4 border rounded-lg bg-white dark:bg-gray-100 shadow-sm hover:bg-gray-200 transition-all">
      <h2 className="text-xl font-semibold">{room.name}</h2>
      <p className="text-gray-600">Blind: {room.minBlind}</p>
      <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors">
        Join Room
      </button>
    </div>
  );
}
