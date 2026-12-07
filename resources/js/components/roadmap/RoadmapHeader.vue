<script lang="ts" setup>

import ArrowLeftIcon from "@/components/icons/ArrowLeftIcon.vue";
import PlusIcon from "@/components/icons/PlusIcon.vue";
import {router} from "@inertiajs/vue3";
import RoadmapNav from "@/components/roadmap/RoadmapNav.vue";

const goBack = () => {
    if (window.history.length > 1) {
        window.history.back()
    } else {
        window.location.href = '/'
    }
}

function addFeedback(): void {
    router.get('/request/create')
}
</script>

<template>
    <div class="flex flex-col justify-start">
        <div
            class="w-full h-25 bg-tertiary text-white flex justify-between items-center p-6">
            <div class="flex flex-col justify-around gap-1">
                <a class="flex justify-start gap-2 items-center" href="#"
                   @click.prevent="goBack">
                    <ArrowLeftIcon class="text-white"/>
                    <div class="body-3 font-bold">Go Back</div>
                </a>
                <h3>Roadmap</h3>
            </div>
            <button
                class="btn-primary body-3 font-bold flex items-center justify-around gap-1 p-3"
                @click="addFeedback"
            >
                <PlusIcon class="text-white"/>
                <span>Add Feedback</span>
            </button>
        </div>
        <RoadmapNav/>
    </div>
</template>

<style scoped>

</style>
