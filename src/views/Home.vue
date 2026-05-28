<!-- <template>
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

</style> -->

<template>
  <main class="home">
    <h1 class="title">Welcome to Home</h1>

    <ul class="grid">
      <li
        class="card"
        v-for="product in getProducts.products.slice(1, 3)"
        :key="product.id"
      >
        <img :src="product.image" alt="" />

        <router-link class="btn" to="/products">
          View All
        </router-link>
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

<style scoped>
.home {
  padding: 20px;
  text-align: center;
}

.title {
  font-size: 26px;
  margin-bottom: 20px;
  color: #111827;
}

/* Grid */
.grid {
  display: flex;
  justify-content: center;
  gap: 20px;
  list-style: none;
  padding: 0;
}

/* Card */
.card {
  background: white;
  padding: 15px;
  border-radius: 14px;
  box-shadow: 0 6px 18px rgba(0,0,0,0.1);
  width: 140px;
  transition: 0.3s;
}

.card:hover {
  transform: translateY(-5px);
}

/* Image */
.card img {
  width: 100%;
  height: 120px;
  object-fit: contain;
}

/* Button */
.btn {
  display: inline-block;
  margin-top: 10px;
  padding: 6px 10px;
  background: #2563eb;
  color: white;
  border-radius: 8px;
  text-decoration: none;
  font-size: 12px;
}

.btn:hover {
  background: #1d4ed8;
}
</style>