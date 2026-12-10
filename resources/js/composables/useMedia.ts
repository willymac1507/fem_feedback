import {breakpointsTailwind, useBreakpoints} from '@vueuse/core'

const breakpoints = useBreakpoints(breakpointsTailwind, {
    ssrWidth: 1024
})
export const mobile = breakpoints.smaller('md');
export const tablet = breakpoints.between('md', 'lg');
export const desktop = breakpoints.greaterOrEqual('lg');
