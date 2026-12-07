<script lang="ts" setup>
interface Props {
    active: boolean;
    color: string
}

const props = defineProps<Props>()

function getColor(active: boolean, color: string): string {
    const base = 'border-b-4 opacity-100'
    const colors: Record<string, string> = {
        primary: active ? base + ' border-b-primary' : '',
        peach: active ? base + ' border-b-peach' : '',
        lightBlue: active ? base + ' border-b-light-blue' : '',
    }

    return colors[color] ?? ''
}


console.log(getColor(props.active, props.color))

</script>

<template>
    <div :class="getColor(active, color)"
         class="cursor-pointer basis-1/3 opacity-40 text-center px-4 py-6">
        <slot/>
    </div>
</template>

