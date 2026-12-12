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
    <div
        class="cardContainer lg:gap-8 pt-8 lg:pt-0 lg:px-71.25 md:px-28.75 md:py-14">
        <DetailHeader :id="selectedRequest.id" variant="edit"/>

        <ContentCard class="mb-12 relative md:p-10">
            <EditFeedbackIcon class="absolute -top-5 left-6 lg:left-8"/>
            <div class="w-full flex flex-col pt-6 text-tertiary gap-6">
                <h3 class="heading-3 mb-13.75">Editing '{{
                        selectedRequest.title
                    }}'</h3>
                <form class="flex flex-col gap-6" @submit.prevent>
                    <div class="flex flex-col gap-2 body-3 lg:gap-0.5">
                        <p>Feedback Title</p>
                        <p class="font-normal text-dark-gray lg:mb-4">Add a
                            short,
                            descriptive headline</p>
                        <input
                            v-model="form.title"
                            :class="form.errors.title ?
                            'outline outline-destructive' : ''"
                            class="bg-light-gray focus:outline focus:outline-secondary rounded-sm body-3 font-normal text-tertiary p-4"
                            type="text">
                        <div v-if="form.errors.title"
                             class="text-destructive font-normal">{{
                                form.errors.title
                            }}
                        </div>

                    </div>
                    <div class="flex flex-col gap-2 lg:gap-0.5 body-3">
                        <p>Category</p>
                        <p class="font-normal text-dark-gray">Choose a category
                            for your feedback</p>

                        <DropMenu v-model="form.category"
                                  :class="form.errors.category ?
                                  'outline outline-destructive' : ''"
                                  :items="categories"/>
                        <div v-if="form.errors.category"
                             class="text-destructive font-normal">{{
                                form.errors.category
                            }}
                        </div>
                    </div>
                    <div class="flex flex-col gap-2 lg:gap-0.5 body-3">
                        <p>Update Status</p>
                        <p class="font-normal text-dark-gray lg:mb-4">Change
                            feature
                            state</p>
                        <DropMenu v-model="form.status" :class="form.errors.status ?
                                  'outline outline-destructive' : ''"
                                  :items="statuses"/>
                        <div v-if="form.errors.status"
                             class="text-destructive font-normal">{{
                                form.errors.status
                            }}
                        </div>

                    </div>
                    <div class="flex flex-col gap-2 lg:gap-0.5 body-3">
                        <p>Feedback Detail</p>
                        <p class="font-normal text-dark-gray lg:mb-4">Include
                            any specific comments on what should be improved,
                            added, etc.
                        </p>
                        <textarea
                            v-model="form.description"
                            :class="form.errors.description ? 'outline outline-destructive' : ''"
                            class="resize-none h-26 bg-light-gray focus:outline focus:outline-secondary rounded-sm body-3 font-normal text-tertiary p-4"
                        />
                        <div v-if="form.errors.description"
                             class="text-destructive font-normal">{{
                                form.errors.description
                            }}
                        </div>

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
