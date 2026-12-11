<script lang="ts" setup>
import RoadmapHeader from "@/components/roadmap/RoadmapHeader.vue";
import ContentCard from "@/components/ui/content-card/ContentCard.vue";
import {computed, inject} from "vue";
import {Data} from "@/types/data";
import RequestDetail from "@/components/request/RequestDetail.vue";
import {capitalise} from "@/composables/useInitials"
import RoadmapCard from "@/components/roadmap/RoadmapCard.vue";
import {useStatusStore} from "@/stores/status";

const store = useStatusStore()
const data: Data | undefined = inject('data')
const requests = data!.data
const activeTitle = computed(() => {
    return capitalise(store.activeStatus)
})
const activeColor = computed(() => {
    if (store.activeStatus === 'planned') {
        return 'peach'
    } else if (store.activeStatus === 'in-progress') {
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

const mobileRequests = computed(() => {
    return requests.filter(request => request.status === store.activeStatus)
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
    <!--    Mobile Roadmap-->
    <div class="flex flex-col gap-4 w-full px-4 md:hidden overflow-x-auto">
        <div class="flex flex-col gap-2 items-start">
            <h3 class="heading-3">{{ activeTitle }} ({{
                    mobileRequests.length
                }})</h3>
            <div class="body-3 font-normal">{{
                    getDescription(activeTitle)
                }}
            </div>
        </div>
        <ContentCard v-for="request in mobileRequests"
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
    <!--    Tablet Roadmap-->
    <div
        class="hidden w-full md:flex px-9.75 overflow-x-auto">
        <div class="flex flex-col basis-1/3 pr-2.5 gap-4">
            <RoadmapCard v-for="request in plannedRequests" :key="request.id"
                         :color="'bg-peach'"
                         :request="request"
            />
        </div>
        <div class="flex flex-col basis-1/3 pr-2.5 gap-4">
            <RoadmapCard v-for="request in activeRequests"
                         :key="request.id" :color="'bg-primary'"
                         :request="request"/>
        </div>
        <div class="flex flex-col basis-1/3 pr-2.5 gap-4">
            <RoadmapCard v-for="request in liveRequests"
                         :key="request.id" :color="'bg-light-blue'"
                         :request="request"/>
        </div>
    </div>
</template>

