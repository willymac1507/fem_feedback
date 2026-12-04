<script lang="ts" setup>
import empty from "@/assets/background-images/illustration-empty.svg"
</script>

<template>
    <div
        class="p-10 w-full h-full flex flex-col items-center justify-around gap-6">
        <div class="mt-auto mb-2"><img :src="empty" alt="empty"></div>
        <h3>There is no feedback yet.</h3>
        <div class="body-3 text-center font-normal">
            Got a suggestion? Found a bug that needs to be squashed? We love
            hearing about new ideas to improve our app.
        </div>
        <button
            class="bg-primary hover:bg-primary-hover text-primary-foreground body-3 p-4 rounded-xl mb-auto">
            +
            Add
            Feedback
        </button>
    </div>
</template>
