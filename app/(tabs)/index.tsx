import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { Link, Stack } from "expo-router";

export default function App() {
  return(
    <>
      <Stack.Screen options={{ title: "Welcome" }}/>
      <View style={{flex:1, alignItems: "center", justifyContent: "center"}}>
        <Link href="../(tabs)/home">HOME NAVIGATION LIST</Link>
      </View>
    </>
  );
}
 

