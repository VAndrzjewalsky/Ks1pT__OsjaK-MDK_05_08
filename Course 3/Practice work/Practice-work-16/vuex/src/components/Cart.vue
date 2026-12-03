<template>
  <div>
    <h2 class="mb-4">Корзина</h2>
    <div v-if="orderData" class="alert alert-success">
      <h4>Заказ успешно оформлен!</h4>
      <p><strong>Товаров в заказе:</strong> {{ orderData.totalCount }} шт.</p>
      <p><strong>Итоговая сумма:</strong> {{ orderData.totalPrice }} ₽</p>
      <ul>
        <li v-for="item in orderData.items" :key="item.id">
          {{ item.title }} — {{ item.cnt }} шт. ({{ item.price * item.cnt }} ₽)
        </li>
      </ul>
      <router-link to="/" class="btn btn-primary mt-2">Вернуться в магазин</router-link>
    </div>
    <div v-else-if="cartProducts.length === 0" class="alert alert-info">
      Корзина пока пуста. <router-link to="/">Перейти к покупкам</router-link>
    </div>
    <div v-else>
      <table class="table align-middle">
        <thead>
          <tr>
            <th>Товар</th>
            <th>Цена</th>
            <th>Количество</th>
            <th>Сумма</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in cartProducts" :key="item.id">
            <td>{{ item.title }}</td>
            <td>{{ item.price }} ₽</td>
            <td>
              <div class="input-group" style="width: 130px;">
                <button class="btn btn-outline-secondary btn-sm" @click="changeCount({ id: item.id, cnt: item.cnt - 1 })" :disabled="item.cnt === 1">-</button>
                <span class="input-group-text bg-white">{{ item.cnt }}</span>
                <button 
                  class="btn btn-outline-secondary btn-sm" 
                  @click="changeCount({ id: item.id, cnt: item.cnt + 1 })"
                >+</button>
              </div>
            </td>
            <td>{{ item.price * item.cnt }} ₽</td>
            <td>
              <button class="btn btn-danger btn-sm" @click="removeFromCart(item.id)">Удалить</button>
            </td>
          </tr>
        </tbody>
      </table>
      <div class="d-flex justify-content-between align-items-center mt-4">
        <h4>Итого: {{ totalPrice }} ₽ ({{ totalCount }} шт.)</h4>
        <button class="btn btn-success btn-lg" @click="makeOrder">Оформить заказ</button>
      </div>
    </div>
  </div>
</template>
<script>
    import { mapGetters, mapActions } from 'vuex'
    export default {
    data() {
        return {
        orderData: null
        }
    },
    computed: {
        ...mapGetters(['cartProducts', 'totalPrice', 'totalCount'])
    },
    methods: {
        ...mapActions(['changeCount', 'removeFromCart', 'clearCart']),
        makeOrder() {
        this.orderData = {
            items: [...this.cartProducts],
            totalPrice: this.totalPrice,
            totalCount: this.totalCount
        }
        this.clearCart()
        }
    }
    }
</script>