import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CategoryChip } from '../../components/CategoryChip';
import { ProductCard } from '../../components/ProductCard';
import { Colors } from '../../constants/colors';
import { Radii, Spacing, Typography } from '../../constants/typography';
import { CATEGORIES, PRODUCTS } from '../../data/mockData';
import { useAuthStore } from '../../store/authStore';
import { useCartStore } from '../../store/cartStore';

export default function CatalogScreen() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const totalItems = useCartStore((s) => s.totalItems());
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filtered = PRODUCTS.filter((p) => {
    const matchesCategory = selectedCategory === 'all' || p.categoryId === selectedCategory;
    const matchesSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featured = PRODUCTS.filter((p) => p.isFeatured);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Merhaba,</Text>
            <Text style={styles.clinicName}>{user?.clinicName ?? 'Klinik'}</Text>
          </View>
          <TouchableOpacity
            style={styles.cartBtn}
            onPress={() => router.push('/(tabs)/cart')}
          >
            <Ionicons name="cart-outline" size={22} color={Colors.primary} />
            {totalItems > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{totalItems}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <Ionicons name="search-outline" size={18} color={Colors.primary} />
            <TextInput
              style={styles.searchInput}
              value={search}
              onChangeText={setSearch}
              placeholder="Ürün veya marka ara..."
              placeholderTextColor={Colors.outlineVariant}
            />
            {search.length > 0 && (
              <TouchableOpacity onPress={() => setSearch('')}>
                <Ionicons name="close-circle" size={18} color={Colors.outlineVariant} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Promo Banner */}
        {!search && (
          <LinearGradient
            colors={[Colors.primary, Colors.primaryContainer]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.banner}
          >
            <View style={styles.bannerContent}>
              <Text style={styles.bannerLabel}>Bu Hafta</Text>
              <Text style={styles.bannerTitle}>500₺ Üzeri{'\n'}Ücretsiz Kargo</Text>
              <TouchableOpacity style={styles.bannerBtn}>
                <Text style={styles.bannerBtnText}>Keşfet</Text>
              </TouchableOpacity>
            </View>
            <Ionicons name="medical" size={80} color="rgba(255,255,255,0.15)" style={styles.bannerIcon} />
          </LinearGradient>
        )}

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Kategoriler</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
          >
            {CATEGORIES.map((cat) => (
              <CategoryChip
                key={cat.id}
                category={cat}
                selected={selectedCategory === cat.id}
                onPress={() => setSelectedCategory(cat.id)}
              />
            ))}
          </ScrollView>
        </View>

        {/* Featured - only when no filter */}
        {!search && selectedCategory === 'all' && (
          <View style={styles.section}>
            <View style={styles.sectionRow}>
              <Text style={styles.sectionTitle}>Öne Çıkanlar</Text>
              <Text style={styles.seeAll}>Tümü</Text>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.featuredList}
            >
              {featured.map((p) => (
                <View key={p.id} style={styles.featuredCard}>
                  <ProductCard product={p} />
                </View>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Product Grid */}
        <View style={styles.section}>
          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>
              {search ? `"${search}" Sonuçları` : 'Tüm Ürünler'}
            </Text>
            <Text style={styles.count}>{filtered.length} ürün</Text>
          </View>

          {filtered.length === 0 ? (
            <View style={styles.empty}>
              <Ionicons name="search-outline" size={48} color={Colors.outlineVariant} />
              <Text style={styles.emptyText}>Ürün bulunamadı</Text>
            </View>
          ) : (
            <View style={styles.grid}>
              {filtered.map((p, i) => (
                <View key={p.id} style={[styles.gridItem, i % 2 === 1 && styles.gridItemRight]}>
                  <ProductCard product={p} />
                </View>
              ))}
            </View>
          )}
        </View>

        <View style={styles.bottomPad} />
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
  greeting: {
    ...Typography.bodyMD,
    color: Colors.onSurfaceVariant,
  },
  clinicName: {
    ...Typography.headlineMD,
    color: Colors.onSurface,
  },
  cartBtn: {
    width: 44,
    height: 44,
    borderRadius: Radii.full,
    backgroundColor: Colors.secondaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: Colors.error,
    borderRadius: Radii.full,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: Colors.onError,
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
  },
  searchRow: {
    paddingHorizontal: Spacing.marginPage,
    marginBottom: 16,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: Radii.lg,
    paddingHorizontal: 16,
    height: 50,
  },
  searchInput: {
    flex: 1,
    ...Typography.bodyMD,
    color: Colors.onSurface,
  },
  banner: {
    marginHorizontal: Spacing.marginPage,
    borderRadius: Radii.xl,
    padding: 24,
    overflow: 'hidden',
    flexDirection: 'row',
    marginBottom: Spacing.sectionGap,
  },
  bannerContent: { flex: 1, gap: 8 },
  bannerLabel: {
    ...Typography.labelSM,
    color: 'rgba(255,255,255,0.7)',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  bannerTitle: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 20,
    color: Colors.onPrimary,
    lineHeight: 28,
  },
  bannerBtn: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: Radii.full,
    marginTop: 4,
  },
  bannerBtnText: {
    ...Typography.labelLG,
    color: Colors.onPrimary,
  },
  bannerIcon: {
    position: 'absolute',
    right: -10,
    bottom: -10,
  },
  section: {
    marginBottom: Spacing.sectionGap,
  },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.marginPage,
    marginBottom: Spacing.stackMD,
  },
  sectionTitle: {
    ...Typography.headlineMD,
    color: Colors.onSurface,
  },
  seeAll: {
    ...Typography.labelLG,
    color: Colors.primary,
  },
  count: {
    ...Typography.labelSM,
    color: Colors.onSurfaceVariant,
  },
  categoryList: {
    paddingHorizontal: Spacing.marginPage,
    gap: 8,
  },
  featuredList: {
    paddingHorizontal: Spacing.marginPage,
    gap: Spacing.gutterGrid,
  },
  featuredCard: {
    width: 180,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.marginPage,
    gap: Spacing.gutterGrid,
  },
  gridItem: {
    width: '47.5%',
  },
  gridItemRight: {},
  empty: {
    alignItems: 'center',
    paddingVertical: 48,
    gap: 12,
  },
  emptyText: {
    ...Typography.bodyMD,
    color: Colors.onSurfaceVariant,
  },
  bottomPad: { height: 16 },
});