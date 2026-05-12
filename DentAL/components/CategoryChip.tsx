import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Colors } from '../constants/colors';
import { Radii, Typography } from '../constants/typography';
import type { Category } from '../types';

interface Props {
  category: Category;
  selected: boolean;
  onPress: () => void;
}

export function CategoryChip({ category, selected, onPress }: Props) {
  return (
    <TouchableOpacity
      style={[styles.chip, selected && styles.chipSelected]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Ionicons
        name={category.icon as any}
        size={16}
        color={selected ? Colors.onPrimary : Colors.primary}
      />
      <Text style={[styles.label, selected && styles.labelSelected]}>
        {category.name}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radii.full,
    backgroundColor: Colors.secondaryContainer,
  },
  chipSelected: {
    backgroundColor: Colors.primary,
  },
  label: {
    ...Typography.labelSM,
    color: Colors.primary,
  },
  labelSelected: {
    color: Colors.onPrimary,
  },
});