import React, { useState, useEffect } from 'react';
import { View, Image, FlatList, ActivityIndicator, Text, Dimensions, TouchableOpacity, SafeAreaView } from "react-native";
import { Link } from "expo-router";
import { images } from '@/constants/images';
import { icons } from "@/constants/icons";
import MovieCard from "@/components/movieCard";
import SearchBar from "@/components/searchBar"; 
import { getTrendingMovies, searchMovies } from '@/services/tmdb'; 
import { LinearGradient } from 'expo-linear-gradient'; 

const { width } = Dimensions.get('window');

export default function Index() {
  const [trendingMovies, setTrendingMovies] = useState<any[]>([]);
  const [heroMovies, setHeroMovies] = useState<any[]>([]); 
  const [searchResults, setSearchResults] = useState<any[]>([]);
  
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [searchTimer, setSearchTimer] = useState<any>(null); 

  useEffect(() => {
    loadTrending();
  }, []);

  const loadTrending = async () => {
    setIsLoading(true); // Start loading
    try {
      const data = await getTrendingMovies();
      const results = data.results ? data.results : data;

      if (Array.isArray(results)) {
        setHeroMovies(results.slice(0, 5));
        setTrendingMovies(results.slice(5));
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false); // Stop loading
    }
  };

  const handleSearch = (text: string) => {
    setQuery(text);

    if (searchTimer) clearTimeout(searchTimer);

    if (text.length === 0) {
      setSearchResults([]);
      setIsLoading(false);
      return;
    }

    // Set loading to true immediately when typing starts to give feedback
    setIsLoading(true);

    const timer = setTimeout(async () => {
      if (text.length > 2) {
        try {
          const data = await searchMovies(text);
          setSearchResults(data || []);
        } catch (error) {
          console.error("Search Error:", error);
        } finally {
          setIsLoading(false);
        }
      } else {
        setIsLoading(false); // Stop loading if text is too short
      }
    }, 500);
    setSearchTimer(timer);
  };

  const renderHeroItem = ({ item }: { item: any }) => (
    <Link href={`/movie/${item.id}` as any} asChild>
      <TouchableOpacity className="relative mr-4 rounded-3xl overflow-hidden active:opacity-90" style={{ width: width * 0.75, height: 220 }}>
        <Image 
          source={{ uri: `https://image.tmdb.org/t/p/w780${item.backdrop_path || item.poster_path}` }} 
          className="w-full h-full"
          resizeMode="cover"
        />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.9)']}
          className="absolute bottom-0 left-0 right-0 h-32 justify-end p-4"
        >
          <Text className="text-white text-xl font-extrabold mb-1" numberOfLines={1}>
            {item.title}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    </Link>
  );

  const isSearching = query.length > 0;
  const dataToShow = isSearching ? searchResults : trendingMovies;

  return (
    <View className="flex-1 bg-black">
      <Image 
        source={images.bg} 
        className="absolute top-0 left-0 w-full h-full opacity-30" 
        resizeMode="cover"
        blurRadius={10} 
      />

      <SafeAreaView className="flex-1">
        <View className="px-4 z-10 w-full flex-1">
          
          {/* Header & Search */}
          <View>
            <View className="flex-row items-center justify-between mt-4 mb-6">
              <Image source={icons.logo} className="w-12 h-12" resizeMode="contain" />
              <View className="flex-1 ml-4">
                <Text className="text-gray-400 text-xs font-medium uppercase tracking-widest">
                  {isSearching ? "Searching..." : "Welcome Back"}
                </Text>
                <Text className="text-white text-xl font-bold">
                  {isSearching ? "Results" : "Let's watch something"}
                </Text>
              </View>
              <Image 
                source={{ uri: "https://i.pravatar.cc/100" }} 
                className="w-10 h-10 rounded-full border border-gray-700"
              />
            </View>

            <View className="mb-4">
              <SearchBar 
                placeholder="Search movies..."
                value={query}
                onChangeText={handleSearch} 
              />
            </View>
          </View>

          {/* Main List */}
          <FlatList
            data={dataToShow}
            keyExtractor={(item) => item.id.toString()}
            numColumns={3}
            columnWrapperStyle={{ gap: 10 }}
            contentContainerStyle={{ gap: 20, paddingBottom: 100 }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            
            // Hero Slider (Only when not searching)
            ListHeaderComponent={() => (
              !isSearching && heroMovies.length > 0 ? (
                <View className="mb-8 mt-2">
                  <Text className="text-white text-lg font-bold mb-4 ml-1">Hot Releases 🔥</Text>
                  <FlatList 
                    data={heroMovies}
                    horizontal
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={renderHeroItem}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ paddingRight: 20 }}
                    snapToInterval={width * 0.75 + 16}
                    decelerationRate="fast"
                  />
                  <Text className="text-white text-lg font-bold mt-8 mb-2 ml-1">More to Explore</Text>
                </View>
              ) : null
            )}

            // THE LOADER LOGIC
            ListEmptyComponent={() => (
               <View className="mt-20 items-center justify-center">
                 {isLoading ? (
                   // 1. Show Spinner if Loading
                   <ActivityIndicator size="large" color="#EAB308" />
                 ) : (
                   // 2. Show Text if Not Loading (and list is empty)
                   <Text className="text-gray-400 text-lg">
                     {isSearching ? "No movies found." : "No trending movies."}
                   </Text>
                 )}
               </View>
            )}

            renderItem={({ item }) => (
              <MovieCard
                id={item.id}
                title={item.title}
                poster_path={item.poster_path}
                vote_average={item.vote_average}
                release_date={item.release_date}
              />
            )}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}