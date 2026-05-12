import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/colors';
import { Radii, Spacing, Typography } from '../../constants/typography';
import { useAuthStore } from '../../store/authStore';

interface MenuItemProps {
  icon: string;
  label: string;
  onPress?: () => void;
  value?: string;
  danger?: boolean;
}

function MenuItem({ icon, label, onPress, value, danger }: MenuItemProps) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.menuIcon, danger && styles.menuIconDanger]}>
        <Ionicons
          name={icon as any}
          size={18}
          color={danger ? Colors.error : Colors.primary}
        />
      </View>
      <Text style={[styles.menuLabel, danger && styles.menuLabelDanger]}>{label}</Text>
      {value ? (
        <Text style={styles.menuValue}>{value}</Text>
      ) : (
        <Ionicons name="chevron-forward" size={16} color={Colors.outlineVariant} />
      )}
    </TouchableOpacity>
  );
}

export default function ProfileScreen() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const handleLogout = () => {
    Alert.alert('Çıkış Yap', 'Hesabınızdan çıkmak istiyor musunuz?', [
      { text: 'İptal', style: 'cancel' },
      {
        text: 'Çıkış Yap',
        style: 'destructive',
        onPress: () => {
          logout();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Profil</Text>
        </View>

        {/* Avatar + info */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.name?.charAt(0).toUpperCase() ?? 'U'}
            </Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{user?.name}</Text>
            <Text style={styles.profileEmail}>{user?.email}</Text>
          </View>
          {user?.role === 'admin' && (
            <View style={styles.adminBadge}>
              <Text style={styles.adminBadgeText}>Admin</Text>
            </View>
          )}
        </View>

        {/* Clinic info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Klinik Bilgileri</Text>
          <View style={styles.card}>
            <MenuItem icon="business-outline" label="Klinik Adı" value={user?.clinicName} />
            <View style={styles.itemDivider} />
            <MenuItem icon="location-outline" label="Adres" value={user?.clinicAddress} />
            <View style={styles.itemDivider} />
            <MenuItem icon="document-text-outline" label="Vergi No" value={user?.taxNumber} />
            <View style={styles.itemDivider} />
            <MenuItem icon="call-outline" label="Telefon" value={user?.phone} />
          </View>
        </View>

        {/* Hesap */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hesap</Text>
          <View style={styles.card}>
            <MenuItem icon="create-outline" label="Profili Düzenle" />
            <View style={styles.itemDivider} />
            <MenuItem icon="lock-closed-outline" label="Şifre Değiştir" />
            <View style={styles.itemDivider} />
            <MenuItem icon="notifications-outline" label="Bildirimler" />
          </View>
        </View>

        {/* Admin panel shortcut */}
        {user?.role === 'admin' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Yönetim</Text>
            <View style={styles.card}>
              <MenuItem
                icon="settings-outline"
                label="Admin Paneli"
                onPress={() => router.push('/(admin)')}
              />
            </View>
          </View>
        )}

        {/* Diğer */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Diğer</Text>
          <View style={styles.card}>
            <MenuItem icon="help-circle-outline" label="Yardım & Destek" />
            <View style={styles.itemDivider} />
            <MenuItem icon="shield-outline" label="Gizlilik Politikası" />
            <View style={styles.itemDivider} />
            <MenuItem icon="information-circle-outline" label="Sürüm" value="1.0.0" />
          </View>
        </View>

        {/* Logout */}
        <View style={[styles.section, styles.lastSection]}>
          <View style={styles.card}>
            <MenuItem icon="log-out-outline" label="Çıkış Yap" onPress={handleLogout} danger />
          </View>
        </View>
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
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.stackMD,
    marginHorizontal: Spacing.marginPage,
    marginBottom: Spacing.sectionGap,
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radii.lg,
    padding: Spacing.stackMD,
    shadowColor: Colors.primaryContainer,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 2,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: Radii.full,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 22,
    color: Colors.onPrimary,
  },
  profileInfo: { flex: 1 },
  profileName: {
    ...Typography.headlineMD,
    color: Colors.onSurface,
  },
  profileEmail: {
    ...Typography.bodyMD,
    color: Colors.onSurfaceVariant,
  },
  adminBadge: {
    backgroundColor: Colors.primaryContainer,
    borderRadius: Radii.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  adminBadgeText: {
    ...Typography.labelSM,
    color: Colors.onPrimary,
  },
  section: {
    marginHorizontal: Spacing.marginPage,
    marginBottom: Spacing.stackLG,
    gap: Spacing.stackSM,
  },
  lastSection: { marginBottom: 40 },
  sectionTitle: {
    ...Typography.labelLG,
    color: Colors.onSurfaceVariant,
    marginBottom: 4,
    textTransform: 'uppercase',
    fontSize: 11,
    letterSpacing: 1,
  },
  card: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radii.lg,
    overflow: 'hidden',
    shadowColor: Colors.primaryContainer,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: Radii.md,
    backgroundColor: Colors.secondaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIconDanger: {
    backgroundColor: Colors.errorContainer,
  },
  menuLabel: {
    ...Typography.bodyMD,
    color: Colors.onSurface,
    flex: 1,
  },
  menuLabelDanger: {
    color: Colors.error,
  },
  menuValue: {
    ...Typography.labelSM,
    color: Colors.onSurfaceVariant,
    maxWidth: 150,
    textAlign: 'right',
  },
  itemDivider: {
    height: 1,
    backgroundColor: Colors.outlineVariant,
    marginLeft: 64,
  },
});