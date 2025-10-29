import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';

export const LoadingSpinner: React.FC = () => (
  <View className="p-8">
    <ActivityIndicator size="large" color="#FCD34D" />
    <Text className="text-center text-white font-bold mt-4">
      Buscando Pokémon...
    </Text>
  </View>
);