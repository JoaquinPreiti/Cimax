<template>
    <div
        class="bg-gray-800 rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-300 flex flex-col">
        <!-- Imagen -->
        <img class="w-full h-full object-cover" :src="'https://image.tmdb.org/t/p/w500/' + movie.poster_path"
            :alt="movie.title + ' Poster'" />

        <!-- Contenido -->
        <div class="p-5 flex flex-col flex-1">
            <h2 class="text-xl font-bold text-white mb-2 truncate">
                {{ movie.title }}
            </h2>
            <p class="text-gray-300 text-sm line-clamp-3 flex-1">
                {{ movie.overview }}
            </p>

            <!-- Botones -->
            <div class="mt-4 flex gap-3">
                <button
                    class="flex-1 px-4 py-2 rounded-lg bg-yellow-400 text-white font-semibold hover:bg-yellow-500 transition shadow-md"
                    @click="showDetails(movie)">
                    Detalles
                </button>
                <button
                    class="flex-1 px-4 py-2 rounded-lg bg-pink-500 text-white font-semibold hover:bg-pink-400 transition shadow-md"
                    @click="agregarAFavoritos(movie)">
                    Favoritos
                </button>
            </div>
        </div>
    </div>

    <!-- Modal con Teleport -->
    <teleport to="body">
        <div v-if="isModalVisible"
            class="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
            <div class="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[80vh] flex flex-col overflow-hidden">
                <!-- Header -->
                <div class="flex justify-between items-center p-4 border-b">
                    <h5 class="text-xl font-bold text-gray-800">
                        Detalles de la Película
                    </h5>
                    <button type="button" class="text-gray-500 hover:text-red-500 transition" @click="hideModal">
                        ✕
                    </button>
                </div>

                <!-- Body con scroll interno -->
                <div class="p-5 overflow-y-auto">
                    <img class="w-full rounded-lg shadow-md mb-4"
                        :src="'https://image.tmdb.org/t/p/w500/' + selectedMovie.poster_path"
                        :alt="selectedMovie.title" />
                    <h3 class="text-2xl font-bold text-gray-900 mb-2">
                        {{ selectedMovie.title }}
                    </h3>
                    <p class="text-gray-700 mb-4">
                        {{ selectedMovie.overview }}
                    </p>
                    <p class="text-sm text-gray-600">
                        <span class="font-bold">Aprobación:</span>
                        {{ selectedMovie.vote_average }}
                    </p>
                    <p class="text-sm text-gray-600">
                        <span class="font-bold">Fecha de lanzamiento:</span>
                        {{ selectedMovie.release_date }}
                    </p>
                </div>

                <!-- Footer -->
                <div class="flex justify-end gap-3 p-4 border-t">
                    <button
                        class="px-4 py-2 rounded-lg bg-pink-500 text-white font-semibold hover:bg-pink-600 transition shadow-md"
                        @click="agregarAFavoritos(selectedMovie)">
                        Agregar a Favoritos
                    </button>
                </div>
            </div>
        </div>
    </teleport>
</template>

<script setup>
import { ref } from "vue";
import { addFavorite } from "../utils/indexedDB.js";

const props = defineProps({
    movie: Object,
});

const isModalVisible = ref(false);
const selectedMovie = ref({});

function showDetails(movie) {
    selectedMovie.value = movie;
    isModalVisible.value = true;
}

function hideModal() {
    isModalVisible.value = false;
}

async function agregarAFavoritos(movie) {
    await addFavorite(movie);
    Swal.fire({
        title: "¡Agregado con exito!",
        text: `La pelicula se agrego a favoritos con exito`,
        icon: "success",
        timerProgressBar: true,
        timer: 2500,
        showConfirmButton: false
    });
}
</script>
