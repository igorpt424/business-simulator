<template>
    <div class="wrapper">
        <p class="title">У вас {{ store.cars.length }} машин</p>
        <div v-for="item in store.cars.length" :key="item.id">
            <img src="../assets/1653412451.jpeg" alt="" class="img">
        </div>
        <p class="title">Вы можете купить машину</p>
        <div class="buy">
            
            <img src="../assets/1653412451.jpeg" alt="" class="img">
            <button class="btn" @click="AddCar"> Купить</button>
            <img src="../assets/1354960.png" alt="" class="iconmonney">
            <p>{{ price_car }}</p>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRootStore } from '../stores/root'

const store = useRootStore()

const price_car = ref(0)
const price_carInsessionstorrage = sessionStorage.getItem('pricecar')
if(price_carInsessionstorrage){
  price_car.value = Number(price_carInsessionstorrage) 
}
function AddCar(){
    if(store.monney - price_car.value >= 0){
        store.addCar(price_car.value)  
        price_car.value += 30000
        sessionStorage.setItem('pricecar', price_car.value)
    }
  
  
}
</script>

<style lang="scss" scoped>
.wrapper{
   border-bottom: greenyellow solid 10px;
   border-top: greenyellow solid 10px; 
}
  div {
    
    div {
      .img {
        width: 200px;
      }
    }
    .buy {
        align-items: center;
        display: flex;
        gap: 20px;
    }
  }
 
</style>