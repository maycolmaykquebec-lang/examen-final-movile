
import React from 'react';
import { StyleSheet, View, StatusBar } from 'react-native';

import UserInfo from './src/components/molecules/UserInfo';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <UserInfo
        name="Sadek Hossen"
        email="sadekbranding@gmail.com"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F4F4',
    paddingHorizontal: 24,
    paddingTop: 65,
  },
});
