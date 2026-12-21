import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { useIsFocused } from '@react-navigation/native';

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
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profil Pengguna</Text>
      </View>

      <View style={styles.content}>
        {/* Avatar / Foto Profil */}
        <View style={styles.avatarContainer}>
          {avatar ? (
            <Image source={{ uri: avatar }} style={styles.avatarImage} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Ionicons name="person" size={50} color="#60a5fa" />
            </View>
          )}
        </View>

        <Text style={styles.userName}>{name}</Text>
        <Text style={styles.userRole}>Pelanggan Setia GDS Network</Text>

        {/* Informasi Detail */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="call-outline" size={20} color="#60a5fa" />
            <View style={{ marginLeft: 14 }}>
              <Text style={styles.infoLabel}>Nomor Telepon / WhatsApp</Text>
              <Text style={styles.infoValue}>{phone}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Ionicons name="mail-outline" size={20} color="#60a5fa" />
            <View style={{ marginLeft: 14 }}>
              <Text style={styles.infoLabel}>Alamat Email</Text>
              <Text style={styles.infoValue}>{email}</Text>
            </View>
          </View>
        </View>

        {/* Tombol Pintasan ke Pengaturan untuk Edit */}
        <TouchableOpacity 
          style={styles.editBtn} 
          onPress={() => navigation.navigate('Settings')}
          activeOpacity={0.8}
        >
          <Ionicons name="create-outline" size={18} color="#fff" />
          <Text style={styles.editBtnText}>Edit Profil di Pengaturan</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0b0f19' },
  header: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#1e293b', alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  content: { padding: 20, alignItems: 'center' },
  avatarContainer: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#111827', borderWidth: 2, borderColor: '#3b82f6', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', marginTop: 20, marginBottom: 16 },
  avatarImage: { width: '100%', height: '100%' },
  avatarPlaceholder: { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center', backgroundColor: '#1f2937' },
  userName: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 4 },
  userRole: { fontSize: 12, color: '#94a3b8', marginBottom: 24 },
  infoCard: { width: '100%', backgroundColor: '#111827', borderRadius: 16, padding: 20, borderWidth: 1, borderColor: '#1f2937', marginBottom: 24 },
  infoRow: { flexDirection: 'row', alignItems: 'center' },
  infoLabel: { fontSize: 11, color: '#94a3b8' },
  infoValue: { fontSize: 14, fontWeight: 'bold', color: '#fff', marginTop: 2 },
  divider: { height: 1, backgroundColor: '#1f2937', marginVertical: 14 },
  editBtn: { flexDirection: 'row', backgroundColor: '#2563eb', paddingVertical: 14, paddingHorizontal: 24, borderRadius: 12, alignItems: 'center', gap: 8 },
  editBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 13 }
});