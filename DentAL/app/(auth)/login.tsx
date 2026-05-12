import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../components/ui/Button';
import { Colors } from '../../constants/colors';
import { Radii, Spacing, Typography } from '../../constants/typography';
import { useAuthStore } from '../../store/authStore';

export default function LoginScreen() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Lütfen tüm alanları doldurun.');
      return;
    }
    setLoading(true);
    setError('');
    await new Promise((r) => setTimeout(r, 600));
    const success = login(email, password);
    setLoading(false);
    if (success) {
      const isAdmin = email === 'admin@dental.com';
      router.replace(isAdmin ? '/(admin)' : '/(tabs)');
    } else {
      setError('E-posta veya şifre hatalı.');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <LinearGradient
            colors={[Colors.primary, Colors.primaryContainer]}
            style={styles.hero}
          >
            <View style={styles.logoBox}>
              <Text style={styles.logoText}>D</Text>
            </View>
            <Text style={styles.appName}>Dent AL</Text>
            <Text style={styles.tagline}>Profesyonel Diş Malzemeleri</Text>
          </LinearGradient>

          <View style={styles.form}>
            <Text style={styles.title}>Giriş Yap</Text>
            <Text style={styles.subtitle}>Hesabınıza giriş yapın</Text>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>E-posta</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholder="ornek@klinik.com"
                placeholderTextColor={Colors.outlineVariant}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Şifre</Text>
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                placeholder="••••••••"
                placeholderTextColor={Colors.outlineVariant}
              />
            </View>

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <Button label="Giriş Yap" onPress={handleLogin} loading={loading} style={styles.btn} />

            <View style={styles.hint}>
              <Text style={styles.hintText}>Demo: herhangi@email.com / admin@dental.com</Text>
            </View>

            <TouchableOpacity onPress={() => router.push('/(auth)/register')} style={styles.register}>
              <Text style={styles.registerText}>
                Hesabınız yok mu?{' '}
                <Text style={styles.registerLink}>Kayıt Olun</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  flex: { flex: 1 },
  scroll: { flexGrow: 1 },
  hero: {
    paddingTop: 60,
    paddingBottom: 48,
    alignItems: 'center',
    gap: 8,
  },
  logoBox: {
    width: 72,
    height: 72,
    borderRadius: Radii.xl,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  logoText: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 36,
    color: Colors.onPrimary,
  },
  appName: {
    fontFamily: 'Lexend_600SemiBold',
    fontSize: 28,
    color: Colors.onPrimary,
  },
  tagline: {
    ...Typography.bodyMD,
    color: 'rgba(255,255,255,0.8)',
  },
  form: {
    flex: 1,
    backgroundColor: Colors.background,
    borderTopLeftRadius: Radii.xl,
    borderTopRightRadius: Radii.xl,
    marginTop: -24,
    padding: Spacing.marginPage,
    paddingTop: 32,
    gap: Spacing.stackMD,
  },
  title: {
    ...Typography.headlineLG,
    color: Colors.onSurface,
  },
  subtitle: {
    ...Typography.bodyMD,
    color: Colors.onSurfaceVariant,
    marginTop: -8,
    marginBottom: 8,
  },
  fieldGroup: { gap: 6 },
  label: {
    ...Typography.labelLG,
    color: Colors.onSurface,
  },
  input: {
    height: 52,
    borderWidth: 1.5,
    borderColor: Colors.outlineVariant,
    borderRadius: Radii.md,
    paddingHorizontal: 16,
    ...Typography.bodyLG,
    color: Colors.onSurface,
    backgroundColor: Colors.surfaceContainerLowest,
  },
  error: {
    ...Typography.labelSM,
    color: Colors.error,
    textAlign: 'center',
  },
  btn: { marginTop: 8 },
  hint: {
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: Radii.md,
    padding: 12,
    alignItems: 'center',
  },
  hintText: {
    ...Typography.labelSM,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
  },
  register: { alignItems: 'center', paddingBottom: 24 },
  registerText: {
    ...Typography.bodyMD,
    color: Colors.onSurfaceVariant,
  },
  registerLink: {
    color: Colors.primary,
    fontFamily: 'Inter_600SemiBold',
  },
});