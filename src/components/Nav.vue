<!-- <template>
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

</style> -->


<template>
  <header class="navbar">
    <div class="logo">ShopVue</div>

    <nav class="links">
      <router-link to="/" class="link">Home</router-link>
      <router-link to="/products" class="link">Products</router-link>
      <router-link to="/cartitem" class="link">Cart | {{ countCart.countCart }}</router-link>
    </nav>

    <div class="search-box">
      <input
        type="text"
        v-model="productSearch.search"
        placeholder="Search products..."
      />
    </div>
  </header>
</template>
<script setup>
import cartStore from '../stores/cartStore';
import ProductStore from '../stores/productStore';

  const productSearch = ProductStore();
  const countCart = cartStore()

</script>
<style scoped>
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 24px;
  background: #111827;
  color: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  position: sticky;
  top: 0;
  z-index: 100;
}

/* Logo */
.logo {
  font-size: 20px;
  font-weight: bold;
  color: #38bdf8;
  letter-spacing: 1px;
}

/* Links */
.links {
  display: flex;
  gap: 18px;
}

.link {
  color: #e5e7eb;
  text-decoration: none;
  font-weight: 500;
  transition: 0.3s;
  position: relative;
}

.link:hover {
  color: #38bdf8;
}

.link::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 0%;
  height: 2px;
  background: #38bdf8;
  transition: 0.3s;
}

.link:hover::after {
  width: 100%;
}

/* Search */
.search-box input {
  padding: 8px 12px;
  border-radius: 8px;
  border: none;
  outline: none;
  width: 200px;
  transition: 0.3s;
}

.search-box input:focus {
  width: 260px;
  box-shadow: 0 0 0 2px #38bdf8;
}

/* Responsive */
@media (max-width: 600px) {
  .navbar {
    flex-direction: column;
    gap: 10px;
  }

  .search-box input {
    width: 100%;
  }
}
</style>