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

interface Field {
  key: string;
  label: string;
  placeholder: string;
  keyboard?: 'default' | 'email-address' | 'phone-pad';
  secure?: boolean;
}

const FIELDS: Field[] = [
  { key: 'name', label: 'Ad Soyad', placeholder: 'Dr. Adınız Soyadınız' },
  { key: 'clinic', label: 'Klinik Adı', placeholder: 'Klinik Adı' },
  { key: 'email', label: 'E-posta', placeholder: 'ornek@klinik.com', keyboard: 'email-address' },
  { key: 'phone', label: 'Telefon', placeholder: '+90 5XX XXX XX XX', keyboard: 'phone-pad' },
  { key: 'tax', label: 'Vergi Numarası', placeholder: '10 haneli vergi numarası' },
  { key: 'password', label: 'Şifre', placeholder: 'En az 6 karakter', secure: true },
];

export default function RegisterScreen() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const [form, setForm] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    login(form.email || 'new@user.com', '');
    setLoading(false);
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
              <Text style={styles.backText}>← Geri</Text>
            </TouchableOpacity>
            <Text style={styles.title}>Hesap Oluştur</Text>
            <Text style={styles.subtitle}>Klinik bilgilerinizi girin</Text>
          </View>

          <View style={styles.form}>
            {FIELDS.map((f) => (
              <View key={f.key} style={styles.fieldGroup}>
                <Text style={styles.label}>{f.label}</Text>
                <TextInput
                  style={styles.input}
                  value={form[f.key] ?? ''}
                  onChangeText={(v) => setForm((s) => ({ ...s, [f.key]: v }))}
                  placeholder={f.placeholder}
                  placeholderTextColor={Colors.outlineVariant}
                  keyboardType={f.keyboard ?? 'default'}
                  secureTextEntry={f.secure}
                  autoCapitalize={f.keyboard === 'email-address' ? 'none' : 'words'}
                />
              </View>
            ))}

            <Button label="Kayıt Ol" onPress={handleRegister} loading={loading} style={styles.btn} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  flex: { flex: 1 },
  scroll: { flexGrow: 1, padding: Spacing.marginPage },
  header: { paddingTop: 8, paddingBottom: 24, gap: 4 },
  backBtn: { marginBottom: 8 },
  backText: {
    ...Typography.labelLG,
    color: Colors.primary,
  },
  title: {
    ...Typography.headlineLG,
    color: Colors.onSurface,
  },
  subtitle: {
    ...Typography.bodyMD,
    color: Colors.onSurfaceVariant,
  },
  form: { gap: Spacing.stackMD, paddingBottom: 40 },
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
  btn: { marginTop: 8 },
});
