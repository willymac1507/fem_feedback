<script lang="ts" setup>


import {ref} from "vue";
import RoadmapDetail from "./RoadmapNavItem.vue";

const activeTab = ref(0)

const navItems = [
    {
        tab: 0,
        title: 'Planned',
        count: 2,
        color: 'peach'
    },
    {
        tab: 1,
        title: 'In-Progress',
        count: 3,
        color: 'primary'
    },
    {
        tab: 2,
        title: 'Live',
        count: 1,
        color: 'lightBlue'
    }
]

function changeTab(tab: number): void {
    activeTab.value = tab
}
</script>

<template>
    <div class="w-full flex body-3 font-bold bg-transparent">
        <RoadmapDetail v-for="item in navItems"
                       :active="activeTab === item.tab"
                       :color="item.color"
                       @click="changeTab(item.tab)">
            {{ item.title }} ({{ item.count }})
        </RoadmapDetail>
    </div>
</template>

