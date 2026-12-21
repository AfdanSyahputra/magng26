import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ServiceDetailModalProps {
  visible: boolean;
  onClose: () => void;
  data?: {
    title: string;
    description: string;
    advantages?: string[];
    features?: string[];
    targetAudience?: string[];
  };
}

export default function ServiceDetailModal({ visible, onClose, data }: ServiceDetailModalProps) {
  // Jika data belum ada, gunakan nilai default kosong untuk mencegah error map
  const safeData = data || {
    title: 'Informasi Layanan',
    description: '',
    advantages: [],
    features: [],
    targetAudience: []
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          
          {/* Header Modal */}
          <View style={styles.header}>
            <Text style={styles.title}>{safeData.title}</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="#94a3b8" />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
            <Text style={styles.description}>{safeData.description}</Text>

            {/* Bagian Keunggulan dengan pengaman safeData */}
            {safeData.advantages && safeData.advantages.length > 0 && (
              <View style={styles.sectionBox}>
                <Text style={styles.sectionHeader}>Keunggulan Utama</Text>
                {safeData.advantages.map((item, index) => (
                  <View key={index} style={styles.bulletRow}>
                    <Ionicons name="checkmark-circle" size={16} color="#10b981" />
                    <Text style={styles.bulletText}>{item}</Text>
                  </View>
                ))}
              </View>
            )}

            {/* Bagian Fitur */}
            {safeData.features && safeData.features.length > 0 && (
              <View style={styles.sectionBox}>
                <Text style={styles.sectionHeader}>Fitur Layanan</Text>
                {safeData.features.map((item, index) => (
                  <View key={index} style={styles.bulletRow}>
                    <Ionicons name="ellipse" size={8} color="#60a5fa" />
                    <Text style={styles.bulletText}>{item}</Text>
                  </View>
                ))}
              </View>
            )}

            {/* Bagian Target Pengguna */}
            {safeData.targetAudience && safeData.targetAudience.length > 0 && (
              <View style={styles.sectionBox}>
                <Text style={styles.sectionHeader}>Cocok Untuk</Text>
                {safeData.targetAudience.map((item, index) => (
                  <View key={index} style={styles.bulletRow}>
                    <Ionicons name="people" size={14} color="#f59e0b" />
                    <Text style={styles.bulletText}>{item}</Text>
                  </View>
                ))}
              </View>
            )}
          </ScrollView>

          <TouchableOpacity style={styles.closeBtn} onPress={onClose} activeOpacity={0.8}>
            <Text style={styles.closeBtnText}>Tutup</Text>
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'flex-end' },
  container: { backgroundColor: '#111827', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, maxHeight: '85%', borderWidth: 1, borderColor: '#1f2937' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#1f2937', paddingBottom: 14, marginBottom: 16 },
  title: { fontSize: 16, fontWeight: 'bold', color: '#fff' },
  description: { fontSize: 12, color: '#94a3b8', lineHeight: 18, marginBottom: 16 },
  sectionBox: { marginBottom: 16, backgroundColor: '#1f2937', padding: 14, borderRadius: 12 },
  sectionHeader: { fontSize: 13, fontWeight: 'bold', color: '#fff', marginBottom: 8 },
  bulletRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  bulletText: { fontSize: 12, color: '#cbd5e1', flex: 1, lineHeight: 16 },
  closeBtn: { backgroundColor: '#2563eb', paddingVertical: 12, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  closeBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 13 }
});