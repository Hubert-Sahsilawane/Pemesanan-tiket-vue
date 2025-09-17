<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center">
    <div class="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
      <h2 class="text-2xl font-bold text-center mb-6">Edit Profil</h2>

      <form @submit.prevent="updateProfile" class="space-y-4">
        <div>
          <label class="block text-sm font-medium">Nama</label>
          <input
            v-model="form.name"
            type="text"
            class="w-full mt-1 p-2 border rounded-md"
            required
          />
        </div>

        <div>
          <label class="block text-sm font-medium">Email</label>
          <input
            v-model="form.email"
            type="email"
            class="w-full mt-1 p-2 border rounded-md"
            required
          />
        </div>

        <div>
          <label class="block text-sm font-medium">No HP</label>
          <input
            v-model="form.phone"
            type="text"
            class="w-full mt-1 p-2 border rounded-md"
          />
        </div>

        <div>
          <label class="block text-sm font-medium">Password (kosongkan jika tidak ganti)</label>
          <input
            v-model="form.password"
            type="password"
            class="w-full mt-1 p-2 border rounded-md"
          />
        </div>

        <div v-if="errorMessage" class="text-red-500 text-sm">
          {{ errorMessage }}
        </div>
        <div v-if="successMessage" class="text-green-500 text-sm">
          {{ successMessage }}
        </div>

        <button
          type="submit"
          class="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:bg-gray-400"
          :disabled="loading"
        >
          {{ loading ? "Menyimpan..." : "Simpan Perubahan" }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import { useRouter } from "vue-router"
import api from "../api/axios"

const router = useRouter()

const form = ref({
  name: "",
  email: "",
  phone: "",
  password: "",
})

const loading = ref(false)
const errorMessage = ref("")
const successMessage = ref("")

// Ambil data profil saat halaman dibuka
onMounted(async () => {
  try {
    const res = await api.get("/profile")
    form.value = {
      name: res.data.name || "",
      email: res.data.email || "",
      phone: res.data.phone || "",
      password: "",
    }
  } catch (err) {
    console.error("Gagal ambil profil:", err)
    errorMessage.value = "Tidak bisa memuat data profil"
  }
})

// Update profil
const updateProfile = async () => {
  loading.value = true
  errorMessage.value = ""
  successMessage.value = ""

  try {
    const res = await api.put("/profile", form.value)
    successMessage.value = res.data.message
    // redirect balik ke profile setelah update
    setTimeout(() => {
      router.push("/profile")
    }, 1200)
  } catch (err) {
    if (err.response?.data?.message) {
      errorMessage.value = err.response.data.message
    } else {
      errorMessage.value = "Gagal update profil"
    }
  } finally {
    loading.value = false
  }
}
</script>
