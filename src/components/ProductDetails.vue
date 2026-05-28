<!-- <template>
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

</style> -->


<template>
  <main class="container">
    <h1 class="title">Product Details</h1>

    <div v-if="getProductId.product" class="card">
      <div class="image">
        <img :src="getProductId.product.image" alt="" />
      </div>

      <div class="info">
        <h2 class="name">{{ getProductId.product.title }}</h2>

        <p class="price">
          ${{ getProductId.product.price }}
        </p>

        <p class="desc">
          {{ getProductId.product.description }}
        </p>
      </div>
      <button @click="cardStore.addToCard(getProductId.product)">Add to Card</button> 
      <!--  -->
    </div>
    <!-- loading fallback -->
    <p v-else class="loading">Loading product...</p>
     
  </main>
</template>
<script setup>

import { useRoute } from 'vue-router';
import ProductStore from '../stores/productStore';
import { onMounted } from 'vue';
import cartStore from '../stores/cartStore';

const route = useRoute()
const getProductId  = ProductStore()
const cardStore = cartStore()

onMounted(()=>{
    getProductId.fetchProductById(route.params.id)
})

</script>
<style scoped>
.container {
  padding: 30px;
  background: #f9fafb;
  min-height: 100vh;
}

.title {
  text-align: center;
  font-size: 28px;
  margin-bottom: 25px;
  color: #111827;
}

/* Card layout */
.card {
  max-width: 800px;
  margin: auto;
  background: white;
  border-radius: 18px;
  display: flex;
  gap: 30px;
  padding: 25px;
  box-shadow: 0 8px 25px rgba(0,0,0,0.1);
  align-items: center;
}

/* Image */
.image img {
  width: 250px;
  height: 250px;
  object-fit: contain;
}

/* Info */
.info {
  flex: 1;
}

.name {
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 10px;
  color: #1f2937;
}

.price {
  font-size: 18px;
  font-weight: bold;
  color: #2563eb;
  margin-bottom: 10px;
}

.desc {
  font-size: 14px;
  color: #6b7280;
  line-height: 1.5;
}

/* Loading */
.loading {
  text-align: center;
  color: #6b7280;
  font-size: 16px;
}

/* Responsive */
@media (max-width: 700px) {
  .card {
    flex-direction: column;
    text-align: center;
  }

  .image img {
    width: 200px;
    height: 200px;
  }
}
</style>