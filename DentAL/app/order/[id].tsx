import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../components/ui/Button';
import { OrderStatusBadge } from '../../components/ui/Badge';
import { Colors } from '../../constants/colors';
import { Radii, Spacing, Typography } from '../../constants/typography';
import { useCartStore } from '../../store/cartStore';
import { useOrderStore } from '../../store/orderStore';

const STATUS_STEPS = ['pending', 'confirmed', 'shipped', 'delivered'];
const STEP_LABELS: Record<string, string> = {
  pending: 'Bekliyor',
  confirmed: 'Onaylandı',
  shipped: 'Kargoda',
  delivered: 'Teslim Edildi',
};

export default function OrderDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const orders = useOrderStore((s) => s.orders);
  const addItem = useCartStore((s) => s.addItem);

  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>Sipariş bulunamadı.</Text>
          <Button label="Geri Dön" onPress={() => router.back()} fullWidth={false} />
        </View>
      </SafeAreaView>
    );
  }

  const currentStep = STATUS_STEPS.indexOf(order.status);
  const date = new Date(order.date);

  const handleReorder = () => {
    order.items.forEach((i) => addItem(i.product, i.quantity));
    router.push('/(tabs)/cart');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Button
          label=""
          onPress={() => router.back()}
          variant="ghost"
          fullWidth={false}
          style={styles.backBtn}
        />
        <View style={styles.headerCenter}>
          <Text style={styles.orderNo}>{order.orderNumber}</Text>
          <Text style={styles.orderDate}>
            {date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}
          </Text>
        </View>
        <OrderStatusBadge status={order.status} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Progress tracker — only for non-cancelled orders */}
        {order.status !== 'cancelled' && (
          <View style={styles.tracker}>
            {STATUS_STEPS.map((step, i) => {
              const done = i <= currentStep;
              const active = i === currentStep;
              return (
                <React.Fragment key={step}>
                  <View style={styles.trackerStep}>
                    <View style={[styles.trackerDot, done && styles.trackerDotDone, active && styles.trackerDotActive]}>
                      {done && <Ionicons name={active ? 'ellipse' : 'checkmark'} size={12} color={Colors.onPrimary} />}
                    </View>
                    <Text style={[styles.trackerLabel, done && styles.trackerLabelDone]}>
                      {STEP_LABELS[step]}
                    </Text>
                  </View>
                  {i < STATUS_STEPS.length - 1 && (
                    <View style={[styles.trackerLine, done && i < currentStep && styles.trackerLineDone]} />
                  )}
                </React.Fragment>
              );
            })}
          </View>
        )}

        {/* Items */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ürünler ({order.items.length})</Text>
          <View style={styles.itemList}>
            {order.items.map((item, i) => (
              <View key={i} style={styles.itemRow}>
                <Image source={{ uri: item.product.image }} style={styles.itemImage} />
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName} numberOfLines={2}>{item.product.name}</Text>
                  <Text style={styles.itemBrand}>{item.product.brand}</Text>
                  <Text style={styles.itemMeta}>{item.quantity} × ₺{item.unitPrice.toLocaleString('tr-TR')}</Text>
                </View>
                <Text style={styles.itemTotal}>
                  ₺{(item.quantity * item.unitPrice).toLocaleString('tr-TR')}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tutar</Text>
          <View style={styles.card}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Ara Toplam</Text>
              <Text style={styles.summaryValue}>₺{order.subtotal.toLocaleString('tr-TR')}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Kargo</Text>
              <Text style={[styles.summaryValue, order.shippingFee === 0 && styles.free]}>
                {order.shippingFee === 0 ? 'Ücretsiz' : `₺${order.shippingFee}`}
              </Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>Toplam</Text>
              <Text style={styles.totalValue}>₺{order.total.toLocaleString('tr-TR')}</Text>
            </View>
          </View>
        </View>

        {/* Address */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Teslimat Adresi</Text>
          <View style={styles.card}>
            <View style={styles.addressRow}>
              <Ionicons name="location-outline" size={18} color={Colors.primary} />
              <View style={styles.addressInfo}>
                <Text style={styles.addressClinic}>{order.clinicName}</Text>
                <Text style={styles.addressText}>{order.shippingAddress}</Text>
              </View>
            </View>
          </View>
        </View>

        {order.status === 'delivered' && (
          <Button label="Tekrar Sipariş Ver" onPress={handleReorder} variant="secondary" />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.marginPage,
    paddingTop: 16,
    paddingBottom: 12,
    gap: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    paddingHorizontal: 0,
  },
  headerCenter: { flex: 1 },
  orderNo: {
    ...Typography.labelLG,
    color: Colors.onSurface,
  },
  orderDate: {
    ...Typography.labelSM,
    color: Colors.onSurfaceVariant,
  },
  scroll: {
    padding: Spacing.marginPage,
    gap: Spacing.stackLG,
    paddingBottom: 40,
  },
  tracker: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radii.lg,
    padding: 16,
    shadowColor: Colors.primaryContainer,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 1,
  },
  trackerStep: {
    alignItems: 'center',
    gap: 4,
  },
  trackerDot: {
    width: 24,
    height: 24,
    borderRadius: Radii.full,
    backgroundColor: Colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trackerDotDone: {
    backgroundColor: Colors.primary,
  },
  trackerDotActive: {
    backgroundColor: Colors.primaryContainer,
  },
  trackerLabel: {
    fontSize: 9,
    fontFamily: 'Inter_500Medium',
    color: Colors.outlineVariant,
    textAlign: 'center',
  },
  trackerLabelDone: {
    color: Colors.primary,
  },
  trackerLine: {
    flex: 1,
    height: 2,
    backgroundColor: Colors.outlineVariant,
    marginBottom: 14,
  },
  trackerLineDone: {
    backgroundColor: Colors.primary,
  },
  section: { gap: Spacing.stackSM },
  sectionTitle: {
    ...Typography.labelLG,
    color: Colors.onSurface,
  },
  card: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radii.lg,
    padding: Spacing.stackMD,
    gap: Spacing.stackSM,
    shadowColor: Colors.primaryContainer,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 1,
  },
  itemList: { gap: Spacing.stackMD },
  itemRow: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radii.lg,
    padding: 12,
    shadowColor: Colors.primaryContainer,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 1,
  },
  itemImage: {
    width: 64,
    height: 64,
    borderRadius: Radii.md,
    backgroundColor: Colors.surfaceContainerLow,
  },
  itemInfo: { flex: 1, gap: 2 },
  itemName: {
    ...Typography.bodyMD,
    fontFamily: 'Lexend_500Medium',
    color: Colors.onSurface,
  },
  itemBrand: {
    ...Typography.labelSM,
    color: Colors.onSurfaceVariant,
  },
  itemMeta: {
    ...Typography.labelSM,
    color: Colors.onSurfaceVariant,
    marginTop: 4,
  },
  itemTotal: {
    ...Typography.labelLG,
    color: Colors.primary,
    alignSelf: 'center',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    ...Typography.bodyMD,
    color: Colors.onSurfaceVariant,
  },
  summaryValue: {
    ...Typography.bodyMD,
    color: Colors.onSurface,
  },
  free: { color: Colors.stockIn },
  divider: {
    height: 1,
    backgroundColor: Colors.outlineVariant,
  },
  totalLabel: {
    ...Typography.labelLG,
    color: Colors.onSurface,
  },
  totalValue: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 18,
    color: Colors.primary,
  },
  addressRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
  },
  addressInfo: { flex: 1, gap: 2 },
  addressClinic: {
    ...Typography.labelLG,
    color: Colors.onSurface,
  },
  addressText: {
    ...Typography.bodyMD,
    color: Colors.onSurfaceVariant,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  notFoundText: {
    ...Typography.bodyLG,
    color: Colors.onSurfaceVariant,
  },
});