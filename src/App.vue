<template>
  <!-- HEADER -->
  <header class="bg-gray-950 shadow-md py-5">
    <div class="max-w-6xl mx-auto flex justify-between items-center px-4 py-3">
      <a href="/" class="flex items-center gap-3">
        <img src="/img/cimaxLogoNegativo.png" alt="Cinemax Logo" class="h-10">
        <img src="/img/logo2.png" alt="Cinemax Icon" class="h-8">
      </a>
    </div>
  </header>

  <main class="flex-1">

    <router-view />

  </main>

  <!-- FOOTER -->
  <footer class="bg-gray-950 border-t border-gray-800">
    <div class="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row justify-between items-center text-sm">
      <!-- Logo -->
      <div class="flex items-center gap-2 mb-4 md:mb-0">
        <img src="/img/logo2.png" alt="Iso Logo" class="h-4">
        <p class="text-gray-400">© 2024, Cimax.com, Inc.</p>
      </div>

      <!-- Autores -->
      <ul class="text-gray-400 flex items-center gap-2 space-y-1 text-center md:text-right">
        <li class="font-semibold text-white">Alumnos:</li>
        <li>Victoria Taño</li>
        <li>Joaquín Preiti</li>
      </ul>
    </div>
  </footer>
</template>

<script setup>

</script>