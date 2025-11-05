import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { GoogleGenAI } from '@google/genai';

interface GeminiChatProps {
  pokemonName: string;
  pokemonTypes: string[];
}

export const GeminiChat: React.FC<GeminiChatProps> = ({ pokemonName, pokemonTypes }) => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const APIKEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;

  const requestGemini = async (userPrompt: string) => {
    if (!userPrompt.trim()) {
      setError('Por favor escribe una pregunta');
      return;
    }

    setIsLoading(true);
    setError('');
    setResponse('');

    try {
      const ai = new GoogleGenAI({ apiKey: APIKEY || '' });

      // Contexto sobre el Pokémon actual
      const context = `Eres un experto en Pokémon. Estás hablando sobre ${pokemonName}, 
      un Pokémon de tipo ${pokemonTypes.join(' y ')}. 
      Responde de forma breve y clara (máximo 3-4 líneas) la siguiente pregunta: ${userPrompt}`;

      const result = await ai.models.generateContent({
        model: 'gemini-2.0-flash-exp',
        contents: context,
      });

      if (result.text) {
        setResponse(result.text);
      } else {
        throw new Error('No se pudo obtener una respuesta');
      }
    } catch (err: any) {
      console.error('Error con Gemini:', err);
      setError('Error al conectar con la IA. Verifica tu API Key.');
    } finally {
      setIsLoading(false);
    }
  };

  const quickQuestions = [
    '¿Cuáles son sus debilidades?',
    '¿Cómo evoluciona?',
    '¿Dónde lo encuentro?',
    '¿Cuáles son sus mejores movimientos?',
  ];

  return (
    <View className="bg-white p-4 border-t-4 border-gray-900">
      <View className="mb-3">
        <Text className="text-lg font-black text-gray-900 mb-2 uppercase">
          🤖 Pregunta a la IA sobre {pokemonName}
        </Text>
      </View>

      {/* Preguntas rápidas */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-3">
        <View className="flex-row gap-2">
          {quickQuestions.map((question, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => {
                setPrompt(question);
                requestGemini(question);
              }}
              className="bg-purple-100 px-3 py-2 rounded-lg border-2 border-purple-400"
            >
              <Text className="text-purple-700 font-bold text-xs">
                {question}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Input de pregunta */}
      <View className="flex-row gap-2 mb-3">
        <TextInput
          className="flex-1 bg-gray-100 p-3 rounded-lg border-2 border-gray-300 font-bold"
          placeholder="Escribe tu pregunta..."
          placeholderTextColor="#9CA3AF"
          value={prompt}
          onChangeText={setPrompt}
          editable={!isLoading}
        />
        <TouchableOpacity
          onPress={() => requestGemini(prompt)}
          disabled={isLoading}
          className={`px-4 py-3 rounded-lg border-2 border-gray-900 ${
            isLoading ? 'bg-gray-400' : 'bg-purple-500'
          }`}
          style={{ 
            shadowColor: '#000', 
            shadowOffset: { width: 0, height: 2 }, 
            shadowOpacity: 0.5, 
            shadowRadius: 0 
          }}
        >
          <Text className="text-white font-black text-lg">
            {isLoading ? '⏳' : '🚀'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Loading */}
      {isLoading && (
        <View className="bg-purple-100 p-4 rounded-lg border-2 border-purple-300 mb-3">
          <ActivityIndicator size="small" color="#9333ea" />
          <Text className="text-purple-700 font-bold text-center mt-2">
            Pensando...
          </Text>
        </View>
      )}

      {/* Error */}
      {error && (
        <View className="bg-red-100 p-4 rounded-lg border-2 border-red-400 mb-3">
          <Text className="text-red-700 font-bold">❌ {error}</Text>
        </View>
      )}

      {/* Respuesta */}
      {response && !isLoading && (
        <View className="bg-purple-50 p-4 rounded-lg border-2 border-purple-300">
          <View className="flex-row items-center mb-2">
            <Text className="text-purple-700 font-black text-sm">🤖 RESPUESTA DE LA IA:</Text>
          </View>
          <Text className="text-gray-800 leading-5">
            {response}
          </Text>
        </View>
      )}
    </View>
  );
};