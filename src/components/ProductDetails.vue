<template>
  <main>
    <h1>Product Details</h1>

    <ul v-if="getProductId.product">
      <li>{{ getProductId.product.id }}</li>
      <li>{{ getProductId.product.title }}</li>
      <li>{{ getProductId.product.price }}</li>

      <img :src="getProductId.product.image" alt="" width="50">
    </ul>
  </main>
</template>
<script setup>
import { useRoute } from 'vue-router';
import ProductStore from '../stores/productStore';
import { onMounted } from 'vue';

const route = useRoute()
const getProductId  = ProductStore()

onMounted(()=>{
    getProductId.fetchProductById(route.params.id)
})

</script>

<style>

</style>