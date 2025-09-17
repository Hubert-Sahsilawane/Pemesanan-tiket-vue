<template>
  <div class="flex h-screen">
    <!-- Sidebar -->
    <Sidebar />

    <!-- Content -->
    <main class="flex-1 bg-white overflow-y-auto">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import Sidebar from "@/components/Sidebar.vue"
</script>
