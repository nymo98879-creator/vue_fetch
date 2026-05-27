<template>
  <main>
    <ul>
        <li v-for="product in getProducts.filterproduct" :key="product.id">
            <h3>{{ product.title }}</h3> | 
            <img :src="product.image" alt="" width="50"> | 
           
            <router-link :to="`/details/${product.id}`">Details</router-link>
        </li> 

        <hr>
       
     
    </ul>
  </main>
</template>
<script setup>

import { onMounted } from 'vue';
import ProductStore from '../stores/productStore';

    const getProducts = ProductStore()

    onMounted(() => {
        getProducts.fetchProducts()
    })

</script>

<style>

</style>