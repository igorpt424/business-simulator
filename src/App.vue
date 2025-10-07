<template>
  <div>
      <HeaderMenu></HeaderMenu>
      <Workers/>
      <Cars/>
      <div class="right">{{ store.eror }}</div>
  </div>
</template>

<script setup>
import HeaderMenu from './components/HeaderMenu.vue'
import Workers from './components/Workers.vue'
import Cars from './components/Cars.vue';
import { useRootStore } from './stores/root';

const store = useRootStore()
</script>

<style lang="scss">
.btn {
        margin: 20px;
        background-color: aqua;
        font-size: 30px;
        width: 200px;
        height: 50px;
        border-radius: 15px;
        border: rgb(10, 207, 141) solid 5px;
        
        &:hover {
          background-color: rgb(2, 225, 255);  
          transition-duration: 0.5s;
          border: rgb(0, 207, 141) solid 5px;
        }
      }
      .iconmonney {
        width: 150px;
      }
      .title {
        font-size: 30px;
    }
     body{
    background-color: aquamarine;
  }
.right{
  position: fixed;
  top: 50%;
  right: 25px;
  color: red;
  font-size: 25px;
}
</style>