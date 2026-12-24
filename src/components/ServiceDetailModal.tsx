import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { GDS_COLORS, GDS_GRADIENTS } from '../theme/colors';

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
          <View style={styles.sheetHandle} />

          {/* Header Modal */}
          <View style={styles.header}>
            <View style={styles.headerTitleRow}>
              <View style={styles.headerIconBox}>
                <Ionicons name="server" size={17} color={GDS_COLORS.blueSoft} />
              </View>
              <Text style={styles.title}>{safeData.title}</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.headerCloseBtn} activeOpacity={0.8}>
              <Ionicons name="close" size={18} color={GDS_COLORS.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            <View style={styles.descBox}>
              <Text style={styles.description}>{safeData.description}</Text>
            </View>

            {/* Bagian Keunggulan dengan pengaman safeData */}
            {safeData.advantages && safeData.advantages.length > 0 && (
              <View style={styles.sectionBox}>
                <Text style={[styles.sectionHeader, { color: GDS_COLORS.emeraldSoft }]}>Keunggulan Utama</Text>
                {safeData.advantages.map((item, index) => (
                  <View key={index} style={styles.bulletRow}>
                    <Ionicons name="checkmark-circle" size={16} color={GDS_COLORS.emeraldSoft} />
                    <Text style={styles.bulletText}>{item}</Text>
                  </View>
                ))}
              </View>
            )}

            {/* Bagian Fitur */}
            {safeData.features && safeData.features.length > 0 && (
              <View style={styles.sectionBox}>
                <Text style={[styles.sectionHeader, { color: GDS_COLORS.blueSoft }]}>Fitur Layanan</Text>
                {safeData.features.map((item, index) => (
                  <View key={index} style={styles.bulletRow}>
                    <Ionicons name="ellipse" size={7} color={GDS_COLORS.blueSoft} />
                    <Text style={styles.bulletText}>{item}</Text>
                  </View>
                ))}
              </View>
            )}

            {/* Bagian Target Pengguna */}
            {safeData.targetAudience && safeData.targetAudience.length > 0 && (
              <View style={styles.sectionBox}>
                <Text style={[styles.sectionHeader, { color: GDS_COLORS.amberSoft }]}>Cocok Untuk</Text>
                {safeData.targetAudience.map((item, index) => (
                  <View key={index} style={styles.bulletRow}>
                    <Ionicons name="people" size={14} color={GDS_COLORS.amberSoft} />
                    <Text style={styles.bulletText}>{item}</Text>
                  </View>
                ))}
              </View>
            )}
          </ScrollView>

          <TouchableOpacity onPress={onClose} activeOpacity={0.85} style={styles.closeBtnWrap}>
            <LinearGradient
              colors={GDS_GRADIENTS.blueBtn}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.closeBtn}
            >
              <Text style={styles.closeBtnText}>Tutup</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: GDS_COLORS.overlay, justifyContent: 'flex-end' },
  container: {
    backgroundColor: GDS_COLORS.bgElevated,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 24,
    maxHeight: '86%',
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: GDS_COLORS.borderSubtle,
    paddingBottom: 14,
    marginBottom: 16,
  },
  headerTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerIconBox: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: GDS_COLORS.blueTint,
    borderWidth: 1,
    borderColor: 'rgba(96, 165, 250, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: { fontSize: 17, fontWeight: '800', color: GDS_COLORS.textPrimary },
  headerCloseBtn: {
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
  descBox: {
    backgroundColor: GDS_COLORS.surface,
    padding: 15,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
    marginBottom: 14,
  },
  description: { fontSize: 12.5, color: GDS_COLORS.textSecondary, lineHeight: 19 },
  sectionBox: {
    marginBottom: 14,
    backgroundColor: GDS_COLORS.surface,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
  },
  sectionHeader: { fontSize: 13.5, fontWeight: '800', marginBottom: 10 },
  bulletRow: { flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 7 },
  bulletText: { fontSize: 12.5, color: GDS_COLORS.textSecondary, flex: 1, lineHeight: 18 },
  closeBtnWrap: { marginTop: 8, borderRadius: 14 },
  closeBtn: { paddingVertical: 13, borderRadius: 14, alignItems: 'center' },
  closeBtnText: { color: '#fff', fontWeight: '700', fontSize: 13.5 },
});