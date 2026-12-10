<script lang="ts" setup>
import ContentCard from "@/components/ui/content-card/ContentCard.vue"
import RequestDetail from "@/components/request/RequestDetail.vue"
import {Request} from "@/types/data";
import {router} from "@inertiajs/vue3"

interface Props {
    data: Array<Request>
}

const props = defineProps<Props>()

function selectRequest(id: number) {
    router.get((`/request/${id}/show`))
}

</script>

<template>
    <div class="md:px-4 overflow-y-auto pb-4">
        <div
            class="cardContainer">
            <ContentCard v-for="(request, index) in data"
                         :key="index">
                <RequestDetail :request="request"
                               @requestSelected="selectRequest(request.id)"
                />
            </ContentCard>
        </div>
    </div>
</template>
