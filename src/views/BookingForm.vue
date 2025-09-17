<template>
  <div class="max-w-lg mx-auto bg-white p-6 rounded-2xl shadow-lg">
    <h2 class="text-2xl font-bold mb-4 flex items-center gap-2">
      <span>🎟️</span> Booking Ticket
    </h2>
    <hr class="mb-4" />

    <div v-if="event">
      <h3 class="text-xl font-semibold">{{ event.nama_event }}</h3>
      <p class="text-gray-600">{{ event.lokasi }} | {{ event.tanggal }}</p>
      <p class="mt-2 font-bold text-green-600">
        Harga: Rp {{ event.harga_tiket }}
      </p>

      <div class="mt-4">
        <label class="block text-gray-700 mb-1">Jumlah Tiket</label>
        <input
          type="number"
          v-model="jumlahTiket"
          min="1"
          class="border rounded-lg px-3 py-2 w-24"
        />
      </div>

      <button
        @click="submitBooking"
        class="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition"
      >
        ✅ Confirm Booking
      </button>
    </div>

    <div v-else>
      <p class="text-gray-500">Loading event...</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import { useRoute } from "vue-router"
import api from "../api/axios"

const route = useRoute()
const event = ref(null)
const jumlahTiket = ref(1)
const bookingResult = ref(null)

onMounted(async () => {
  try {
    const res = await api.get(`/events/${route.params.id}`)
    event.value = res.data.data
  } catch (err) {
    console.error("Gagal load event", err)
  }
})

const submitBooking = async () => {
  try {
    const res = await api.post("/bookings", {
      event_id: route.params.id,
      jumlah_tiket: jumlahTiket.value,
    })

    bookingResult.value = res.data.booking // ✅ ambil dari "booking"

    alert(
      `Booking berhasil!\nKode: ${bookingResult.value.kode_booking}\nTotal: Rp ${bookingResult.value.total_harga}`
    )
  } catch (err) {
    console.error("Booking gagal:", err.response?.data || err.message)
    alert("Booking gagal!")
  }
}

</script>
