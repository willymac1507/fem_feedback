<script lang="ts" setup>
import {usePage} from '@inertiajs/vue3';
import type {ComputedRef} from "vue";
import {computed, ref} from 'vue';
import {Button} from '@/components/ui/button';
import {Sheet, SheetContent, SheetTitle,} from '@/components/ui/sheet';
import mobileHeaderBackground
    from '@/assets/background-images/background-header-mobile.png'
import tabletHeaderBackground
    from '@/assets/background-images/background-header-tablet.png'
import HamburgerIcon from "@/components/icons/HamburgerIcon.vue";
import CloseIcon from "@/components/icons/CloseIcon.vue";
import FeedbackFilter from "@/components/dashboard/FeedbackFilter.vue";
import ContentCard from "@/components/ui/content-card/ContentCard.vue";
import RoadmapSummary from "@/components/roadmap/RoadmapSummary.vue";

const sheetOpen = ref(false);
const page = usePage();
const auth = computed(() => page.props.auth);
const counts: ComputedRef<any> = computed(() => page.props.counts);

</script>

<template>
    <div class="lg:basis-63.75">
        <!--        Mobile Header-->
        <div
            :style="{ backgroundImage: `url(${mobileHeaderBackground})` }"
            class="md:hidden bg-cover bg-center h-18">
            <div
                class="text-white mx-auto flex h-full items-center px-6 py-4 md:max-w-7xl">
                <!-- Mobile Menu -->
                <div class="md:hidden">
                    <Sheet v-model:open="sheetOpen">
                        <SheetContent class="w-67.75" side="right">
                            <SheetTitle class="sr-only"
                            >Navigation menu
                            </SheetTitle
                            >
                            <div
                                class="flex h-full flex-1 flex-col justify-start space-y-6 p-6"
                            >
                                <FeedbackFilter
                                    @close-sheet="sheetOpen = false"/>
                                <RoadmapSummary :counts="counts"/>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
                <div>
                    <p class="body-2 font-bold ">Frontend
                        Mentor</p>
                    <p class="body-3 font-normal">Feedback Board</p>
                </div>

                <div class="ml-auto flex items-center space-x-2">

                    <Button
                        class="mr-2 h-9 w-9 text-white"
                        size="icon"
                        variant="link"
                        @click="sheetOpen = true"
                    >
                        <HamburgerIcon v-if="!sheetOpen" class="size-5 pt-0.5"/>
                        <CloseIcon v-else class="size-5 pt-0.5"/>

                    </Button>
                </div>
            </div>
        </div>
        <!--        Tablet Header-->
        <div
            class="hidden md:flex w-full lg:flex-col h-68.5 px-10 pt-14 pb-10 gap-2.5 lg:p-0 lg:gap-8">
            <ContentCard :style="{ backgroundImage:
            `url(${tabletHeaderBackground})` }"
                         class="basis-1/3 lg:min-h-34.5 bg-cover">
                <div
                    class="flex flex-col h-full justify-start items-left text-white">
                    <h2 class="heading-2 mt-auto">Frontend Mentor</h2>
                    <div class="body-2 font-semibold">Feedback Board</div>
                </div>
            </ContentCard>

            <FeedbackFilter class="basis-1/3 border-none"/>
            <RoadmapSummary :counts="counts" class="basis-1/3"/>

        </div>
    </div>
</template>
