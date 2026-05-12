import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { OrderStatusBadge } from '../../components/ui/Badge';
import { Colors } from '../../constants/colors';
import { Radii, Spacing, Typography } from '../../constants/typography';
import { useOrderStore } from '../../store/orderStore';
import type { Order, OrderStatus } from '../../types';

const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  pending: 'confirmed',
  confirmed: 'shipped',
  shipped: 'delivered',
};

const NEXT_LABEL: Partial<Record<OrderStatus, string>> = {
  pending: 'Onayla',
  confirmed: 'Kargoya Ver',
  shipped: 'Teslim Edildi',
};

export default function AdminOrdersScreen() {
  const orders = useOrderStore((s) => s.orders);
  const updateOrderStatus = useOrderStore((s) => s.updateOrderStatus);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleAdvance = (order: Order) => {
    const next = NEXT_STATUS[order.status];
    if (!next) return;
    const label = NEXT_LABEL[order.status];
    Alert.alert(`${label}?`, `${order.orderNumber} siparişini "${label}" olarak güncelleyin.`, [
      { text: 'İptal', style: 'cancel' },
      { text: label, onPress: () => updateOrderStatus(order.id, next) },
    ]);
  };

  const handleCancel = (order: Order) => {
    Alert.alert('Siparişi İptal Et', `${order.orderNumber} siparişini iptal etmek istiyor musunuz?`, [
      { text: 'Hayır', style: 'cancel' },
      { text: 'İptal Et', style: 'destructive', onPress: () => updateOrderStatus(order.id, 'cancelled') },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Sipariş Yönetimi</Text>
        <Text style={styles.count}>{orders.length} sipariş</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {orders.map((order) => {
          const isExpanded = expandedId === order.id;
          const date = new Date(order.date);
          const canAdvance = !!NEXT_STATUS[order.status];
          const canCancel = order.status !== 'delivered' && order.status !== 'cancelled';

          return (
            <View key={order.id} style={styles.card}>
              <TouchableOpacity
                style={styles.cardHeader}
                onPress={() => setExpandedId(isExpanded ? null : order.id)}
                activeOpacity={0.8}
              >
                <View style={styles.cardLeft}>
                  <Text style={styles.orderNo}>{order.orderNumber}</Text>
                  <Text style={styles.orderMeta}>
                    {order.clinicName} · {date.toLocaleDateString('tr-TR')}
                  </Text>
                  <Text style={styles.orderTotal}>₺{order.total.toLocaleString('tr-TR')}</Text>
                </View>
                <View style={styles.cardRight}>
                  <OrderStatusBadge status={order.status} />
                  <Ionicons
                    name={isExpanded ? 'chevron-up' : 'chevron-down'}
                    size={16}
                    color={Colors.onSurfaceVariant}
                  />
                </View>
              </TouchableOpacity>

              {isExpanded && (
                <View style={styles.expanded}>
                  <View style={styles.divider} />

                  {/* Items */}
                  {order.items.map((item, i) => (
                    <View key={i} style={styles.itemRow}>
                      <Text style={styles.itemName} numberOfLines={1}>{item.product.name}</Text>
                      <Text style={styles.itemMeta}>{item.quantity}× · ₺{item.unitPrice.toLocaleString('tr-TR')}</Text>
                    </View>
                  ))}

                  <View style={styles.divider} />

                  {/* Address */}
                  <View style={styles.addressRow}>
                    <Ionicons name="location-outline" size={14} color={Colors.onSurfaceVariant} />
                    <Text style={styles.addressText} numberOfLines={2}>{order.shippingAddress}</Text>
                  </View>

                  <View style={styles.divider} />

                  {/* Actions */}
                  <View style={styles.actions}>
                    {canCancel && (
                      <TouchableOpacity
                        style={styles.cancelBtn}
                        onPress={() => handleCancel(order)}
                      >
                        <Ionicons name="close-circle-outline" size={14} color={Colors.error} />
                        <Text style={styles.cancelBtnText}>İptal Et</Text>
                      </TouchableOpacity>
                    )}
                    {canAdvance && (
                      <TouchableOpacity
                        style={styles.advanceBtn}
                        onPress={() => handleAdvance(order)}
                      >
                        <Text style={styles.advanceBtnText}>{NEXT_LABEL[order.status]}</Text>
                        <Ionicons name="arrow-forward" size={14} color={Colors.onPrimary} />
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              )}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.marginPage,
    paddingTop: 16,
    paddingBottom: 12,
  },
  title: {
    ...Typography.headlineLG,
    color: Colors.onSurface,
  },
  count: {
    ...Typography.labelSM,
    color: Colors.onSurfaceVariant,
  },
  scroll: {
    padding: Spacing.marginPage,
    gap: Spacing.stackMD,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radii.lg,
    shadowColor: Colors.primaryContainer,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 2,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  cardLeft: { flex: 1, gap: 2 },
  orderNo: {
    ...Typography.labelLG,
    color: Colors.onSurface,
  },
  orderMeta: {
    ...Typography.labelSM,
    color: Colors.onSurfaceVariant,
  },
  orderTotal: {
    ...Typography.labelLG,
    color: Colors.primary,
    marginTop: 2,
  },
  cardRight: {
    alignItems: 'flex-end',
    gap: 6,
  },
  expanded: {
    paddingHorizontal: 14,
    paddingBottom: 14,
    gap: Spacing.stackSM,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.outlineVariant,
    marginVertical: 2,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  itemName: {
    ...Typography.bodyMD,
    color: Colors.onSurface,
    flex: 1,
  },
  itemMeta: {
    ...Typography.labelSM,
    color: Colors.onSurfaceVariant,
  },
  addressRow: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'flex-start',
  },
  addressText: {
    ...Typography.labelSM,
    color: Colors.onSurfaceVariant,
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  cancelBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    height: 40,
    borderRadius: Radii.full,
    borderWidth: 1.5,
    borderColor: Colors.error,
  },
  cancelBtnText: {
    ...Typography.labelSM,
    color: Colors.error,
  },
  advanceBtn: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    height: 40,
    borderRadius: Radii.full,
    backgroundColor: Colors.primary,
  },
  advanceBtnText: {
    ...Typography.labelSM,
    color: Colors.onPrimary,
  },
});