import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CartItemRow } from '../../components/CartItem';
import { Button } from '../../components/ui/Button';
import { Colors } from '../../constants/colors';
import { Radii, Spacing, Typography } from '../../constants/typography';
import { useAuthStore } from '../../store/authStore';
import { useCartStore } from '../../store/cartStore';
import { useOrderStore } from '../../store/orderStore';

export default function CartScreen() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCartStore();
  const user = useAuthStore((s) => s.user);
  const placeOrder = useOrderStore((s) => s.placeOrder);
  const [loading, setLoading] = useState(false);

  const subtotal = totalPrice();
  const shipping = subtotal >= 500 ? 0 : 49.9;
  const total = subtotal + shipping;

  const handleOrder = async () => {
    if (!user) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    placeOrder(items, user.clinicName, user.clinicAddress);
    clearCart();
    setLoading(false);
    Alert.alert(
      'Sipariş Alındı!',
      'Siparişiniz onay için iletildi. Siparişler sekmesinden takip edebilirsiniz.',
      [{ text: 'Siparişleri Gör', onPress: () => router.push('/(tabs)/orders') }]
    );
  };

  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>Sepetim</Text>
        </View>
        <View style={styles.empty}>
          <Ionicons name="cart-outline" size={72} color={Colors.outlineVariant} />
          <Text style={styles.emptyTitle}>Sepetiniz Boş</Text>
          <Text style={styles.emptyText}>Kataloğa göz atarak ürün ekleyin.</Text>
          <Button
            label="Kataloga Git"
            onPress={() => router.push('/(tabs)')}
            fullWidth={false}
            style={styles.emptyBtn}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.titleRow}>
        <Text style={styles.title}>Sepetim</Text>
        <Text style={styles.count}>{items.length} ürün</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <View style={styles.itemList}>
          {items.map((item) => (
            <CartItemRow key={item.product.id} item={item} />
          ))}
        </View>

        {/* Summary card */}
        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>Sipariş Özeti</Text>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Ara Toplam</Text>
            <Text style={styles.summaryValue}>₺{subtotal.toLocaleString('tr-TR')}</Text>
          </View>
          <View style={styles.summaryRow}>
            <View style={styles.summaryLabelRow}>
              <Text style={styles.summaryLabel}>Kargo</Text>
              {shipping === 0 && (
                <View style={styles.freeTag}>
                  <Text style={styles.freeTagText}>Ücretsiz</Text>
                </View>
              )}
            </View>
            <Text style={[styles.summaryValue, shipping === 0 && styles.free]}>
              {shipping === 0 ? '₺0' : `₺${shipping.toFixed(2)}`}
            </Text>
          </View>

          {subtotal < 500 && (
            <View style={styles.shippingHint}>
              <Ionicons name="information-circle-outline" size={14} color={Colors.primary} />
              <Text style={styles.shippingHintText}>
                Ücretsiz kargo için ₺{(500 - subtotal).toFixed(2)} daha ekleyin
              </Text>
            </View>
          )}

          <View style={styles.divider} />

          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Toplam</Text>
            <Text style={styles.totalValue}>₺{total.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}</Text>
          </View>
        </View>

        <View style={styles.deliveryInfo}>
          <Ionicons name="location-outline" size={16} color={Colors.onSurfaceVariant} />
          <Text style={styles.deliveryText} numberOfLines={2}>
            {user?.clinicAddress ?? 'Adres bilgisi yok'}
          </Text>
        </View>
      </ScrollView>

      <View style={styles.cta}>
        <Button label="Sipariş Ver" onPress={handleOrder} loading={loading} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  titleRow: {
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
    gap: Spacing.stackLG,
    paddingBottom: 24,
  },
  itemList: { gap: Spacing.stackMD },
  summary: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radii.lg,
    padding: Spacing.stackLG,
    gap: Spacing.stackMD,
    shadowColor: Colors.primaryContainer,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 2,
  },
  summaryTitle: {
    ...Typography.headlineMD,
    color: Colors.onSurface,
    marginBottom: 4,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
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
  freeTag: {
    backgroundColor: '#E8F5E9',
    borderRadius: Radii.full,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  freeTagText: {
    ...Typography.labelSM,
    color: Colors.stockIn,
  },
  shippingHint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: Radii.md,
    padding: 10,
  },
  shippingHintText: {
    ...Typography.labelSM,
    color: Colors.primary,
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.outlineVariant,
  },
  totalLabel: {
    ...Typography.labelLG,
    color: Colors.onSurface,
    fontSize: 16,
  },
  totalValue: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 20,
    color: Colors.primary,
  },
  deliveryInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: Radii.lg,
    padding: 14,
  },
  deliveryText: {
    ...Typography.bodyMD,
    color: Colors.onSurfaceVariant,
    flex: 1,
  },
  cta: {
    padding: Spacing.marginPage,
    paddingBottom: 32,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.outlineVariant,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingHorizontal: Spacing.marginPage,
  },
  emptyTitle: {
    ...Typography.headlineMD,
    color: Colors.onSurface,
    marginTop: 8,
  },
  emptyText: {
    ...Typography.bodyMD,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
  },
  emptyBtn: { marginTop: 8 },
});