import { Link } from "expo-router";
import { Button, Text, View } from "react-native";

export default function home() {
    return (
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
            <Text>Navigation List</Text>
            <Link href="../(tabs)/email" push asChild>
                <Button title="Go to Email Screen" />
            </Link>
            {/* new link to user list page */}
            <Link href="../(tabs)/userLists" push asChild>
                <Button title="Go to User List Page" />
            </Link>
        </View>
    );
}