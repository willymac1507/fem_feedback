<script lang="ts" setup>

defineProps({
    plannedRequests: {},
})
</script>

<template>
    <div class="flex flex-col basis-1/3 pr-2.5 gap-4 lg:gap-6">
        <slot/>
    </div>
</template>
