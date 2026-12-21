import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Audio } from 'expo-av'; // <-- Impor modul audio expo-av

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
      colors={['#0b0f19', '#1e1b4b', '#0b0f19']} 
      style={styles.container}
    >
      <Animated.Image 
        source={require('../../assets/logo-gds.png')} 
        style={[
          styles.logo, 
          { 
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }] 
          }
        ]} 
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 280,  
    height: 280, 
    resizeMode: 'contain',
  },
});