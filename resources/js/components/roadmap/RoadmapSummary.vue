<script lang="ts" setup>

import NavCard from "@/components/nav/NavCard.vue";
import BulletIcon from "@/components/icons/BulletIcon.vue";
import {router} from "@inertiajs/vue3";
import {computed, onMounted} from "vue";
import type {Counts} from '@/types/data'
import {isMobile} from '@/composables/useMedia'

interface Props {
    counts: Counts
}

const props = defineProps<Props>();
const plannedCount = computed(() => {
    return props.counts.planned
});
const progressCount = computed(() => {
    return props.counts.inProgress
});
const liveCount = computed(() => {
    return props.counts.live
});


const roadmapItems = [
    {status: 'Planned', count: plannedCount.value, color: 'bg-peach'},
    {
        status: 'In Progress', count: progressCount.value, color:
            'bg-primary'
    },
    {status: 'Live', count: liveCount.value, color: 'bg-light-blue'},
]


onMounted(async () => {
    router.get('/roadmap/count', {}, {
        preserveScroll: true,
        preserveState: true,
    })
})

function viewRoadmap(): void {
    router.get('/roadmap', {'isMobile': isMobile.value})
}
</script>

<template>
    <NavCard>
        <div class="flex flex-col justify-between h-full w-full">
            <div class="flex justify-between w-full mb-8 md:mb-6">
                <h3 class="heading-3">Roadmap</h3>
                <button class="text-secondary underline cursor-pointer body-3"
                        @click="viewRoadmap">
                    View
                </button>
            </div>
            <div class="flex flex-col w-full gap-2">
                <div v-for="(item, index) in roadmapItems" :key="index"
                     class="flex justify-between items-center w-full gap-4">
                    <BulletIcon :color="item.color"/>
                    <p class="body-1">{{ item.status }}</p>
                    <h3 class="ml-auto lg:font-bold">{{ item.count }}</h3>
                </div>
            </div>
        </div>

    </NavCard>
</template>

<style scoped>

</style>
