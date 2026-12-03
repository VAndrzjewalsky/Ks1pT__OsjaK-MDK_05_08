<template>
  <div>
    <h2 class="mb-4">Каталог товаров</h2>
    <div class="row">
      <div class="col-md-4 mb-4" v-for="item in goods" :key="item.id">
        <div class="card h-100">
          <img :src="item.img" class="card-img-top" :alt="item.title" style="height: 200px; object-fit: cover;">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">{{ item.title }}</h5>
            <p class="card-text fw-bold">{{ item.price }} ₽</p>
            <div class="mt-auto d-flex justify-content-between align-items-center">
              <router-link :to="`/product/${item.id}`" class="btn btn-outline-primary btn-sm">Подробнее</router-link>
              <button v-if="!inCart(item.id)" @click="addToCart(item.id)" class="btn btn-success btn-sm">Добавить в корзину</button>
              <button v-else @click="removeFromCart(item.id)" class="btn btn-danger btn-sm">Удалить</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
    import { mapState, mapGetters, mapActions } from 'vuex'
    export default {
        computed: {
            ...mapState(['goods']),
            ...mapGetters(['inCart'])
        },
        methods: {
            ...mapActions(['addToCart', 'removeFromCart'])
        }
    }
</script>