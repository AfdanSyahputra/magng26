import React from 'react';
import { View, Text, StyleSheet, Modal, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  visible: boolean;
  onClose: () => void;
  title: string;
  type: 'faq' | 'privacy' | 'terms' | 'testimony';
}

export default function InformationModal({ visible, onClose, title, type }: Props) {
  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{title}</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={20} color="#fff" />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
            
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
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.75)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#0b0f19', borderTopLeftRadius: 28, borderTopRightRadius: 28, maxHeight: '85%', padding: 24, borderWidth: 1, borderColor: '#1f2937' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, borderBottomWidth: 1, borderBottomColor: '#1e293b', paddingBottom: 15 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  closeBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#1f2937', justifyContent: 'center', alignItems: 'center' },
  textBox: { backgroundColor: '#111827', padding: 16, borderRadius: 16, borderWidth: 1, borderColor: '#1f2937' },
  textBody: { fontSize: 12, color: '#94a3b8', lineHeight: 20 },
  faqItem: { backgroundColor: '#111827', padding: 16, borderRadius: 16, marginBottom: 12, borderWidth: 1, borderColor: '#1f2937' },
  faqQ: { fontSize: 13, fontWeight: 'bold', color: '#60a5fa', marginBottom: 6 },
  faqA: { fontSize: 12, color: '#94a3b8', lineHeight: 18 },
  testiCard: { backgroundColor: '#111827', padding: 16, borderRadius: 16, marginBottom: 12, borderWidth: 1, borderColor: '#1f2937' },
  testiName: { fontSize: 13, fontWeight: 'bold', color: '#34d399', marginBottom: 6 },
  testiText: { fontSize: 12, color: '#94a3b8', lineHeight: 18, fontStyle: 'italic' },
});