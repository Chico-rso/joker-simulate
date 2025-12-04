<template>
    <div class="space-y-6">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- График средних очков -->
            <div class="bg-white p-6 rounded-lg shadow">
                <h4 class="text-lg font-medium text-gray-900 mb-4">
                    Средние очки игроков
                </h4>
                <div class="h-64">
                    <Bar
                        :data="scoresChartData"
                        :options="commonChartOptions"
                    />
                </div>
            </div>

            <!-- График распределения ставок -->
            <div class="bg-white p-6 rounded-lg shadow">
                <h4 class="text-lg font-medium text-gray-900 mb-4">
                    Распределение ставок
                </h4>
                <div class="h-64">
                    <Doughnut
                        :data="bidsChartData"
                        :options="commonChartOptions"
                    />
                </div>
            </div>
        </div>

        <!-- Таблица детальных результатов -->
        <div class="bg-white shadow overflow-hidden sm:rounded-md">
            <div class="px-4 py-5 sm:px-6">
                <h4 class="text-lg font-medium text-gray-900">
                    Детальные результаты
                </h4>
            </div>
            <div class="overflow-x-auto">
                <table class="min-w-full divide-y divide-gray-200">
                    <thead class="bg-gray-50">
                    <tr>
                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Игрок
                        </th>
                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Средние очки
                        </th>
                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Рейтинг
                        </th>
                    </tr>
                    </thead>
                    <tbody class="bg-white divide-y divide-gray-200">
                    <tr v-for="player in playerStats" :key="player.id">
                        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {{ player.name }}
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {{ player.score.toFixed(2) }}
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                            <span
                                class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                                :class="getRatingClass(player.rank)"
                            >
                              {{ getRatingText(player.rank) }}
                            </span>
                        </td>
                    </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { Bar, Doughnut } from 'vue-chartjs';
import {
    Chart as ChartJS,
    Title,
    Tooltip,
    Legend,
    BarElement,
    CategoryScale,
    LinearScale,
    ArcElement
} from 'chart.js';
import type { SimulationResults } from '~/types/api';

interface Props {
    results: SimulationResults
}

const props = defineProps<Props>();

// Register Chart.js components
ChartJS.register(
    Title,
    Tooltip,
    Legend,
    BarElement,
    CategoryScale,
    LinearScale,
    ArcElement
);

// --- Constants ---
const CHART_COLORS = [
    'rgba(59, 130, 246, 0.8)',
    'rgba(16, 185, 129, 0.8)',
    'rgba(245, 158, 11, 0.8)',
    'rgba(239, 68, 68, 0.8)',
    'rgba(168, 85, 247, 0.8)',
    'rgba(236, 72, 153, 0.8)'
];

const CHART_BORDERS = [
    'rgb(59, 130, 246)',
    'rgb(16, 185, 129)',
    'rgb(245, 158, 11)',
    'rgb(239, 68, 68)',
    'rgb(168, 85, 247)',
    'rgb(236, 72, 153)'
];

const commonChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: { display: false }
    },
    scales: {
        y: { beginAtZero: true }
    }
};

// --- Computed ---

const scoresChartData = computed(() => ({
    labels: props.results.averageScores.map((_, index) => `Игрок ${index + 1}`),
    datasets: [{
        label: 'Средние очки',
        data: props.results.averageScores,
        backgroundColor: CHART_COLORS.slice(0, props.results.averageScores.length),
        borderColor: CHART_BORDERS.slice(0, props.results.averageScores.length),
        borderWidth: 1
    }]
}));

const bidsChartData = computed(() => {
    // NOTE: В реальном проекте данные по ставкам должны приходить с бэкенда
    // Сейчас генерируем для демонстрации, как и было
    const bids = [0, 1, 2, 3, 4, 5];
    const distribution = bids.map(() => Math.random() * 100);

    return {
        labels: bids.map(bid => `${bid} ${bid === 1 ? 'ставка' : bid < 5 ? 'ставки' : 'ставок'}`),
        datasets: [{
            data: distribution,
            backgroundColor: CHART_COLORS,
            borderWidth: 0
        }]
    };
});

/**
 * Вычисляем статистику игроков с правильным ранжированием
 * (учитывает одинаковые очки)
 */
const playerStats = computed(() => {
    const scores = props.results.averageScores.map((score, index) => ({
        id: index,
        name: `Игрок ${index + 1}`,
        score
    }));

    // Сортируем по убыванию очков
    const sorted = [...scores].sort((a, b) => b.score - a.score);

    // Добавляем ранг
    return scores.map(player => {
        const rank = sorted.findIndex(p => p.score === player.score);
        return { ...player, rank };
    });
});

// --- Helpers ---

const getRatingClass = (rank: number) => {
    switch (rank) {
        case 0: return 'bg-green-100 text-green-800';
        case 1: return 'bg-blue-100 text-blue-800';
        case 2: return 'bg-yellow-100 text-yellow-800';
        default: return 'bg-gray-100 text-gray-800';
    }
};

const getRatingText = (rank: number) => {
    switch (rank) {
        case 0: return '1 место';
        case 1: return '2 место';
        case 2: return '3 место';
        default: return `${rank + 1} место`;
    }
};
</script>
