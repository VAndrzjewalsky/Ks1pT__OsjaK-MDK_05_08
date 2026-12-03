<template>
  <div class="alert" :class="classes">
    <h2>{{ title }}</h2>
    <slot></slot>
    <button type="button" class="btn btn-primary" @click.prevent="onClick()">OK</button>
  </div>
</template>
<script>
export default {
  props: {
    title: {
      type: String,
      required: true
    },
    color: {
      type: String,
      default: 'success'
    }
  },
  computed: {
    classes() {
      return 'alert-' + this.color;
    }
  },
  methods: {
    onClick() {
      this.$emit('closedalert');
    }
  }
};
</script>