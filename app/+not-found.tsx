import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function NotFoundScreen() {
  const router = useRouter();

  return (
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
      </View>

      {/* Error 404 */}
      <View className="flex-1 justify-center items-center p-8 min-h-screen">
        <View className="bg-yellow-300 rounded-2xl border-8 border-gray-900 p-8 w-full max-w-md">
          {/* Código de error */}
          <View className="bg-red-600 p-4 rounded-xl border-4 border-gray-900 mb-6">
            <Text className="text-white font-black text-center text-6xl">
              404
            </Text>
          </View>

          {/* Título del error */}
          <Text className="text-gray-900 font-black text-2xl text-center mb-4">
            RUTA NO ENCONTRADA
          </Text>

          {/* Descripción */}
          <View className="bg-white p-4 rounded-xl border-4 border-gray-900 mb-6">
            <Text className="text-gray-700 font-bold text-center text-base">
              ¡Ups! Parece que esta ruta no existe en la Pokédex.
            </Text>
            <Text className="text-gray-600 text-center text-sm mt-2">
              Puede que hayas seguido un enlace roto o que la página haya sido movida.
            </Text>
          </View>

          {/* Emoji de Pokéball perdida */}
          <View className="mb-6">
            <Text className="text-center text-8xl">
              🔴
            </Text>
            <Text className="text-center text-gray-700 font-bold mt-2">
              Pokéball perdida
            </Text>
          </View>

          {/* Botones de navegación */}
          <View className="gap-3">
            <TouchableOpacity
              onPress={() => router.push('/')}
              className="bg-blue-500 p-4 rounded-xl border-4 border-gray-900"
              style={{ 
                shadowColor: '#000', 
                shadowOffset: { width: 0, height: 4 }, 
                shadowOpacity: 0.5, 
                shadowRadius: 0 
              }}
            >
              <Text className="text-white font-black text-center text-lg">
                🏠 IR AL INICIO
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.replace('/')}
              className="bg-gray-700 p-4 rounded-xl border-4 border-gray-900"
              style={{ 
                shadowColor: '#000', 
                shadowOffset: { width: 0, height: 4 }, 
                shadowOpacity: 0.5, 
                shadowRadius: 0 
              }}
            >
              <Text className="text-white font-black text-center text-lg">
                ⬅️ VOLVER ATRÁS
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Info adicional */}
        <View className="mt-8 bg-red-800 p-4 rounded-xl border-4 border-gray-900 w-full max-w-md">
          <Text className="text-yellow-300 font-bold text-center text-sm">
            💡 Tip: Verifica que la URL esté correcta
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}