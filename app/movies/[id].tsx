import { useLocalSearchParams, Stack } from "expo-router";
import { View, Text, ActivityIndicator, ScrollView, Image } from "react-native";
import { useEffect, useState } from "react";
import { getMovieDetails } from "@/services/tmdb"; 

export default function MovieDetails() {
  const { id } = useLocalSearchParams(); 
  const [movie, setMovie] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (id) {
      getMovieDetails(Number(id))
        .then(setMovie)
        .catch(console.error)
        .finally(() => setIsLoading(false));
    }
  }, [id]);

  if (isLoading) return <ActivityIndicator size="large" color="#EAB308" className="flex-1 bg-black" />;

  return (
    <View className="flex-1 bg-black">
      <Stack.Screen options={{ 
        headerTitle: movie?.title || "Details",
        headerTintColor: "white",
        headerStyle: { backgroundColor: "black" }
      }} />
      
      <ScrollView>
        {movie?.poster_path && (
          <Image 
            source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }} 
            className="w-full h-[500px]"
            resizeMode="cover"
          />
        )}
        <View className="p-4">
          <Text className="text-white text-3xl font-bold">{movie?.title}</Text>
          <Text className="text-yellow-500 text-lg font-bold mt-2">
            ★ {movie?.vote_average?.toFixed(1)}
          </Text>
          <Text className="text-gray-300 mt-4 text-base leading-6">
            {movie?.overview}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}