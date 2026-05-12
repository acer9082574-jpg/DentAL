import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '../../constants/colors';
import { Radii, Typography } from '../../constants/typography';
import type { StockStatus } from '../../types';

interface StockBadgeProps {
  status: StockStatus;
}

const STATUS_CONFIG: Record<StockStatus, { label: string; bg: string; text: string }> = {
  in_stock: { label: 'Stokta', bg: '#E8F5E9', text: Colors.stockIn },
  low_stock: { label: 'Az Stok', bg: '#FFF3E0', text: Colors.warning },
  out_of_stock: { label: 'Tükendi', bg: Colors.errorContainer, text: Colors.error },
};

export function StockBadge({ status }: StockBadgeProps) {
  const config = STATUS_CONFIG[status];
  return (
    <View style={[styles.pill, { backgroundColor: config.bg }]}>
      <View style={[styles.dot, { backgroundColor: config.text }]} />
      <Text style={[styles.label, { color: config.text }]}>{config.label}</Text>
    </View>
  );
}

interface OrderStatusBadgeProps {
  status: string;
}

const ORDER_STATUS: Record<string, { label: string; bg: string; text: string }> = {
  pending: { label: 'Bekliyor', bg: '#FFF3E0', text: '#E65100' },
  confirmed: { label: 'Onaylandı', bg: '#E3F2FD', text: '#1565C0' },
  shipped: { label: 'Kargoda', bg: '#F3E5F5', text: '#6A1B9A' },
  delivered: { label: 'Teslim Edildi', bg: '#E8F5E9', text: '#1B5E20' },
  cancelled: { label: 'İptal', bg: Colors.errorContainer, text: Colors.error },
};

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const config = ORDER_STATUS[status] ?? { label: status, bg: Colors.surfaceContainerHigh, text: Colors.onSurfaceVariant };
  return (
    <View style={[styles.pill, { backgroundColor: config.bg }]}>
      <Text style={[styles.label, { color: config.text }]}>{config.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radii.full,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  label: {
    ...Typography.labelSM,
  },
});