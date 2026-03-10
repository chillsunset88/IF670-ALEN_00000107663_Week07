import { Stack } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, Image, Text } from 'react-native';
import { TextInput } from 'react-native-paper';
import styles from '../../AppStyles';

import userData from '../../data.json';

export default function SearchScreen() {
  const [query, setQuery] = useState('');

  const filtered = userData.filter((u) => {
    const lower = query.toLowerCase();
    return (
      u.name.toLowerCase().includes(lower) ||
      u.email.toLowerCase().includes(lower)
    );
  });

  return (
    <View style={styles.root}>
      <Stack.Screen options={{ title: 'Search Users' }} />
      <View style={styles.searchContainer}>
        <TextInput
          label="Search"
          value={query}
          onChangeText={setQuery}
          mode="outlined"
          style={styles.searchInput}
        />
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {filtered.map((user, index) => (
          <View style={styles.container} key={index}>
            <View style={styles.card}>
              <Image source={{ uri: user.photo_url }} style={styles.avatar} />
              <View>
                <Text style={styles.boldText}>{user.name}</Text>
                <Text>{user.email}</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

// const styles = StyleSheet.create({
//   searchContainer: {
//     padding: 8,
//     backgroundColor: '#fff',
//   },
//   searchInput: {
//     backgroundColor: 'white',
//   },
//   container: {
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 5,
//     display: 'flex',
//   },
//   card: {
//     borderWidth: 1,
//     borderColor: 'black',
//     borderRadius: 8,
//     display: 'flex',
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 8,
//     width: 325,
//     gap: 8,
//   },
//   avatar: {
//     width: 75,
//     height: 75,
//     borderRadius: 999,
//   },
//   boldText: {
//     fontWeight: 'bold',
//   },
//   scroll: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   content: {
//     paddingVertical: 8,
//   },
//   root: {
//     flex: 1,
//     backgroundColor: '#fff',
//   }
// });