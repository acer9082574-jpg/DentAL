import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StockBadge } from '../../components/ui/Badge';
import { Colors } from '../../constants/colors';
import { Radii, Spacing, Typography } from '../../constants/typography';
import { PRODUCTS } from '../../data/mockData';
import type { Product } from '../../types';

type Filter = 'all' | 'low_stock' | 'out_of_stock';

export default function AdminProductsScreen() {
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = PRODUCTS.filter((p) => {
    if (filter === 'all') return true;
    return p.stockStatus === filter;
  });

  const filterCounts: Record<Filter, number> = {
    all: PRODUCTS.length,
    low_stock: PRODUCTS.filter((p) => p.stockStatus === 'low_stock').length,
    out_of_stock: PRODUCTS.filter((p) => p.stockStatus === 'out_of_stock').length,
  };

  const handleEdit = (product: Product) => {
    Alert.alert('Ürün Düzenle', `"${product.name}" düzenleme ekranı yakında eklenecek.`);
  };

  const FILTERS: { key: Filter; label: string }[] = [
    { key: 'all', label: 'Tümü' },
    { key: 'low_stock', label: 'Az Stok' },
    { key: 'out_of_stock', label: 'Tükendi' },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Ürün Yönetimi</Text>
        <TouchableOpacity style={styles.addBtn}>
          <Ionicons name="add" size={20} color={Colors.onPrimary} />
          <Text style={styles.addBtnText}>Yeni</Text>
        </TouchableOpacity>
      </View>

      {/* Filter tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}
      >
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f.key}
            style={[styles.filterChip, filter === f.key && styles.filterChipActive]}
            onPress={() => setFilter(f.key)}
          >
            <Text style={[styles.filterLabel, filter === f.key && styles.filterLabelActive]}>
              {f.label}
            </Text>
            <View style={[styles.filterCount, filter === f.key && styles.filterCountActive]}>
              <Text style={[styles.filterCountText, filter === f.key && styles.filterCountTextActive]}>
                {filterCounts[f.key]}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {filtered.map((product) => (
          <View key={product.id} style={styles.productRow}>
            <Image source={{ uri: product.image }} style={styles.productImage} />
            <View style={styles.productInfo}>
              <Text style={styles.productName} numberOfLines={2}>{product.name}</Text>
              <Text style={styles.productBrand}>{product.brand} · {product.sku}</Text>
              <View style={styles.productMeta}>
                <Text style={styles.productPrice}>₺{product.price.toLocaleString('tr-TR')}</Text>
                <StockBadge status={product.stockStatus} />
              </View>
              <Text style={styles.stockCount}>Stok: {product.stockCount} {product.unit}</Text>
            </View>
            <TouchableOpacity
              style={styles.editBtn}
              onPress={() => handleEdit(product)}
            >
              <Ionicons name="create-outline" size={18} color={Colors.primary} />
            </TouchableOpacity>
          </View>
        ))}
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
    paddingBottom: 8,
  },
  title: {
    ...Typography.headlineLG,
    color: Colors.onSurface,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.primary,
    borderRadius: Radii.full,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  addBtnText: {
    ...Typography.labelSM,
    color: Colors.onPrimary,
  },
  filterRow: {
    paddingHorizontal: Spacing.marginPage,
    gap: 8,
    marginBottom: Spacing.stackMD,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radii.full,
    backgroundColor: Colors.surfaceContainerHighest,
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
  },
  filterLabel: {
    ...Typography.labelSM,
    color: Colors.onSurfaceVariant,
  },
  filterLabelActive: {
    color: Colors.onPrimary,
  },
  filterCount: {
    backgroundColor: Colors.outlineVariant,
    borderRadius: Radii.full,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  filterCountActive: {
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  filterCountText: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.onSurfaceVariant,
  },
  filterCountTextActive: {
    color: Colors.onPrimary,
  },
  scroll: {
    padding: Spacing.marginPage,
    gap: Spacing.stackMD,
    paddingBottom: 24,
  },
  productRow: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radii.lg,
    padding: 12,
    shadowColor: Colors.primaryContainer,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 1,
  },
  productImage: {
    width: 72,
    height: 72,
    borderRadius: Radii.md,
    backgroundColor: Colors.surfaceContainerLow,
  },
  productInfo: {
    flex: 1,
    gap: 3,
  },
  productName: {
    ...Typography.bodyMD,
    fontFamily: 'Lexend_500Medium',
    color: Colors.onSurface,
  },
  productBrand: {
    ...Typography.labelSM,
    color: Colors.onSurfaceVariant,
  },
  productMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 2,
  },
  productPrice: {
    ...Typography.labelLG,
    color: Colors.primary,
  },
  stockCount: {
    ...Typography.labelSM,
    color: Colors.onSurfaceVariant,
  },
  editBtn: {
    width: 36,
    height: 36,
    borderRadius: Radii.md,
    backgroundColor: Colors.secondaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
});