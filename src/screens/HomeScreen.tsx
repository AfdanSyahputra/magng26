import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native';
import BrandLogo from '../components/BrandLogo';
import { GDS_COLORS, GDS_GRADIENTS } from '../theme/colors';

export default function HomeScreen({ navigation }: any) {
  const [name, setName] = useState('Pengguna GDS');
  const [avatar, setAvatar] = useState<string | null>(null);

  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      loadUserData();
    }
  }, [isFocused]);

  const loadUserData = async () => {
    try {
      const savedName = await AsyncStorage.getItem('PROFILE_NAME');
      const savedAvatar = await AsyncStorage.getItem('PROFILE_AVATAR');
      if (savedName) setName(savedName);
      if (savedAvatar) setAvatar(savedAvatar);
    } catch (error) {
      console.log('Gagal memuat profil di Home', error);
    }
  };

  return (
    <LinearGradient colors={GDS_GRADIENTS.pageBg} style={styles.gradientBg}>
      <SafeAreaView style={styles.container} edges={['top']}>
        {/* Ambient orb dekoratif */}
        <View style={styles.bgOrbBlue} pointerEvents="none" />
        <View style={styles.bgOrbRed} pointerEvents="none" />

        {/* HEADER KONSISTEN */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <BrandLogo size={42} ringWidth={2} />
            <View>
              <Text style={styles.headerTitle}>GDS Network</Text>
              <Text style={styles.headerSub}>Globalriau Data Solusi</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.profileBadge}
            onPress={() => navigation.navigate('Profile')}
            activeOpacity={0.8}
          >
            <View style={styles.avatarRing}>
              {avatar ? (
                <Image source={{ uri: avatar }} style={styles.headerAvatarImg} />
              ) : (
                <Ionicons name="person" size={14} color={GDS_COLORS.blueSoft} />
              )}
            </View>
            <Text style={styles.headerUsername} numberOfLines={1}>{name}</Text>
            <Ionicons name="chevron-forward" size={12} color={GDS_COLORS.textDim} />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* HERO BANNER */}
          <LinearGradient
            colors={GDS_GRADIENTS.heroCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroCard}
          >
            {/* Accent strip atas */}
            <LinearGradient
              colors={GDS_GRADIENTS.brandBtn}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.heroTopLine}
            />
            <View style={styles.heroGlow} pointerEvents="none" />

            <View style={styles.eyebrowPill}>
              <View style={styles.eyebrowDot} />
              <Text style={styles.eyebrowText}>INFRASTRUKTUR DIGITAL</Text>
            </View>

            <Text style={styles.heroTitle}>
              Infrastruktur Jaringan <Text style={styles.heroAccent}>Modern</Text> untuk Era Digital
            </Text>
            <Text style={styles.heroSub}>
              Wujudkan konektivitas tanpa batas dengan solusi internet dedicated, broadband, dan managed network.
            </Text>

            <TouchableOpacity
              style={styles.heroBtn}
              onPress={() => Linking.openURL('https://wa.me/6281234567890?text=Halo%20GDS,%20saya%20ingin%20konsultasi%20layanan.')}
              activeOpacity={0.85}
            >
              <LinearGradient
                colors={GDS_GRADIENTS.brandBtn}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.gradientBtn}
              >
                <Ionicons name="chatbubbles-outline" size={18} color="#fff" />
                <Text style={styles.heroBtnText}>Konsultasi Gratis</Text>
                <Ionicons name="arrow-forward" size={16} color="rgba(255,255,255,0.85)" />
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryBtn}
              onPress={() => navigation.navigate('Paket')}
              activeOpacity={0.8}
            >
              <Ionicons name="grid-outline" size={17} color={GDS_COLORS.textSecondary} />
              <Text style={styles.secondaryBtnText}>Lihat Layanan</Text>
            </TouchableOpacity>
          </LinearGradient>

          {/* HIGHLIGHT KEUNGGULAN */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Ionicons name="speedometer-outline" size={18} color={GDS_COLORS.blueSoft} />
              <Text style={styles.statValue}>99.9%</Text>
              <Text style={styles.statLabel}>SLA Uptime</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="infinite-outline" size={18} color={GDS_COLORS.emeraldSoft} />
              <Text style={styles.statValue}>Unlimited</Text>
              <Text style={styles.statLabel}>Tanpa FUP</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="headset-outline" size={18} color={GDS_COLORS.redSoft} />
              <Text style={styles.statValue}>24 / 7</Text>
              <Text style={styles.statLabel}>NOC Support</Text>
            </View>
          </View>

          {/* LAYANAN UNGGULAN */}
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Layanan Unggulan GDS</Text>
            <View style={styles.sectionLine} />
          </View>

          <TouchableOpacity
            style={styles.featureCard}
            onPress={() => navigation.navigate('Paket')}
            activeOpacity={0.82}
          >
            <LinearGradient
              colors={['rgba(59, 130, 246, 0.28)', 'rgba(37, 99, 235, 0.08)']}
              style={[styles.iconBox, { borderColor: 'rgba(96, 165, 250, 0.3)' }]}
            >
              <Ionicons name="flash" size={22} color={GDS_COLORS.blueSoft} />
            </LinearGradient>
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>Internet Broadband & Dedicated</Text>
              <Text style={styles.cardDesc}>
                Koneksi super cepat dan stabil tanpa batasan kuota untuk produktivitas maksimal.
              </Text>
            </View>
            <View style={styles.arrowChip}>
              <Ionicons name="chevron-forward" size={15} color={GDS_COLORS.blueSoft} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.featureCard}
            onPress={() => navigation.navigate('Paket')}
            activeOpacity={0.82}
          >
            <LinearGradient
              colors={['rgba(239, 68, 68, 0.28)', 'rgba(220, 38, 38, 0.08)']}
              style={[styles.iconBox, { borderColor: 'rgba(248, 113, 113, 0.3)' }]}
            >
              <Ionicons name="shield-checkmark" size={22} color={GDS_COLORS.redSoft} />
            </LinearGradient>
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>Managed Network</Text>
              <Text style={styles.cardDesc}>
                Pengelolaan jaringan profesional langsung oleh tim engineer berpengalaman.
              </Text>
            </View>
            <View style={styles.arrowChip}>
              <Ionicons name="chevron-forward" size={15} color={GDS_COLORS.redSoft} />
            </View>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradientBg: { flex: 1 },
  container: { flex: 1 },
  bgOrbBlue: {
    position: 'absolute',
    top: -60,
    right: -70,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(37, 99, 235, 0.14)',
  },
  bgOrbRed: {
    position: 'absolute',
    top: 180,
    left: -100,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(220, 38, 38, 0.08)',
  },

  header: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: GDS_COLORS.borderSubtle,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  headerTitle: { fontSize: 16, fontWeight: '800', color: GDS_COLORS.textPrimary, letterSpacing: 0.2 },
  headerSub: { fontSize: 10, color: GDS_COLORS.textDim, fontWeight: '500', marginTop: 1 },

  profileBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    paddingVertical: 5,
    paddingLeft: 5,
    paddingRight: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
    gap: 7,
    maxWidth: 156,
  },
  avatarRing: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: GDS_COLORS.blueTint,
    borderWidth: 1,
    borderColor: 'rgba(96, 165, 250, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  headerAvatarImg: { width: '100%', height: '100%' },
  headerUsername: { fontSize: 11, fontWeight: '700', color: GDS_COLORS.textPrimary, flexShrink: 1 },

  content: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 36 },

  heroCard: {
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.18)',
    marginBottom: 18,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 10,
  },
  heroTopLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
  },
  heroGlow: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(59, 130, 246, 0.16)',
  },
  eyebrowPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(59, 130, 246, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(96, 165, 250, 0.28)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    gap: 6,
    marginBottom: 14,
  },
  eyebrowDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: GDS_COLORS.blueSoft,
  },
  eyebrowText: {
    fontSize: 9.5,
    fontWeight: '700',
    color: GDS_COLORS.blueSoft,
    letterSpacing: 1,
  },
  heroTitle: {
    fontSize: 23,
    fontWeight: '800',
    color: GDS_COLORS.textPrimary,
    lineHeight: 31,
    letterSpacing: -0.2,
    marginBottom: 10,
  },
  heroAccent: {
    color: GDS_COLORS.redBright,
  },
  heroSub: {
    fontSize: 12.5,
    color: GDS_COLORS.textMuted,
    lineHeight: 19,
    marginBottom: 22,
  },

  heroBtn: {
    marginBottom: 10,
    borderRadius: 14,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  gradientBtn: {
    flexDirection: 'row',
    paddingVertical: 14,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  heroBtnText: { color: '#fff', fontWeight: '700', fontSize: 13.5, letterSpacing: 0.2 },

  secondaryBtn: {
    flexDirection: 'row',
    backgroundColor: 'rgba(30, 41, 59, 0.65)',
    paddingVertical: 13,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.2)',
  },
  secondaryBtnText: { color: GDS_COLORS.textSecondary, fontWeight: '700', fontSize: 13 },

  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: GDS_COLORS.surface,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
    gap: 4,
  },
  statValue: {
    fontSize: 13,
    fontWeight: '800',
    color: GDS_COLORS.textPrimary,
    marginTop: 2,
  },
  statLabel: {
    fontSize: 9.5,
    fontWeight: '600',
    color: GDS_COLORS.textDim,
    letterSpacing: 0.2,
  },

  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  sectionTitle: { fontSize: 15.5, fontWeight: '800', color: GDS_COLORS.textPrimary, letterSpacing: 0.2 },
  sectionLine: { flex: 1, height: 1, backgroundColor: GDS_COLORS.border },

  featureCard: {
    backgroundColor: GDS_COLORS.surface,
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  cardBody: { flex: 1, marginLeft: 14, marginRight: 8 },
  cardTitle: { fontSize: 13.5, fontWeight: '700', color: GDS_COLORS.textPrimary, marginBottom: 4 },
  cardDesc: { fontSize: 11.5, color: GDS_COLORS.textMuted, lineHeight: 17 },
  arrowChip: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(30, 41, 59, 0.8)',
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
});