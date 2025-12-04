import type { SimulationParams, SimulationResults } from '~/types/api';

export const useSimulation = () => {
    const { runSimulation: fetchSimulation } = useSimulationApi();

    // State
    const loading = ref(false);
    const error = ref<string | null>(null);
    const results = ref<SimulationResults | null>(null);

    // Default parameters
    const params = ref<SimulationParams>({
        numCards: 3,
        iterations: 1000
    });

    /**
     * Запуск процесса симуляции с обработкой состояния
     */
    const simulate = async () => {
        loading.value = true;
        error.value = null;
        results.value = null;

        try {
            results.value = await fetchSimulation(params.value);
        } catch (e: any) {
            error.value = e.message || 'Произошла ошибка при симуляции';
            console.error('Simulation error:', e);
        } finally {
            loading.value = false;
        }
    };

    return {
        params,
        results,
        loading,
        error,
        simulate
    };
};

