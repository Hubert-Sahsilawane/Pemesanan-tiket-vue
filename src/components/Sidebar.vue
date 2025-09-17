<template>
  <div class="h-screen w-64 bg-gray-900 text-white flex flex-col">
    <!-- Logo / Judul -->
    <div class="p-6 text-2xl font-bold border-b border-gray-700">
      🎫 TicketApp
    </div>

    <!-- Menu -->
    <nav class="flex-1 p-4">
      <ul class="space-y-3">
        <li>
          <RouterLink to="/dashboard" class="block px-4 py-2 rounded hover:bg-gray-700" active-class="bg-gray-700">
            📊 Dashboard
          </RouterLink>
        </li>
        <li>
          <RouterLink to="/events" class="block px-4 py-2 rounded hover:bg-gray-700" active-class="bg-gray-700">
            🎉 Events
          </RouterLink>
        </li>
        <li>
          <RouterLink to="/bookings" class="block px-4 py-2 rounded hover:bg-gray-700" active-class="bg-gray-700">
            🎟️ Booking
          </RouterLink>
        </li>
        <li>
          <RouterLink to="/profile" class="block px-4 py-2 rounded hover:bg-gray-700" active-class="bg-gray-700">
            👤 Profile
          </RouterLink>
        </li>
      </ul>
    </nav>

    <!-- Logout -->
    <div class="p-4 border-t border-gray-700">
      <button @click="logout" class="w-full px-4 py-2 bg-red-600 rounded hover:bg-red-700">
        🚪 Logout
      </button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router"

const router = useRouter()

const logout = () => {
  localStorage.removeItem("token")
  router.push("/login")
}
</script>
