<template>
    <h2>Product</h2>
    <p>{{ $store.state.price }}</p>
    <hr>
    <button class="btn btn-danger" @click="decrease">-1</button>
    <button class="btn btn-success" @click="increase">+1</button>
</template>

<script>
    import { mapActions } from 'vuex';

    export default {
        methods: {
            ...mapActions(['increse', 'decrease']),
        }
    }
</script>