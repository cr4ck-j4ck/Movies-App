import { icons } from "@/constants/icons";
import { Link } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

const MovieCard = ({
  poster_path,
  vote_average,
  release_date,
  title,
}: Movie) => {
  return (
    <Link href={`/movies/${title}`} className="mr-4" asChild>
      <TouchableOpacity className="w-[30%]">
        <View className="w-full h-60 bg-gray-500 rounded-lg mb-2 overflow-hidden">
          <Image
            source={{ uri: `https://image.tmdb.org/t/p/w500${poster_path}` }}
            className="w-full h-full"
            resizeMode="cover"
          />
        </View>
        <View className="mt-1">
          <Text className="text-white font-medium mb-1">{title}</Text>
          <View className="flex-row items-center justify-between">
            <Text className="text-[#5a5a5a]">{release_date.split("-")[0]}</Text>
            <View className="flex-row gap-1 items-center">
              <Image source={icons.star} />
              <Text className="text-white">{Math.round(vote_average / 2)}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Link>
  );
};

export default MovieCard;
