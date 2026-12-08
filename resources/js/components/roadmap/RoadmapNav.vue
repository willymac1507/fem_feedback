<script lang="ts" setup>
import {inject, ref} from "vue";
import RoadmapNavItem from "./RoadmapNavItem.vue";
import {Link} from "@inertiajs/vue3";
import type {Counts, Data} from "@/types/data";

const emit = defineEmits<{
    changedTab: [tab: string, color: string];
}>()

const data: Data | undefined = inject('data')
const counts: Counts = data!.counts
const activeTab = ref(data!.status)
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

</script>

<template>
    <div class="w-full flex body-3 font-bold bg-transparent">
        <RoadmapNavItem v-for="item in navItems"
                        :active="activeTab === item.tab"
                        :color="item.color"
        >
            <Link :href="item.url">
                {{ item.title }} ({{ item.count }})
            </Link>
        </RoadmapNavItem>
    </div>
</template>

