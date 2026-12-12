<script lang="ts" setup>
import PlusIcon from "@/components/icons/PlusIcon.vue"
import SortOptions from "./SortOptions.vue";
import {router} from "@inertiajs/vue3";
import SuggestionsIcon from "@/components/icons/SuggestionsIcon.vue";

interface Props {
    count: number
}

const props = defineProps<Props>();

function addFeedback() {
    router.get('/request/create')
}
</script>

<template>

    <div class="md:px-10 lg:px-7.5">
        <div
            class="body-3 w-full h-14 md:h-18 md:rounded-lg shrink-0 bg-dark-blue py-2 md:py-3.5 px-6 md:px-4 flex flex-row gap-2 md:gap-6 justify-between items-center">
            <div class="hidden md:flex gap-3 items-center pb-1">
                <SuggestionsIcon/>
                <div class="heading-3 text-white">
                    {{ count }} Suggestions
                </div>

            </div>
            <div class="text-white">
                <span class="font-normal">Sort by : </span>
            </div>
            <SortOptions/>
            <button
                class="gap-1 bg-primary hover:bg-primary-hover h-full w-33.5 rounded-lg text-white flex flex-row justify-center items-center"
                @click="addFeedback">
                <PlusIcon class=""/>
                <span class="font-bold">Add Feedback</span>
            </button>

        </div>
    </div>
</template>
