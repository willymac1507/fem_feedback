<script lang="ts" setup>
import RoadmapHeader from "@/components/roadmap/RoadmapHeader.vue";
import ContentCard from "@/components/ui/content-card/ContentCard.vue";
import {computed, inject, ref} from "vue";
import {Data} from "@/types/data";
import RequestDetail from "@/components/request/RequestDetail.vue";
import {capitalise} from "@/composables/useInitials"
import {usePage} from "@inertiajs/vue3";

const page = usePage()
const data: Data | undefined = inject('data')
const requests = data!.data
const activeTitle = ref<string>(capitalise(data!.status))
const activeColor = computed(() => {
    if (data!.status === 'planned') {
        return 'peach'
    } else if (data!.status === 'in-progress') {
        return 'primary'
    } else {
        return 'lightBlue'
    }
})

const plannedRequests = computed(() => {
    return requests.filter(request => request.status === 'planned')
})

const activeRequests = computed(() => {
    return requests.filter(request => request.status === 'in-progress')
})

const liveRequests = computed(() => {
    return requests.filter(request => request.status === 'live')
})

function getColor(color: string): string {
    const colors: Record<string, string> = {
        primary: 'primary',
        peach: 'peach',
        lightBlue: 'light-blue',
    }

    return 'bg-' + colors[color]
}

function getDescription(status: string): string {
    const description: Record<string, string> = {
        Planned: 'Ideas prioritised for research',
        'In-Progress': 'Features currently being developed',
        Live: 'Released features'
    }

    return description[status]
}


</script>

<template>
    <RoadmapHeader/>
    <div class="flex flex-col gap-4 w-full px-4">
        <div class="flex flex-col gap-2 items-start">
            <h3 class="heading-3">{{ activeTitle }} ({{ requests.length }})</h3>
            <div class="body-3 font-normal">{{
                    getDescription(activeTitle)
                }}
            </div>
        </div>
        <ContentCard v-for="request in requests"
                     class="relative rounded-t-0">
            <div :class="getColor(activeColor)"
                 class="absolute inset-0 w-full h-1.5 rounded-t-lg"></div>
            <div class="flex justify-start gap-3 items-center">
                <div :class="getColor(activeColor)"
                     class="size-2 rounded-full"/>
                <div class="body-3 font-normal">{{ activeTitle }}</div>
            </div>
            <RequestDetail :request="request"/>
        </ContentCard>

    </div>

</template>

<style scoped>

</style>
