<script setup>
  import { computed, ref, onMounted, watch} from 'vue';

  const isLoading = ref(false)
  const isUpdated = ref(false)
  const isValid = ref(true)

  const validateName = (name) => {
  const re = /\d/
  return !re.test(name)
}

const validateEmail = (email) => {
  return email.includes('@')
}

  const firstName = ref('')
  const lastName = ref('')
  const email = ref('')
  const errors = ref({})
  

  const fullname = computed(() => {
    return `${firstName.value} ${lastName.value}`
  })

  const UpdateProflie = async () => {
    isLoading.value = true
    await (new Promise(resolve => setTimeout(resolve, 2000)))
    isLoading.value = false
    isUpdated.value = true
  }



  watch([firstName, lastName, email], () => {
    isValid.value = true
    isUpdated.value = false
    errors.value = {}

    if (!validateName(firstName.value)){
      isValid.value = false
      errors.value.firstName = 'ชื่อจริงไม่ถูกต้อง'
    }
    if (!validateName(lastName.value)){
      isValid.value = false
      errors.value.lastName = 'นามสกุลไม่ถูกต้อง'
    }
    if (!validateEmail(email.value)){
      isValid.value = false
      errors.value.email = 'อีเมลไม่ถูกต้อง'
    }
  })

  onMounted(() => {
    firstName.value = 'test'
    lastName.value = 'นามสกุล'
    email.value = 'test@email.com'
  })

</script>

<template>
<div class="container">
  <div>
    <Div>Fullname: {{ fullname }} </Div>
    <Div>email: {{ email }}</Div>
  </div>
  <div>
    <div>Firstname : </div> 
    <input type="text" v-model="firstName"></input>
    <div class="errors">{{ errors.firstName }}</div>
  </div>
  <div>
    <div>Lastname : </div> 
    <input type="text" v-model="lastName"></input>
    <div class="errors">{{ errors.lastName }}</div>
  </div>
  <div>
    <div>Email : </div> 
    <input type="text" v-model="email"></input>
    <div class="errors">{{ errors.email }}</div>
  </div>
  <div v-if="isLoading" class="loading">
    Loading....
  </div>
  <button :disabled="!isValid" class="button" @click="UpdateProflie()">Update profile</button>
  <div v-if="isUpdated" >
    Profile update เรียบร้อย
  </div>
</div>

</template>

<style>
.container {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  max-width: 320px;
  margin: 0 auto;
}

.container > div {
  width: 100% ;
  height: 50px ;
}

.loading {
  background-color: cadetblue;
  width: 100%;
  height: 25px;
  padding: 20px;
  box-sizing: border-box;
  margin: 10px 0;
}

.button {
  width: 100% ;
  height: 24px;
  margin: 20px;
}
.errors {
  color: red;

}

input {
  width: 100% ;
}
</style>

