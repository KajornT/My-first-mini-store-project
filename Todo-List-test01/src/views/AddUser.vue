<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const router = useRouter()
const userStore = useUserStore()

const user = reactive({
  name: '',
  username: '',
  email: '',
  address: {
    street: '',
    suite: '',
    city: '',
    zipcode: '',
    geo: { lat: '', lng: '' },
  },
  phone: '',
  website: '',
  company: { name: '', catchPhrase: '', bs: '' },
})

const validate = () => {
  if (!user.name || !user.email) {
    alert('กรุณากรอกชื่อและอีเมล')
    return false
  }
  return true
}

const saveUser = () => {
  if (!validate()) return
  userStore.addUser(user)
  alert(`เพิ่ม User: ${user.name} เรียบร้อย ✅`)
  router.push('/')
}
</script>

<template>
  <div class="form-container">
    <h1 class="form-title">➕ Add User</h1>
    <div class="form-wrapper">
      <!-- ข้อมูลทั่วไป -->
      <div class="form-section">
        <h2 class="section-title">📌 ข้อมูลทั่วไป</h2>
        <label class="form-label">ชื่อจริง
          <input v-model="user.name" placeholder="ชื่อจริง" class="form-input" />
        </label>
        <label class="form-label">ชื่อผู้ใช้
          <input v-model="user.username" placeholder="ชื่อผู้ใช้" class="form-input" />
        </label>
        <label class="form-label">Email
          <input v-model="user.email" placeholder="Email" class="form-input" />
        </label>
      </div>

      <!-- ที่อยู่ -->
      <div class="form-section">
        <h2 class="section-title">🏠 ที่อยู่</h2>
        <label class="form-label">ถนน
          <input v-model="user.address.street" placeholder="ถนน" class="form-input" />
        </label>
        <label class="form-label">ห้อง/อพาร์ตเมนต์
          <input v-model="user.address.suite" placeholder="ห้อง/อพาร์ตเมนต์" class="form-input" />
        </label>
        <label class="form-label">เมือง
          <input v-model="user.address.city" placeholder="เมือง" class="form-input" />
        </label>
        <label class="form-label">รหัสไปรษณีย์
          <input v-model="user.address.zipcode" placeholder="รหัสไปรษณีย์" class="form-input" />
        </label>
      </div>

      <!-- พิกัด -->
      <div class="form-section">
        <h2 class="section-title">📍 พิกัด</h2>
        <div class="form-grid">
          <label class="form-label">ละติจูด
            <input v-model="user.address.geo.lat" placeholder="ละติจูด" class="form-input" />
          </label>
          <label class="form-label">ลองจิจูด
            <input v-model="user.address.geo.lng" placeholder="ลองจิจูด" class="form-input" />
          </label>
        </div>
      </div>

      <!-- ข้อมูลติดต่อ -->
      <div class="form-section">
        <h2 class="section-title">📞 ข้อมูลติดต่อ</h2>
        <label class="form-label">เบอร์โทร
          <input v-model="user.phone" placeholder="เบอร์โทร" class="form-input" />
        </label>
        <label class="form-label">เว็บไซต์
          <input v-model="user.website" placeholder="เว็บไซต์" class="form-input" />
        </label>
      </div>

      <!-- ข้อมูลบริษัท -->
      <div class="form-section">
        <h2 class="section-title">🏢 ข้อมูลบริษัท</h2>
        <label class="form-label">ชื่อบริษัท
          <input v-model="user.company.name" placeholder="ชื่อบริษัท" class="form-input" />
        </label>
        <label class="form-label">สโลแกน
          <input v-model="user.company.catchPhrase" placeholder="สโลแกน" class="form-input" />
        </label>
        <label class="form-label">ธุรกิจ
          <input v-model="user.company.bs" placeholder="ธุรกิจ" class="form-input" />
        </label>
      </div>

      <!-- ปุ่ม Action -->
      <div class="form-actions">
        <button @click="saveUser" class="btn btn-save">💾 Save</button>
        <button @click="router.push('/')" class="btn btn-back">⬅️ Back</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.form-container {
  max-width: 700px;
  margin: 2rem auto;
  padding: 2rem;
  background: #fff;
  border-radius: 1rem;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

.form-title {
  font-size: 1.8rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: .5rem;
  color: #374151;
}

.form-wrapper {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.form-section {
  border-bottom: 1px solid #e5e7eb;
  padding-bottom: 1.5rem;
}

.section-title {
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #374151;
}

.form-label {
  display: block;
  margin-bottom: 1rem;
  font-weight: 500;
  color: #374151;
}

.form-input {
  width: 100%;
  padding: .6rem;
  border: 1px solid #d1d5db;
  border-radius: .5rem;
  margin-top: .3rem;
  transition: border-color .2s, box-shadow .2s;
}

.form-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59,130,246,.2);
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 2rem;
}

.btn {
  padding: 0.6rem 1.2rem;
  font-size: 1rem;
  border-radius: 0.5rem;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}

.btn-save {
  background-color: #3b82f6;
  color: white;
}
.btn-save:hover {
  background-color: #2563eb;
}

.btn-back {
  background-color: #f3f4f6;
  color: #374151;
}
.btn-back:hover {
  background-color: #e5e7eb;
}
</style>
