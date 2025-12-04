import type {SimulationParams, SimulationResults, ApiError} from '~/types/api';

export const useSimulationApi = () => {
    const config = useRuntimeConfig();

    /**
     * Запускает симуляцию игры
     */
    const runSimulation = async (params: SimulationParams): Promise<SimulationResults> => {
        try {
            return await $fetch<SimulationResults>(`${config.public.apiBase}/simulate/many`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(params)
            });
        } catch (error: any) {
            if (error.response?._data) {
                const apiError = error.response._data as ApiError;
                throw new Error(apiError.message || 'Ошибка API сервера');
            }
            throw new Error(error.message ? `Ошибка подключения: ${error.message}` : 'Неизвестная ошибка');
        }
    };

    return {
        runSimulation
    };
};
