<template>
  <button class="btn btn-primary" @click="onclick">{{ title }}</button>
</template>
<script>
export default {
  props: {
    title: {
      type: String,
      required: true
    }
  },
  methods: {
    onclick() {
      this.$emit('clicked');
    }
  }
};
</script>