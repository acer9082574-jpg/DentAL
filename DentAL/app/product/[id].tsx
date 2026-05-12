import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StockBadge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Colors } from '../../constants/colors';
import { Radii, Spacing, Typography } from '../../constants/typography';
import { PRODUCTS } from '../../data/mockData';
import { useCartStore } from '../../store/cartStore';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);
  const [qty, setQty] = useState(1);

  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>Ürün bulunamadı.</Text>
          <Button label="Geri Dön" onPress={() => router.back()} fullWidth={false} />
        </View>
      </SafeAreaView>
    );
  }

  const handleAddToCart = () => {
    addItem(product, qty);
    router.push('/(tabs)/cart');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Back button over image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={20} color={Colors.onSurface} />
          </TouchableOpacity>
          <View style={styles.skuPill}>
            <Text style={styles.skuText}>SKU: {product.sku}</Text>
          </View>
        </View>

        <View style={styles.body}>
          {/* Category + Stock */}
          <View style={styles.row}>
            <View style={styles.categoryTag}>
              <Text style={styles.categoryText}>{product.category}</Text>
            </View>
            <StockBadge status={product.stockStatus} />
          </View>

          {/* Name */}
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.brand}>{product.brand}</Text>

          {/* Price */}
          <View style={styles.priceRow}>
            <View>
              <Text style={styles.price}>₺{product.price.toLocaleString('tr-TR')}</Text>
              <Text style={styles.unit}>/ {product.unit}</Text>
            </View>
            {product.stockStatus === 'low_stock' && (
              <View style={styles.stockWarning}>
                <Ionicons name="warning-outline" size={14} color={Colors.warning} />
                <Text style={styles.stockWarningText}>Sadece {product.stockCount} adet kaldı</Text>
              </View>
            )}
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Description */}
          <Text style={styles.sectionLabel}>Ürün Açıklaması</Text>
          <Text style={styles.description}>{product.description}</Text>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Quantity selector */}
          <Text style={styles.sectionLabel}>Miktar</Text>
          <View style={styles.qtyRow}>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => setQty((q) => Math.max(1, q - 1))}
            >
              <Ionicons name="remove" size={20} color={Colors.primary} />
            </TouchableOpacity>
            <Text style={styles.qtyValue}>{qty}</Text>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => setQty((q) => q + 1)}
            >
              <Ionicons name="add" size={20} color={Colors.primary} />
            </TouchableOpacity>
            <View style={styles.qtyTotal}>
              <Text style={styles.qtyTotalText}>
                Toplam: ₺{(product.price * qty).toLocaleString('tr-TR')}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={styles.cta}>
        <Button
          label={product.stockStatus === 'out_of_stock' ? 'Stok Yok' : 'Sepete Ekle'}
          onPress={handleAddToCart}
          disabled={product.stockStatus === 'out_of_stock'}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 300,
    backgroundColor: Colors.surfaceContainerLow,
  },
  backBtn: {
    position: 'absolute',
    top: 16,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: Radii.full,
    backgroundColor: Colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  skuPill: {
    position: 'absolute',
    bottom: 12,
    right: 16,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: Radii.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  skuText: {
    ...Typography.labelSM,
    color: '#fff',
  },
  body: {
    padding: Spacing.marginPage,
    gap: Spacing.stackMD,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  categoryTag: {
    backgroundColor: Colors.secondaryContainer,
    borderRadius: Radii.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  categoryText: {
    ...Typography.labelSM,
    color: Colors.onSecondaryContainer,
  },
  name: {
    ...Typography.headlineLG,
    color: Colors.onSurface,
  },
  brand: {
    ...Typography.bodyMD,
    color: Colors.onSurfaceVariant,
    marginTop: -8,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 26,
    color: Colors.primary,
    lineHeight: 32,
  },
  unit: {
    ...Typography.bodyMD,
    color: Colors.onSurfaceVariant,
  },
  stockWarning: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFF3E0',
    borderRadius: Radii.md,
    padding: 8,
  },
  stockWarningText: {
    ...Typography.labelSM,
    color: Colors.warning,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.outlineVariant,
  },
  sectionLabel: {
    ...Typography.labelLG,
    color: Colors.onSurface,
  },
  description: {
    ...Typography.bodyMD,
    color: Colors.onSurfaceVariant,
    lineHeight: 22,
    marginTop: -4,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.stackMD,
  },
  qtyBtn: {
    width: 44,
    height: 44,
    borderRadius: Radii.md,
    backgroundColor: Colors.secondaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyValue: {
    ...Typography.headlineMD,
    color: Colors.onSurface,
    minWidth: 32,
    textAlign: 'center',
  },
  qtyTotal: {
    flex: 1,
    alignItems: 'flex-end',
  },
  qtyTotalText: {
    ...Typography.labelLG,
    color: Colors.primary,
    fontSize: 16,
  },
  cta: {
    padding: Spacing.marginPage,
    paddingBottom: 32,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.outlineVariant,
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