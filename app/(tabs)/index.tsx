import { images } from "@/constants/images";
import { icons } from "@/constants/icons";
import {
  Text,
  ScrollView,
  View,
  Image,
  ActivityIndicator,
  FlatList,
} from "react-native";
import SearchBar from "@/components/SearchBar";
import { router, useRouter } from "expo-router";
import MovieCard from "@/components/MovieCard";
import useFetch from "@/Hooks/useFetch";
import { getMovies } from "@/Service/movies.service";



export default function Index() {
  const router = useRouter();
  const {
    data: moviesData,
    loading: moviesLoading,
    error: moviesError,
  } = useFetch<Movie[]>(() => getMovies({ query: "" }));
  console.log("Movies Data :", moviesData?.[0].title);

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="w-full absolute z-0" />
      <ScrollView
        className="flex "
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: "100%", paddingBottom: 10 }}
      >
        {moviesLoading ? (
          <ActivityIndicator
            size={"large"}
            color="#00ff00"
            className="mt-10 self-center"
          />
        ) : moviesError ? (
          <Text className="text-white mt-10 self-center">
            Something went wrong
          </Text>
        ) : (
          <View className="flex-1">
            <Image source={icons.logo} className="w-12 h-10 mt-10 mb-5 mx-auto" />
            <SearchBar
              onPress={() => router.push("/search")}
              placeHolder="Search for a Movie"
            />
            <Text className="text-white mt-5 mb-3 ml-5 font-semibold text-2xl">Latest Movies 4 U</Text>
            <View className="pl-5">
              <FlatList
              data={moviesData}
              renderItem={({ item }) => (
                <MovieCard {...item}/>
              )}
              keyExtractor={(item) => item.id.toString()}
              numColumns={3}
              columnWrapperStyle={{
                justifyContent: "flex-start",
                gap:5,
                paddingRight:5,
                marginBottom:10,
                marginTop:15,
              }}
            />
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
