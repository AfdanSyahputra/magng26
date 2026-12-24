import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Audio } from 'expo-av'; // <-- Impor modul audio expo-av
import BrandLogo from '../components/BrandLogo';
import { GDS_COLORS, GDS_GRADIENTS } from '../theme/colors';

export default function SplashScreen({ navigation }: any) {
  // Nilai animasi untuk Opacity (Fade-In) dan Scale (Memperbesar ukuran logo)
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    // Fungsi untuk memutar suara sambutan
    async function playSound() {
      try {
        const { sound } = await Audio.Sound.createAsync(
          require('../../assets/audio/mixkit-festive-melody-audio-2985.wav')
        );
        await sound.playAsync();
      } catch (error) {
        console.log('Gagal memutar audio splash screen:', error);
      }
    }

    playSound();

    // Menjalankan animasi fade-in dan zoom secara bersamaan
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();

    // Timer selama 3 detik sebelum otomatis berpindah ke halaman utama (MainTabs)
    const timer = setTimeout(() => {
      navigation.replace('MainTabs');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <LinearGradient
      colors={GDS_GRADIENTS.splashBg}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      {/* Ambient glow dekoratif */}
      <View style={styles.orbBlue} />
      <View style={styles.orbRed} />

      <Animated.View
        style={[
          styles.brandBlock,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <View style={styles.outerHalo}>
          <BrandLogo size={148} ringWidth={4} style={styles.logoShadow} />
        </View>

        <Text style={styles.brandTitle}>GDS Network</Text>
        <Text style={styles.brandSub}>PT Globalriau Data Solusi</Text>

        <LinearGradient
          colors={GDS_GRADIENTS.brandBtn}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.accentBar}
        />
      </Animated.View>

      <Animated.View style={[styles.footer, { opacity: fadeAnim }]}>
        <Text style={styles.footerText}>Infrastruktur Jaringan Modern</Text>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  orbBlue: {
    position: 'absolute',
    top: -80,
    left: -90,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: 'rgba(37, 99, 235, 0.22)',
  },
  orbRed: {
    position: 'absolute',
    bottom: -90,
    right: -90,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: 'rgba(220, 38, 38, 0.16)',
  },
  brandBlock: {
    alignItems: 'center',
  },
  outerHalo: {
    width: 178,
    height: 178,
    borderRadius: 89,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  logoShadow: {
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.45,
    shadowRadius: 24,
    elevation: 16,
  },
  brandTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: GDS_COLORS.textPrimary,
    letterSpacing: 0.6,
    marginBottom: 6,
  },
  brandSub: {
    fontSize: 13,
    fontWeight: '500',
    color: GDS_COLORS.textMuted,
    letterSpacing: 0.8,
  },
  accentBar: {
    width: 56,
    height: 3.5,
    borderRadius: 2,
    marginTop: 18,
  },
  footer: {
    position: 'absolute',
    bottom: 48,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 11,
    fontWeight: '600',
    color: GDS_COLORS.textDim,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
});