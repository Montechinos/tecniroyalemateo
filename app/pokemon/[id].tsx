import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import axios from 'axios';
import { PokemonDetail } from '../../components/PokemonDetail';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { Pokemon } from '../../types/pokemon';
import { parsePokemonData } from '../../utils/pokemonUtils';

const PokemonDetailPage = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      fetchPokemon(id as string);
    }
  }, [id]);

  const fetchPokemon = async (pokemonId: string) => {
    setLoading(true);
    setError('');

    try {
      // Validar que el ID sea un número válido
      const numericId = parseInt(pokemonId);
      if (isNaN(numericId) || numericId < 1 || numericId > 1010) {
        throw new Error(`Error 404: El ID "${pokemonId}" no es válido. Debe ser un número entre 1 y 1010.`);
      }

      const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`);
      setPokemon(parsePokemonData(response.data));
    } catch (err: any) {
      if (err.message && err.message.startsWith('Error')) {
        // Error de validación personalizado
        setError(err.message);
      } else if (err.response) {
        // Error de respuesta del servidor
        if (err.response.status === 404) {
          setError(`Error 404: No se encontró el pokémon con ID "${pokemonId}".`);
        } else if (err.response.status === 500) {
          setError('Error 500: El servidor está teniendo problemas. Intenta más tarde.');
        } else if (err.response.status === 503) {
          setError('Error 503: El servicio no está disponible temporalmente.');
        } else {
          setError(`Error ${err.response.status}: Algo salió mal al cargar el pokémon.`);
        }
      } else if (err.request) {
        // Error de red (no hay respuesta)
        setError('Error de Red: No hay conexión a internet. Verifica tu conexión.');
      } else {
        // Otro tipo de error
        setError(`Error desconocido: ${err.message || 'Algo salió mal.'}`);
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const goToPrevious = () => {
    const currentId = parseInt(id as string);
    if (currentId > 1) {
      router.push(`/pokemon/${currentId - 1}`);
    }
  };

  const goToNext = () => {
    const currentId = parseInt(id as string);
    if (currentId < 1010) {
      router.push(`/pokemon/${currentId + 1}`);
    }
  };

  const renderHeader = () => (
    <View className="bg-red-700 pt-12 pb-4 px-4 border-b-8 border-gray-900">
      <View className="flex-row items-center justify-between">
        <TouchableOpacity
          onPress={() => router.push('/')}
          className="bg-yellow-400 px-4 py-2 rounded-lg border-4 border-gray-900"
          style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.5, shadowRadius: 0 }}
        >
          <Text className="font-black text-gray-900">⬅️ VOLVER</Text>
        </TouchableOpacity>
        
        <View className="flex-row items-center">
          <View className="w-10 h-10 bg-white rounded-full border-4 border-gray-900 mr-2">
            <View className="w-full h-full rounded-full border-2 border-blue-400" />
          </View>
          <Text className="text-3xl font-black text-yellow-300">
            POKÉDEX
          </Text>
        </View>
      </View>
    </View>
  );

  const renderNavigationButtons = () => {
    const currentId = parseInt(id as string);
    
    return (
      <View className="p-4">
        <View className="flex-row justify-between gap-3">
          <TouchableOpacity
            onPress={goToPrevious}
            disabled={currentId <= 1}
            className={`flex-1 p-4 rounded-xl border-4 border-gray-900 ${
              currentId <= 1 ? 'bg-gray-400' : 'bg-blue-500'
            }`}
            style={{ 
              shadowColor: '#000', 
              shadowOffset: { width: 0, height: 4 }, 
              shadowOpacity: 0.5, 
              shadowRadius: 0,
              opacity: currentId <= 1 ? 0.5 : 1
            }}
          >
            <Text className="text-white font-black text-center text-lg">
              ⬅️ ANTERIOR
            </Text>
            {currentId > 1 && (
              <Text className="text-yellow-300 text-center font-bold text-xs mt-1">
                #{(currentId - 1).toString().padStart(3, '0')}
              </Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={goToNext}
            disabled={currentId >= 1010}
            className={`flex-1 p-4 rounded-xl border-4 border-gray-900 ${
              currentId >= 1010 ? 'bg-gray-400' : 'bg-green-500'
            }`}
            style={{ 
              shadowColor: '#000', 
              shadowOffset: { width: 0, height: 4 }, 
              shadowOpacity: 0.5, 
              shadowRadius: 0,
              opacity: currentId >= 1010 ? 0.5 : 1
            }}
          >
            <Text className="text-white font-black text-center text-lg">
              SIGUIENTE ➡️
            </Text>
            {currentId < 1010 && (
              <Text className="text-yellow-300 text-center font-bold text-xs mt-1">
                #{(currentId + 1).toString().padStart(3, '0')}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderError = () => (
    <View className="p-4">
      <View className="bg-red-800 p-6 rounded-xl border-4 border-gray-900">
        <Text className="text-white font-black text-center text-lg mb-4">
          {error}
        </Text>
        <TouchableOpacity
          onPress={() => router.push('/')}
          className="bg-yellow-400 p-3 rounded-lg border-4 border-gray-900 mt-2"
          style={{ 
            shadowColor: '#000', 
            shadowOffset: { width: 0, height: 2 }, 
            shadowOpacity: 0.5, 
            shadowRadius: 0 
          }}
        >
          <Text className="font-black text-gray-900 text-center">
            ⬅️ VOLVER AL INICIO
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <ScrollView className="flex-1 bg-red-600">
      {renderHeader()}

      {loading && <LoadingSpinner />}

      {error && !loading && renderError()}

      {pokemon && !loading && !error && (
        <>
          {renderNavigationButtons()}
          <PokemonDetail pokemon={pokemon} />
          {renderNavigationButtons()}
        </>
      )}

      <View className="h-8" />
    </ScrollView>
  );
};

export default PokemonDetailPage;