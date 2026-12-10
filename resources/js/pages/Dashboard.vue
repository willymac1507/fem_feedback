<script lang="ts" setup>
import {Head} from '@inertiajs/vue3';
import {dashboard} from '@/routes';
import DashboardHeader from "@/components/dashboard/DashboardHeader.vue";

import type {Request} from '@/types/data'
import DashboardContent from "@/components/dashboard/DashboardContent.vue";
import DashboardEmpty from "@/components/dashboard/DashboardEmpty.vue";
import {computed} from "vue";


interface Props {
    data: Request[]
}

defineOptions({
    layout: {
        breadcrumbs: [
            {
                title: 'dashboard',
                href: dashboard(),
            },
        ],
    },
});

const props = defineProps<Props>()

const count = computed(() => {
    return props.data.length
})


</script>

<template>
    <Head title="Dashboard"/>
    <DashboardHeader :count="count"/>
    <DashboardEmpty v-if="data.length === 0"></DashboardEmpty>
    <DashboardContent v-else :data="data"/>
</template>
