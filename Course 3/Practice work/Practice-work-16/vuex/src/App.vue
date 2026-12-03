<template>
  <div id="app">
    <header class="site-header">
      <router-link class="logo" to="/">Мой магазин</router-link>
      <nav class="site-nav">
        <router-link to="/">Каталог</router-link>
        <!-- Вывод информации о корзине из Vuex -->
        <router-link to="/cart">
          Корзина: {{ totalCount }} шт. ({{ totalPrice }} ₽)
        </router-link>
      </nav>
    </header>

    <main class="page-main">
      <!-- Сюда роутер будет подставлять Main.vue, Product.vue, Cart.vue или E404.vue -->
      <router-view />
    </main>

    <footer class="site-footer">
      <p class="site-footer__text">© 2026 Мой магазин</p>
    </footer>
  </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default {
  name: 'App',
  computed: {
    ...mapGetters(['totalCount', 'totalPrice'])
  }
};
</script>