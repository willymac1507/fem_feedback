import {defineStore} from 'pinia'
import {useMediaQuery} from "@vueuse/core";

export const useMediaStore = defineStore('media', () => ({
    isMobile: useMediaQuery('(max-width: 600px)'),
    isTablet: useMediaQuery('(min-width: 601px) and (max-width: 1024px)'),
    isDesktop: useMediaQuery('(min-width: 1024px)'),
}))
