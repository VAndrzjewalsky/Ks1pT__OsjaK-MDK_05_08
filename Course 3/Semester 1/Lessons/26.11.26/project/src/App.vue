<template>
  <h1>Привет из Vue</h1>
  <app-alert :title="alertTitle">
    <h2>{{ message }}</h2>
    <ul>
      <li>1</li>
      <li>2</li>
      <li>3</li>
    </ul>
  </app-alert>
  <app-button title="Показать таблицу" @clicked="showModal = true" />
  <vue-final-modal v-model="showModal">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">Итоговая таблица</h5>
        <button type="button" class="btn-close" @click="showModal = false"></button>
      </div>
      <div class="modal-body">
        <slot>
          <table class="table table-bordered table-striped">
            <thead>
              <tr>
                <th>№</th>
                <th>Название</th>
                <th>Количество</th>
                <th>Цена</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in items" :key="item.id">
                <td>{{ index + 1 }}</td>
                <td>{{ item.name }}</td>
                <td>{{ item.count }}</td>
                <td>{{ item.price }} руб.</td>
              </tr>
            </tbody>
          </table>
        </slot>
      </div>
      <div class="modal-footer">
        <app-button title="Закрыть" @clicked="showModal = false" />
      </div>
    </div>
  </vue-final-modal>
</template>
<script>
import AppButton from './components/Button.vue';
import AppAlert from './components/Alert.vue';
import { VueFinalModal } from 'vue-final-modal';
export default {
  components: {
    AppButton,
    AppAlert,
    VueFinalModal
  },
  data() {
    return {
      alertTitle: 'Сообщение',
      message: 'Vue работает!',
      showModal: false,
      items: [
        {
          id: 1,
          name: 'Товар 1',
          count: 2,
          price: 1500
        },
        {
          id: 2,
          name: 'Товар 2',
          count: 5,
          price: 300
        },
        {
          id: 3,
          name: 'Товар 3',
          count: 1,
          price: 9900
        }
      ]
    };
  }
};
</script>