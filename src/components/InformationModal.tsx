import React from 'react';
import { View, Text, StyleSheet, Modal, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GDS_COLORS } from '../theme/colors';

interface Props {
  visible: boolean;
  onClose: () => void;
  title: string;
  type: 'faq' | 'privacy' | 'terms' | 'testimony';
}

const TYPE_META = {
  faq: { icon: 'help-circle' as const, color: GDS_COLORS.emeraldSoft, bg: GDS_COLORS.emeraldTint, border: 'rgba(52, 211, 153, 0.3)' },
  privacy: { icon: 'shield-checkmark' as const, color: GDS_COLORS.amberSoft, bg: GDS_COLORS.amberTint, border: 'rgba(251, 191, 36, 0.3)' },
  terms: { icon: 'document-text' as const, color: GDS_COLORS.violetSoft, bg: GDS_COLORS.violetTint, border: 'rgba(167, 139, 250, 0.3)' },
  testimony: { icon: 'star' as const, color: GDS_COLORS.redSoft, bg: GDS_COLORS.redTint, border: 'rgba(248, 113, 113, 0.3)' },
};

export default function InformationModal({ visible, onClose, title, type }: Props) {
  const meta = TYPE_META[type];

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.sheetHandle} />

          <View style={styles.modalHeader}>
            <View style={styles.headerTitleRow}>
              <View style={[styles.headerIconBox, { backgroundColor: meta.bg, borderColor: meta.border }]}>
                <Ionicons name={meta.icon} size={18} color={meta.color} />
              </View>
              <Text style={styles.modalTitle} numberOfLines={1}>{title}</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn} activeOpacity={0.8}>
              <Ionicons name="close" size={18} color={GDS_COLORS.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

            {/* 1. FAQ */}
            {type === 'faq' && (
              <View>
                <View style={styles.faqItem}>
                  <Text style={styles.faqQ}>Q: Bagaimana cara berlangganan internet GDS?</Text>
                  <Text style={styles.faqA}>A: Anda dapat memilih paket melalui menu Layanan/Paket, lalu klik tombol Hubungi Sales untuk terhubung langsung via WhatsApp.</Text>
                </View>
                <View style={styles.faqItem}>
                  <Text style={styles.faqQ}>Q: Berapa lama proses pemasangan jaringan?</Text>
                  <Text style={styles.faqA}>A: Proses survey dan instalasi umumnya memakan waktu 1-3 hari kerja setelah konfirmasi pembayaran/kontrak.</Text>
                </View>
                <View style={styles.faqItem}>
                  <Text style={styles.faqQ}>Q: Apakah ada batasan kuota (FUP) untuk layanan Dedicated?</Text>
                  <Text style={styles.faqA}>A: Tidak ada. Layanan Internet Dedicated menggunakan bandwidth penuh 1:1 tanpa pembatasan kuota (unlimited).</Text>
                </View>
              </View>
            )}

            {/* 2. KEBIJAKAN PRIVASI */}
            {type === 'privacy' && (
              <View style={styles.textBox}>
                <Text style={styles.textBody}>
                  PT Globalriau Data Solusi (GDS Network) berkomitmen untuk melindungi privasi data pribadi Anda. Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan menjaga keamanan informasi Anda saat menggunakan aplikasi dan layanan internet kami. Data yang dikumpulkan hanya digunakan untuk keperluan verifikasi layanan, penagihan, dan peningkatan kualitas jaringan.
                </Text>
              </View>
            )}

            {/* 3. SYARAT & KETENTUAN */}
            {type === 'terms' && (
              <View style={styles.textBox}>
                <Text style={styles.textBody}>
                  1. Pelanggan wajib memberikan data valid saat pendaftaran layanan.{'\n\n'}
                  2. Pembayaran berlangganan dilakukan setiap bulan sesuai tenggat waktu yang ditentukan.{'\n\n'}
                  3. Perangkat router/ONU yang dipinjamkan adalah milik GDS Network dan wajib dikembalikan jika berlangganan dihentikan.{'\n\n'}
                  4. GDS berhak melakukan maintenance berkala demi menjaga kestabilan jaringan.
                </Text>
              </View>
            )}

            {/* 4. TESTIMONI */}
            {type === 'testimony' && (
              <View>
                <View style={styles.testiCard}>
                  <Text style={styles.testiName}>⭐ PT Riau Mandiri Corpora</Text>
                  <Text style={styles.testiText}>"Menggunakan Internet Dedicated dari GDS sangat membantu kelancaran operasional kantor kami. Minim gangguan dan tim support-nya sangat responsif!"</Text>
                </View>
                <View style={styles.testiCard}>
                  <Text style={styles.testiName}>⭐ Bpk. Ahmad (Pekanbaru)</Text>
                  <Text style={styles.testiText}>"Paket Broadband rumahnya stabil banget buat WFH dan anak-anak sekolah online. Puas pakai layanan GDS!"</Text>
                </View>
              </View>
            )}

          </ScrollView>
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
    paddingBottom: 26,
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
    gap: 10,
  },
  headerTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  headerIconBox: {
    width: 34,
    height: 34,
    borderRadius: 11,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalTitle: { fontSize: 16.5, fontWeight: '800', color: GDS_COLORS.textPrimary, flexShrink: 1 },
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
  textBox: {
    backgroundColor: GDS_COLORS.surface,
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
  },
  textBody: { fontSize: 13, color: GDS_COLORS.textSecondary, lineHeight: 21 },
  faqItem: {
    backgroundColor: GDS_COLORS.surface,
    padding: 16,
    borderRadius: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
  },
  faqQ: { fontSize: 13.5, fontWeight: '700', color: GDS_COLORS.blueSoft, marginBottom: 7, lineHeight: 19 },
  faqA: { fontSize: 12.5, color: GDS_COLORS.textSecondary, lineHeight: 19 },
  testiCard: {
    backgroundColor: GDS_COLORS.surface,
    padding: 18,
    borderRadius: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
    borderLeftWidth: 3,
    borderLeftColor: GDS_COLORS.emeraldSoft,
  },
  testiName: { fontSize: 13.5, fontWeight: '800', color: GDS_COLORS.emeraldSoft, marginBottom: 8 },
  testiText: { fontSize: 12.5, color: GDS_COLORS.textSecondary, lineHeight: 20, fontStyle: 'italic' },
});