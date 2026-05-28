<!-- <template>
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

</style> -->

<template>
  <main class="container">
    <h1 class="title">Products</h1>

    <ul class="grid">
      <li
        class="card"
        v-for="product in getProducts.filterproduct"
        :key="product.id"
      >
        <div class="image-box">
          <img :src="product.image" alt="" />
        </div>

        <div class="content">
          <h3 class="name">{{ product.title }}</h3>

          <div class="footer">
            <router-link
              class="btn"
              :to="`/details/${product.id}`"
            >
              View Details
            </router-link>

            
          </div>
        </div>
      </li>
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
<style scoped>
.container {
  padding: 20px;
  background: #f9fafb;
  min-height: 100vh;
}

.title {
  text-align: center;
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 20px;
  color: #111827;
}

/* Grid layout */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  list-style: none;
  padding: 0;
}

/* Card */
.card {
  background: white;
  border-radius: 16px;
  padding: 15px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
  transition: 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

/* Image */
.image-box {
  width: 100%;
  height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
}

.image-box img {
  max-height: 140px;
  max-width: 100%;
  object-fit: contain;
}

/* Title */
.name {
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  text-align: center;
  height: 40px;
  overflow: hidden;
}

/* Button */
.footer {
  margin-top: 10px;
}

.btn {
  display: inline-block;
  padding: 8px 14px;
  background: #2563eb;
  color: white;
  border-radius: 8px;
  text-decoration: none;
  font-size: 13px;
  transition: 0.3s;
}

.btn:hover {
  background: #1d4ed8;
}
</style>