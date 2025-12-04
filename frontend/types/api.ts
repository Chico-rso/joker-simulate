// API типы для фронтенда
export interface SimulationParams {
    numCards: number
    iterations: number
}

export interface SimulationResults {
    numCards: number
    iterations: number
    exactBidsPercentage: number
    averageScores: number[]
    averageBids: number[]
    averageTricksWon: number[]
}

export interface ApiError {
    error: string
    message: string
}

export interface Card {
    rank: '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K' | 'A'
    suit: '♠' | '♥' | '♦' | '♣' | null
    isJoker: boolean
}

export interface CalculateBidRequest {
    hand: Card[]
    trump: '♠' | '♥' | '♦' | '♣' | null
}

export interface CalculateBidResponse {
    strength: number
    recommendedBid: number
    breakdown: {
        jokers: number
        trumpHigh: number
        trumpLow: number
        nonTrumpHigh: number
        nonTrumpLow: number
    }
}
