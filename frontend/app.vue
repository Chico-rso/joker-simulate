<template>
    <div class="min-h-screen bg-gray-50">
        <header class="bg-white shadow-sm border-b">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between items-center py-6">
                    <div class="flex items-center">
                        <h1 class="text-2xl font-bold text-gray-900">
                            🃏 Joker Simulator
                        </h1>
                    </div>
                    <nav class="flex space-x-8">
                        <NuxtLink
                            to="/"
                            class="text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                            active-class="text-blue-600 bg-blue-50"
                        >
                            Симуляция
                        </NuxtLink>
                    </nav>
                </div>
            </div>
        </header>

        <main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
            <div class="px-4 py-6 sm:px-0">
                <NuxtPage/>
            </div>
        </main>
    </div>
</template>

<script setup lang="ts">
// SEO
useHead({
    title: 'Joker Simulator',
    meta: [
        {name: 'description', content: 'Симулятор игры Joker с анализом стратегий'}
    ]
})
</script>
