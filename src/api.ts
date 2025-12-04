import {createDeck, shuffle} from "./deck";
import {
    PlayerState,
    Card,
    Suit,
    SimulateHandRequest,
    SimulateHandResponse,
    SimulateManyRequest,
    SimulateManyResponse
} from "./types";
import {compareCards, scoreHand} from "./game";

function evaluateHandStrength(hand: Card[], trump: string | null): number {
    let score = 0;
    for (const card of hand) {
        if (card.isJoker) {
            score += 3;
        } else if (card.suit === trump) {
            if (["A", "K", "Q", "J"].includes(card.rank)) score += 2;
            else score += 1;
        } else {
            if (card.rank === "A" || card.rank === "K") score += 1;
            else if (card.rank === "Q" || card.rank === "J") score += 0.5;
        }
    }
    return score;
}

function estimateBid(strength: number): number {
    return Math.round(strength / 3);
}

export function calculateBid(hand: Card[], trump: Suit | null): {
    strength: number;
    recommendedBid: number;
    breakdown: {
        jokers: number;
        trumpHigh: number;
        trumpLow: number;
        nonTrumpHigh: number;
        nonTrumpLow: number;
    };
} {
    let strength = 0;
    let jokers = 0;
    let trumpHigh = 0;
    let trumpLow = 0;
    let nonTrumpHigh = 0;
    let nonTrumpLow = 0;

    for (const card of hand) {
        if (card.isJoker) {
            strength += 3;
            jokers++;
        } else if (card.suit === trump) {
            if (['A', 'K', 'Q', 'J'].includes(card.rank)) {
                strength += 2;
                trumpHigh++;
            } else {
                strength += 1;
                trumpLow++;
            }
        } else {
            if (card.rank === 'A' || card.rank === 'K') {
                strength += 1;
                nonTrumpHigh++;
            } else if (card.rank === 'Q' || card.rank === 'J') {
                strength += 0.5;
                nonTrumpLow++;
            }
        }
    }

    return {
        strength: parseFloat(strength.toFixed(2)),
        recommendedBid: Math.round(strength / 3),
        breakdown: {
            jokers,
            trumpHigh,
            trumpLow,
            nonTrumpHigh,
            nonTrumpLow
        }
    };
}

export function simulateHand(numCards: number): SimulateHandResponse {
    const deck = shuffle(createDeck());
    const players: PlayerState[] = Array(4)
        .fill(0)
        .map(() => ({hand: [], tricksWon: 0, bid: 0, score: 0}));

    // Раздача карт
    for (let i = 0; i < 4; i++) {
        players[i].hand = deck.slice(i * numCards, (i + 1) * numCards);
    }

    // Определение козыря
    const trumpCard = deck[4 * numCards];
    const trump = trumpCard && !trumpCard.isJoker ? trumpCard.suit : null;

    // Оценка рук и ставки
    for (let i = 0; i < 4; i++) {
        const strength = evaluateHandStrength(players[i].hand, trump);
        players[i].bid = estimateBid(strength);
    }

    // Симуляция розыгрыша взяток
    let leader = 0;
    for (let t = 0; t < numCards; t++) {
        const trick: { card: Card; playerIndex: number }[] = [];
        for (let p = 0; p < 4; p++) {
            const idx = (leader + p) % 4;
            const card = players[idx].hand.pop()!;
            trick.push({card, playerIndex: idx});
        }
        const winner = compareCards(trick, trump);
        players[winner].tricksWon += 1;
        leader = winner;
    }

    // Подсчет очков
    scoreHand(players);

    return {
        players: players.map(p => ({
            hand: p.hand,
            tricksWon: p.tricksWon,
            bid: p.bid,
            score: p.score
        })),
        trump
    };
}

export function simulateMany(numCards: number, iterations: number): SimulateManyResponse {
    let totalExact = 0;
    let total = 0;
    const scores = [0, 0, 0, 0];
    const bids = [0, 0, 0, 0];
    const tricksWon = [0, 0, 0, 0];

    for (let i = 0; i < iterations; i++) {
        const result = simulateHand(numCards);
        for (let p = 0; p < 4; p++) {
            if (result.players[p].bid === result.players[p].tricksWon) {
                totalExact++;
            }
            total++;
            scores[p] += result.players[p].score;
            bids[p] += result.players[p].bid;
            tricksWon[p] += result.players[p].tricksWon;
        }
    }

    return {
        numCards,
        iterations,
        exactBidsPercentage: parseFloat((totalExact / total * 100).toFixed(2)),
        averageScores: scores.map(s => parseFloat((s / iterations).toFixed(2))),
        averageBids: bids.map(b => parseFloat((b / iterations).toFixed(2))),
        averageTricksWon: tricksWon.map(t => parseFloat((t / iterations).toFixed(2)))
    };
}
