<template>
        <div>
          <p class="title">У вас {{ store.workers.length }} работников</p>  
          <div v-for="item in store.workers" class="workers">
            <img src="../assets/4344552.png" alt="" class="img">
            <div v-if="!workersId_ordersBolean[item - 1]" class="workers">
              <button class="btn" @click="pay_salary(item)" >Заплатить</button>
              <img src="../assets/1354960.png" alt="" class="iconmonney">
              <p class="title">400</p>
            </div>
            
            
          </div>
          <p class="title">Хотят стать вашими работниками</p>
          <div v-for="item in max_new_worker" class="workers">
                <img src="../assets/4344552.png" alt="" class="img">
                <button class="btn" @click="AddWorker">Взять</button>  
          </div>
          </div>
          
</template>

<script setup>
import { useRootStore } from '../stores/root'
import { ref, watch } from 'vue'

const store = useRootStore()
const workersId_ordersBolean = ref([])
const salary = []

const maintenance = ref(0)
const maintenance_insess = sessionStorage.getItem('maintenance')
if(maintenance_insess){
  maintenance.value = Number(maintenance_insess) 
}

const max_new_worker = ref(5)
const max_new_worker_sess = sessionStorage.getItem('max_new_worker')
if(max_new_worker_sess){
    max_new_worker.value = Number(max_new_worker_sess)
}

const workersId_ordersBolean_sess = sessionStorage.getItem('workersId_ordersBolean')
if(workersId_ordersBolean_sess){
  workersId_ordersBolean.value = JSON.parse(workersId_ordersBolean_sess) 
}

function pay_salary(index){
  if(store.monney >= 400){
    store.addMoney(-400)
    workersId_ordersBolean.value[index - 1] = true
    sessionStorage.setItem('workersId_ordersBolean', JSON.stringify(workersId_ordersBolean.value))
  }
}

function AddWorker(){
  if(store.cars.length >= store.workers.length + 1){
    store.addWorker(0) 
    workersId_ordersBolean.value.push(true)
    sessionStorage.setItem('workersId_ordersBolean', JSON.stringify(workersId_ordersBolean.value))
    max_new_worker.value -= 1
    sessionStorage.setItem('max_new_worker', max_new_worker.value)
  } else {
    store.ErorValue('Купите ему машину')
  }
    setTimeout(() => {
    max_new_worker.value += 1
    sessionStorage.setItem('max_new_worker', max_new_worker.value)
  }, 60000)
}
for(let i of store.workers){
  workersId_ordersBolean.value.push(true)
}

watch(() => maintenance.value >= 10, () => {
  maintenance.value = 0
  sessionStorage.setItem('maintenance', maintenance.value)
  const randint = Math.round(Math.random() * (5000 - 2000 + 1)) + 1000
  if(store.monney >= randint){
    store.addMoney(-randint)
    store.ErorValue('Техобслуживание! Списано автоматически!')
  } else {
    store.ErorValue('Техобслуживание! Вы абонкротились!!!!!!!')
  }
})

setInterval(function order(){
  let index = workersId_ordersBolean.value.indexOf(true) 
  if(index == -1){
      store.ErorValue('Заплатите зарплату работникам! Иначе вы не сможете брать новые заказы!')
  } else {
    salary.push(salary.length + 1)
    maintenance.value += 1
    sessionStorage.setItem('maintenance', maintenance.value)
    const randomdit = Math.random()
    if(randomdit >= 0.7){
      const intrandom = Math.round(Math.random() * (10000 - 1000 + 1)) + 1000
      if(store.monney >= intrandom){
        setTimeout(() => {
          store.addMoney(-intrandom)
        }, 6000)
        store.ErorValue('Штраф! Он списан автоматически!')
      } else {
        store.ErorValue('Штраф! Вы абонкротились!!!!!!')
        sessionStorage.clear()
      }
    }
    sessionStorage.setItem('maintenance', maintenance.value)
    workersId_ordersBolean.value[index] = false
    sessionStorage.setItem('workersId_ordersBolean', JSON.stringify(workersId_ordersBolean.value) )
    index = workersId_ordersBolean.value.indexOf(true)
    setTimeout(() => {
      store.addMoney(Math.floor(Math.random() * (5000 - 1000 + 1)) + 1000)
    }, 600)
  }
}, 10000)

</script>

<style lang="scss" scoped>

  div {
    .title {
        font-size: 30px;
    }
    .workers {
        display: flex;
        gap: 15px;
        align-items: center;
      .img {
        width: 100px;
      }
    }
  }
</style>