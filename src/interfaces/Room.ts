export interface RoomDetails {
  id: number;
  name: string;
  minBlind: number;
  isActive: boolean;
  activePlayers: number;
}

export interface RoomCard {
  id: number;
  name: string;
  minBlind: number;
}
  