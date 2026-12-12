<script lang="ts" setup>
import AppLayout from '@/layouts/app/AppHeaderLayout.vue';
import type {BreadcrumbItem} from '@/types';

const {breadcrumbs = []} = defineProps<{
    breadcrumbs?: BreadcrumbItem[];
}>();
</script>

<template>
    <AppLayout :breadcrumbs="breadcrumbs" :dashBoard="false"
               :showHeader="false">
        <slot/>
    </AppLayout>
</template>

