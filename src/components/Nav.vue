<template>
  <main>
    <nav>
        <router-link to="/">Home</router-link> | 
        <router-link to="/products">Products</router-link> | 
        <input type="text" v-model="productSearch.search" placeholder="Search....">
        <router-link to="/cartitem">CartItem</router-link>
    </nav>
  </main>
</template>

<script setup>
import ProductStore from '../stores/productStore';

  const productSearch = ProductStore();

</script>

<style>

</style>