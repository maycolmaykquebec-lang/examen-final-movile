import React from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import ProfilePage from './src/pages/ProfilePage';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ProfilePage />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F4F4',
  },
});
