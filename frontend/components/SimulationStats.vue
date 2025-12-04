<template>
    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <!-- Процент точных ставок -->
        <div class="bg-white overflow-hidden shadow rounded-lg">
            <div class="p-5">
                <div class="flex items-center">
                    <div class="flex-shrink-0">
                        <svg class="h-6 w-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                    </div>
                    <div class="ml-5 w-0 flex-1">
                        <dl>
                            <dt class="text-sm font-medium text-gray-500 truncate">
                                Точные ставки
                            </dt>
                            <dd class="text-lg font-medium text-gray-900">
                                {{ results.exactBidsPercentage.toFixed(1) }}%
                            </dd>
                        </dl>
                    </div>
                </div>
            </div>
        </div>

        <!-- Средние очки игроков -->
        <div v-for="(score, index) in results.averageScores" :key="index"
             class="bg-white overflow-hidden shadow rounded-lg">
            <div class="p-5">
                <div class="flex items-center">
                    <div class="flex-shrink-0">
                        <div class="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center">
                            <span class="text-white text-sm font-medium">{{ index + 1 }}</span>
                        </div>
                    </div>
                    <div class="ml-5 w-0 flex-1">
                        <dl>
                            <dt class="text-sm font-medium text-gray-500 truncate">
                                Игрок {{ index + 1 }}
                            </dt>
                            <dd class="text-lg font-medium text-gray-900">
                                {{ score.toFixed(1) }} очков
                            </dd>
                        </dl>
                    </div>
                </div>
                <div class="mt-4 pt-4 border-t border-gray-200">
                    <dl class="grid grid-cols-2 gap-3">
                        <div>
                            <dt class="text-xs text-gray-500">Средняя ставка</dt>
                            <dd class="text-sm font-medium text-gray-900">
                                {{ results.averageBids[index].toFixed(2) }}
                            </dd>
                        </div>
                        <div>
                            <dt class="text-xs text-gray-500">Средние взятки</dt>
                            <dd class="text-sm font-medium text-gray-900">
                                {{ results.averageTricksWon[index].toFixed(2) }}
                            </dd>
                        </div>
                    </dl>
                    <div v-if="Math.abs(results.averageBids[index] - results.averageTricksWon[index]) < 0.1"
                         class="mt-2 flex items-center text-xs text-green-600">
                        <svg class="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                  d="M5 13l4 4L19 7"></path>
                        </svg>
                        Точная ставка
                    </div>
                </div>
            </div>
        </div>

        <!-- Детальная информация -->
        <div class="bg-gray-50 rounded-lg p-4 col-span-full">
            <h4 class="text-sm font-medium text-gray-900 mb-2">
                Детали симуляции
            </h4>
            <dl class="grid grid-cols-2 gap-4">
                <div>
                    <dt class="text-sm text-gray-500">Количество карт</dt>
                    <dd class="text-sm font-medium text-gray-900">{{ numCards }}</dd>
                </div>
                <div>
                    <dt class="text-sm text-gray-500">Количество симуляций</dt>
                    <dd class="text-sm font-medium text-gray-900">{{ results.iterations.toLocaleString() }}</dd>
                </div>
            </dl>
        </div>
    </div>
</template>

<script setup lang="ts">
import type {SimulationResults} from '~/types/api'

interface Props {
    results: SimulationResults
    numCards: number
}

defineProps<Props>()
</script>
