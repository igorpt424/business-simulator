import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useRootStore = defineStore('root', () => {
  const monney = ref(1000000)
  const workers = ref([1, 2])
  const cars = ref([1, 2, 3, 4, 5])
  const eror = ref('')
  const statys_eror = ref(200)

  const monneyINsessionStorage = sessionStorage.getItem('monney')
  if(monneyINsessionStorage){
    monney.value = Number(monneyINsessionStorage)
  }

  const workersINsessionStorage = sessionStorage.getItem('workers')
  if(workersINsessionStorage){
    workers.value = JSON.parse(workersINsessionStorage)
  }

  const carsINsessionStorage = sessionStorage.getItem('cars')
  if(carsINsessionStorage){
    cars.value = JSON.parse(carsINsessionStorage)
  }

  const price_worker = ref(0)
  const price_workerInsessionstorrage = sessionStorage.getItem('priceworker')
  if(price_workerInsessionstorrage){
    price_worker.value = Number(price_workerInsessionstorrage)
  }
  const max_new_worker = ref(5)
  const max_new_worker_sess = sessionStorage.getItem('max_new_worker')
  if(max_new_worker_sess){
      max_new_worker.value = Number(max_new_worker_sess)
  }


  function ErorValue(value){
    eror.value = value
    setTimeout(() => {
      eror.value = ''
    }, 6000)
  }

  function addMoney(count){
    if(monney.value + count < 0){
      ErorValue('У вас недостаточно денег!')
      statys_eror.value = 205
    } else{
      
      monney.value += count
      sessionStorage.setItem('monney', monney.value)
    }
  }
  function addWorker(price_worker){
      addMoney(-price_worker)
      if(statys_eror.value !== 205){
        workers.value.push(workers.value.length + 1)
        sessionStorage.setItem('workers', JSON.stringify(workers.value))
  } 
  }
  function addCar(price){
      addMoney(-price)
      cars.value.push(cars.value.length + 1)
      sessionStorage.setItem('cars', JSON.stringify(cars.value))
  }
  return { monney, workers, cars, eror, addMoney, addCar, addWorker, ErorValue }
})
