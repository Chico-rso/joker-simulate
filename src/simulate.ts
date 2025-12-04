import {createDeck, shuffle} from "./deck";
import {PlayerState, Card} from "./types";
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

function simulateHand(numCards: number): PlayerState[] {
    const deck = shuffle(createDeck());
    const players: PlayerState[] = Array(4)
        .fill(0)
        .map(() => ({hand: [], tricksWon: 0, bid: 0, score: 0}));

    for (let i = 0; i < 4; i++) {
        players[i].hand = deck.slice(i * numCards, (i + 1) * numCards);
    }

    const trumpCard = deck[4 * numCards];
    const trump = trumpCard && !trumpCard.isJoker ? trumpCard.suit : null;

    for (let i = 0; i < 4; i++) {
        const strength = evaluateHandStrength(players[i].hand, trump);
        players[i].bid = estimateBid(strength);
    }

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

    scoreHand(players);
    return players;
}

export function simulateRounds(numCards: number, iterations: number) {
    let totalExact = 0;
    let total = 0;
    const scores = [0, 0, 0, 0];

    for (let i = 0; i < iterations; i++) {
        const players = simulateHand(numCards);
        for (let p = 0; p < 4; p++) {
            if (players[p].bid === players[p].tricksWon) totalExact++;
            total++;
            scores[p] += players[p].score;
        }
    }

    console.log(`Карты: ${numCards}, % точных ставок: ${(totalExact / total * 100).toFixed(2)}%`);
    console.log(`Средний счёт:`, scores.map(s => (s / iterations).toFixed(2)));
}

const rounds = [1, 3, 5, 8, 9];
for (const r of rounds) {
    simulateRounds(r, 2000);
}
