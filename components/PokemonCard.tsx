import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Pokemon } from '../types/pokemon';

interface PokemonCardProps {
  pokemon: Pokemon;
  onPress: () => void;
}

export const PokemonCard: React.FC<PokemonCardProps> = ({ pokemon, onPress }) => (
  <TouchableOpacity
    onPress={onPress}
    className="w-[48%] bg-white rounded-xl border-4 border-gray-900 mb-4 overflow-hidden"
    style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.5, shadowRadius: 0 }}
  >
    <View className="bg-gray-200 p-3 border-b-4 border-gray-900">
      <Image
        source={{ uri: pokemon.image }}
        className="w-full h-32"
        resizeMode="contain"
      />
    </View>
    <View className="p-3 bg-blue-500">
      <Text className="font-black text-white text-center uppercase">
        {pokemon.name}
      </Text>
      <Text className="text-yellow-300 text-center font-bold text-xs">
        #{pokemon.id.toString().padStart(3, '0')}
      </Text>
    </View>
  </TouchableOpacity>
);