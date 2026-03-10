import { ScrollView, TouchableOpacity, View } from "react-native";
import { Avatar, Card, Text } from "react-native-paper";
import styles from "../../AppStyles";
import userData from "../../data.json";
import { Link } from "expo-router";

export default function userLists() {
    return (
        <ScrollView contentContainerStyle={[styles.container, { paddingTop: 10 }]}>            
            {userData.map((user, index) => (
                <Card key={index} style={[styles.card, { marginVertical: 5 }]}>
                    <Link href={{
                        pathname: "../(tabs)/profile",
                        params: {userName: user.name}
                    }} push asChild>
                        <TouchableOpacity
                            style={styles.card}
                        >
                        <Card.Content style={styles.cardContent}>
                        <Avatar.Image size={70} source={{ uri: user.photo_url }} />
                        <View style={styles.textContainer}>
                        <Text variant="titleMedium">
                        {user.name}
                        </Text>
                        <Text variant="bodyMedium">
                        {user.email}
                        </Text>
                    </View>
                    </Card.Content>
                    </TouchableOpacity>
                    </Link>
                    
                </Card>
            )) }
        </ScrollView>
    );
}