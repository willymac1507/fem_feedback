import {InertiaForm} from "@inertiajs/vue3";

export function showErrors(form: InertiaForm<any>): boolean {
    return !!form.errors.content;
}

export function inputClass(form: InertiaForm<any>) {
    let base: string = 'resize-none w-full h-20'
    if (form.errors.content) {
        return base + ' outline outline-destructive'
    }
    return base
}
