<template>
    <header>
        <div class="container">
            <div class="row">
                <div class="col col-sm-12">
                    <app-product />
                </div>
            </div>
        </div>
    </header>
</template>

<script>
    import AppProduct from './Product.vue'

    export default{
        components: { AppProduct }
    }
</script>