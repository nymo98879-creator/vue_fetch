<template>
  <main class="container">
    <h1 class="title">Shopping Cart</h1>

    <div v-if="getCart.cart.length">
      <div
        class="cart-card"
        v-for="cart in getCart.cart"
        :key="cart.id"
      >
        <img :src="cart.image" alt="" class="image" />

        <div class="details">
          <h2>{{ cart.title }}</h2>

          <p class="price">
            ${{ cart.price }}
          </p>

          <p class="qty">
            Quantity: {{ cart.qty }}
          </p>

          <p class="total">
            Total: ${{ (cart.price * cart.qty).toFixed(2) }}
          </p>
        </div>
      </div>
    </div>

    <p v-else class="empty">
      Your cart is empty
    </p>
  </main>
</template>

<script setup>
import cartStore from "../stores/cartStore";

const getCart = cartStore();
</script>

<style scoped>
.container {
  padding: 30px;
  background: #f3f4f6;
  min-height: 100vh;
}

.title {
  text-align: center;
  margin-bottom: 25px;
  font-size: 30px;
  color: #111827;
}

.cart-card {
  display: flex;
  align-items: center;
  gap: 20px;
  background: white;
  padding: 20px;
  margin-bottom: 20px;
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.08);
}

.image {
  width: 120px;
  height: 120px;
  object-fit: contain;
}

.details {
  flex: 1;
}

.details h2 {
  font-size: 18px;
  margin-bottom: 10px;
  color: #1f2937;
}

.price {
  color: #2563eb;
  font-weight: bold;
  margin-bottom: 8px;
}

.qty {
  color: #4b5563;
  margin-bottom: 8px;
}

.total {
  font-weight: bold;
  color: #111827;
}

.empty {
  text-align: center;
  color: #6b7280;
  font-size: 18px;
}

/* Mobile */
@media (max-width: 600px) {
  .cart-card {
    flex-direction: column;
    text-align: center;
  }

  .image {
    width: 90px;
    height: 90px;
  }
}
</style>