<template>
  <div v-if="product">
    <router-link to="/" class="btn btn-secondary mb-3">← Назад в каталог</router-link>
    <div class="card">
      <div class="row g-0">
        <div class="col-md-4">
          <img :src="product.img" class="img-fluid rounded-start" :alt="product.title">
        </div>
        <div class="col-md-8">
          <div class="card-body">
            <h3 class="card-title">{{ product.title }}</h3>
            <p class="card-text fs-4 fw-bold text-primary">{{ product.price }} ₽</p>
            <p class="card-text">{{ product.description || 'Описание товара отсутствует.' }}</p>
            <button v-if="!inCart(product.id)" @click="addToCart(product.id)" class="btn btn-success">Добавить в корзину</button>
            <button v-else @click="removeFromCart(product.id)" class="btn btn-danger">Удалить из корзины</button>
          </div>
        </div>
      </div>
    </div>
  </div>
  <AppE404 v-else />
</template>
<script>
    import { mapGetters, mapActions } from 'vuex'
    import AppE404 from './E404.vue'
    export default {
        components: { AppE404 },
        computed: {
            ...mapGetters(['getProductById', 'inCart']),
            product() {
            return this.getProductById(this.$route.params.id)
            }
        },
        methods: {
            ...mapActions(['addToCart', 'removeFromCart'])
        }
    }
</script>