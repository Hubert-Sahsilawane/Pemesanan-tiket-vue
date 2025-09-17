import { createRouter, createWebHistory } from "vue-router"
import DashboardLayout from "../layouts/DashboardLayout.vue"
import Dashboard from "../views/Dashboard.vue"
import Events from "../views/Events.vue"
import Bookings from "../views/Bookings.vue"
import Profile from "../views/Profile.vue"
import EditProfile from "../views/EditProfile.vue"
import Login from "../views/Login.vue"
import Register from "../views/Register.vue"
import BookingForm from "../views/BookingForm.vue"

const routes = [
  { path: "/login", component: Login },
  { path: "/register", component: Register },
  { path: "/bookings/:id", component: BookingForm },
  {
    path: "/",
    component: DashboardLayout,
    children: [
      { path: "dashboard", component: Dashboard },
      { path: "events", component: Events },
      { path: "bookings", component: Bookings },
      { path: "profile", component: Profile },
      { path: "edit-profile", component: EditProfile }, // 🔹 Tambah route baru
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
