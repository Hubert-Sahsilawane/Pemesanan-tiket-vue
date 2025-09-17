<template>
  <div class="min-h-screen bg-gray-100">
    <div class="bg-blue-700 h-48 relative">
      <div
        class="absolute left-1/2 bottom-0 transform -translate-x-1/2 translate-y-1/2"
      >
        <div
          class="w-32 h-32 rounded-full border-4 border-white overflow-hidden shadow-lg"
        >
          <img
            src="https://i.pravatar.cc/300"
            alt="Profile"
            class="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>

    <div v-if="user" class="mt-20 text-center">
      <h1 class="text-2xl font-bold text-gray-800">{{ user.name }}</h1>
      <p class="text-gray-500">{{ user.email }}</p>

      <div
        class="bg-white p-6 rounded-lg shadow mt-6 space-y-3 w-1/2 mx-auto"
      >
        <p><span class="font-semibold">Nama:</span> {{ user.name }}</p>
        <p><span class="font-semibold">Email:</span> {{ user.email }}</p>
        <p><span class="font-semibold">No HP:</span> {{ user.phone }}</p>
        <p><span class="font-semibold">Role ID:</span> {{ user.role_id }}</p>
      </div>

      <!-- 🔹 Tombol Edit Profil -->
      <router-link
        to="/edit-profile"
        class="inline-block mt-6 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
      >
        Edit Profile
      </router-link>
    </div>

    <div v-else class="text-center mt-20 text-gray-500">
      Loading profile...
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import api from "../api/axios"

const user = ref(null)

onMounted(async () => {
  try {
    const resUser = await api.get("/profile")
    console.log("User response:", resUser.data) // debug
    user.value = resUser.data
  } catch (err) {
    console.error("Gagal load data:", err)
  }
})
</script>
