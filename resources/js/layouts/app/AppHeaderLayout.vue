<script lang="ts" setup>
import AppContent from '@/components/app/AppContent.vue';
import AppHeader from '@/components/app/AppHeader.vue';
import AppShell from '@/components/app/AppShell.vue';
import {Toaster} from '@/components/ui/sonner';
import type {BreadcrumbItem} from '@/types';
import {router} from "@inertiajs/vue3";
import {toast} from "vue-sonner";
import {onUnmounted} from "vue";

type Props = {
    breadcrumbs?: BreadcrumbItem[];
    roadmap?: boolean
    showHeader: boolean
    dashBoard?: boolean
};

onUnmounted(
    router.on("flash", (event) => {
        if (event.detail.flash.message) {
            toast(event.detail.flash.message);
        }
    })
)

withDefaults(defineProps<Props>(), {
    breadcrumbs: () => [],
});
</script>

<template>
    <AppShell variant="header">
        <AppHeader v-if="showHeader" :breadcrumbs="breadcrumbs"/>
        <div v-if="dashBoard"></div>
        <AppContent variant="header">
            <slot/>
        </AppContent>
        <Toaster/>
    </AppShell>
</template>
