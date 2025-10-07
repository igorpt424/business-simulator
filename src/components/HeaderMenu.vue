<template>
    <header class="head">
      <img src="../assets/Logo_yandex_taxi_app.png" class="logo">
      
      <div class="monney">
        <img src="../assets/1354960.png" class="iconmonney">
        <p class="monney_txt">{{ monney }} 🤑 🤑 🤑 🤑 🤑</p>
      </div>
    </header>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useRootStore } from '../stores/root'

const store = useRootStore()
const { monney } = storeToRefs(store)
</script>

<style lang="scss" scoped>
.head {
    display: flex;
    position: fixed;
    left: 50%;
    top: 0;
    background-color: aquamarine;
    padding: 20px;
    gap: 100px;
    align-items: center;
    border-bottom: greenyellow solid 10px;

.logo{
  width: 150px;
}

    .monney {
        display: flex;
        align-items: center;
        gap: 30px;

      .monney_txt {
        font-size: 30px;
      }
    }
  }
</style>