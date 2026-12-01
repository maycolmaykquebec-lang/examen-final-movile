
import React from 'react';
import { StyleSheet, View, StatusBar } from 'react-native';

import UserInfo from './src/components/molecules/UserInfo';
import SettingItem from './src/components/molecules/SettingItem';

export default function App() {
  return (
    <View style={styles.container}>

      <StatusBar barStyle="dark-content" />

      <UserInfo
        name="Sadek Hossen"
        email="sadekbranding@gmail.com"
      />

      <View style={styles.settings}>

        <SettingItem
          title="Language"
          icon="language-outline"
        />

        <SettingItem
          title="Feedback"
          icon="chatbox-outline"
        />

        <SettingItem
          title="Rate us"
          icon="star-outline"
        />

        <SettingItem
          title="New Version"
          icon="arrow-up-circle-outline"
        />

      </View>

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
  settings: {
    marginTop: 30,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 8,
    overflow: 'hidden',
    elevation: 2,
  },
});
