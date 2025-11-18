import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Image, Text, View } from "react-native";

const LogoTitle = () => (
  <View style={{ flexDirection: "row", alignItems: "center" }}>
    <Image
      source={require("../assets/images/logo.jpg")}
      style={{ width: 28, height: 28, resizeMode: "contain" }}
    />
    <Text
      style={{
        fontSize: 20,
        color: "#0f1f44",
        fontWeight: "800",
        letterSpacing: 1,
        textTransform: "uppercase",
        marginLeft: 8,
      }}
    >
      e-Votes
    </Text>
  </View>
);

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#ffffff" },
          headerTintColor: "#0f1f44",
          headerTitleStyle: { fontSize: 14 },
          headerTitleAlign: "center",
          contentStyle: { backgroundColor: "#f4f7ff" },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: "e-Votes",
            headerTitle: () => <LogoTitle />,
            headerLeft: undefined,
            headerTitleAlign: "center",
          }}
        />
      </Stack>
    </>
  );
}
