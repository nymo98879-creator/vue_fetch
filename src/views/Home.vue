<template>
  <main>
    <h1>Welcome to Home</h1>
    <ul>
      <li v-for="product in getProducts.products.slice(1,3)" :key="product.id">
            <img :src="product.image" alt="" width="50"> | 
           
            <router-link to="/products">views all</router-link>
        </li> 
    </ul>
  </main>
</template>

<script setup>
import { onMounted } from 'vue';
import ProductStore from '../stores/productStore';

  const getProducts = ProductStore()
  onMounted(()=>{
    getProducts.fetchProducts();
  })
</script>

<style>

</style>