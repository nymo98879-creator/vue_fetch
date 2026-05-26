<template>
  <main>
    <ul>
        <li v-for="product in getProducts.products" :key="product.id">
            <h3>{{ product.title }}</h3> | 
            <!-- <h3>{{ product.price }}</h3> |  -->
            <router-link :to="`/details/${product.id}`">Details</router-link>
        </li> 
        <!--/details/1  -->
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