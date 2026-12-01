import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';

import UserInfo from '../components/molecules/UserInfo';
import AccountSetting from '../components/molecules/AccountSetting';
import SettingItem from '../components/molecules/SettingItem';
import BottomNavigation from '../components/molecules/BottomNavigation';
import Button from '../components/atoms/Button';

export default function ProfilePage() {
  return (
    <View style={styles.container}>

      <ScrollView contentContainerStyle={styles.content}>

        <UserInfo
          name="Sadek Hossen"
          email="sadekbranding@gmail.com"
        />

        <View style={styles.account}>
          <AccountSetting />
        </View>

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

        <View style={styles.logout}>
          <Button title="Logout" />
        </View>

      </ScrollView>

      <BottomNavigation />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F4F4',
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 30,
  },
  account: {
    marginTop: 35,
  },
  settings: {
    marginTop: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 8,
    overflow: 'hidden',
    elevation: 2,
  },
  logout: {
    marginTop: 35,
    alignItems: 'center',
  },
});
