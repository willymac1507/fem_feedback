<script lang="ts" setup>
import TextField from "@/components/forms/TextField.vue"
import {computed, ref} from "vue";
import {inputClass, showErrors} from "@/composables/useTextarea";
import {InertiaForm} from "@inertiajs/vue3";

interface Props {
    form: InertiaForm<any>
}

defineProps<Props>()

const emit = defineEmits(['formSubmitted'])

const model = defineModel()

const newComment = ref('')
const charactersRemaining = computed(() => {
    return 250 - newComment.value.length
})
</script>

<template>
    <h3 class="heading-3 text-tertiary">Add Comment</h3>
    <form @submit.prevent>
        <TextField id="newComment" v-model="model"
                   :addClass="inputClass(form)"
                   :errors="showErrors(form)"
                   :maxlength="250"
                   class="resize-none w-full h-20"
                   input-name="newComment"
                   placeholder="Type your comment here"/>
    </form>
    <div class="flex justify-between items-center">
        <div class="body-3 text-dark-gray font-normal">{{
                charactersRemaining
            }}
            Characters left
        </div>
        <button
            class="bg-primary text-primary-foreground hover:bg-primary-hover rounded-lg px-4 py-3 body-3"
            @click="$emit('formSubmitted')">
            Post Comment
        </button>
    </div>
</template>
