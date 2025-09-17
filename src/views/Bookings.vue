<template>
  <div>
    <h1 class="text-2xl font-bold mb-4">My Bookings 🎟️</h1>

    <div v-if="bookings.length === 0" class="text-gray-500">
      <p>No bookings yet.</p>
    </div>

    <!-- Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="b in bookings"
        :key="b.id"
        class="bg-white border rounded-2xl shadow p-4 hover:shadow-lg transition"
      >
        <h3 class="font-semibold text-lg text-gray-800">
          {{ b.event.nama_event }}
        </h3>
        <p class="text-sm text-gray-600">
          {{ b.event.lokasi }} | {{ b.event.tanggal }}
        </p>
        <p class="text-xs text-gray-500 mt-2">Ticket ID: {{ b.id }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import axios from "axios"

const bookings = ref([])

onMounted(async () => {
  const res = await axios.get(`${import.meta.env.VITE_API_URL}/bookings`, {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  })
  bookings.value = res.data.data
})
</script>
