import "../global.css"
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Stack } from 'expo-router';
import { SearchBar } from '../components/SearchBar';
import { PokemonDetail } from '../components/PokemonDetail';
import { PokemonCard } from '../components/PokemonCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Pokemon } from '../types/pokemon';
import { parsePokemonData } from '../utils/pokemonUtils';

const PokemonApp = () => {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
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
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      const data = await response.json();
      return parsePokemonData(data);
    } catch (error) {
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
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${search.toLowerCase()}`
      );
  
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(`Error 404: No se encontró ningún pokémon llamado "${search}".`);
        } else if (response.status === 500) {
          throw new Error('Error 500: El servidor está teniendo problemas. Intenta más tarde.');
        } else if (response.status === 503) {
          throw new Error('Error 503: El servicio no está disponible temporalmente.');
        } else {
          throw new Error(`Error ${response.status}: Algo salió mal al buscar el pokémon.`);
        }
      }
  
      const data = await response.json();
      setPokemon(parsePokemonData(data));
    } catch (err: any) {
      // Si el error ya tiene un mensaje personalizado, úsalo
      if (err.message.startsWith('Error')) {
        setError(err.message);
      } else if (err.name === 'TypeError') {
        setError('Error de Red: No hay conexión a internet. Verifica tu conexión.');
      } else {
        setError(`Error desconocido: ${err.message || 'Algo salió mal.'}`);
      }
      setPokemon(null);
    } finally {
      setLoading(false);
    }
  };

  // RENDERIZADO CONDICIONAL: Header
  const renderHeader = () => (
    <View className="bg-red-700 pt-12 pb-6 px-4 border-b-8 border-gray-900">
      <View className="flex-row items-center justify-center mb-4">
        <View className="w-12 h-12 bg-white rounded-full border-4 border-gray-900 mr-3">
          <View className="w-full h-full rounded-full border-2 border-blue-400" />
        </View>
        <Text className="text-5xl font-black text-yellow-300">
          POKÉDEX
        </Text>
      </View>
      <Text className="text-center text-white font-bold text-sm">
        ¡Atrapa información de todos!
      </Text>
    </View>
  );

  // RENDERIZADO CONDICIONAL: Contenido principal
  const renderContent = () => {
    // Si está cargando, mostrar spinner
    if (loading) {
      return <LoadingSpinner />;
    }

    // Si hay un pokémon seleccionado, mostrar detalles
    if (pokemon) {
      return (
        <>
          <PokemonDetail pokemon={pokemon} />
          <View className="p-4">
            <TouchableOpacity
              onPress={() => {
                setPokemon(null);
                setSearchTerm('');
              }}
              className="bg-yellow-400 p-4 rounded-xl border-4 border-gray-900"
              style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.5, shadowRadius: 0 }}
            >
              <Text className="text-gray-900 font-black text-center text-lg uppercase">
                ⬅️ Volver a la lista
              </Text>
            </TouchableOpacity>
          </View>
        </>
      );
    }

    // Si no hay pokémon seleccionado, mostrar lista de destacados
    return renderPokemonList();
  };

  // RENDERIZADO CONDICIONAL: Lista de pokémon destacados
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
                onPress={() => {
                  setPokemon(poke);
                  setSearchTerm('');
                }}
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
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView className="flex-1 bg-red-600">
        {renderHeader()}
        
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onSearch={() => fetchPokemon(searchTerm)}
          error={error}
        />

        {renderContent()}

        <View className="h-8" />
      </ScrollView>
    </>
  );
};

export default PokemonApp;