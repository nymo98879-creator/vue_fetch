import axios from "axios";
import { defineStore } from "pinia";


const ProductStore = defineStore('products', {
    state:()=>({
        products: [] // product from api 
    }),
    getters:{
        // 
    },
    actions:{
        async fetchProducts(){
            const respone = await axios.get('https://fakestoreapi.com/products')
            this.products = respone.data 
        },
        async fetchProductById(id){
            const respone = await axios.get(`https://fakestoreapi.com/products/${id}`)
            this.products = respone.data
        }
    }

})

export default ProductStore



