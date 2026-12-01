import React from 'react';
import { View, StyleSheet } from 'react-native';
import Icon from '../atoms/Icon';
import Badge from '../atoms/Badge';

export default function NotificationButton() {
  return (
    <View style={styles.container}>
      <Icon name="notifications-outline" size={23} />
      <View style={styles.badge}>
        <Badge number={2} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    padding: 8,
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
  },
});
