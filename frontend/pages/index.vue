<template>
    <div class="space-y-8">
        <!-- Header -->
        <div class="text-center">
            <h2 class="text-3xl font-bold text-gray-900 sm:text-4xl">
                Симулятор игры Joker
            </h2>
            <p class="mt-4 text-lg text-gray-600">
                Анализируйте стратегии ставок и розыгрыша взяток в карточной игре Joker
            </p>
        </div>

        <!-- Bid Calculator Component -->
        <BidCalculator />

        <!-- Simulation Parameters Form -->
        <div class="bg-white shadow rounded-lg p-6">
            <h3 class="text-lg font-medium text-gray-900 mb-4">
                Параметры симуляции
            </h3>

            <SimulationForm
                v-model:num-cards="params.numCards"
                v-model:iterations="params.iterations"
                :loading="loading"
                @simulate="simulate"
            />
        </div>

        <!-- Loading State -->
        <div v-if="loading" class="text-center py-12">
            <div class="inline-flex items-center px-4 py-2 font-semibold leading-6 text-sm shadow rounded-md text-blue-500 bg-blue-100">
                <UiSpinner class="mr-3 -ml-1 text-blue-500" />
                Выполняется симуляция...
            </div>
        </div>

        <!-- Error State -->
        <UiAlert
            v-else-if="error"
            type="error"
            title="Ошибка выполнения симуляции"
        >
            {{ error }}
        </UiAlert>

        <!-- Results -->
        <div v-else-if="results" class="space-y-6">
            <!-- Stats Summary -->
            <div class="bg-white shadow rounded-lg p-6">
                <h3 class="text-lg font-medium text-gray-900 mb-4">
                    Результаты симуляции
                </h3>

                <SimulationStats
                    :results="results"
                    :num-cards="params.numCards"
                />
            </div>

            <!-- Charts Visualization -->
            <div class="bg-white shadow rounded-lg p-6">
                <h3 class="text-lg font-medium text-gray-900 mb-4">
                    Визуализация результатов
                </h3>

                <SimulationCharts :results="results" />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import UiAlert from '~/components/ui/UiAlert.vue';
import UiSpinner from '~/components/ui/UiSpinner.vue';

// Вся логика состояния вынесена в composable
const {
    params,
    results,
    loading,
    error,
    simulate
} = useSimulation();
</script>
