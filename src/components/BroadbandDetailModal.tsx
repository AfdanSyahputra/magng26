import React from 'react';
import { View, Text, StyleSheet, Modal, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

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
          
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{broadbandInfo.title}</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={20} color="#fff" />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
            <View style={styles.sectionBox}>
              <Text style={styles.sectionHeader}>Apa itu Internet Broadband?</Text>
              <Text style={styles.sectionText}>{broadbandInfo.description}</Text>
            </View>

            <View style={styles.sectionBox}>
              <Text style={styles.sectionHeader}>Keunggulan Utama</Text>
              {broadbandInfo.advantages.map((item, index) => (
                <View key={index} style={styles.bulletRow}>
                  <Ionicons name="checkmark-circle" size={16} color="#10b981" />
                  <Text style={styles.bulletText}>{item}</Text>
                </View>
              ))}
            </View>

            <View style={styles.sectionBox}>
              <Text style={styles.sectionHeader}>Fitur Layanan</Text>
              {broadbandInfo.features.map((item, index) => (
                <View key={index} style={styles.bulletRow}>
                  <Ionicons name="checkmark" size={16} color="#3b82f6" />
                  <Text style={styles.bulletText}>{item}</Text>
                </View>
              ))}
            </View>

            <View style={styles.sectionBox}>
              <Text style={styles.sectionHeader}>Sangat Cocok Untuk:</Text>
              {broadbandInfo.targetAudience.map((item, index) => (
                <View key={index} style={styles.bulletRow}>
                  <Ionicons name="home" size={16} color="#ef4444" />
                  <Text style={styles.bulletText}>{item}</Text>
                </View>
              ))}
            </View>
          </ScrollView>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.75)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#0b0f19', borderTopLeftRadius: 28, borderTopRightRadius: 28, maxHeight: '85%', padding: 24, borderWidth: 1, borderColor: '#1f2937' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, borderBottomWidth: 1, borderBottomColor: '#1e293b', paddingBottom: 15 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  closeBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#1f2937', justifyContent: 'center', alignItems: 'center' },
  sectionBox: { marginBottom: 18, backgroundColor: '#111827', padding: 16, borderRadius: 16, borderWidth: 1, borderColor: '#1f2937' },
  sectionHeader: { fontSize: 14, fontWeight: 'bold', color: '#34d399', marginBottom: 8 },
  sectionText: { fontSize: 12, color: '#94a3b8', lineHeight: 18 },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, marginTop: 6 },
  bulletText: { fontSize: 12, color: '#cbd5e1', flex: 1, lineHeight: 18 },
});