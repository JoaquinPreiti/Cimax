<template>
    <!-- Buscador -->
    <section class="bg-gradient-to-r from-red-600 via-pink-600 to-purple-600">
        <div class="max-w-4xl mx-auto flex items-center justify-center text-center px-4 py-10">
            <div class="w-full max-w-3xl mx-auto p-6 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg">
                <!-- Título -->
                <h1 class="text-3xl md:text-4xl font-bold mb-6 text-center text-white drop-shadow">
                    ¿Qué película vas a ver hoy?
                </h1>

                <!-- Formulario de búsqueda -->
                <form id="form" class="flex flex-col md:flex-row items-center justify-center gap-3 w-full mb-6">
                    <!-- Contenedor de búsqueda -->
                    <div
                        class="flex items-center w-full md:w-2/3 bg-white rounded-xl shadow-md overflow-hidden focus-within:ring-2 focus-within:ring-pink-500">
                        <span class="px-3 text-gray-500">
                            <font-awesome-icon icon="magnifying-glass" />
                        </span>
                        <input v-model="titulo" type="text" placeholder="Buscar por título..."
                            class="w-full px-3 py-2 text-gray-700 outline-none focus:bg-pink-50" />
                    </div>

                    <!-- Select de filtro -->
                    <select v-model="filtroAdulto"
                        class="px-4 py-2 rounded-xl bg-white shadow-md text-gray-700 outline-none focus:ring-2 focus:ring-pink-500 focus:bg-pink-50">
                        <option value="">Todas</option>
                        <option value="true">No Adultos</option>
                        <option value="false">Solo Adultos</option>
                    </select>
                </form>

                <!-- Separador -->
                <div class="w-2/3 mx-auto h-px bg-gradient-to-r from-transparent via-white/50 to-transparent mb-6">
                </div>

                <!-- Botones -->
                <div class="flex justify-center gap-4">
                    <button type="button" id="btnBuscar" @click="realizarBusqueda"
                        class="px-4 py-2 rounded-lg bg-blue-400 hover:bg-blue-500 text-white font-semibold shadow-md transition">
                        <font-awesome-icon icon="magnifying-glass" class="mr-2" /> Buscar
                    </button>
                    <router-link to="/favoritos"
                        class="px-4 py-2 rounded-lg bg-pink-500 hover:bg-pink-400 text-white font-semibold shadow-md transition">
                        <font-awesome-icon icon="star" class="mr-2" /> Favoritas
                    </router-link>
                </div>
            </div>

        </div>
        <div id="resultados" class="max-w-6xl mx-auto min-h-screen px-4 pb-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div v-for="movie in movies" :key="movie.id"
                class="bg-gray-800 rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-300">
                <MovieCard :movie="movie" />
            </div>
        </div>
    </section>
</template>

<script setup>
import { ref } from 'vue';
import MovieCard from './peliCard.vue';

const titulo = ref('');
const filtroAdulto = ref('');
const movies = ref([]);

async function realizarBusqueda() {
    try {
        const apiKey = 'd9f8901bd28b4f1405c103168a6467e0'; // Tu API Key de TMDb
        const endPoint = `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${titulo.value}`;
        const resp = await fetch(endPoint);
        const data = await resp.json();
        console.log('Respuesta de la API:', data);
        if (data.results && data.results.length > 0) {
            let resultados = data.results;
            if (filtroAdulto.value !== '') {
                const esAdulto = filtroAdulto.value === 'true';
                resultados = resultados.filter(movie => movie.adult === esAdulto);
            }
            movies.value = resultados;
            Swal.fire({
                title: "¡Pelicula encontrada!",
                text: `Se encontraron ${resultados.length} resultados.`,
                icon: "success",
                timerProgressBar: true,
                timer: 2500,
                showConfirmButton: false
            });
        } else {
            movies.value = [];
            Swal.fire({
                title: "Mmm, que extraño...",
                text: "No se han encontrado peliculas, intenta buscar nuevamente",
                icon: "question",
                timerProgressBar: true,
                timer: 2500,
                showConfirmButton: false
            });
        }
    } catch (error) {
        Swal.fire({
            icon: "error",
            title: "¡Ha ocurrido un error!",
            text: "Ocurrió un error en el servidor. Por favor, intenta nuevamente más tarde.",
            timerProgressBar: true,
            timer: 2500,
            showConfirmButton: false
        });
    }
}
</script>
