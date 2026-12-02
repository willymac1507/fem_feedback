<script lang="ts" setup>

import RequestExpanded from "@/components/RequestExpanded.vue";
import {Request} from "@/types/data"

interface Props {
    selectedRequest: Request
}

defineProps<Props>()

</script>

<template>
    <RequestExpanded :selected-request="selectedRequest"/>
</template>

<style scoped>

</style>
