import "../global.css"
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Image, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';

interface PokemonStats {
  hp: number;
  attack: number;
  defense: number;
  specialAttack: number;
  specialDefense: number;
  speed: number;
}

interface Pokemon {
  id: number;
  name: string;
  image: string;
  types: string[];
  height: number;
  weight: number;
  stats: PokemonStats;
  abilities: string[];
}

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

  const parsePokemonData = (data: any): Pokemon => {
    return {
      id: data.id,
      name: data.name,
      image: data.sprites.other['official-artwork'].front_default || data.sprites.front_default,
      types: data.types.map((t: any) => t.type.name),
      height: data.height / 10, // convertir a metros
      weight: data.weight / 10, // convertir a kg
      stats: {
        hp: data.stats[0].base_stat,
        attack: data.stats[1].base_stat,
        defense: data.stats[2].base_stat,
        specialAttack: data.stats[3].base_stat,
        specialDefense: data.stats[4].base_stat,
        speed: data.stats[5].base_stat,
      },
      abilities: data.abilities.map((a: any) => a.ability.name),
    };
  };

  const getTypeColor = (type: string) => {
    const colors: { [key: string]: string } = {
      normal: '#A8A878',
      fire: '#F08030',
      water: '#6890F0',
      electric: '#F8D030',
      grass: '#78C850',
      ice: '#98D8D8',
      fighting: '#C03028',
      poison: '#A040A0',
      ground: '#E0C068',
      flying: '#A890F0',
      psychic: '#F85888',
      bug: '#A8B820',
      rock: '#B8A038',
      ghost: '#705898',
      dragon: '#7038F8',
      dark: '#705848',
      steel: '#B8B8D0',
      fairy: '#EE99AC',
    };
    return colors[type] || '#A8A878';
  };

  const StatBar = ({ label, value, color }: { label: string; value: number; color: string }) => (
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

  return (
    <ScrollView className="flex-1 bg-red-600">
      {/* Header Estilo Pokémon */}
      <View className="bg-red-700 pt-12 pb-6 px-4 border-b-8 border-gray-900">
        <View className="flex-row items-center justify-center mb-4">
          <View className="w-12 h-12 bg-white rounded-full border-4 border-gray-900 mr-3">
            <View className="w-full h-full rounded-full border-2 border-blue-400" />
          </View>
          <Text className="text-5xl font-black text-yellow-300" style={{ textShadowColor: '#1a1a1a', textShadowOffset: { width: 3, height: 3 }, textShadowRadius: 0 }}>
            POKÉDEX
          </Text>
        </View>
        <Text className="text-center text-white font-bold text-sm">
          ¡Atrapa información de todos!
        </Text>
      </View>

      {/* Barra de Búsqueda */}
      <View className="p-4 bg-red-500">
        <View className="bg-white rounded-lg border-4 border-gray-900 overflow-hidden">
          <View className="flex-row items-center p-3">
            <TextInput
              className="flex-1 text-lg font-bold text-gray-800"
              placeholder="Buscar Pokémon por nombre o ID..."
              placeholderTextColor="#9CA3AF"
              value={searchTerm}
              onChangeText={setSearchTerm}
              onSubmitEditing={() => fetchPokemon(searchTerm)}
            />
            <TouchableOpacity
              onPress={() => fetchPokemon(searchTerm)}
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

      {/* Loading */}
      {loading && (
        <View className="p-8">
          <ActivityIndicator size="large" color="#FCD34D" />
          <Text className="text-center text-white font-bold mt-4">
            Buscando Pokémon...
          </Text>
        </View>
      )}

      {/* Pokémon Seleccionado */}
      {pokemon && !loading && (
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
                  <View
                    key={index}
                    style={{ backgroundColor: getTypeColor(type) }}
                    className="px-4 py-2 rounded-lg border-4 border-gray-900"
                  >
                    <Text className="font-black text-white uppercase text-sm">
                      {type}
                    </Text>
                  </View>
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
            <View className="bg-white p-4">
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
          </View>
        </View>
      )}

      {/* Pokémon Aleatorios */}
      {!pokemon && !loading && (
        <View className="p-4">
          <Text className="text-2xl font-black text-yellow-300 mb-4 text-center" style={{ textShadowColor: '#1a1a1a', textShadowOffset: { width: 2, height: 2 }, textShadowRadius: 0 }}>
            POKÉMON DESTACADOS
          </Text>
          <View className="flex-row flex-wrap justify-between">
            {randomPokemon.map((poke) => (
              <TouchableOpacity
                key={poke.id}
                onPress={() => {
                  setPokemon(poke);
                  setSearchTerm('');
                }}
                className="w-[48%] bg-white rounded-xl border-4 border-gray-900 mb-4 overflow-hidden"
                style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.5, shadowRadius: 0 }}
              >
                <View className="bg-gray-200 p-3 border-b-4 border-gray-900">
                  <Image
                    source={{ uri: poke.image }}
                    className="w-full h-32"
                    resizeMode="contain"
                  />
                </View>
                <View className="p-3 bg-blue-500">
                  <Text className="font-black text-white text-center uppercase">
                    {poke.name}
                  </Text>
                  <Text className="text-yellow-300 text-center font-bold text-xs">
                    #{poke.id.toString().padStart(3, '0')}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
          
          <TouchableOpacity
            onPress={loadRandomPokemon}
            className="bg-green-500 p-4 rounded-xl border-4 border-gray-900 mt-2"
            style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.5, shadowRadius: 0 }}
          >
            <Text className="text-white font-black text-center text-lg uppercase">
              🔄 Cargar Más Pokémon
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <View className="h-8" />
    </ScrollView>
  );
};

export default PokemonApp;