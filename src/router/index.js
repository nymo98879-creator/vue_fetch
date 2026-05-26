import { createRouter, createWebHistory } from "vue-router";
import Carttem from "../components/Carttem.vue";
import ProductDetails from "../components/ProductDetails.vue";
import Home from "../views/Home.vue";
import ProductList from "../views/ProductList.vue";


const routes = [
    {
        path: '/',
        component: Home
    },
    {
        path: '/products',
        component: ProductList
    },
    {
        path: '/details/:id', // <!--/details/1  -->
        component: ProductDetails
    },
    {
        path: '/cartitem',
        component: Carttem
    }
]


const router = createRouter({
    history: createWebHistory(),
    routes  
})

export default router