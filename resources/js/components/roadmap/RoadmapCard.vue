<script lang="ts" setup>
import ContentCard from "@/components/ui/content-card/ContentCard.vue"
import RoadmapRequestDetail from "@/components/roadmap/RoadmapRequestDetail.vue"
import {capitalise} from "@/composables/useInitials";
import type {Request} from '@/types/data'

interface Props {
    request: Request
    color: string
}

defineProps<Props>()
</script>

<template>
    <ContentCard
        class="relative rounded-t-0 grow-0 shrink-0 px-4">
        <div
            :class="color"
            class="absolute inset-0 w-full h-1.5 rounded-t-lg"></div>
        <div class="flex justify-start gap-3 items-center">
            <div :class="color" class="size-2 rounded-full"/>
            <div class="body-3 font-normal">
                {{ capitalise(request.status) }}
            </div>
        </div>
        <RoadmapRequestDetail :request="request"/>
    </ContentCard>
</template>
