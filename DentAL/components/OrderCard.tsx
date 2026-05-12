import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/colors';
import { Radii, Spacing, Typography } from '../constants/typography';
import type { Order } from '../types';
import { OrderStatusBadge } from './ui/Badge';

interface Props {
  order: Order;
}

export function OrderCard({ order }: Props) {
  const router = useRouter();
  const date = new Date(order.date);
  const formattedDate = date.toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.92}
      onPress={() => router.push(`/order/${order.id}`)}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.orderNo}>{order.orderNumber}</Text>
          <Text style={styles.date}>{formattedDate}</Text>
        </View>
        <OrderStatusBadge status={order.status} />
      </View>

      <View style={styles.divider} />

      <View style={styles.meta}>
        <View style={styles.metaItem}>
          <Ionicons name="cube-outline" size={14} color={Colors.onSurfaceVariant} />
          <Text style={styles.metaText}>{order.items.length} ürün</Text>
        </View>
        <View style={styles.metaItem}>
          <Ionicons name="receipt-outline" size={14} color={Colors.onSurfaceVariant} />
          <Text style={styles.metaText}>₺{order.total.toLocaleString('tr-TR')}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radii.lg,
    padding: Spacing.stackMD,
    shadowColor: Colors.primaryContainer,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  orderNo: {
    ...Typography.labelLG,
    color: Colors.onSurface,
  },
  date: {
    ...Typography.labelSM,
    color: Colors.onSurfaceVariant,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.outlineVariant,
    marginVertical: Spacing.stackMD,
  },
  meta: {
    flexDirection: 'row',
    gap: Spacing.stackLG,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    ...Typography.bodyMD,
    color: Colors.onSurfaceVariant,
  },
});