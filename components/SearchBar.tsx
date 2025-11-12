import { Image, View, TextInput } from "react-native";
import React from "react";
import { icons } from "@/constants/icons";

interface ISearchbarProps {
  onPress?: () => void;
  placeHolder: string;
}

const SearchBar = ({ onPress ,placeHolder }: ISearchbarProps) => {
  return (
    <View className="flex-row items-center rounded-full px-5 py-4 ml-5">
      <Image
        source={icons.search}
        className="size-5"
        resizeMode="contain"
        tintColor="#ab8bff"
      />

      <TextInput
        onPress={onPress}
        value=""
        onChangeText={() => {}}
        placeholder={placeHolder || "Search"}
        placeholderTextColor="#a8b5db"
        className="flex-1 ml-2 text-white"
      />
    </View>
  );
};

export default SearchBar;
