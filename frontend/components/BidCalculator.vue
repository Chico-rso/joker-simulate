<template>
    <div class="bg-white shadow rounded-lg p-6">
        <h3 class="text-lg font-medium text-gray-900 mb-4">
            Калькулятор ставок
        </h3>

        <div class="space-y-6">
            <!-- Выбор козыря -->
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                    Козырь
                </label>
                <select
                    v-model="trump"
                    class="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                >
                    <option :value="null">Без козыря</option>
                    <option value="♠">♠ Пики</option>
                    <option value="♥">♥ Червы</option>
                    <option value="♦">♦ Бубны</option>
                    <option value="♣">♣ Трефы</option>
                </select>
            </div>

            <!-- Выбор карт -->
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                    Ваша рука
                </label>
                <div class="grid grid-cols-2 gap-4 sm:grid-cols-3">
                    <div v-for="(card, index) in hand" :key="index" class="relative">
                        <select
                            v-model="card.rank"
                            class="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm mb-2"
                        >
                            <option v-for="rank in CARD_RANKS" :key="rank" :value="rank">{{ rank }}</option>
                        </select>
                        <div class="flex gap-2">
                            <select
                                v-if="!card.isJoker"
                                v-model="card.suit"
                                class="flex-1 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                            >
                                <option value="♠">♠</option>
                                <option value="♥">♥</option>
                                <option value="♦">♦</option>
                                <option value="♣">♣</option>
                            </select>
                            <label class="flex items-center">
                                <input
                                    type="checkbox"
                                    v-model="card.isJoker"
                                    @change="handleJokerChange(card)"
                                    class="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                />
                                <span class="ml-2 text-sm text-gray-700">Джокер</span>
                            </label>
                        </div>
                        <button
                            v-if="hand.length > 1"
                            @click="removeCard(index)"
                            class="mt-2 text-xs text-red-600 hover:text-red-800"
                        >
                            Удалить
                        </button>
                    </div>
                </div>
                <button
                    v-if="hand.length < 9"
                    @click="addCard"
                    class="mt-4 text-sm text-blue-600 hover:text-blue-800"
                >
                    + Добавить карту
                </button>
            </div>

            <!-- Кнопка расчета -->
            <div>
                <button
                    @click="calculate"
                    :disabled="loading || hand.length === 0"
                    class="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <UiSpinner v-if="loading" class="mr-3 -ml-1 text-white" />
                    {{ loading ? 'Расчет...' : 'Рассчитать ставку' }}
                </button>
            </div>

            <!-- Результаты -->
            <div v-if="result" class="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 class="text-md font-medium text-gray-900 mb-3">
                    Рекомендация
                </h4>
                <div class="space-y-2">
                    <div class="flex justify-between">
                        <span class="text-sm text-gray-600">Сила руки:</span>
                        <span class="text-sm font-medium text-gray-900">{{ result.strength }}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-sm text-gray-600">Рекомендуемая ставка:</span>
                        <span class="text-lg font-bold text-blue-600">{{ result.recommendedBid }} взяток</span>
                    </div>
                </div>

                <!-- Детали оценки (можно вынести в отдельный компонент при желании, но пока оставим здесь для простоты) -->
                <div class="mt-4 pt-4 border-t border-blue-200">
                    <h5 class="text-sm font-medium text-gray-700 mb-2">Детали оценки:</h5>
                    <dl class="grid grid-cols-2 gap-2 text-sm">
                        <template v-for="(value, key) in result.breakdown" :key="key">
                             <div v-if="value > 0">
                                <dt class="text-gray-600">{{ getBreakdownLabel(key) }}:</dt>
                                <dd class="font-medium text-gray-900">
                                    {{ value }} × {{ getBreakdownMultiplier(key) }} = {{ (value * getBreakdownMultiplier(key)).toFixed(1).replace(/\.0$/, '') }}
                                </dd>
                            </div>
                        </template>
                    </dl>
                </div>
            </div>

            <!-- Ошибка -->
            <UiAlert v-if="error" type="error" class="mt-4">
                {{ error }}
            </UiAlert>
        </div>
    </div>
</template>

<script setup lang="ts">
import UiSpinner from '~/components/ui/UiSpinner.vue';
import UiAlert from '~/components/ui/UiAlert.vue';

const {
    hand,
    trump,
    result,
    loading,
    error,
    addCard,
    removeCard,
    handleJokerChange,
    calculate
} = useBidCalculation();

const CARD_RANKS = ['6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

// Хелперы для отображения (можно тоже вынести, если логика усложнится)
const getBreakdownLabel = (key: string) => {
    const labels: Record<string, string> = {
        jokers: 'Джокеры',
        trumpHigh: 'Козырь старшие',
        trumpLow: 'Козырь младшие',
        nonTrumpHigh: 'Некозырь старшие',
        nonTrumpLow: 'Некозырь младшие'
    };
    return labels[key] || key;
};

const getBreakdownMultiplier = (key: string) => {
    const multipliers: Record<string, number> = {
        jokers: 3,
        trumpHigh: 2,
        trumpLow: 1,
        nonTrumpHigh: 1,
        nonTrumpLow: 0.5
    };
    // @ts-ignore - динамический ключ
    return multipliers[key] || 0;
};
</script>
