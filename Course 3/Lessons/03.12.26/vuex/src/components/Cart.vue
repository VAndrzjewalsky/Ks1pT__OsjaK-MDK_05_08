<template>
    <div>
        <div> In Cart: {{ cnt }}</div>
        <div> Total: {{ total }}</div>
        <div> $: {{ total$ }}</div>
    </div>
</template>

<script>
    import { mapGetters } from 'vuex';

    export default {
        computed: {
            ...mapGetters(['cnt', 'price', 'total']),
            total$(){
                return this.total / 80;
            }
        }
    }
</script>