<template>
  <div>
    <app-header />
    <div>
      <div class="container">
        <div class="row">
          <div class="col col-sm-9">
            <router-view />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import AppHeader from './components/Header.vue'
import AppMain from './components/Main.vue'
import AppContent from './components/Content.vue'

export default {
  name: 'App',
  components: {
    AppHeader, AppMain
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
