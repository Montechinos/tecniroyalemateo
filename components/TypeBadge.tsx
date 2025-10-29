import React from 'react';
import { View, Text } from 'react-native';
import { getTypeColor } from '../utils/pokemonUtils';

interface TypeBadgeProps {
  type: string;
}

export const TypeBadge: React.FC<TypeBadgeProps> = ({ type }) => (
  <View
    style={{ backgroundColor: getTypeColor(type) }}
    className="px-4 py-2 rounded-lg border-4 border-gray-900"
  >
    <Text className="font-black text-white uppercase text-sm">
      {type}
    </Text>
  </View>
);