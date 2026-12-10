<script lang="ts" setup>
import type {Comment} from "@/types/data.ts"
import {ref, useAttrs} from "vue";
import TextField from "@/components/forms/TextField.vue";
import {useForm, usePage} from "@inertiajs/vue3";
import {inputClass, showErrors} from "@/composables/useTextarea";
import {toast} from "vue-sonner";

interface Props {
    reply: Comment,
    imageUrl: string,
    parentComment: number,
    replyTo: string,
}

const attrs = useAttrs()
const emit = defineEmits(['repliedToComment'])
const props = defineProps<Props>();
const page = usePage()
const form = useForm({
    content: null,
    comment_id: props.parentComment,
    user_id: page.props.auth.user.id,
    replyTo: props.reply.user.username
});

const replyOpen = ref<boolean>(false);

function submitReply() {

    form.post('/reply/store', {
        onSuccess: () => {
            emit('repliedToComment')
            toast("Reply added")
            replyOpen.value = false
        },
    })
}

</script>

<template>
    <div class="w-full flex flex-col pt-6">
        <div
            class="flex w-full justify-between items-center mb-2 gap-2 md:gap-6">
            <img :src="imageUrl" alt="avatar"
                 class="size-10 rounded-full">
            <div
                class="flex flex-col align-left justify-center gap-1 mr-auto">
                <p class="text-tertiary font-bold">{{ reply.user.name }}</p>
                <p class="text-dark-gray font-normal">
                    @{{ reply.user.username }}</p>
            </div>
            <button class="text-secondary" @click="replyOpen=true">Reply
            </button>
        </div>
        <div class="font-normal text-dark-gray md:pl-16">
            <span v-if="reply.replyTo" class="text-primary font-bold">@{{
                    reply.replyTo
                }}</span> {{ reply.content }}
        </div>
        <div v-if="replyOpen">
            <!--            TODO this form could be made a component-->
            <form class="flex justify-between items-start pt-6 gap-2"
                  @submit.prevent="submitReply()">
                <TextField id="reply" v-model="form.content"
                           :addClass="inputClass(form)"
                           :errors="showErrors(form)"
                           inputName="reply"
                           v-bind="attrs"
                ></TextField>
                <button
                    :disabled="form.processing"
                    class="bg-primary text-white body-3 font-bold px-4 py-2 rounded-lg hover:bg-primary-hover"
                    @click="submitReply">
                    Post
                    Reply
                </button>
            </form>

        </div>
    </div>
</template>
