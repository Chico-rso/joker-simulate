<template>
    <form @submit.prevent="emit('simulate')" class="space-y-6">
        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <!-- Количество карт -->
            <div>
                <label for="numCards" class="block text-sm font-medium text-gray-700">
                    Количество карт на игрока
                </label>
                <select
                    id="numCards"
                    v-model="numCards"
                    class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                >
                    <option v-for="n in [1, 3, 5, 8, 9]" :key="n" :value="n">
                        {{ n }} карт{{ n === 1 ? 'а' : n < 5 ? 'ы' : '' }}
                    </option>
                </select>
                <p class="mt-1 text-sm text-gray-500">
                    Выберите количество карт для раздачи (1-9)
                </p>
            </div>

            <!-- Количество итераций -->
            <div>
                <label for="iterations" class="block text-sm font-medium text-gray-700">
                    Количество симуляций
                </label>
                <input
                    id="iterations"
                    v-model="iterations"
                    type="number"
                    min="1"
                    max="10000"
                    step="100"
                    class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                />
                <p class="mt-1 text-sm text-gray-500">
                    От 1 до 10,000 симуляций
                </p>
            </div>
        </div>

        <!-- Кнопка запуска -->
        <div class="flex justify-end">
            <button
                type="submit"
                :disabled="loading"
                class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <UiSpinner v-if="loading" class="mr-3 -ml-1 text-white" />
                {{ loading ? 'Запуск симуляции...' : 'Запустить симуляцию' }}
            </button>
        </div>
    </form>
</template>

<script setup lang="ts">
import UiSpinner from '~/components/ui/UiSpinner.vue';

// Используем defineModel для двустороннего связывания (Vue 3.4+)
const numCards = defineModel<number>('numCards', { required: true });
const iterations = defineModel<number>('iterations', { required: true });

defineProps<{
    loading: boolean
}>();

const emit = defineEmits<{
    (e: 'simulate'): void
}>();
</script>
