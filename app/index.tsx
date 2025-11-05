import "../global.css"
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import axios from 'axios';
import { SearchBar } from '../components/SearchBar';
import { PokemonCard } from '../components/PokemonCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Pokemon } from '../types/pokemon';
import { parsePokemonData } from '../utils/pokemonUtils';

const PokemonApp = () => {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [randomPokemon, setRandomPokemon] = useState<Pokemon[]>([]);

  useEffect(() => {
    loadRandomPokemon();
  }, []);

  const loadRandomPokemon = async () => {
    const randomIds = Array.from({ length: 6 }, () => Math.floor(Math.random() * 151) + 1);
    const promises = randomIds.map(id => fetchPokemonById(id));
    const results = await Promise.all(promises);
    setRandomPokemon(results.filter(p => p !== null) as Pokemon[]);
  };

  const fetchPokemonById = async (id: number): Promise<Pokemon | null> => {
    try {
      const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`);
      return parsePokemonData(response.data);
    } catch (error) {
      console.error('Error fetching pokemon by ID:', error);
      return null;
    }
  };

  const fetchPokemon = async (search: string) => {
    if (!search.trim()) {
      setError('Error 400: Por favor ingresa un nombre o ID válido.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axios.get(
        `https://pokeapi.co/api/v2/pokemon/${search.toLowerCase()}`
      );

      const pokemon = parsePokemonData(response.data);
      
      // Navegar a la página de detalle
      router.push(`/pokemon/${pokemon.id}`);
    } catch (err: any) {
      if (err.response) {
        // Error de respuesta del servidor
        if (err.response.status === 404) {
          setError(`Error 404: No se encontró ningún pokémon llamado "${search}".`);
        } else if (err.response.status === 500) {
          setError('Error 500: El servidor está teniendo problemas. Intenta más tarde.');
        } else if (err.response.status === 503) {
          setError('Error 503: El servicio no está disponible temporalmente.');
        } else {
          setError(`Error ${err.response.status}: Algo salió mal al buscar el pokémon.`);
        }
      } else if (err.request) {
        // Error de red (no hay respuesta)
        setError('Error de Red: No hay conexión a internet. Verifica tu conexión.');
      } else {
        // Otro tipo de error
        setError(`Error desconocido: ${err.message || 'Algo salió mal.'}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const renderHeader = () => (
    <View className="bg-red-700 pt-12 pb-6 px-4 border-b-8 border-gray-900">
      <View className="flex-row items-center justify-center mb-4">
        <View className="w-12 h-12 bg-white rounded-full border-4 border-gray-900 mr-3">
          <View className="w-full h-full rounded-full border-2 border-blue-400" />
        </View>
        <Text className="text-5xl font-black text-yellow-300" style={{ textShadowColor: '#1a1a1a', textShadowOffset: { width: 3, height: 3 }, textShadowRadius: 0 }}>
          POKÉDEX
        </Text>
      </View>
      <Text className="text-center text-white font-bold text-sm">
        ¡Atrapa información de todos!
      </Text>
    </View>
  );

  const renderPokemonList = () => (
    <View className="p-4">
      <Text 
        className="text-2xl font-black text-yellow-300 mb-4 text-center" 
        style={{ textShadowColor: '#1a1a1a', textShadowOffset: { width: 2, height: 2 }, textShadowRadius: 0 }}
      >
        POKÉMON DESTACADOS
      </Text>
      
      {randomPokemon.length > 0 ? (
        <>
          <View className="flex-row flex-wrap justify-between">
            {randomPokemon.map((poke) => (
              <PokemonCard
                key={poke.id}
                pokemon={poke}
                onPress={() => router.push(`/pokemon/${poke.id}`)}
              />
            ))}
          </View>
          
          <TouchableOpacity
            onPress={loadRandomPokemon}
            className="bg-green-500 p-4 rounded-xl border-4 border-gray-900 mt-2"
            style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.5, shadowRadius: 0 }}
          >
            <Text className="text-white font-black text-center text-lg uppercase">
              🔄 Cargar Más Pokémon
            </Text>
          </TouchableOpacity>
        </>
      ) : (
        <View className="bg-yellow-300 p-6 rounded-xl border-4 border-gray-900">
          <Text className="text-gray-900 font-bold text-center">
            Cargando Pokémon destacados...
          </Text>
        </View>
      )}
    </View>
  );

  return (
    <ScrollView className="flex-1 bg-red-600">
      {renderHeader()}
      
      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onSearch={() => fetchPokemon(searchTerm)}
        error={error}
      />

      {loading ? <LoadingSpinner /> : renderPokemonList()}

      <View className="h-8" />
    </ScrollView>
  );
};

export default PokemonApp;