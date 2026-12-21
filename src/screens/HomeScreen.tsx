import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native';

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
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* HEADER KONSISTEN */}
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <Image source={require('../../assets/logo-gds.png')} style={styles.brandLogo} />
          <Text style={styles.headerTitle}>GDS Network</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.profileBadge} 
          onPress={() => navigation.navigate('Profile')}
          activeOpacity={0.8}
        >
          {avatar ? (
            <Image source={{ uri: avatar }} style={styles.headerAvatarImg} />
          ) : (
            <Ionicons name="person" size={16} color="#60a5fa" />
          )}
          <Text style={styles.headerUsername} numberOfLines={1}>{name}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* HERO BANNER (Diperbaiki tanpa error garis merah) */}
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>
            Infrastruktur Jaringan <Text style={{ color: '#ef4444' }}>Modern</Text> untuk Era Digital
          </Text>
          <Text style={styles.heroSub}>Wujudkan konektivitas tanpa batas dengan solusi internet dedicated, broadband, dan managed network.</Text>
          
          <TouchableOpacity 
            style={styles.heroBtn} 
            onPress={() => Linking.openURL('https://wa.me/6281234567890?text=Halo%20GDS,%20saya%20ingin%20konsultasi%20layanan.')}
            activeOpacity={0.8}
          >
            <LinearGradient colors={['#2563eb', '#dc2626']} style={styles.gradientBtn}>
              <Ionicons name="chatbubbles-outline" size={18} color="#fff" />
              <Text style={styles.heroBtnText}>Konsultasi Gratis</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.secondaryBtn} 
            onPress={() => navigation.navigate('Paket')}
            activeOpacity={0.8}
          >
            <Ionicons name="grid-outline" size={18} color="#94a3b8" />
            <Text style={styles.secondaryBtnText}>Lihat Layanan</Text>
          </TouchableOpacity>
        </View>

        {/* LAYANAN UNGGULAN */}
        <Text style={styles.sectionTitle}>Layanan Unggulan GDS</Text>
        
        <TouchableOpacity style={styles.featureCard} onPress={() => navigation.navigate('Paket')} activeOpacity={0.8}>
          <View style={[styles.iconBox, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
            <Ionicons name="flash" size={22} color="#60a5fa" />
          </View>
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={styles.cardTitle}>Internet Broadband & Dedicated</Text>
            <Text style={styles.cardDesc}>Koneksi super cepat dan stabil tanpa batasan kuota untuk produktivitas maksimal.</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.featureCard} onPress={() => navigation.navigate('Paket')} activeOpacity={0.8}>
          <View style={[styles.iconBox, { backgroundColor: 'rgba(239, 68, 68, 0.15)' }]}>
            <Ionicons name="shield-checkmark" size={22} color="#f87171" />
          </View>
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={styles.cardTitle}>Managed Network</Text>
            <Text style={styles.cardDesc}>Pengelolaan jaringan profesional langsung oleh tim engineer berpengalaman.</Text>
          </View>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0b0f19' },
  header: { padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#1e293b' },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  // Ukuran logo diperbesar agar pas dan konsisten di HP
  brandLogo: { width: 36, height: 36, resizeMode: 'contain' },
  headerTitle: { fontSize: 16, fontWeight: 'bold', color: '#fff' },
  
  profileBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#111827', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 20, borderWidth: 1, borderColor: '#1f2937', gap: 8, maxWidth: 140 },
  headerAvatarImg: { width: 22, height: 22, borderRadius: 11 },
  headerUsername: { fontSize: 12, fontWeight: 'bold', color: '#fff' },

  content: { padding: 20 },
  heroCard: { backgroundColor: '#111827', borderRadius: 20, padding: 24, borderWidth: 1, borderColor: '#1f2937', marginBottom: 24 },
  heroTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff', lineHeight: 28, marginBottom: 10 },
  heroSub: { fontSize: 12, color: '#94a3b8', lineHeight: 18, marginBottom: 20 },
  
  gradientBtn: { flexDirection: 'row', paddingVertical: 14, borderRadius: 12, justifyContent: 'center', alignItems: 'center', gap: 8, marginBottom: 12 },
  heroBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
  
  secondaryBtn: { flexDirection: 'row', backgroundColor: '#1f2937', paddingVertical: 14, borderRadius: 12, justifyContent: 'center', alignItems: 'center', gap: 8, borderWidth: 1, borderColor: '#374151' },
  secondaryBtnText: { color: '#cbd5e1', fontWeight: 'bold', fontSize: 13 },

  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#fff', marginBottom: 12 },
  featureCard: { backgroundColor: '#111827', borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center', marginBottom: 12, borderWidth: 1, borderColor: '#1f2937' },
  iconBox: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  cardTitle: { fontSize: 13, fontWeight: 'bold', color: '#fff', marginBottom: 2 },
  cardDesc: { fontSize: 11, color: '#94a3b8', lineHeight: 16 },
});