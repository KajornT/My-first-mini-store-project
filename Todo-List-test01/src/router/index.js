import { createRouter, createWebHistory } from "vue-router"
import UserList from "../views/UserList.vue"
import EditList from "../views/EditList.vue"
import AddUser from "../views/AddUser.vue"

const routes = [
  {
    path: "/",
    name: "UserList",
    component: UserList,
  },
  {
    path: "/edit/:id",
    name: "EditList",
    component: EditList,
    props: true,
  },
  {
    path: "/add",
    name: "AddUser",
    component: AddUser,
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
