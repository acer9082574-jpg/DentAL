import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { OrderStatusBadge } from '../../components/ui/Badge';
import { Colors } from '../../constants/colors';
import { Radii, Spacing, Typography } from '../../constants/typography';
import { PRODUCTS } from '../../data/mockData';
import { useAuthStore } from '../../store/authStore';
import { useOrderStore } from '../../store/orderStore';

interface StatCardProps {
  icon: string;
  label: string;
  value: string;
  color: string;
  bg: string;
}

function StatCard({ icon, label, value, color, bg }: StatCardProps) {
  return (
    <View style={[styles.statCard, { backgroundColor: bg }]}>
      <View style={[styles.statIcon, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon as any} size={22} color={color} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export default function AdminDashboard() {
  const router = useRouter();
  const orders = useOrderStore((s) => s.orders);
  const logout = useAuthStore((s) => s.logout);

  const totalRevenue = orders
    .filter((o) => o.status === 'delivered')
    .reduce((s, o) => s + o.total, 0);

  const pendingCount = orders.filter((o) => o.status === 'pending').length;
  const lowStockCount = PRODUCTS.filter((p) => p.stockStatus === 'low_stock').length;
  const outOfStockCount = PRODUCTS.filter((p) => p.stockStatus === 'out_of_stock').length;

  const recentOrders = orders.slice(0, 5);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient
          colors={[Colors.primary, Colors.primaryContainer]}
          style={styles.hero}
        >
          <View style={styles.heroRow}>
            <View>
              <Text style={styles.heroLabel}>Dent AL</Text>
              <Text style={styles.heroTitle}>Admin Paneli</Text>
            </View>
            <TouchableOpacity
              style={styles.exitBtn}
              onPress={() => {
                logout();
                router.replace('/(auth)/login');
              }}
            >
              <Ionicons name="log-out-outline" size={20} color={Colors.onPrimary} />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {/* Stats grid */}
          <View style={styles.statsGrid}>
            <StatCard
              icon="receipt-outline"
              label="Toplam Sipariş"
              value={String(orders.length)}
              color={Colors.primary}
              bg={Colors.surfaceContainerLowest}
            />
            <StatCard
              icon="time-outline"
              label="Bekleyen"
              value={String(pendingCount)}
              color="#E65100"
              bg={Colors.surfaceContainerLowest}
            />
            <StatCard
              icon="cash-outline"
              label="Ciro (₺)"
              value={`₺${(totalRevenue / 1000).toFixed(1)}K`}
              color={Colors.stockIn}
              bg={Colors.surfaceContainerLowest}
            />
            <StatCard
              icon="warning-outline"
              label="Stok Uyarısı"
              value={String(lowStockCount + outOfStockCount)}
              color={Colors.error}
              bg={Colors.surfaceContainerLowest}
            />
          </View>

          {/* Low stock alert */}
          {(lowStockCount + outOfStockCount > 0) && (
            <TouchableOpacity
              style={styles.alertBanner}
              onPress={() => router.push('/(admin)/products')}
              activeOpacity={0.8}
            >
              <Ionicons name="warning" size={18} color={Colors.warning} />
              <Text style={styles.alertText}>
                {lowStockCount} az stok, {outOfStockCount} tükenmiş ürün var
              </Text>
              <Ionicons name="chevron-forward" size={16} color={Colors.warning} />
            </TouchableOpacity>
          )}

          {/* Recent orders */}
          <View style={styles.section}>
            <View style={styles.sectionRow}>
              <Text style={styles.sectionTitle}>Son Siparişler</Text>
              <TouchableOpacity onPress={() => router.push('/(admin)/orders')}>
                <Text style={styles.seeAll}>Tümü</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.orderList}>
              {recentOrders.map((order) => (
                <View key={order.id} style={styles.orderRow}>
                  <View style={styles.orderLeft}>
                    <Text style={styles.orderNo}>{order.orderNumber}</Text>
                    <Text style={styles.orderMeta}>
                      {order.clinicName} · ₺{order.total.toLocaleString('tr-TR')}
                    </Text>
                  </View>
                  <OrderStatusBadge status={order.status} />
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  hero: {
    paddingHorizontal: Spacing.marginPage,
    paddingTop: 20,
    paddingBottom: 32,
  },
  heroRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroLabel: {
    ...Typography.labelSM,
    color: 'rgba(255,255,255,0.7)',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  heroTitle: {
    ...Typography.headlineLG,
    color: Colors.onPrimary,
    marginTop: 2,
  },
  exitBtn: {
    width: 40,
    height: 40,
    borderRadius: Radii.full,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: Spacing.marginPage,
    marginTop: -16,
    gap: Spacing.stackLG,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.stackMD,
  },
  statCard: {
    width: '47%',
    borderRadius: Radii.lg,
    padding: 16,
    gap: 6,
    shadowColor: Colors.primaryContainer,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 2,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 24,
    color: Colors.onSurface,
    marginTop: 4,
  },
  statLabel: {
    ...Typography.labelSM,
    color: Colors.onSurfaceVariant,
  },
  alertBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFF3E0',
    borderRadius: Radii.lg,
    padding: 14,
    borderLeftWidth: 3,
    borderLeftColor: Colors.warning,
  },
  alertText: {
    ...Typography.bodyMD,
    color: Colors.warning,
    flex: 1,
  },
  section: { gap: Spacing.stackSM },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    ...Typography.headlineMD,
    color: Colors.onSurface,
  },
  seeAll: {
    ...Typography.labelLG,
    color: Colors.primary,
  },
  orderList: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radii.lg,
    overflow: 'hidden',
    shadowColor: Colors.primaryContainer,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 1,
  },
  orderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.outlineVariant,
  },
  orderLeft: { gap: 2 },
  orderNo: {
    ...Typography.labelLG,
    color: Colors.onSurface,
  },
  orderMeta: {
    ...Typography.labelSM,
    color: Colors.onSurfaceVariant,
  },
});