<script lang="ts" setup>

import ArrowLeftIcon from "@/components/icons/ArrowLeftIcon.vue";
import PlusIcon from "@/components/icons/PlusIcon.vue";
import {router} from "@inertiajs/vue3";
import RoadmapNav from "@/components/roadmap/RoadmapNav.vue";

const goBack = () => {
    router.get('/dashboard')
}

function addFeedback(): void {
    router.get('/request/create')
}
</script>

<template>
    <div class="md:pt-14 md:px-9.75 lg:pt-0 lg:px-0">
        <div class="flex flex-col justify-start">
            <div
                class="w-full h-25 bg-tertiary text-white flex justify-between items-center p-6 md:rounded-lg">
                <div class="flex flex-col justify-around gap-1">
                    <a class="flex justify-start gap-2 items-center" href="#"
                       @click.prevent="goBack">
                        <ArrowLeftIcon class="text-white"/>
                        <div class="body-3 font-bold">Go Back</div>
                    </a>
                    <h3 class="heading-3">Roadmap</h3>
                </div>
                <button
                    class="btn-primary body-3 font-bold flex items-center justify-around gap-1 p-3 md:px-6"
                    @click="addFeedback"
                >
                    <PlusIcon class="text-white"/>
                    <span>Add Feedback</span>
                </button>
            </div>
            <RoadmapNav/>
        </div>
    </div>
</template>

<style scoped>

</style>
