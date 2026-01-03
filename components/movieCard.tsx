import { Link } from "expo-router";
import { Text, Image, TouchableOpacity, View } from "react-native";
import { icons } from "@/constants/icons";

// Define the shape of the data to avoid "any" errors
interface Movie {
  id: number;
  poster_path: string;
  title: string;
  vote_average: number;
  release_date: string;
}

const MovieCard = ({
  id,
  poster_path,
  title,
  vote_average,
  release_date,
}: Movie) => {
  return (
    <Link href={`/movies/${id}`} asChild>
      <TouchableOpacity className="flex-1 relative active:opacity-70">
        
        {/* Poster Image */}
        <Image
          source={{
            uri: poster_path
              ? `https://image.tmdb.org/t/p/w500${poster_path}`
              : "https://placehold.co/600x400/1a1a1a/FFFFFF.png",
          }}
          className="w-full h-52 rounded-xl"
          resizeMode="cover"
        />

        {/* Title */}
        <Text className="text-sm font-bold text-white mt-2" numberOfLines={1}>
          {title}
        </Text>

        {/* Rating Row */}
        <View className="flex-row items-center justify-start gap-x-1 mt-1">
          {/* Ensure you have the star icon, or replace with text ★ */}
          <Image source={icons.star} className="w-4 h-4" resizeMode="contain" />
          <Text className="text-xs text-white font-bold uppercase">
            {Math.round(vote_average / 2)} / 5
          </Text>
        </View>

        {/* Metadata Row */}
        <View className="flex-row items-center justify-between mt-1">
          <Text className="text-xs text-gray-300 font-medium">
            {release_date?.split("-")[0] || "N/A"}
          </Text>
          <Text className="text-xs font-medium text-gray-300 uppercase">
            Movie
          </Text>
        </View>

      </TouchableOpacity>
    </Link>
  );
};

export default MovieCard;