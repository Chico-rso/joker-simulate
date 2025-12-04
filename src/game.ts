import {Card, PlayerState, Suit} from "./types";
import {rankValue} from "./deck";

export function compareCards(
    cards: { card: Card; playerIndex: number }[],
    trump: Suit | null
): number {
    const jokers = cards.filter(c => c.card.isJoker);
    if (jokers.length > 0) {
        return jokers[jokers.length - 1].playerIndex;
    }

    const trumpCards = cards.filter(c => c.card.suit === trump);
    if (trump !== null && trumpCards.length > 0) {
        trumpCards.sort((a, b) => rankValue(b.card.rank) - rankValue(a.card.rank));
        return trumpCards[0].playerIndex;
    }

    const leadSuit = cards[0].card.suit;
    const sameSuit = cards.filter(c => c.card.suit === leadSuit);
    sameSuit.sort((a, b) => rankValue(b.card.rank) - rankValue(a.card.rank));
    return sameSuit[0].playerIndex;
}

export function scoreHand(players: PlayerState[]): void {
    for (const p of players) {
        const b = p.bid;
        const t = p.tricksWon;
        if (b === t) {
            p.score += 50 * b + 50;
        } else {
            p.score += 10 * t;
        }
    }
}
