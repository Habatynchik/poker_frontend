export interface RoomDetails {
  id: number;
  name: string;
  minBlind: number;
  maxBlind: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface RoomCard {
  id: number;
  name: string;
  minBlind: number;
}
  