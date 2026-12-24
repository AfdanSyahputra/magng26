import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import InformationModal from '../components/InformationModal';
import EditProfileModal from '../components/EditProfileModal';
import BrandLogo from '../components/BrandLogo';
import { GDS_COLORS, GDS_GRADIENTS } from '../theme/colors';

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
    <LinearGradient colors={GDS_GRADIENTS.pageBg} style={styles.gradientBg}>
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.bgOrbBlue} pointerEvents="none" />

        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <BrandLogo size={42} ringWidth={2} />
            <View style={{ flex: 1 }}>
              <Text style={styles.headerTitle}>Pengaturan & Informasi</Text>
              <Text style={styles.headerSubtitle}>Kelola akun dan pusat informasi GDS Network</Text>
            </View>
          </View>
        </View>

        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* AKUN & PROFIL */}
          <Text style={styles.sectionLabel}>AKUN & PENGATURAN</Text>
          <View style={styles.groupCard}>
            <TouchableOpacity style={styles.menuItem} onPress={() => setEditProfileVisible(true)} activeOpacity={0.75}>
              <View style={[styles.iconBox, { backgroundColor: GDS_COLORS.blueTint, borderColor: 'rgba(96, 165, 250, 0.3)' }]}>
                <Ionicons name="person-circle" size={21} color={GDS_COLORS.blueSoft} />
              </View>
              <Text style={styles.menuText}>Edit Profil & Foto</Text>
              <View style={styles.chevronCircle}>
                <Ionicons name="chevron-forward" size={14} color={GDS_COLORS.textMuted} />
              </View>
            </TouchableOpacity>
          </View>

          {/* PUSAT INFORMASI */}
          <Text style={styles.sectionLabel}>PUSAT INFORMASI</Text>
          <View style={styles.groupCard}>
            {/* FAQ */}
            <TouchableOpacity style={styles.menuItem} onPress={() => openInfo('FAQ (Pertanyaan Umum)', 'faq')} activeOpacity={0.75}>
              <View style={[styles.iconBox, { backgroundColor: GDS_COLORS.emeraldTint, borderColor: 'rgba(52, 211, 153, 0.3)' }]}>
                <Ionicons name="help-circle" size={21} color={GDS_COLORS.emeraldSoft} />
              </View>
              <Text style={styles.menuText}>FAQ (Pertanyaan Umum)</Text>
              <View style={styles.chevronCircle}>
                <Ionicons name="chevron-forward" size={14} color={GDS_COLORS.textMuted} />
              </View>
            </TouchableOpacity>

            <View style={styles.rowDivider} />

            {/* Kebijakan Privasi */}
            <TouchableOpacity style={styles.menuItem} onPress={() => openInfo('Kebijakan Privasi', 'privacy')} activeOpacity={0.75}>
              <View style={[styles.iconBox, { backgroundColor: GDS_COLORS.amberTint, borderColor: 'rgba(251, 191, 36, 0.3)' }]}>
                <Ionicons name="shield-checkmark" size={20} color={GDS_COLORS.amberSoft} />
              </View>
              <Text style={styles.menuText}>Kebijakan Privasi</Text>
              <View style={styles.chevronCircle}>
                <Ionicons name="chevron-forward" size={14} color={GDS_COLORS.textMuted} />
              </View>
            </TouchableOpacity>

            <View style={styles.rowDivider} />

            {/* Syarat & Ketentuan */}
            <TouchableOpacity style={styles.menuItem} onPress={() => openInfo('Syarat & Ketentuan', 'terms')} activeOpacity={0.75}>
              <View style={[styles.iconBox, { backgroundColor: GDS_COLORS.violetTint, borderColor: 'rgba(167, 139, 250, 0.3)' }]}>
                <Ionicons name="document-text" size={20} color={GDS_COLORS.violetSoft} />
              </View>
              <Text style={styles.menuText}>Syarat & Ketentuan</Text>
              <View style={styles.chevronCircle}>
                <Ionicons name="chevron-forward" size={14} color={GDS_COLORS.textMuted} />
              </View>
            </TouchableOpacity>

            <View style={styles.rowDivider} />

            {/* Testimoni */}
            <TouchableOpacity style={styles.menuItem} onPress={() => openInfo('Testimoni Pelanggan', 'testimony')} activeOpacity={0.75}>
              <View style={[styles.iconBox, { backgroundColor: GDS_COLORS.redTint, borderColor: 'rgba(248, 113, 113, 0.3)' }]}>
                <Ionicons name="star" size={19} color={GDS_COLORS.redSoft} />
              </View>
              <Text style={styles.menuText}>Testimoni Pelanggan</Text>
              <View style={styles.chevronCircle}>
                <Ionicons name="chevron-forward" size={14} color={GDS_COLORS.textMuted} />
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.footerBrand}>
            <BrandLogo size={32} ringWidth={1.5} />
            <Text style={styles.footerTitle}>GDS Network</Text>
            <Text style={styles.footerSub}>PT Globalriau Data Solusi</Text>
          </View>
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
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradientBg: { flex: 1 },
  container: { flex: 1 },
  bgOrbBlue: {
    position: 'absolute',
    top: -60,
    right: -80,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(37, 99, 235, 0.12)',
  },

  header: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: GDS_COLORS.borderSubtle,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  headerTitle: { fontSize: 17, fontWeight: '800', color: GDS_COLORS.textPrimary, letterSpacing: 0.2 },
  headerSubtitle: { fontSize: 11, color: GDS_COLORS.textMuted, marginTop: 2 },

  content: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 36 },
  sectionLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    color: GDS_COLORS.textDim,
    marginBottom: 10,
    marginTop: 8,
    marginLeft: 4,
    letterSpacing: 1.2,
  },

  groupCard: {
    backgroundColor: GDS_COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
    marginBottom: 18,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 10,
    elevation: 4,
  },
  menuItem: {
    paddingVertical: 15,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowDivider: {
    height: 1,
    backgroundColor: GDS_COLORS.borderSubtle,
    marginLeft: 70,
    marginRight: 16,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
    borderWidth: 1,
  },
  menuText: { flex: 1, fontSize: 13.5, fontWeight: '700', color: GDS_COLORS.textPrimary },
  chevronCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(30, 41, 59, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  footerBrand: {
    alignItems: 'center',
    marginTop: 18,
    gap: 4,
    opacity: 0.75,
  },
  footerTitle: { fontSize: 12, fontWeight: '700', color: GDS_COLORS.textSecondary, marginTop: 4 },
  footerSub: { fontSize: 10, color: GDS_COLORS.textDim },
});