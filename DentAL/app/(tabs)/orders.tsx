import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { OrderCard } from '../../components/OrderCard';
import { Colors } from '../../constants/colors';
import { Radii, Spacing, Typography } from '../../constants/typography';
import { useOrderStore } from '../../store/orderStore';
import type { OrderStatus } from '../../types';

type Tab = 'active' | 'completed' | 'cancelled';

const TAB_CONFIG: { key: Tab; label: string; statuses: OrderStatus[] }[] = [
  { key: 'active', label: 'Aktif', statuses: ['pending', 'confirmed', 'shipped'] },
  { key: 'completed', label: 'Tamamlanan', statuses: ['delivered'] },
  { key: 'cancelled', label: 'İptal', statuses: ['cancelled'] },
];

export default function OrdersScreen() {
  const orders = useOrderStore((s) => s.orders);
  const [activeTab, setActiveTab] = useState<Tab>('active');

  const tab = TAB_CONFIG.find((t) => t.key === activeTab)!;
  const filtered = orders.filter((o) => tab.statuses.includes(o.status));

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Siparişlerim</Text>
      </View>

      {/* Tab bar */}
      <View style={styles.tabs}>
        {TAB_CONFIG.map((t) => {
          const count = orders.filter((o) => t.statuses.includes(o.status)).length;
          return (
            <TouchableOpacity
              key={t.key}
              style={[styles.tab, activeTab === t.key && styles.tabActive]}
              onPress={() => setActiveTab(t.key)}
              activeOpacity={0.8}
            >
              <Text style={[styles.tabLabel, activeTab === t.key && styles.tabLabelActive]}>
                {t.label}
              </Text>
              {count > 0 && (
                <View style={[styles.tabBadge, activeTab === t.key && styles.tabBadgeActive]}>
                  <Text style={[styles.tabBadgeText, activeTab === t.key && styles.tabBadgeTextActive]}>
                    {count}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons name="receipt-outline" size={64} color={Colors.outlineVariant} />
            <Text style={styles.emptyText}>Bu kategoride sipariş yok</Text>
          </View>
        ) : (
          filtered.map((order) => <OrderCard key={order.id} order={order} />)
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: {
    paddingHorizontal: Spacing.marginPage,
    paddingTop: 16,
    paddingBottom: 8,
  },
  title: {
    ...Typography.headlineLG,
    color: Colors.onSurface,
  },
  tabs: {
    flexDirection: 'row',
    marginHorizontal: Spacing.marginPage,
    marginBottom: Spacing.stackMD,
    backgroundColor: Colors.surfaceContainerHighest,
    borderRadius: Radii.lg,
    padding: 4,
    gap: 4,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 10,
    borderRadius: Radii.md,
  },
  tabActive: {
    backgroundColor: Colors.surfaceContainerLowest,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 1,
  },
  tabLabel: {
    ...Typography.labelSM,
    color: Colors.onSurfaceVariant,
  },
  tabLabelActive: {
    color: Colors.primary,
    fontFamily: 'Inter_600SemiBold',
  },
  tabBadge: {
    minWidth: 18,
    height: 18,
    borderRadius: Radii.full,
    backgroundColor: Colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  tabBadgeActive: {
    backgroundColor: Colors.secondaryContainer,
  },
  tabBadgeText: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.onSurfaceVariant,
  },
  tabBadgeTextActive: {
    color: Colors.primary,
  },
  scroll: {
    padding: Spacing.marginPage,
    gap: Spacing.stackMD,
    paddingBottom: 24,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 60,
    gap: 12,
  },
  emptyText: {
    ...Typography.bodyMD,
    color: Colors.onSurfaceVariant,
  },
});