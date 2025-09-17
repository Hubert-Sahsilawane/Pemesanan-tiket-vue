<template>
  <div>
    <h1 class="text-2xl font-bold mb-4">Available Events 🎉</h1>
    <div v-for="event in events" :key="event.id" class="border p-4 rounded mb-3">
      <h3 class="font-semibold text-lg">{{ event.nama_event }}</h3>
      <p>{{ event.lokasi }} | {{ event.tanggal }}</p>
      <p>Harga: Rp {{ event.harga_tiket }}</p>
      <button
        @click="goToBooking(event.id)"
        class="mt-2 bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">
        Book Ticket
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import { useRouter } from "vue-router"
import axios from "axios"

const events = ref([])
const router = useRouter()

onMounted(async () => {
  const res = await axios.get(`${import.meta.env.VITE_API_URL}/events`, {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
  })
  events.value = res.data.data
})

const goToBooking = (eventId) => {
  router.push(`/bookings/${eventId}`)
}
</script>

