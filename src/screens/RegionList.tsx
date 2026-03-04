import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Button from '../components/Button';
import { REGIONS } from '../constants/regions';
import { useAppDispatch, useAppSelector } from '../features/customer/hooks';
import { setSelectedRegion } from '../features/customer/reducers';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'RegionList'>;

export default function RegionListScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const customers = useAppSelector((state) => state.customer.customers);

  return (
    <View style={[styles.container, { paddingBottom: Math.max(16, insets.bottom + 12) }]}>
      <Text style={styles.title}>Select Your Region</Text>
      <FlatList
        contentContainerStyle={[styles.list, { paddingBottom: Math.max(12, insets.bottom + 8) }]}
        data={REGIONS}
        keyExtractor={(item) => item}
        renderItem={({ item }) => {
          const regionCount = customers.filter((customer) => customer.region === item).length;

          return (
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => {
                dispatch(setSelectedRegion(item));
                navigation.navigate('CustomersByRegion', { region: item });
              }}
              style={styles.regionCard}>
              <Text style={styles.regionTitle}>{item}</Text>
              <Text style={styles.regionCount}>{regionCount} customers</Text>
            </TouchableOpacity>
          );
        }}
      />

      <Button title="Create New Customer" onPress={() => navigation.navigate('NewCustomer')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F8FAFC',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 12,
  },
  list: {
    gap: 10,
    paddingBottom: 10,
  },
  regionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  regionTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#1E293B',
  },
  regionCount: {
    marginTop: 6,
    color: '#64748B',
    fontWeight: '500',
  },
});
