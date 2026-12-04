<script lang="ts" setup>
import {Ref, useAttrs} from "vue";

interface Props {
    inputName: string,
    id: string,
    cols?: number,
    rows?: number,
    addClass?: string
    placeholder?: string
    maxlength?: number
    errors?: boolean
    value?: string
}

const model: Ref = defineModel()
const props = defineProps<Props>()
const attrs = useAttrs()


</script>

<template>
    <div class="flex flex-col w-full gap-2 items-start">
        <textarea
            :id="id"
            v-model="model"
            :class="addClass"
            :cols="cols"
            :maxlength="maxlength"
            :name="inputName"
            :placeholder="placeholder"
            :rows="rows"
            class="bg-light-gray focus:outline focus:outline-secondary rounded-sm body-3 font-normal text-tertiary p-2"
            v-bind="attrs"
        >{{ value }}</textarea>
        <div v-if="errors"
             class="text-xs text-destructive mt-2 font-normal">Can't be
            empty
        </div>
    </div>
</template>

<style scoped>
</style>
