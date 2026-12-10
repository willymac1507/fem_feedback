import {breakpointsTailwind, useBreakpoints} from '@vueuse/core'

const breakpoints = useBreakpoints(breakpointsTailwind, {
    ssrWidth: 1024
})
export const isMobile = breakpoints.smaller('md');
export const isTablet = breakpoints.between('md', 'lg');
export const isDesktop = breakpoints.greaterOrEqual('lg');
