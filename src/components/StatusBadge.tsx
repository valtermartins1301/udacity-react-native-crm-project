import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { CustomerStatus } from '../types/customer';

interface StatusBadgeProps {
  status: CustomerStatus;
}

const statusColor = {
  PENDING: '#B45309',
  REQUESTING: '#1D4ED8',
  SUCCESS: '#047857',
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <View style={[styles.badge, { backgroundColor: `${statusColor[status]}22`, borderColor: statusColor[status] }]}>
      <Text style={[styles.text, { color: statusColor[status] }]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 12,
    fontWeight: '700',
  },
});
