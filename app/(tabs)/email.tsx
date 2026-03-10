import { Link } from "expo-router";
import { Button, Text, View } from "react-native";
import styles from "../../AppStyles";

export default function email() {
    return (
        <View style={[styles.container, { justifyContent: 'center' }]}>  
            <Text>Email List Page</Text>
            <View style={{ marginTop: 20, alignSelf: 'center' }}>
              <Link href="../(tabs)/home" asChild>
                  <Button title="Go to Home Screen" />
              </Link>
            </View>
        </View>
    );
}