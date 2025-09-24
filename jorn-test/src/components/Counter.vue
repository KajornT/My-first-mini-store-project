<script setup>
import { ref , onMounted, defineProps } from 'vue';

const count = ref (0)

const increaseCounter = () => {
    count.value += 1
}

defineProps({
    messageTaxt: String,
    changeMessage: Function
})

onMounted(() => {
  console.log('on mounted at Counter.vue')
}) 

</script>


<template>
    <div>Hello {{ messageTaxt }}</div>
    <div>
        <input type="text" v-model="message"></input>
        <button @click="changeMessage(message)">Chsnge message from coundter</button>
    </div>
    
    
    <button @click="increaseCounter">click {{ count }} </button>
</template>