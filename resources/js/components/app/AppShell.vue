<script lang="ts" setup>
import {usePage} from '@inertiajs/vue3';
import {SidebarProvider} from '@/components/ui/sidebar';
import type {AppVariant} from '@/types';

type Props = {
    variant?: AppVariant;
};

withDefaults(defineProps<Props>(), {
    variant: 'sidebar',
});

const isOpen = usePage().props.sidebarOpen;
</script>

<template>
    <div v-if="variant === 'header'"
         class="flex h-screen w-full flex-col lg:flex-row overflow-hidden lg:px-41.25 lg:py-20">
        <slot/>
    </div>
    <SidebarProvider v-else :default-open="isOpen">
        <slot/>
    </SidebarProvider>
</template>
