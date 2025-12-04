import type { Card, CalculateBidResponse } from '~/types/api';

export const useBidCalculation = () => {
    const config = useRuntimeConfig();

    // State
    const hand = ref<Card[]>([
        { rank: 'A', suit: '♠', isJoker: false }
    ]);
    const trump = ref<'♠' | '♥' | '♦' | '♣' | null>(null);
    const result = ref<CalculateBidResponse | null>(null);
    const loading = ref(false);
    const error = ref<string | null>(null);

    // Actions
    const addCard = () => {
        if (hand.value.length < 9) {
            hand.value.push({ rank: 'A', suit: '♠', isJoker: false });
        }
    };

    const removeCard = (index: number) => {
        hand.value.splice(index, 1);
    };

    const handleJokerChange = (card: Card) => {
        if (card.isJoker) {
            card.suit = null;
        }
    };

    const calculate = async () => {
        loading.value = true;
        error.value = null;
        result.value = null;

        try {
            const response = await $fetch<CalculateBidResponse>(`${config.public.apiBase}/calculate/bid`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    hand: hand.value,
                    trump: trump.value
                })
            });

            result.value = response;
        } catch (err: any) {
            error.value = err.message || 'Ошибка при расчете ставки';
            console.error('Ошибка расчета:', err);
        } finally {
            loading.value = false;
        }
    };

    return {
        hand,
        trump,
        result,
        loading,
        error,
        addCard,
        removeCard,
        handleJokerChange,
        calculate
    };
};

