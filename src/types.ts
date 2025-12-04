export type Rank = "6" | "7" | "8" | "9" | "10" | "J" | "Q" | "K" | "A";
export type Suit = "♠" | "♥" | "♦" | "♣";

export interface Card {
    rank: Rank;
    suit: Suit | null;
    isJoker: boolean;
}

export interface PlayerState {
    hand: Card[];
    tricksWon: number;
    bid: number;
    score: number;
}

// API Types
export interface SimulateHandRequest {
    numCards: number;
}

export interface SimulateHandResponse {
    players: {
        hand: Card[];
        tricksWon: number;
        bid: number;
        score: number;
    }[];
    trump: Suit | null;
}

export interface SimulateManyRequest {
    numCards: number;
    iterations: number;
}

export interface SimulateManyResponse {
    numCards: number;
    iterations: number;
    exactBidsPercentage: number;
    averageScores: number[];
    averageBids: number[];
    averageTricksWon: number[];
}

export interface ApiError {
    error: string;
    message: string;
}

export interface CalculateBidRequest {
    hand: Card[];
    trump: Suit | null;
}

export interface CalculateBidResponse {
    strength: number;
    recommendedBid: number;
    breakdown: {
        jokers: number;
        trumpHigh: number;
        trumpLow: number;
        nonTrumpHigh: number;
        nonTrumpLow: number;
    };
}
