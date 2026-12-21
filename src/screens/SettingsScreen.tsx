import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import InformationModal from '../components/InformationModal';
import EditProfileModal from '../components/EditProfileModal';

export default function SettingsScreen() {
  const [infoModalVisible, setInfoModalVisible] = useState(false);
  const [editProfileVisible, setEditProfileVisible] = useState(false);
  
  const [modalTitle, setModalTitle] = useState('');
  const [modalType, setModalType] = useState<'faq' | 'privacy' | 'terms' | 'testimony'>('faq');

  const openInfo = (title: string, type: 'faq' | 'privacy' | 'terms' | 'testimony') => {
    setModalTitle(title);
    setModalType(type);
    setInfoModalVisible(true);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <Image source={require('../../assets/logo-gds.png')} style={styles.brandLogo} />
          <Text style={styles.headerTitle}>Pengaturan & Informasi</Text>
        </View>
        <Text style={styles.headerSubtitle}>Kelola akun dan pusat informasi GDS Network</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* AKUN & PROFIL */}
        <Text style={styles.sectionLabel}>AKUN & PENGATURAN</Text>

        <TouchableOpacity style={styles.menuItem} onPress={() => setEditProfileVisible(true)} activeOpacity={0.8}>
          <View style={[styles.iconBox, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
            <Ionicons name="person-circle" size={20} color="#60a5fa" />
          </View>
          <Text style={styles.menuText}>Edit Profil & Foto</Text>
          <Ionicons name="chevron-forward" size={16} color="#64748b" />
        </TouchableOpacity>


        {/* PUSAT INFORMASI */}
        <Text style={[styles.sectionLabel, { marginTop: 10 }]}>PUSAT INFORMASI</Text>

        {/* FAQ */}
        <TouchableOpacity style={styles.menuItem} onPress={() => openInfo('FAQ (Pertanyaan Umum)', 'faq')} activeOpacity={0.8}>
          <View style={[styles.iconBox, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}>
            <Ionicons name="help-circle" size={20} color="#34d399" />
          </View>
          <Text style={styles.menuText}>FAQ (Pertanyaan Umum)</Text>
          <Ionicons name="chevron-forward" size={16} color="#64748b" />
        </TouchableOpacity>

        {/* Kebijakan Privasi */}
        <TouchableOpacity style={styles.menuItem} onPress={() => openInfo('Kebijakan Privasi', 'privacy')} activeOpacity={0.8}>
          <View style={[styles.iconBox, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
            <Ionicons name="shield-checkmark" size={20} color="#fbbf24" />
          </View>
          <Text style={styles.menuText}>Kebijakan Privasi</Text>
          <Ionicons name="chevron-forward" size={16} color="#64748b" />
        </TouchableOpacity>

        {/* Syarat & Ketentuan */}
        <TouchableOpacity style={styles.menuItem} onPress={() => openInfo('Syarat & Ketentuan', 'terms')} activeOpacity={0.8}>
          <View style={[styles.iconBox, { backgroundColor: 'rgba(139, 92, 246, 0.15)' }]}>
            <Ionicons name="document-text" size={20} color="#a78bfa" />
          </View>
          <Text style={styles.menuText}>Syarat & Ketentuan</Text>
          <Ionicons name="chevron-forward" size={16} color="#64748b" />
        </TouchableOpacity>

        {/* Testimoni */}
        <TouchableOpacity style={styles.menuItem} onPress={() => openInfo('Testimoni Pelanggan', 'testimony')} activeOpacity={0.8}>
          <View style={[styles.iconBox, { backgroundColor: 'rgba(239, 68, 68, 0.15)' }]}>
            <Ionicons name="star" size={20} color="#f87171" />
          </View>
          <Text style={styles.menuText}>Testimoni Pelanggan</Text>
          <Ionicons name="chevron-forward" size={16} color="#64748b" />
        </TouchableOpacity>

      </ScrollView>

      {/* Modal Edit Profil */}
      <EditProfileModal 
        visible={editProfileVisible}
        onClose={() => setEditProfileVisible(false)}
        onSaveSuccess={() => {}}
      />

      {/* Modal Informasi */}
      <InformationModal 
        visible={infoModalVisible}
        onClose={() => setInfoModalVisible(false)}
        title={modalTitle}
        type={modalType}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0b0f19' },
  header: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#1e293b' },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 4 },
  brandLogo: { width: 32, height: 32, resizeMode: 'contain' },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  headerSubtitle: { fontSize: 11, color: '#94a3b8' },
  content: { padding: 20 },
  sectionLabel: { fontSize: 11, fontWeight: 'bold', color: '#64748b', marginBottom: 10, marginTop: 10, letterSpacing: 1 },
  
  menuItem: { backgroundColor: '#111827', borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center', marginBottom: 12, borderWidth: 1, borderColor: '#1f2937' },
  iconBox: { width: 38, height: 38, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  menuText: { flex: 1, fontSize: 13, fontWeight: 'bold', color: '#fff' },
});