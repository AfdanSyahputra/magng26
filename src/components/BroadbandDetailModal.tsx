import React from 'react';
import { View, Text, StyleSheet, Modal, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { GDS_COLORS, GDS_GRADIENTS } from '../theme/colors';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function BroadbandDetailModal({ visible, onClose }: Props) {
  const broadbandInfo = {
    title: "Internet Broadband",
    description: "Internet Broadband GDS adalah layanan koneksi internet berkecepatan tinggi dengan harga kompetitif dan kuota tanpa batas (unlimited), dirancang khusus untuk memenuhi kebutuhan internet rumahan, kos-kosan, cafe, maupun kantor UKM yang efisien.",
    advantages: [
      "Unlimited Kuota: Bebas akses sepuasnya tanpa khawatir batasan FUP harian.",
      "Kecepatan Stabil: Didukung infrastruktur fiber optic handal di Pekanbaru.",
      "Harga Terjangkau: Solusi internet hemat dengan performa yang tetap bisa diandalkan.",
      "Free Router WiFi: Gratis peminjaman perangkat router WiFi siap pakai."
    ],
    features: [
      "Koneksi stabil untuk streaming & gaming",
      "Support multi-device dalam satu rumah/kantor",
      "Pemasangan cepat oleh teknisi profesional GDS",
      "Layanan customer service responsif"
    ],
    targetAudience: [
      "Penggunaan Rumah Tangga / Keluarga",
      "Kost-kostan & Kontrakan",
      "UKM, Toko, & Cafe",
      "Kantor Skala Kecil"
    ]
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.sheetHandle} />

          <View style={styles.modalHeader}>
            <View style={styles.headerTitleRow}>
              <View style={styles.headerIconBox}>
                <Ionicons name="wifi" size={18} color={GDS_COLORS.emeraldSoft} />
              </View>
              <Text style={styles.modalTitle}>{broadbandInfo.title}</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn} activeOpacity={0.8}>
              <Ionicons name="close" size={18} color={GDS_COLORS.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            <View style={styles.sectionBox}>
              <Text style={styles.sectionHeader}>Apa itu Internet Broadband?</Text>
              <Text style={styles.sectionText}>{broadbandInfo.description}</Text>
            </View>

            <View style={styles.sectionBox}>
              <Text style={styles.sectionHeader}>Keunggulan Utama</Text>
              {broadbandInfo.advantages.map((item, index) => (
                <View key={index} style={styles.bulletRow}>
                  <Ionicons name="checkmark-circle" size={16} color={GDS_COLORS.emeraldSoft} />
                  <Text style={styles.bulletText}>{item}</Text>
                </View>
              ))}
            </View>

            <View style={styles.sectionBox}>
              <Text style={[styles.sectionHeader, { color: GDS_COLORS.blueSoft }]}>Fitur Layanan</Text>
              {broadbandInfo.features.map((item, index) => (
                <View key={index} style={styles.bulletRow}>
                  <Ionicons name="checkmark" size={16} color={GDS_COLORS.blueSoft} />
                  <Text style={styles.bulletText}>{item}</Text>
                </View>
              ))}
            </View>

            <View style={styles.sectionBox}>
              <Text style={[styles.sectionHeader, { color: GDS_COLORS.redSoft }]}>Sangat Cocok Untuk:</Text>
              {broadbandInfo.targetAudience.map((item, index) => (
                <View key={index} style={styles.bulletRow}>
                  <Ionicons name="home" size={15} color={GDS_COLORS.redSoft} />
                  <Text style={styles.bulletText}>{item}</Text>
                </View>
              ))}
            </View>
          </ScrollView>

          <TouchableOpacity onPress={onClose} activeOpacity={0.85} style={styles.footerBtnWrap}>
            <LinearGradient
              colors={GDS_GRADIENTS.emeraldBtn}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.footerBtn}
            >
              <Text style={styles.footerBtnText}>Mengerti</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: { flex: 1, backgroundColor: GDS_COLORS.overlay, justifyContent: 'flex-end' },
  modalContent: {
    backgroundColor: GDS_COLORS.bgElevated,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    maxHeight: '86%',
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: GDS_COLORS.border,
  },
  sheetHandle: {
    width: 42,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(148, 163, 184, 0.3)',
    alignSelf: 'center',
    marginBottom: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: GDS_COLORS.borderSubtle,
    paddingBottom: 14,
  },
  headerTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerIconBox: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: GDS_COLORS.emeraldTint,
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalTitle: { fontSize: 17, fontWeight: '800', color: GDS_COLORS.textPrimary },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: GDS_COLORS.surfaceMuted,
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: { paddingBottom: 12 },
  sectionBox: {
    marginBottom: 14,
    backgroundColor: GDS_COLORS.surface,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
  },
  sectionHeader: { fontSize: 13.5, fontWeight: '800', color: GDS_COLORS.emeraldSoft, marginBottom: 10 },
  sectionText: { fontSize: 12.5, color: GDS_COLORS.textSecondary, lineHeight: 19 },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 9, marginTop: 7 },
  bulletText: { fontSize: 12.5, color: GDS_COLORS.textSecondary, flex: 1, lineHeight: 18 },
  footerBtnWrap: { marginTop: 8, borderRadius: 14 },
  footerBtn: { paddingVertical: 13, borderRadius: 14, alignItems: 'center' },
  footerBtnText: { color: '#fff', fontWeight: '700', fontSize: 13.5 },
});