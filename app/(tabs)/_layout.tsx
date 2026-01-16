import { Tabs } from "expo-router";
import { Home, Search, Library } from "lucide-react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarShowLabel: true,
        tabBarActiveTintColor: "#1DB954",
        tabBarInactiveTintColor: "#9a9a9a",

        tabBarLabelStyle: {
          fontSize: 11,
          marginTop: 2,
          marginBottom: 6,
          fontWeight: "600",
        },

        tabBarStyle: {
          backgroundColor: "#0b0b0b",
          borderTopColor: "#1f1f1f",
          borderTopWidth: 1,

          height: 76,
          paddingTop: 8,
          paddingBottom: 10,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size, focused }) => (
            <Home
              color={color}
              size={focused ? 24 : 22}
              strokeWidth={focused ? 2.6 : 2.2}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          tabBarIcon: ({ color, focused }) => (
            <Search
              color={color}
              size={focused ? 24 : 22}
              strokeWidth={focused ? 2.6 : 2.2}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="library"
        options={{
          title: "Library",
          tabBarIcon: ({ color, focused }) => (
            <Library
              color={color}
              size={focused ? 24 : 22}
              strokeWidth={focused ? 2.6 : 2.2}
            />
          ),
        }}
      />
    </Tabs>
  );
}
