import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/colors';
import { Radii, Spacing, Typography } from '../constants/typography';
import type { Product } from '../types';
import { useCartStore } from '../store/cartStore';
import { StockBadge } from './ui/Badge';

interface Props {
  product: Product;
}

export function ProductCard({ product }: Props) {
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);

  const handleAdd = () => {
    if (product.stockStatus !== 'out_of_stock') {
      addItem(product, 1);
    }
  };

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.92}
      onPress={() => router.push(`/product/${product.id}`)}
    >
      <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
      <View style={styles.body}>
        <StockBadge status={product.stockStatus} />
        <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
        <Text style={styles.brand}>{product.brand}</Text>
        <View style={styles.footer}>
          <View>
            <Text style={styles.price}>₺{product.price.toLocaleString('tr-TR')}</Text>
            <Text style={styles.unit}>/ {product.unit}</Text>
          </View>
          <TouchableOpacity
            style={[
              styles.addBtn,
              product.stockStatus === 'out_of_stock' && styles.addBtnDisabled,
            ]}
            onPress={handleAdd}
            disabled={product.stockStatus === 'out_of_stock'}
            activeOpacity={0.8}
          >
            <Ionicons name="add" size={20} color={Colors.onPrimary} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radii.lg,
    overflow: 'hidden',
    shadowColor: Colors.primaryContainer,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 2,
    flex: 1,
  },
  image: {
    width: '100%',
    height: 130,
    backgroundColor: Colors.surfaceContainerLow,
  },
  body: {
    padding: Spacing.stackMD,
    gap: 4,
  },
  name: {
    ...Typography.bodyMD,
    fontFamily: 'Lexend_500Medium',
    color: Colors.onSurface,
    marginTop: 4,
  },
  brand: {
    ...Typography.labelSM,
    color: Colors.onSurfaceVariant,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: Spacing.stackSM,
  },
  price: {
    ...Typography.labelLG,
    color: Colors.primary,
    fontSize: 15,
  },
  unit: {
    ...Typography.labelSM,
    color: Colors.onSurfaceVariant,
  },
  addBtn: {
    width: 36,
    height: 36,
    borderRadius: Radii.full,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnDisabled: {
    backgroundColor: Colors.outlineVariant,
  },
});