import {Card, Rank, Suit} from "./types";

export function createDeck(): Card[] {
    const ranks: Rank[] = ["6", "7", "8", "9", "10", "J", "Q", "K", "A"];
    const suits: Suit[] = ["♠", "♥", "♦", "♣"];
    const deck: Card[] = [];

    for (const s of suits) {
        for (const r of ranks) {
            deck.push({rank: r, suit: s, isJoker: false});
        }
    }

    deck.push({rank: "A", suit: null, isJoker: true});
    deck.push({rank: "A", suit: null, isJoker: true});

    return deck;
}

export function shuffle<T>(arr: T[]): T[] {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

export function rankValue(rank: Rank): number {
    const order: Rank[] = ["6", "7", "8", "9", "10", "J", "Q", "K", "A"];
    return order.indexOf(rank);
}
