import { useEffect, useState } from "react";
import { api } from "../api/api.ts";
import type { RoomCard as RoomCardType } from "../interfaces/Room.ts";
import RoomCard from "../components/RoomCard.tsx";

export default function RoomsPage() {
  const [rooms, setRooms] = useState<RoomCardType[] | null>(null);

  // useEffect(() => {
  //   api.get("/rooms")
  //     .then(res => setRooms(res.data))
  //     .catch(err => {
  //       console.error("Rooms not found", err);
  //       setRooms([]);
  //     });
  // }, []);

  useEffect(() => {
    setRooms([
      {
        id: 1,
        name: "Room 1",
        minBlind: 1,
      },
      {
        id: 2,
        name: "Room 2",
        minBlind: 2,
      },
      {
        id: 3,
        name: "Room 3",
        minBlind: 3,
      },
      {
        id: 4,
        name: "Room 4",
        minBlind: 4,
      },
      {
        id: 5,
        name: "Room 5",
        minBlind: 5,
      },
      {
        id: 6,
        name: "Room 6",
        minBlind: 6,
      },
      {
        id: 7,
        name: "Room 7",
        minBlind: 7,
      },
      {
        id: 8,
        name: "Room 8",
        minBlind: 8,
      }
    ])
  }, [])

  // Поки апішки немає, я юзав тестові дані, зараз вони закоментовані

  if (!rooms) return <div className="text-center p-10">Loading rooms...</div>;

  return (
    <div className="container mx-auto p-4 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-8">Available Rooms</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {rooms.length > 0 ? (
          rooms.map(room => (
            <RoomCard key={room.id} room={room} />
          ))
        ) : (
          <div className="col-span-full text-center text-red shadow-sm">
            No rooms available at the moment.
          </div>
        )}
      </div>
    </div>
  );
}