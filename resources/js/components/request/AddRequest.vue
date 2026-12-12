<script lang="ts" setup>
import ContentCard from "@/components/ui/content-card/ContentCard.vue"
import {router, useForm, usePage} from "@inertiajs/vue3";
import DetailHeader from "@/components/request/DetailHeader.vue";
import {dashboard} from "@/routes";
import AddFeedbackIcon from "@/components/icons/AddFeedbackIcon.vue";
import DropMenu from "@/components/request/DropMenu.vue";
import {useReferrersStore} from "@/stores/referrers";

interface Props {

}

const props = defineProps<Props>()
const page = usePage()
const store = useReferrersStore()
const referringUrl = store.referringUrl

const form = useForm({
    user_id: page.props.auth.user.id,
    title: '',
    category: 'feature',
    status: 'suggestion',
    description: ''
})

const categories = ['feature', 'enhancement', 'bug', 'UI', 'UX']

function submitForm() {
    form.post('/request/store')
}

function resetForm() {
    router.visit(dashboard())
}

function capitalise(word: string): string {
    return word[0].toUpperCase() + word.slice(1);
}


</script>

<template>
    <div
        class="cardContainer lg:gap-8 pt-8 md:px-28.75 md:pt-14 lg:px-71.25 lg:pt-0">
        <DetailHeader variant="create"/>

        <ContentCard class="mb-12 relative md:p-10">
            <AddFeedbackIcon class="absolute -top-5 left-6 lg:left-8"/>
            <div class="w-full flex flex-col pt-6 text-tertiary gap-6">
                <h3 class="heading-3">Create New Feedback</h3>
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
                            class="bg-light-gray md:px-6 focus:outline focus:outline-secondary rounded-sm body-3 font-normal text-tertiary p-4"
                            type="text">
                        <div
                            v-if="form.errors.title"
                            class="text-destructive font-normal">{{
                                form.errors.title
                            }}
                        </div>

                    </div>
                    <div class="flex flex-col gap-2 body-3 lg:gap-0.5">
                        <p>Category</p>
                        <p class="font-normal text-dark-gray lg:mb-4">Choose a
                            category
                            for your feedback</p>

                        <DropMenu v-model="form.category"
                                  :items="categories"/>
                    </div>
                    <div class="flex flex-col gap-2 body-3 lg:gap-0.5">
                        <p>Feedback Detail</p>
                        <p class="font-normal text-dark-gray lg:mb-4">Include
                            any
                            specific comments on what should be improved,
                            added, etc.</p>
                        <textarea
                            v-model="form.description"
                            :class="form.errors.description ? 'outline outline-destructive' : ''"
                            class="md:px-6 resize-none h-30 bg-light-gray focus:outline focus:outline-secondary rounded-sm body-3 font-normal text-tertiary p-4"
                        />
                        <div
                            v-if="form.errors.description"
                            class="text-destructive font-normal">{{
                                form.errors.description
                            }}
                        </div>

                    </div>
                    <div class="w-full flex flex-col md:flex-row-reverse gap-4">
                        <button class="btn btn-primary md:px-4"
                                @click="submitForm()">Add Feedback
                        </button>
                        <button class="btn btn-tertiary md:px-4"
                                @click="resetForm()">Cancel
                        </button>
                    </div>

                </form>
            </div>
        </ContentCard>

    </div>

</template>
