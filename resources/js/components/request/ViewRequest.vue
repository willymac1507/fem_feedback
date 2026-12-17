<script lang="ts" setup>
import CommentsDetail from "@/components/comment/CommentsDetail.vue"
import ContentCard from "@/components/ui/content-card/ContentCard.vue"
import RequestDetail from "@/components/request/RequestDetail.vue"
import type {Request} from "@/types/data"
import {useForm, usePage} from "@inertiajs/vue3";
import {toast} from "vue-sonner";
import CommentForm from "../forms/CommentForm.vue";
import DetailHeader from "@/components/request/DetailHeader.vue";

interface Props {
    selectedRequest: Request
}

const props = defineProps<Props>()
const page = usePage()


const form = useForm({
    request_id: props.selectedRequest.id,
    user_id: page.props.auth.user.id,
    content: ''
})

function submitForm() {
    form.post('/comment/store', {
        onSuccess: () => {
            form.reset()
            toast('comment added')
        },
    })
}


</script>

<template>
    <div class="cardContainer pt-8 lg:pt-0 lg:px-47.5">
        <DetailHeader :id="selectedRequest.id" variant="view"/>

        <ContentCard>
            <RequestDetail :request="selectedRequest"/>
        </ContentCard>
        <ContentCard v-if="selectedRequest.comments" class="gap-y-0! md:pl-8">
            <CommentsDetail
                :comments="selectedRequest.comments"/>
        </ContentCard>
        <ContentCard class="mb-16 gap-6!">
            <CommentForm v-model="form.content" :form="form"
                         @formSubmitted="submitForm()"/>
        </ContentCard>
    </div>

</template>
