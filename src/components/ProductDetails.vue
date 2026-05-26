<template>
  <main>
    <h1>Product Details</h1>
    <ul>
        <li>{{ getProductId.products.id }}</li>
        <li>{{ getProductId.products.title }}</li>
        <li>{{ getProductId.products.price }}</li>
        <img :src="getProductId.products.image" alt="" width="50">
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