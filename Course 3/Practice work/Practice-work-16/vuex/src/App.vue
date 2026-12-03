<template>
  <div id="app">
    <header class="site-header">
      <a class="logo" href="#">Мой магазин</a>
      <nav class="site-nav">
        <a href="#">Каталог</a>
        <a href="#">О нас</a>
        <a href="#">Контакты</a>
      </nav>
    </header>
    <main class="page-main">
      <h1 class="page-title">Каталог товаров</h1>
      <ul class="goods-list">
        <li v-for="good in goods" :key="good.name" class="card" :class="{ 'card--promo': good.promo !== '' }">
          <img class="card__image" :src="good.img" :alt="good.name" />
          <h2 class="card__title">{{ good.name }}</h2>
          <p class="card__description">{{ good.description }}</p>
          <p class="card__price">{{ good.price }} ₽</p>
          <p v-if="good.promo !== ''" class="card__promo">{{ good.promo }}</p>
          <p class="card__favorite-message" :class="{ hidden: !good.isFavorite }">Товар добавлен в избранное</p>
          <div class="card__actions">
            <button class="card__button card__favorite" type="button" @click="addToFavorite(good)">В избранное</button>
            <button class="card__button card__order" type="button" @click="openOrderModal(good)">Заказать</button>
          </div>
        </li>
      </ul>
    </main>
    <footer class="site-footer">
      <p class="site-footer__text">© 2026 Мой магазин</p>
    </footer>
    <div class="modal" :class="{ hidden: !isModalOpen }" id="order-modal">
      <div class="modal__content">
        <button class="modal__close" type="button" aria-label="Закрыть окно" @click="closeModal">×</button>
        <h2 class="modal__title">Заказ товара</h2>
        <p class="modal__text">{{ modalText }}</p>
        <button class="modal__button" type="button" @click="closeModal">Ок</button>
      </div>
    </div>
  </div>
</template>
<script>
  import { goods } from './goods.js';
  export default {
    name: 'App',
    data() {
      return {
        isModalOpen: false,
        modalText: '',
        goods: goods
      };
    },
    methods: {
      addToFavorite(good) {
        good.isFavorite = true;
      },
      openOrderModal(good) {
        this.modalText = `Вы хотите заказать: ${good.name}. Стоимость: ${good.price} ₽`;
        this.isModalOpen = true;
      },
      closeModal() {
        this.isModalOpen = false;
      },
      handleKeydown(event) {
        if (event.key === 'Escape') {
          this.closeModal();
        }
      }
    },
    mounted() {
      document.addEventListener('keydown', this.handleKeydown);
    },
    beforeUnmount() {
      document.removeEventListener('keydown', this.handleKeydown);
    }
  };
</script>