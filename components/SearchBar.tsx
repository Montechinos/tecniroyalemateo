import React from 'react';
import { View, TextInput, TouchableOpacity, Text } from 'react-native';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (text: string) => void;
  onSearch: () => void;
  error?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  searchTerm,
  onSearchChange,
  onSearch,
  error,
}) => {
  return (
    <View className="p-4 bg-red-500">
      <View className="bg-white rounded-lg border-4 border-gray-900 overflow-hidden">
        <View className="flex-row items-center p-3">
          <TextInput
            className="flex-1 text-lg font-bold text-gray-800"
            placeholder="Buscar Pokémon por nombre o ID..."
            placeholderTextColor="#9CA3AF"
            value={searchTerm}
            onChangeText={onSearchChange}
            onSubmitEditing={onSearch}
          />
          <TouchableOpacity
            onPress={onSearch}
            className="bg-blue-500 p-3 rounded-lg border-2 border-gray-900 ml-2"
            style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.5, shadowRadius: 0 }}
          >
            <Text className="text-2xl">🔍</Text>
          </TouchableOpacity>
        </View>
      </View>

      {error ? (
        <View className="mt-3 bg-red-800 p-3 rounded-lg border-4 border-gray-900">
          <Text className="text-white font-bold text-center">{error}</Text>
        </View>
      ) : null}
    </View>
  );
};