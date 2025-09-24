// stores/user.js
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    list: [],              // รายการผู้ใช้ (single source of truth)
    statuses: ['active','inactive','pending'],
    loading: false,        // โหลดสถานะสำหรับ UI
    error: null,           // ข้อความ error ถ้ามี
  }),
  getters: {
    // คืน user ตาม id (รองรับ string/number)
    getById: (state) => (id) => state.list.find(u => String(u.id) === String(id)),
  },
  actions: {
    // โหลด users จาก API (มี error handling)
    async loadUsers() {
      this.loading = true
      this.error = null
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users')
        if (!res.ok) throw new Error(`โหลดข้อมูลไม่สำเร็จ (${res.status})`)
        const data = await res.json()
        // เพิ่ม property status ให้ทุก user (เพื่อให้โครงข้อมูล uniform)
        this.list = data.map(u => ({ ...u, status: 'active' }))
      } catch (err) {
        this.error = err.message || 'เกิดข้อผิดพลาด'
        console.error('loadUsers error:', err)
        throw err
      } finally {
        this.loading = false
      }
    },

    // เพิ่ม user ใหม่ลง list (client-side only)
    addUser(newUser) {
      // สร้าง object ที่มีโครงเต็มเพื่อให้ template ปลอดภัยต่อการเข้าถึงฟิลด์ต่าง ๆ
      const id = Date.now() // id แบบชั่วคราว
      const user = {
        id,
        name: newUser.name || '',
        username: newUser.username || '',
        email: newUser.email || '',
        address: {
          street: newUser.address?.street || '',
          suite: newUser.address?.suite || '',
          city: newUser.address?.city || '',
          zipcode: newUser.address?.zipcode || '',
          geo: {
            lat: newUser.address?.geo?.lat || '',
            lng: newUser.address?.geo?.lng || '',
          },
        },
        phone: newUser.phone || '',
        website: newUser.website || '',
        company: {
          name: newUser.company?.name || '',
          catchPhrase: newUser.company?.catchPhrase || '',
          bs: newUser.company?.bs || '',
        },
        status: 'active',
      }
      this.list.unshift(user) // เพิ่มที่ตำแหน่งแรก
      return user
    },

    // แก้ user โดยใช้ id และ payload (partial update allowed)
    editUser(id, payload) {
      const index = this.list.findIndex(u => String(u.id) === String(id))
      if (index === -1) return false
      // merge - ถ้า payload มี address/company ให้ merge ลงไปด้วย
      const existing = this.list[index]
      this.list[index] = {
        ...existing,
        ...payload,
        address: {
          ...existing.address,
          ...(payload.address || {}),
          geo: {
            ...existing.address?.geo,
            ...(payload.address?.geo || {})
          }
        },
        company: {
          ...existing.company,
          ...(payload.company || {})
        }
      }
      return true
    },

    // ลบ user
    removeUser(id) {
      this.list = this.list.filter(u => String(u.id) !== String(id))
    }
  }
})
