<template>
    <div class="min-h-screen p-8 bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 text-white">
        <div class="max-w-7xl mx-auto flex justify-between items-center">
            <h1 class="text-4xl font-extrabold mb-8 text-center drop-shadow-lg">
                <i class="fa-solid fa-star text-yellow-400"></i> Mis Favoritos
            </h1>
            <router-link to="/"
                class="px-4 py-2 rounded-lg bg-pink-500 hover:bg-pink-400 text-white font-semibold shadow-md transition">
                <font-awesome-icon icon="house" /> Volver al inicio
            </router-link>
        </div>
        <!-- Título -->


        <!-- Si no hay favoritos -->
        <div v-if="favoritos.length === 0" class="text-gray-200 text-center text-lg">
            No tienes películas favoritas todavía.
        </div>

        <!-- Grid de favoritos -->
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            <div v-for="movie in favoritos" :key="movie.id"
                class="bg-white rounded-xl shadow-xl overflow-hidden transform hover:scale-105 transition">
                <!-- Imagen -->
                <img class="w-full object-cover" :src="'https://image.tmdb.org/t/p/w500/' + movie.poster_path"
                    :alt="movie.title" />

                <!-- Info -->
                <div class="p-4 flex flex-col gap-3">
                    <h2 class="font-bold text-gray-800 text-lg truncate">{{ movie.title }}</h2>

                    <button class="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                        @click="eliminar(movie.id)">
                        <font-awesome-icon icon="trash" /> Eliminar
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>


<script setup>
import { ref, onMounted } from "vue";
import { getFavorites, removeFavorite } from "../utils/indexedDB.js";

const favoritos = ref([]);

async function cargarFavoritos() {
    favoritos.value = await getFavorites();
}

async function eliminar(id) {
    await removeFavorite(id);
    await cargarFavoritos();
}

onMounted(() => {
    cargarFavoritos();
});
</script>
