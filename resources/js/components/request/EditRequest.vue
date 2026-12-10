<script lang="ts" setup>
import ContentCard from "@/components/ui/content-card/ContentCard.vue"
import type {Request} from "@/types/data"
import {router, useForm, usePage} from "@inertiajs/vue3";
import DetailHeader from "@/components/request/DetailHeader.vue";
import {computed, ref} from "vue";
import EditFeedbackIcon from "@/components/icons/EditFeedbackIcon.vue";
import DropMenu from "./DropMenu.vue";

interface Props {
    selectedRequest: Request
}

const props = defineProps<Props>()
const page = usePage()


const form = useForm({
    title: props.selectedRequest.title,
    category: props.selectedRequest.category,
    status: props.selectedRequest.status,
    description: props.selectedRequest.description
})

const categories = ['feature', 'enhancement', 'bug', 'UI', 'UX']

const statDropOpen = ref(false)
const statDropLabel = computed(() => {
    return capitalise(form.status)
})
const statuses = ['suggestion', 'planned', 'in-progress', 'live']

function submitForm() {
    form.patch(`/request/${props.selectedRequest.id}/update`)
}

function resetForm() {
    router.visit(`/request/${props.selectedRequest.id}/edit`,
        {preserveScroll: true})
}

function deleteRequest() {
    alert('Are you sure?')
}

function capitalise(word: string): string {
    return word[0].toUpperCase() + word.slice(1);
}


</script>

<template>
    <div class="cardContainer pt-8 md:px-28.75 md:py-14">
        <DetailHeader :id="selectedRequest.id" variant="edit"/>

        <ContentCard class="mb-12 relative md:p-10">
            <EditFeedbackIcon class="absolute -top-5 left-6"/>
            <div class="w-full flex flex-col pt-6 text-tertiary gap-6">
                <h3 class="heading-3">Editing '{{ selectedRequest.title }}'</h3>
                <form class="flex flex-col gap-6" @submit.prevent>
                    <div class="flex flex-col gap-2 body-3">
                        <p>Feedback Title</p>
                        <p class="font-normal text-dark-gray">Add a short,
                            descriptive headline</p>
                        <input
                            v-model="form.title"
                            class="bg-light-gray focus:outline focus:outline-secondary rounded-sm body-3 font-normal text-tertiary p-4"
                            type="text">

                    </div>
                    <div class="flex flex-col gap-2 body-3">
                        <p>Category</p>
                        <p class="font-normal text-dark-gray">Choose a category
                            for your feedback</p>

                        <DropMenu v-model="form.category"
                                  :items="categories"/>
                    </div>
                    <div class="flex flex-col gap-2 body-3">
                        <p>Update Status</p>
                        <p class="font-normal text-dark-gray">Change feature
                            state</p>
                        <DropMenu v-model="form.status" :items="statuses"/>

                    </div>
                    <div class="flex flex-col gap-2 body-3">
                        <p>Update Status</p>
                        <p class="font-normal text-dark-gray">Change feature
                            state</p>
                        <textarea
                            v-model="form.description"
                            class="resize-none h-26 bg-light-gray focus:outline focus:outline-secondary rounded-sm body-3 font-normal text-tertiary p-4"
                        />

                    </div>
                    <div
                        class="w-full flex flex-col md:flex-row gap-4 md:justify-between">
                        <button class="btn md:px-6 btn-primary md:order-last"
                                @click="submitForm()">Save
                            Changes
                        </button>
                        <button class="btn md:px-6 btn-tertiary md:ml-auto"
                                @click="resetForm()">Cancel
                        </button>
                        <button
                            class="btn md:px-6 btn-destructive md:order-first"
                            @click="deleteRequest()">
                            Delete
                        </button>
                    </div>

                </form>
            </div>
        </ContentCard>

    </div>

</template>
