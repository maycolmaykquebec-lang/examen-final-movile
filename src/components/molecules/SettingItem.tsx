
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import Icon from '../atoms/Icon';

interface Props {
  title: string;
  icon: React.ComponentProps<typeof Icon>['name'];
}

export default function SettingItem({ title, icon }: Props) {
  return (
    <View style={styles.container}>

      <Icon name={icon} />

      <Text style={styles.title}>
        {title}
      </Text>

      <Icon
        name="chevron-forward"
        size={18}
        color="#999999"
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: '#FFFFFF',
  },
  title: {
    flex: 1,
    marginLeft: 20,
    fontSize: 16,
    color: '#454C56',
  },
});
