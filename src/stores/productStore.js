import axios from "axios";
import { defineStore } from "pinia";


const ProductStore = defineStore('products', {
    state:()=>({
        products: [] ,// product from api 
        product: null,
        search: ''
    }),
    getters:{
        // search product
        filterproduct: (state)=>{
            return state.products.filter((product)=>(
                product.title.toLowerCase().includes((state.search || '').toLowerCase())
            ))  
        }
    },
    actions:{
        async fetchProducts() {
            const response = await axios.get('https://fakestoreapi.com/products')
            this.products = response.data // array ✔
        },

        async fetchProductById(id) {
            const response = await axios.get(`https://fakestoreapi.com/products/${id}`)
            this.product = response.data // single object ✔
        }
    }

})

export default ProductStore



