<template>
    <div
        class="rounded-md p-4 border"
        :class="classes"
        role="alert"
    >
        <div class="flex">
            <div class="flex-shrink-0">
                <slot name="icon">
                    <!-- Дефолтная иконка для ошибки -->
                    <svg v-if="type === 'error'" class="h-5 w-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                </slot>
            </div>
            <div class="ml-3">
                <h3 v-if="title" class="text-sm font-medium" :class="titleColor">
                    {{ title }}
                </h3>
                <div class="mt-2 text-sm" :class="textColor">
                    <slot />
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
interface Props {
    type?: 'error' | 'info' | 'success' | 'warning'
    title?: string
}

const props = withDefaults(defineProps<Props>(), {
    type: 'error',
    title: ''
})

const classes = computed(() => {
    switch (props.type) {
        case 'error': return 'bg-red-50 border-red-200'
        case 'success': return 'bg-green-50 border-green-200'
        case 'warning': return 'bg-yellow-50 border-yellow-200'
        case 'info': return 'bg-blue-50 border-blue-200'
        default: return 'bg-gray-50 border-gray-200'
    }
})

const titleColor = computed(() => {
    switch (props.type) {
        case 'error': return 'text-red-800'
        case 'success': return 'text-green-800'
        case 'warning': return 'text-yellow-800'
        case 'info': return 'text-blue-800'
        default: return 'text-gray-800'
    }
})

const textColor = computed(() => {
    switch (props.type) {
        case 'error': return 'text-red-700'
        case 'success': return 'text-green-700'
        case 'warning': return 'text-yellow-700'
        case 'info': return 'text-blue-700'
        default: return 'text-gray-700'
    }
})
</script>

