import "../global.css"
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView } from 'react-native';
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
      setError('Por favor ingresa un nombre o ID');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${search.toLowerCase()}`
      );

      if (!response.ok) {
        throw new Error('Pokémon no encontrado');
      }

      const data = await response.json();
      setPokemon(parsePokemonData(data));
    } catch (err) {
      setError('Pokémon no encontrado. Intenta con otro nombre o ID.');
      setPokemon(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView className="flex-1 bg-red-600">
        {/* Header */}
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

        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onSearch={() => fetchPokemon(searchTerm)}
          error={error}
        />

        {loading && <LoadingSpinner />}
        {pokemon && !loading && <PokemonDetail pokemon={pokemon} />}

        {!pokemon && !loading && (
          <View className="p-4">
            <Text className="text-2xl font-black text-yellow-300 mb-4 text-center">
              POKÉMON DESTACADOS
            </Text>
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
          </View>
        )}

        <View className="h-8" />
      </ScrollView>
    </>
  );
};

export default PokemonApp;