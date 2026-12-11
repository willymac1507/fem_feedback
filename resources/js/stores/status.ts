import {defineStore} from 'pinia'

export const useStatusStore = defineStore('status', () => ({
    activeStatus: 'planned',
}))
