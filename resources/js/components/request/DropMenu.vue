<script lang="ts" setup>
import ArrowDownIcon from "@/components/icons/ArrowDownIcon.vue"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {computed, ref} from "vue";

interface Props {
    items: string[]
}

const props = defineProps<Props>()
const model = defineModel<string>()
const dropOpen = ref(false)
const dropLabel = computed(() => {
    return capitalise(model.value!)
})

function capitalise(word: string): string {
    return word[0].toUpperCase() + word.slice(1);
}
</script>

<template>
    <DropdownMenu v-model:open="dropOpen">
        <DropdownMenuTrigger asChild class="text-tertiary">
            <button
                :class="dropOpen ?
                                'outline outline-secondary' : ''"
                class="flex items-center justify-between bg-light-gray focus:outline focus:outline-secondary rounded-sm body-3 font-normal text-tertiary p-4 md:px-6"
            >
                                    <span class="font-normal">{{
                                            dropLabel
                                        }}</span>
                <ArrowDownIcon class="text-tertiary"/>
            </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
            class="bg-white body-1 text-dark-gray w-63.75">
            <DropdownMenuRadioGroup
                v-model="model"
                class="divide-y divide-solid divide-dark-gray">
                <DropdownMenuRadioItem
                    v-for="item in items"
                    :checked=" model === item"
                    :value="item"
                    class="rounded-none w-full"

                >
                    {{ capitalise(item) }}
                </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
        </DropdownMenuContent>
    </DropdownMenu>
</template>
