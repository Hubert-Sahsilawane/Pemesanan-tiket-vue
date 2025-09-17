<script setup>
import { ref, onMounted } from "vue"
import axios from "axios"

const events = ref([])

onMounted(async () => {
  try {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/events`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
    console.log("Event API:", res.data) // debug dulu
    events.value = res.data.data // karena backend kasih { data: [...] }
  } catch (error) {
    console.error("Gagal ambil event:", error)
  }
})
</script>

<template>
  <div class="p-6">
    <h2 class="text-2xl font-bold mb-4">🎉 Event Highlights</h2>

    <!-- kalau masih loading -->
    <div v-if="events.length === 0" class="text-gray-500">
      Belum ada event tersedia...
    </div>

    <!-- daftar event -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="event in events"
        :key="event.id"
        class="border rounded-lg shadow hover:shadow-lg p-4 cursor-pointer bg-white"
        @click="$router.push(`/events/`)"
      >
        <h3 class="text-lg font-semibold mb-2">
          {{ event.nama_event ?? 'Tanpa Judul' }}
        </h3>
        <p class="text-sm text-gray-600">📍 {{ event.lokasi }}</p>
        <p class="text-sm text-gray-600">📅 {{ event.tanggal }}</p>
        <p class="text-sm text-gray-600">🎟 Rp{{ event.harga_tiket.toLocaleString() }}</p>
        <p class="mt-2 text-gray-700 line-clamp-2">
          {{ event.deskripsi }}
        </p>
      </div>
    </div>
  </div>
</template>
