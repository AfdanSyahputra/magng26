import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useIsFocused } from '@react-navigation/native';
import { GDS_COLORS, GDS_GRADIENTS } from '../theme/colors';

export default function ProfileScreen({ navigation }: any) {
  const [name, setName] = useState('Pengguna GDS');
  const [phone, setPhone] = useState('081234567890');
  const [email, setEmail] = useState('user@gds.net.id');
  const [avatar, setAvatar] = useState<string | null>(null);

  const isFocused = useIsFocused();

  // Memuat data setiap kali halaman dibuka kembali dari Settings
  useEffect(() => {
    if (isFocused) {
      loadProfileData();
    }
  }, [isFocused]);

  const loadProfileData = async () => {
    try {
      const savedName = await AsyncStorage.getItem('PROFILE_NAME');
      const savedPhone = await AsyncStorage.getItem('PROFILE_PHONE');
      const savedEmail = await AsyncStorage.getItem('PROFILE_EMAIL');
      const savedAvatar = await AsyncStorage.getItem('PROFILE_AVATAR');

      if (savedName) setName(savedName);
      if (savedPhone) setPhone(savedPhone);
      if (savedEmail) setEmail(savedEmail);
      if (savedAvatar) setAvatar(savedAvatar);
    } catch (error) {
      console.log('Gagal memuat profil', error);
    }
  };

  return (
    <LinearGradient colors={GDS_GRADIENTS.pageBg} style={styles.gradientBg}>
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profil Pengguna</Text>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
          {/* Hero Profile Card */}
          <View style={styles.heroCard}>
            <LinearGradient
              colors={GDS_GRADIENTS.profileBanner}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.banner}
            />

            {/* Avatar / Foto Profil */}
            <LinearGradient
              colors={GDS_GRADIENTS.brand}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.avatarRing}
            >
              <View style={styles.avatarContainer}>
                {avatar ? (
                  <Image source={{ uri: avatar }} style={styles.avatarImage} />
                ) : (
                  <View style={styles.avatarPlaceholder}>
                    <Ionicons name="person" size={46} color={GDS_COLORS.blueSoft} />
                  </View>
                )}
              </View>
            </LinearGradient>

            <Text style={styles.userName}>{name}</Text>
            <View style={styles.rolePill}>
              <Ionicons name="shield-checkmark" size={12} color={GDS_COLORS.blueSoft} />
              <Text style={styles.userRole}>Pelanggan Setia GDS Network</Text>
            </View>
          </View>

          {/* Informasi Detail */}
          <Text style={styles.sectionLabel}>INFORMASI KONTAK</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={[styles.infoIconBox, { backgroundColor: GDS_COLORS.blueTint, borderColor: 'rgba(96, 165, 250, 0.3)' }]}>
                <Ionicons name="call-outline" size={20} color={GDS_COLORS.blueSoft} />
              </View>
              <View style={styles.infoTextCol}>
                <Text style={styles.infoLabel}>Nomor Telepon / WhatsApp</Text>
                <Text style={styles.infoValue}>{phone}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.infoRow}>
              <View style={[styles.infoIconBox, { backgroundColor: GDS_COLORS.emeraldTint, borderColor: 'rgba(52, 211, 153, 0.3)' }]}>
                <Ionicons name="mail-outline" size={20} color={GDS_COLORS.emeraldSoft} />
              </View>
              <View style={styles.infoTextCol}>
                <Text style={styles.infoLabel}>Alamat Email</Text>
                <Text style={styles.infoValue}>{email}</Text>
              </View>
            </View>
          </View>

          {/* Tombol Pintasan ke Pengaturan untuk Edit */}
          <TouchableOpacity
            style={styles.editBtnWrap}
            onPress={() => navigation.navigate('Settings')}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={GDS_GRADIENTS.brandBtn}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.editBtn}
            >
              <Ionicons name="create-outline" size={18} color="#fff" />
              <Text style={styles.editBtnText}>Edit Profil di Pengaturan</Text>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradientBg: { flex: 1 },
  container: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: GDS_COLORS.borderSubtle,
    alignItems: 'center',
  },
  headerTitle: { fontSize: 17, fontWeight: '800', color: GDS_COLORS.textPrimary, letterSpacing: 0.2 },

  content: { padding: 20, paddingBottom: 36 },

  heroCard: {
    backgroundColor: GDS_COLORS.surface,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
    overflow: 'hidden',
    alignItems: 'center',
    paddingBottom: 24,
    marginBottom: 22,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.28,
    shadowRadius: 16,
    elevation: 8,
  },
  banner: {
    width: '100%',
    height: 96,
  },
  avatarRing: {
    width: 112,
    height: 112,
    borderRadius: 56,
    padding: 3.5,
    marginTop: -56,
    marginBottom: 14,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 14,
    elevation: 10,
  },
  avatarContainer: {
    width: '100%',
    height: '100%',
    borderRadius: 53,
    backgroundColor: GDS_COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: GDS_COLORS.surface,
  },
  avatarImage: { width: '100%', height: '100%' },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: GDS_COLORS.surfaceMuted,
  },
  userName: { fontSize: 21, fontWeight: '800', color: GDS_COLORS.textPrimary, marginBottom: 8 },
  rolePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: GDS_COLORS.blueTint,
    borderWidth: 1,
    borderColor: 'rgba(96, 165, 250, 0.28)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  userRole: { fontSize: 11.5, fontWeight: '600', color: GDS_COLORS.blueSoft },

  sectionLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    color: GDS_COLORS.textDim,
    letterSpacing: 1.2,
    marginBottom: 10,
    marginLeft: 4,
  },
  infoCard: {
    width: '100%',
    backgroundColor: GDS_COLORS.surface,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
    marginBottom: 24,
  },
  infoRow: { flexDirection: 'row', alignItems: 'center' },
  infoIconBox: {
    width: 42,
    height: 42,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  infoTextCol: { marginLeft: 14, flex: 1 },
  infoLabel: { fontSize: 11, color: GDS_COLORS.textMuted },
  infoValue: { fontSize: 14.5, fontWeight: '700', color: GDS_COLORS.textPrimary, marginTop: 2 },
  divider: { height: 1, backgroundColor: GDS_COLORS.borderSubtle, marginVertical: 15, marginLeft: 56 },

  editBtnWrap: {
    width: '100%',
    borderRadius: 14,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  editBtn: {
    flexDirection: 'row',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  editBtnText: { color: '#fff', fontWeight: '700', fontSize: 13.5, letterSpacing: 0.2 },
});