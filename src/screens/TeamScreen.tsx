import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { GDS_TEAM, TeamMember } from '../data/teamData';

export default function TeamScreen() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* HEADER KONSISTEN */}
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <Image source={require('../../assets/logo-gds.png')} style={styles.brandLogo} />
          <Text style={styles.headerTitle}>Tim Kami</Text>
        </View>
        <Text style={styles.headerSubtitle}>Profesional berpengalaman yang siap memberikan solusi terbaik untuk bisnis Anda</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <Text style={styles.sectionHeading}>Bertemu dengan Tim Profesional Kami</Text>
        <Text style={styles.sectionSub}>Didukung oleh engineer bersertifikasi dengan pengalaman puluhan tahun dalam industri telekomunikasi dan jaringan</Text>

        <View style={styles.gridContainer}>
          {GDS_TEAM.map((member) => (
            <TouchableOpacity 
              key={member.id} 
              style={styles.card} 
              onPress={() => setSelectedMember(member)}
              activeOpacity={0.8}
            >
              <View style={styles.avatarBox}>
                {member.image ? (
                  // Trik zoom: Memakai view tersembunyi dengan scale agar foto lebih dekat ke wajah
                  <View style={styles.zoomWrapper}>
                    <Image source={member.image} style={styles.avatarImg} />
                  </View>
                ) : (
                  <Ionicons name="person" size={36} color="#60a5fa" />
                )}
              </View>
              <Text style={styles.memberName}>{member.name}</Text>
              <Text style={styles.memberRole}>{member.role}</Text>
              <Text style={styles.tapDetailText}>Ketuk untuk lihat foto & detail</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* MODAL POP-UP DETAIL FOTO BESAR */}
      <Modal visible={!!selectedMember} transparent={true} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <TouchableOpacity style={styles.closeBtn} onPress={() => setSelectedMember(null)}>
              <Ionicons name="close" size={24} color="#fff" />
            </TouchableOpacity>

            {selectedMember?.image ? (
              <Image source={selectedMember.image} style={styles.modalImage} />
            ) : (
              <View style={styles.modalAvatarPlaceholder}>
                <Ionicons name="person" size={80} color="#60a5fa" />
              </View>
            )}

            <Text style={styles.modalName}>{selectedMember?.name}</Text>
            <Text style={styles.modalRole}>{selectedMember?.role}</Text>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0b0f19' },
  header: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#1e293b' },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 4 },
  brandLogo: { width: 36, height: 36, resizeMode: 'contain' },
  headerTitle: { fontSize: 16, fontWeight: 'bold', color: '#fff' },
  headerSubtitle: { fontSize: 11, color: '#94a3b8' },
  content: { padding: 20 },
  sectionHeading: { fontSize: 16, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginBottom: 6 },
  sectionSub: { fontSize: 11, color: '#94a3b8', textAlign: 'center', marginBottom: 24, lineHeight: 16 },
  gridContainer: { gap: 16 },
  card: { backgroundColor: '#111827', borderRadius: 20, padding: 20, alignItems: 'center', borderWidth: 1, borderColor: '#1f2937' },
  
  avatarBox: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#1f2937', justifyContent: 'center', alignItems: 'center', marginBottom: 12, borderWidth: 1, borderColor: '#374151', overflow: 'hidden' },
  
  // Trik memperbesar/zoom foto di dalam lingkaran kecil (fokus ke bagian atas/badan)
  zoomWrapper: { width: '100%', height: '100%', transform: [{ scale: 1.5 }], top: 10 },
  avatarImg: { width: '100%', height: '100%', resizeMode: 'cover' },

  memberName: { fontSize: 15, fontWeight: 'bold', color: '#fff', marginBottom: 2, textAlign: 'center' },
  memberRole: { fontSize: 11, color: '#60a5fa', textAlign: 'center', marginBottom: 8 },
  tapDetailText: { fontSize: 9, color: '#64748b', fontStyle: 'italic' },

  // Styling Modal Pop-up Besar
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.85)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalContainer: { width: '100%', maxWidth: 340, backgroundColor: '#111827', borderRadius: 24, padding: 24, alignItems: 'center', borderWidth: 1, borderColor: '#374151', position: 'relative' },
  closeBtn: { position: 'absolute', top: 14, right: 14, backgroundColor: '#1f2937', padding: 6, borderRadius: 20 },
  modalImage: { width: 200, height: 260, borderRadius: 16, resizeMode: 'cover', marginBottom: 16, borderWidth: 1, borderColor: '#374151' },
  modalAvatarPlaceholder: { width: 160, height: 160, borderRadius: 80, backgroundColor: '#1f2937', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  modalName: { fontSize: 18, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginBottom: 6 },
  modalRole: { fontSize: 13, color: '#60a5fa', textAlign: 'center', lineHeight: 18 },
});