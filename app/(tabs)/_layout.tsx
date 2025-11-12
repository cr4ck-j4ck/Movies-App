import { icons, type IconType } from "@/constants/icons";
import { images } from "@/constants/images";
import { Tabs } from "expo-router";
import React from "react";
import { Image, ImageBackground, Text, View } from "react-native";

const TabIcon = ({
  title,
  iconName,
  focused,
}: {
  title: string;
  iconName: IconType;
  focused: boolean;
}) => {
  if (focused) {
    return (
      <ImageBackground
        source={images.highlight}
        className="flex flex-row w-full flex-1 min-w-[25vw] -ml-1 min-h-16 mt-4 justify-center items-center rounded-full overflow-hidden"
      >
        <Image
          source={icons[iconName]}
          tintColor="#151312"
          className="size-6"
        />
        <Text className="ml-2">{title}</Text>
      </ImageBackground>
    );
  } else {
    return (
      <View className="flex flex-row w-full flex-1 min-w-[110px] -ml-1 min-h-16 mt-4 justify-center items-center">
        <Image
          source={icons[iconName]}
          tintColor="#A8B5DB"
          className="size-6"
        />
      </View>
    );
  }
};

const TabLayout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarItemStyle: {
          width: "100%",
          height: "100%",
          justifyContent: "center",
          alignItems: "center",
        },
        tabBarStyle: {
          backgroundColor: "#0F0D23",
          borderRadius: 50,
          marginHorizontal: 20,
          marginBottom: 50,
          height: 54,
          position: "absolute",
          overflow: "hidden",
          borderWidth: 1,
          borderColor: "#0F0D23",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          title: "Home",
          tabBarIcon: ({ focused }) => (
            <TabIcon title="Home" iconName="home" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          headerShown: false,
          title: "Save",
          tabBarIcon: ({ focused }) => (
            <TabIcon title="Save" iconName="save" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          headerShown: false,
          title: "Search",
          tabBarIcon: ({ focused }) => (
            <TabIcon title="Search" iconName="search" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          headerShown: false,
          title: "Profile",
          tabBarIcon: ({ focused }) => (
            <TabIcon title="Profile" iconName="person" focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
};

export default TabLayout;
