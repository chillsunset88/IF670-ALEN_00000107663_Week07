import { Link, useLocalSearchParams } from "expo-router";
import { Button, View, ScrollView } from "react-native";
import { Avatar, Text } from "react-native-paper";
import styles from "../../AppStyles";
import userData from "../../data.json";

export default function profile() {
    const { userName } = useLocalSearchParams<{ userName: string }>();
    const user = userData.find((u) => u.name === userName);

    if (!user) {
        return (
            <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
                <Text>User not found</Text>
                <Link href="../(tabs)/home" push asChild>
                    <Button title="Go to Home Screen" />
                </Link>
            </View>
        );
    }

    return (
        <ScrollView contentContainerStyle={[styles.container, { paddingTop: 20 }]}>            
            <Avatar.Image size={120} source={{ uri: user.photo_url }} />
            <View style={[styles.textContainer, { alignItems: 'center', marginTop: 10 }]}> 
                <Text variant="titleLarge" style={styles.boldText}>
                    {user.name}
                </Text>
                <Text variant="bodyMedium">{user.email}</Text>
            </View>

            <View style={{ marginTop: 20 }}>
              <Link href="../(tabs)/home" push asChild>
                  <Button title="Go to Home Screen" />
              </Link>
            </View>
        </ScrollView>
    );
}