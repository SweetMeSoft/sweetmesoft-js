import Swal from 'sweetalert2';

declare global {
    const swal: typeof Swal;
    const jQuery: any;
    const $: any;

    interface JQuery {
        [index: number]: HTMLElement;
        length: number;
        jquery: string;
        get(index: number): HTMLElement;
        get(): HTMLElement[];
        [Symbol.iterator](): Iterator<HTMLElement>;
    }
}

