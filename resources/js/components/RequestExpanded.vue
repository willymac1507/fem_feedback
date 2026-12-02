<script lang="ts" setup>
import CommentsDetail from "./CommentsDetail.vue"
import ContentCard from "@/components/ContentCard.vue"
import RequestDetail from "@/components/RequestDetail.vue"
import type {Request} from "@/types/data"
import ArrowLeftIcon from "@/components/icons/ArrowLeftIcon.vue";
import {router, useForm, usePage} from "@inertiajs/vue3";
import TextField from "@/components/forms/TextField.vue";
import {computed, ref} from "vue";
import {toast} from "vue-sonner";
import {inputClass, showErrors} from "@/composables/useTextarea";

interface Props {
    selectedRequest: Request
}

const props = defineProps<Props>()
const page = usePage()

const newComment = ref('')
const charactersRemaining = computed(() => {
    return 250 - newComment.value.length
})

const form = useForm({
    request_id: props.selectedRequest.id,
    user_id: page.props.auth.user.id,
    content: ''
})

// const showErrors = computed(() => {
//     return !!form.errors.content;
// })
//
// const inputClass = computed(() => {
//     let base = 'resize-none w-full h-20'
//     if (form.errors.content) {
//         return base + ' outline outline-destructive'
//     }
//     return base
// })

function submitForm() {
    form.post('/comment/store', {
        onSuccess: () => {
            form.reset()
            toast('comment added')
        },
    })
}

function backToDashboard() {
    router.get('/dashboard')
}
</script>

<template>
    <div class="cardContainer pt-8">
        <div class="flex justify-between w-full pb-4">
            <button
                class="flex justify-start w-1/4 items-center gap-3"
                @click="backToDashboard">
                <ArrowLeftIcon/>
                <span class="body-3 text-dark-gray">Go Back</span>
            </button>
            <button
                class="body-3 px-4 py-3 rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary-hover hover:text-secondary-foreground-hover">
                Edit Feedback
            </button>
        </div>

        <ContentCard>
            <RequestDetail :request="selectedRequest"/>
        </ContentCard>
        <ContentCard v-if="selectedRequest.comments" class="gap-y-0!">
            <CommentsDetail
                :comments="selectedRequest.comments"/>
        </ContentCard>
        <ContentCard class="mb-16 gap-6!">
            <h3 class="text-tertiary">Add Comment</h3>
            <form @submit.prevent="form.post('/reply/store')">
                <TextField id="newComment" v-model="form.content"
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
                    @click="submitForm()">
                    Post Comment
                </button>
            </div>
        </ContentCard>
    </div>

</template>
