<script lang="ts" setup>

import ViewRequest from "@/components/request/ViewRequest.vue";
import {Request} from "@/types/data"

interface Props {
    selectedRequest: Request
}

defineProps<Props>()

</script>

<template>
    <ViewRequest :selected-request="selectedRequest"/>
</template>

<style scoped>

</style>
