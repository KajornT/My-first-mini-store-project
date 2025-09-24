<script>
import { reactive} from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter()

const bookData = reactive({
    name: '',
    author: ''
})

const addBook = () => {
    console.log(bookData)
    router.push({
        name: 'book-list'
    })
}

</script>

<template>
  Book Update View
  <div>
    <div>
        Book name
        <input type="text" v-model="bookData.name">
    </div>
    <div>
        Book author
        <input type="text" v-model="bookData.author">
    </div>
    <button @click="addBook">Add Book</button>
  </div>
</template>