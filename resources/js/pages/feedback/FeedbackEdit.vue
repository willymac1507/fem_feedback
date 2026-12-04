<script lang="ts" setup>
import {Request} from "@/types/data"
import EditRequest from "@/components/request/EditRequest.vue";

interface Props {
    selectedRequest: Request
}

defineProps<Props>()
</script>

<template>
    <EditRequest :selected-request="selectedRequest"/>
</template>

<style scoped>

</style>
