import React from 'react';
import { View, StyleSheet } from 'react-native';
import Avatar from '../atoms/Avatar';
import TextLabel from '../atoms/TextLabel';
import NotificationButton from './NotificationButton';

interface Props {
  name: string;
  email: string;
}

export default function UserInfo({ name, email }: Props) {
  return (
    <View style={styles.container}>
      <Avatar />

      <View style={styles.information}>
        <TextLabel text={name} />
        <TextLabel text={email} secondary />
      </View>

      <NotificationButton />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    elevation: 2,
  },
  information: {
    marginLeft: 14,
    flex: 1,
    gap: 3,
  },
});
