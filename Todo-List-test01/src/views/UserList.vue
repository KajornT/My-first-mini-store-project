<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const router = useRouter()
const userStore = useUserStore()

// ดึงค่า reactive จาก store (computed wrapper)
const users = computed(() => userStore.list)
const loading = computed(() => userStore.loading)
const error = computed(() => userStore.error)

// โหลดข้อมูลตอน mount ถ้ายังไม่มีข้อมูล (ป้องกันโหลดซ้ำ)
onMounted(async () => {
  if (!userStore.list.length) {
    try {
      await userStore.loadUsers()
    } catch (e) {
      // error เก็บอยู่ใน store.error แล้ว
    }
  }
})

const goEdit = (id) => {
  router.push({ name: 'EditList', params: { id } })
}

const goAdd = () => {
  router.push({ name: 'AddUser' })
}

const removeUser = (id) => {
  if (confirm('คุณต้องการลบ User นี้ใช่หรือไม่?')) {
    userStore.removeUser(id)
  }
}
</script>

<template>
  <div class="list-container">
    <h1 class="list-title">👥 Users List</h1>
    <div class="actions">
      <button @click="goAdd" class="btn btn-add">➕ Add User</button>
    </div>

    <p v-if="loading" class="loading-text">⏳ กำลังโหลด...</p>
    <p v-if="error" class="error-text">{{ error }}</p>

    <ul v-if="!loading && !error" class="user-list">
      <li v-for="user in users" :key="user.id" class="user-card">
        <div class="user-info">
          <p><strong>ชื่อจริง:</strong> {{ user.name }}</p>
          <p><strong>ชื่อผู้ใช้:</strong> {{ user.username }}</p>
          <p><strong>Email:</strong> {{ user.email }}</p>

          <p><strong>ที่อยู่:</strong></p>
          <p>
            ถนน: {{ user.address?.street }},
            ห้อง/อพาร์ตเมนต์: {{ user.address?.suite }},
            เมือง: {{ user.address?.city }},
            รหัสไปรษณีย์: {{ user.address?.zipcode }}
          </p>
          <p>
            พิกัด: ละติจูด {{ user.address?.geo?.lat }},
            ลองจิจูด {{ user.address?.geo?.lng }}
          </p>

          <p><strong>เบอร์โทร:</strong> {{ user.phone }}</p>
          <p><strong>เว็บไซต์:</strong> {{ user.website }}</p>

          <p><strong>บริษัท:</strong></p>
          <p>ชื่อบริษัท: {{ user.company?.name }}</p>
          <p>สโลแกน: {{ user.company?.catchPhrase }}</p>
          <p>ธุรกิจ: {{ user.company?.bs }}</p>
        </div>

        <div class="actions">
          <button @click="goEdit(user.id)" class="btn btn-edit">✏️ Edit</button>
          <button @click="removeUser(user.id)" class="btn btn-delete">🗑️ Delete</button>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.list-container {
  max-width: 800px;
  margin: 2rem auto;
  padding: 1rem;
}
.list-title {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
  color: #fff;
}
.user-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.user-card {
  border: 1px solid #ddd;
  border-radius: 0.75rem;
  padding: 1rem;
  background-color: #fff;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  color: #374151;
}
.user-info {
  flex: 1;
}
.actions {
  margin-left: 1rem;
}
.btn {
  padding: 0.5rem 1rem;
  font-size: 0.95rem;
  border-radius: 0.5rem;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}
.btn-edit {
  background-color: #3b82f6;
  color: #fff;
}
.btn-edit:hover {
  background-color: #2563eb;
}
.loading-text {
  color: #6b7280;
}
.error-text {
  color: #ef4444;
}
</style>