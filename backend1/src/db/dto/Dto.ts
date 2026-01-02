

export interface UserDTO {
  id: string;
  email: string;
  googleId?: string;
  username: string;
  createdAt: Date;
}

export interface GameDTO {
  gameId: string;
  gameState: string;
  blackPlayerId: string;
  whitePlayerId: string;
  createdAt: Date;
}