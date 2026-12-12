<script lang="ts" setup>
import {inject, ref} from "vue";
import RoadmapNavItem from "./RoadmapNavItem.vue";
import type {Counts, Data} from "@/types/data";
import {useStatusStore} from "@/stores/status";

const emit = defineEmits<{
    changedTab: [tab: string, color: string];
}>()

const store = useStatusStore()

const data: Data | undefined = inject('data')
const counts: Counts = data!.counts
const activeTab = ref(store.activeStatus)
const navItems = [
    {
        tab: 'planned',
        title: 'Planned',
        count: counts.planned,
        color: 'peach',
        url: '/roadmap?status=planned',
    },
    {
        tab: 'in-progress',
        title: 'In-Progress',
        count: counts.inProgress,
        color: 'primary',
        url: '/roadmap?status=in-progress',
    },
    {
        tab: 'live',
        title: 'Live',
        count: counts.live,
        color: 'lightBlue',
        url: '/roadmap?status=live',
    }
]

function changeTab(tab: string) {
    store.activeStatus = activeTab.value = tab
}

</script>

<template>
    <!--    Mobile Nav-->
    <div class="w-full flex body-3 font-bold bg-transparent md:hidden">
        <RoadmapNavItem v-for="item in navItems"
                        :active="activeTab === item.tab"
                        :color="item.color"
        >
            <button class="btn" @click="changeTab(item.tab)">
                {{ item.title }} ({{ item.count }})
            </button>
        </RoadmapNavItem>
    </div>
    <!--    Tablet Nav-->
    <div class="hidden w-full pt-8 pb-6 lg:pb-2 md:flex lg:gap-7.5">
        <div class="basis-1/3 flex flex-col text-left heading-4">
            <h4>Planned ({{ counts.planned }})</h4>
            <div class="font-normal">Ideas prioritized for research</div>
        </div>
        <div class="basis-1/3 flex flex-col text-left heading-4">
            <h4>In-Progress ({{ counts.inProgress }})</h4>
            <div class="font-normal">Currently being developed</div>
        </div>
        <div class="basis-1/3 flex flex-col text-left heading-4">
            <h4>Live ({{ counts.live }})</h4>
            <div class="font-normal">Released features</div>
        </div>
    </div>
</template>

