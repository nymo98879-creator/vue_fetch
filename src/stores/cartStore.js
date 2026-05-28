import { defineStore } from "pinia";




const cartStore = defineStore("card", {
    state: (state) => ({
        cart: []
    }),
    getters: {
        countCart: (state)=>{
            return state.cart.length
        }
    },
    actions: {
        addToCard(prodcut) {
            const exiting = this.cart.find(item =>
                item.id === prodcut.id
            )
            if (exiting) {
                exiting.qty++
            } else {
                this.cart.push({
                    ...prodcut,
                    qty: 1
                })
            }
        }
    }
})

export default cartStore













