import React from 'react';
import { View, Text, Image } from 'react-native';
import { Pokemon } from '../types/pokemon';
import { StatBar } from './StatBar';
import { TypeBadge } from './TypeBadge';
import { GeminiChat } from './GeminiChat';

interface PokemonDetailProps {
  pokemon: Pokemon;
}

export const PokemonDetail: React.FC<PokemonDetailProps> = ({ pokemon }) => (
  <View className="p-4">
    <View className="bg-yellow-300 rounded-2xl border-8 border-gray-900 overflow-hidden">
      {/* Header del Pokémon */}
      <View className="bg-blue-600 p-4 border-b-4 border-gray-900">
        <View className="flex-row justify-between items-center">
          <Text className="text-3xl font-black text-white uppercase">
            {pokemon.name}
          </Text>
          <Text className="text-xl font-black text-yellow-300">
            #{pokemon.id.toString().padStart(3, '0')}
          </Text>
        </View>
      </View>

      {/* Imagen del Pokémon */}
      <View className="bg-white p-6 border-b-4 border-gray-900">
        <View className="bg-gray-200 rounded-xl border-4 border-gray-800 p-4">
          <Image
            source={{ uri: pokemon.image }}
            className="w-full h-64"
            resizeMode="contain"
          />
        </View>
      </View>

      {/* Tipos */}
      <View className="bg-white p-4 border-b-4 border-gray-900">
        <Text className="text-sm font-black text-gray-600 mb-2 uppercase">
          Tipo
        </Text>
        <View className="flex-row gap-2">
          {pokemon.types.map((type, index) => (
            <TypeBadge key={index} type={type} />
          ))}
        </View>
      </View>

      {/* Info Física */}
      <View className="bg-white p-4 border-b-4 border-gray-900">
        <Text className="text-sm font-black text-gray-600 mb-3 uppercase">
          Información Física
        </Text>
        <View className="flex-row justify-around">
          <View className="bg-blue-100 p-3 rounded-lg border-4 border-gray-900 flex-1 mr-2">
            <Text className="text-2xl text-center mb-1">📏</Text>
            <Text className="text-center font-black text-gray-800">
              {pokemon.height}m
            </Text>
            <Text className="text-center text-xs text-gray-600 font-bold">
              Altura
            </Text>
          </View>
          <View className="bg-green-100 p-3 rounded-lg border-4 border-gray-900 flex-1 ml-2">
            <Text className="text-2xl text-center mb-1">⚖️</Text>
            <Text className="text-center font-black text-gray-800">
              {pokemon.weight}kg
            </Text>
            <Text className="text-center text-xs text-gray-600 font-bold">
              Peso
            </Text>
          </View>
        </View>
      </View>

      {/* Estadísticas */}
      <View className="bg-white p-4 border-b-4 border-gray-900">
        <Text className="text-sm font-black text-gray-600 mb-3 uppercase">
          Estadísticas Base
        </Text>
        <StatBar label="HP" value={pokemon.stats.hp} color="#FF5959" />
        <StatBar label="Ataque" value={pokemon.stats.attack} color="#F5AC78" />
        <StatBar label="Defensa" value={pokemon.stats.defense} color="#FAE078" />
        <StatBar label="At. Esp." value={pokemon.stats.specialAttack} color="#9DB7F5" />
        <StatBar label="Def. Esp." value={pokemon.stats.specialDefense} color="#A7DB8D" />
        <StatBar label="Velocidad" value={pokemon.stats.speed} color="#FA92B2" />
        
        <View className="mt-4 bg-gray-800 p-3 rounded-lg border-4 border-gray-900">
          <Text className="text-white font-black text-center text-lg">
            Total: {Object.values(pokemon.stats).reduce((a, b) => a + b, 0)}
          </Text>
        </View>
      </View>

      {/* Habilidades */}
      <View className="bg-white p-4 border-b-4 border-gray-900">
        <Text className="text-sm font-black text-gray-600 mb-3 uppercase">
          Habilidades
        </Text>
        <View className="flex-row flex-wrap gap-2">
          {pokemon.abilities.map((ability, index) => (
            <View
              key={index}
              className="bg-purple-500 px-3 py-2 rounded-lg border-4 border-gray-900"
            >
              <Text className="font-black text-white text-xs uppercase">
                {ability.replace('-', ' ')}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* ⬇️⬇️⬇️ NUEVO: Chat con IA ⬇️⬇️⬇️ */}
      <GeminiChat 
        pokemonName={pokemon.name} 
        pokemonTypes={pokemon.types} 
      />
    </View>
  </View>
);