<script lang="ts" setup>
import empty from "@/assets/background-images/illustration-empty.svg"
</script>

<template>
    <div class="w-full h-full md:p-10 md:pt-2 lg:px-7.5">
        <div
            class="md:bg-white md:rounded-lg p-10 md:px-42 w-full h-full flex flex-col items-center justify-around gap-6 md:gap-10">
            <div class="mt-auto mb-2"><img :src="empty" alt="empty"></div>
            <div class="w-full flex flex-col items-center justify-around gap-6">
                <h3>There is no feedback yet.</h3>
                <div class="body-3 text-center font-normal">
                    Got a suggestion? Found a bug that needs to be squashed? We
                    love
                    hearing about new ideas to improve our app.
                </div>
            </div>
            <button
                class="bg-primary hover:bg-primary-hover text-primary-foreground body-3 p-4 md: px-6 md:py-3 rounded-xl  md:rounded-lg mb-auto">
                +
                Add
                Feedback
            </button>
        </div>
    </div>
</template>
