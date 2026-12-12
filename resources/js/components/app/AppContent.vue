<script lang="ts" setup>
import {computed} from 'vue';
import {SidebarInset} from '@/components/ui/sidebar';
import type {AppVariant} from '@/types';

type Props = {
    variant?: AppVariant;
    class?: string;
};

const props = withDefaults(defineProps<Props>(), {
    variant: 'sidebar',
});
const className = computed(() => props.class);
</script>

<template>
    <SidebarInset v-if="props.variant === 'sidebar'" :class="className">
        <slot/>
    </SidebarInset>
    <main v-else
          :class="className"
          class="mx-auto flex min-h-0 overflow-hidden w-full max-w-7xl flex-1 flex-col gap-4 lg:gap-6"
    >
        <slot/>
    </main>
</template>
