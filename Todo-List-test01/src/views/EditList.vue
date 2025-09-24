<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const loading = ref(true)
const error = ref(null)

// local form copy — เพื่อให้ผู้ใช้แก้ก่อนกดยืนยัน (ไม่แก้ store โดยตรง)
const form = reactive({
  id: null,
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

onMounted(async () => {
  const id = route.params.id
  // หาใน store ก่อน
  const found = userStore.getById(id)
  if (found) {
    // คัดลอกค่าเข้า form (deep-ish copy)
    Object.assign(form, JSON.parse(JSON.stringify(found)))
    loading.value = false
    return
  }

  // ถ้าไม่เจอใน store ให้ fetch จาก API (fallback)
  try {
    loading.value = true
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    if (!res.ok) throw new Error('โหลดข้อมูลไม่สำเร็จ')
    const data = await res.json()
    Object.assign(form, data)
  } catch (err) {
    error.value = err.message || 'เกิดข้อผิดพลาด'
  } finally {
    loading.value = false
  }
})

// ตรวจสอบเบื้องต้นก่อน save (ตัวอย่างง่าย ๆ)
const validate = () => {
  if (!form.name || !form.email) {
    alert('กรุณากรอกชื่อและอีเมล')
    return false
  }
  return true
}

const saveUser = () => {
  if (!validate()) return

  const id = form.id ?? route.params.id
  // สร้าง payload ที่จะ merge ลงใน store
  const payload = {
    name: form.name,
    username: form.username,
    email: form.email,
    address: {
      street: form.address.street,
      suite: form.address.suite,
      city: form.address.city,
      zipcode: form.address.zipcode,
      geo: { lat: form.address.geo.lat, lng: form.address.geo.lng },
    },
    phone: form.phone,
    website: form.website,
    company: {
      name: form.company.name,
      catchPhrase: form.company.catchPhrase,
      bs: form.company.bs,
    },
  }

  const ok = userStore.editUser(id, payload)
  if (ok) {
    alert('บันทึกเรียบร้อย ✅')
    router.push('/')
  } else {
    // กรณีไม่เจอ user ใน store (ที่เป็นไปได้น้อยเพราะเรา fallback fetch ก่อน)
    alert('ไม่พบผู้ใช้ที่จะอัปเดต')
  }
}
</script>

<template>
  <div class="form-container">
    <h1 class="form-title">✏️ Edit User</h1>

    <p v-if="loading" class="loading-text">⏳ กำลังโหลด...</p>
    <p v-if="error" class="error-text">⚠️ {{ error }}</p>

    <div v-if="!loading" class="form-wrapper">
      <div class="form-section">
        <h2 class="section-title">📌 ข้อมูลทั่วไป</h2>
        <label class="form-label">ชื่อจริง
          <input v-model="form.name" placeholder="ชื่อจริง" class="form-input" />
        </label>
        <label class="form-label">ชื่อผู้ใช้
          <input v-model="form.username" placeholder="ชื่อผู้ใช้" class="form-input" />
        </label>
        <label class="form-label">Email
          <input v-model="form.email" placeholder="Email" class="form-input" />
        </label>
      </div>

      <div class="form-section">
        <h2 class="section-title">🏠 ที่อยู่</h2>
        <label class="form-label">ถนน
          <input v-model="form.address.street" placeholder="ถนน" class="form-input" />
        </label>
        <label class="form-label">ห้อง/อพาร์ตเมนต์
          <input v-model="form.address.suite" placeholder="ห้อง/อพาร์ตเมนต์" class="form-input" />
        </label>
        <label class="form-label">เมือง
          <input v-model="form.address.city" placeholder="เมือง" class="form-input" />
        </label>
        <label class="form-label">รหัสไปรษณีย์
          <input v-model="form.address.zipcode" placeholder="รหัสไปรษณีย์" class="form-input" />
        </label>
      </div>

      <div class="form-section">
        <h2 class="section-title">📍 พิกัด</h2>
        <div class="form-grid">
          <label class="form-label">ละติจูด
            <input v-model="form.address.geo.lat" placeholder="ละติจูด" class="form-input" />
          </label>
          <label class="form-label">ลองจิจูด
            <input v-model="form.address.geo.lng" placeholder="ลองจิจูด" class="form-input" />
          </label>
        </div>
      </div>

      <div class="form-section">
        <h2 class="section-title">📞 ข้อมูลติดต่อ</h2>
        <label class="form-label">เบอร์โทร
          <input v-model="form.phone" placeholder="เบอร์โทร" class="form-input" />
        </label>
        <label class="form-label">เว็บไซต์
          <input v-model="form.website" placeholder="เว็บไซต์" class="form-input" />
        </label>
      </div>

      <div class="form-section">
        <h2 class="section-title">🏢 ข้อมูลบริษัท</h2>
        <label class="form-label">ชื่อบริษัท
          <input v-model="form.company.name" placeholder="ชื่อบริษัท" class="form-input" />
        </label>
        <label class="form-label">สโลแกน
          <input v-model="form.company.catchPhrase" placeholder="สโลแกน" class="form-input" />
        </label>
        <label class="form-label">ธุรกิจ
          <input v-model="form.company.bs" placeholder="ธุรกิจ" class="form-input" />
        </label>
      </div>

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
  color: #374151;
}

.form-title {
  font-size: 1.8rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: .5rem;
}

.loading-text {
  color: #2563eb;
}
.error-text {
  color: #dc2626;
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
