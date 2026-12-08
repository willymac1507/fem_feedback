<script lang="ts" setup>

import type {Data} from "@/types/data"
import {provide} from "vue";
import RoadmapHome from "@/components/roadmap/RoadmapHome.vue";


interface Props {
    data: Data,
}

const props = defineProps<Props>();
provide('data', props.data)
</script>

<template>
    <RoadmapHome/>
</template>

<style scoped>

</style>
