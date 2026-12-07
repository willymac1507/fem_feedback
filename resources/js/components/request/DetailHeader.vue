<script lang="ts" setup>
import ArrowLeftIcon from "@/components/icons/ArrowLeftIcon.vue"
import {router} from "@inertiajs/vue3";

interface Props {
    variant: string
    id?: number
}

const props = defineProps<Props>()

const goBack = () => {
    if (window.history.length > 1) {
        window.history.back()
    } else {
        window.location.href = '/'
    }
}

const editRequest = () => {
    router.get(`/request/${props.id}/edit`)
}


</script>

<template>
    <div class="flex justify-between w-full h-15 shrink-0 pb-4">
        <button
            class="flex justify-start w-1/4 items-center gap-3"
            @click="goBack">
            <ArrowLeftIcon/>
            <span class="body-3 text-dark-gray">Go Back</span>
        </button>
        <button
            v-if="variant==='view'"
            class="body-3 px-4 py-3 rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary-hover hover:text-secondary-foreground-hover"
            @click="editRequest()">
            Edit Feedback
        </button>
    </div>
</template>
