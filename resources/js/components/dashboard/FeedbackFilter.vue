<script lang="ts" setup>

import NavCard from "../nav/NavCard.vue";
import InteractiveButton1
    from "../ui/interactive-button-1/InteractiveButton1.vue";
import {useFilterStore} from '@/stores/filter'

import {router, usePage} from "@inertiajs/vue3"

const emit = defineEmits(['closeSheet'])

const page = usePage()
const currentUrl = page.url

const filterItems = [
    'All',
    'UI',
    'UX',
    'Enhancement',
    'Bug',
    'Feature',
];
const store = useFilterStore()

function changeFilter(item: string) {
    emit('closeSheet')
    store.activeFilter = item
    router.get(currentUrl, {'filter': item.toLowerCase()}, {
        preserveScroll: true,
        preserveState: true
    })
}

</script>

<template>
    <NavCard>
        <InteractiveButton1 v-for="item in
        filterItems" :key="item"
                            :active="item === store.activeFilter"
                            @changeFilter="changeFilter(item)">
            {{ item }}
        </InteractiveButton1>
    </NavCard>
</template>

