import React from 'react';
import { View, Text } from 'react-native';

interface StatBarProps {
  label: string;
  value: number;
  color: string;
}

export const StatBar: React.FC<StatBarProps> = ({ label, value, color }) => (
  <View className="mb-3">
    <View className="flex-row justify-between mb-1">
      <Text className="text-gray-700 font-bold text-xs uppercase">{label}</Text>
      <Text className="text-gray-900 font-bold">{value}</Text>
    </View>
    <View className="h-3 bg-gray-300 rounded-full border-2 border-gray-800 overflow-hidden">
      <View
        style={{
          width: `${(value / 255) * 100}%`,
          backgroundColor: color,
        }}
        className="h-full border-r-2 border-gray-800"
      />
    </View>
  </View>
);