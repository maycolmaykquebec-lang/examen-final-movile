
import React from 'react';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  name: React.ComponentProps<typeof Ionicons>['name'];
  size?: number;
  color?: string;
}

export default function Icon({
  name,
  size = 22,
  color = '#454C56',
}: Props) {
  return (
    <Ionicons
      name={name}
      size={size}
      color={color}
    />
  );
}
