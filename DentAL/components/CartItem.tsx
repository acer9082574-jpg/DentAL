import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/colors';
import { Radii, Spacing, Typography } from '../constants/typography';
import { useCartStore } from '../store/cartStore';
import type { CartItem as CartItemType } from '../types';

interface Props {
  item: CartItemType;
}

export function CartItemRow({ item }: Props) {
  const { updateQuantity, removeItem } = useCartStore();

  return (
    <View style={styles.row}>
      <Image source={{ uri: item.product.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>{item.product.name}</Text>
        <Text style={styles.brand}>{item.product.brand}</Text>
        <View style={styles.bottom}>
          <Text style={styles.price}>
            ₺{(item.product.price * item.quantity).toLocaleString('tr-TR')}
          </Text>
          <View style={styles.qtyRow}>
            <TouchableOpacity
              onPress={() => updateQuantity(item.product.id, item.quantity - 1)}
              style={styles.qtyBtn}
            >
              <Ionicons
                name={item.quantity === 1 ? 'trash-outline' : 'remove'}
                size={16}
                color={item.quantity === 1 ? Colors.error : Colors.primary}
              />
            </TouchableOpacity>
            <Text style={styles.qty}>{item.quantity}</Text>
            <TouchableOpacity
              onPress={() => updateQuantity(item.product.id, item.quantity + 1)}
              style={styles.qtyBtn}
            >
              <Ionicons name="add" size={16} color={Colors.primary} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: Spacing.stackMD,
    padding: Spacing.stackMD,
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radii.lg,
    shadowColor: Colors.primaryContainer,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 1,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: Radii.md,
    backgroundColor: Colors.surfaceContainerLow,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    ...Typography.bodyMD,
    fontFamily: 'Lexend_500Medium',
    color: Colors.onSurface,
  },
  brand: {
    ...Typography.labelSM,
    color: Colors.onSurfaceVariant,
  },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.stackSM,
  },
  price: {
    ...Typography.labelLG,
    color: Colors.primary,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: Radii.md,
    backgroundColor: Colors.secondaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qty: {
    ...Typography.labelLG,
    color: Colors.onSurface,
    minWidth: 28,
    textAlign: 'center',
  },
});