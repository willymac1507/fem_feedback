<script lang="ts" setup>
import {Head} from '@inertiajs/vue3';
import {dashboard} from '@/routes';
import DashboardHeader from "@/components/DashboardHeader.vue";

import type {Request} from '@/types/data'
import DashboardContent from "@/components/DashboardContent.vue";
import DashboardEmpty from "@/components/DashboardEmpty.vue";


interface Props {
    data: Request[]
}

defineOptions({
    layout: {
        breadcrumbs: [
            {
                title: 'Dashboard',
                href: dashboard(),
            },
        ],
    },
});

const props = defineProps<Props>()


</script>

<template>
    <Head title="Dashboard"/>
    <DashboardHeader/>
    <DashboardEmpty v-if="data.length === 0"></DashboardEmpty>
    <DashboardContent v-else :data="data"/>
</template>
