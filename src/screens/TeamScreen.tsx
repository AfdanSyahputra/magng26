import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import BrandLogo from '../components/BrandLogo';
import { GDS_TEAM, TeamMember } from '../data/teamData';
import { GDS_COLORS, GDS_GRADIENTS } from '../theme/colors';

export default function TeamScreen() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  return (
    <LinearGradient colors={GDS_GRADIENTS.pageBg} style={styles.gradientBg}>
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.bgOrbRed} pointerEvents="none" />

        {/* HEADER KONSISTEN */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <BrandLogo size={42} ringWidth={2} />
            <View style={{ flex: 1 }}>
              <Text style={styles.headerTitle}>Tim Kami</Text>
              <Text style={styles.headerSubtitle}>Profesional berpengalaman yang siap memberikan solusi terbaik untuk bisnis Anda</Text>
            </View>
          </View>
        </View>

        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.introCard}>
            <View style={styles.eyebrowPill}>
              <Ionicons name="ribbon-outline" size={12} color={GDS_COLORS.blueSoft} />
              <Text style={styles.eyebrowText}>TIM PROFESIONAL GDS</Text>
            </View>
            <Text style={styles.sectionHeading}>Bertemu dengan Tim Profesional Kami</Text>
            <Text style={styles.sectionSub}>
              Didukung oleh engineer bersertifikasi dengan pengalaman puluhan tahun dalam industri telekomunikasi dan jaringan
            </Text>
          </View>

          <View style={styles.gridContainer}>
            {GDS_TEAM.map((member) => (
              <TouchableOpacity
                key={member.id}
                onPress={() => setSelectedMember(member)}
                activeOpacity={0.82}
              >
                <LinearGradient
                  colors={GDS_GRADIENTS.cardSurface}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.card}
                >
                  <LinearGradient
                    colors={GDS_GRADIENTS.brand}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.avatarRing}
                  >
                    <View style={styles.avatarBox}>
                      {member.image ? (
                        // Trik zoom: Memakai view tersembunyi dengan scale agar foto lebih dekat ke wajah
                        <View style={styles.zoomWrapper}>
                          <Image source={member.image} style={styles.avatarImg} />
                        </View>
                      ) : (
                        <Ionicons name="person" size={32} color={GDS_COLORS.blueSoft} />
                      )}
                    </View>
                  </LinearGradient>

                  <View style={styles.cardInfo}>
                    <Text style={styles.memberName}>{member.name}</Text>
                    <View style={styles.rolePill}>
                      <Text style={styles.memberRole}>{member.role}</Text>
                    </View>
                    <View style={styles.tapRow}>
                      <Ionicons name="expand-outline" size={11} color={GDS_COLORS.textDim} />
                      <Text style={styles.tapDetailText}>Ketuk untuk lihat foto & detail</Text>
                    </View>
                  </View>

                  <View style={styles.chevronCircle}>
                    <Ionicons name="chevron-forward" size={14} color={GDS_COLORS.textMuted} />
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* MODAL POP-UP DETAIL FOTO BESAR */}
        <Modal visible={!!selectedMember} transparent={true} animationType="fade">
          <View style={styles.modalOverlay}>
            <LinearGradient
              colors={GDS_GRADIENTS.heroCard}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.modalContainer}
            >
              <LinearGradient
                colors={GDS_GRADIENTS.brandBtn}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.modalTopAccent}
              />

              <TouchableOpacity
                style={styles.closeBtn}
                onPress={() => setSelectedMember(null)}
                activeOpacity={0.8}
              >
                <Ionicons name="close" size={20} color="#fff" />
              </TouchableOpacity>

              <View style={styles.modalImageFrame}>
                {selectedMember?.image ? (
                  <Image source={selectedMember.image} style={styles.modalImage} />
                ) : (
                  <View style={styles.modalAvatarPlaceholder}>
                    <Ionicons name="person" size={80} color={GDS_COLORS.blueSoft} />
                  </View>
                )}
              </View>

              <Text style={styles.modalName}>{selectedMember?.name}</Text>
              <View style={styles.modalRolePill}>
                <Text style={styles.modalRole}>{selectedMember?.role}</Text>
              </View>
            </LinearGradient>
          </View>
        </Modal>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradientBg: { flex: 1 },
  container: { flex: 1 },
  bgOrbRed: {
    position: 'absolute',
    top: -40,
    right: -70,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(220, 38, 38, 0.1)',
  },

  header: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: GDS_COLORS.borderSubtle,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  headerTitle: { fontSize: 17, fontWeight: '800', color: GDS_COLORS.textPrimary, letterSpacing: 0.2 },
  headerSubtitle: { fontSize: 11, color: GDS_COLORS.textMuted, marginTop: 2, lineHeight: 15 },

  content: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 36 },

  introCard: {
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 8,
  },
  eyebrowPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: GDS_COLORS.blueTint,
    borderWidth: 1,
    borderColor: 'rgba(96, 165, 250, 0.25)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    marginBottom: 10,
  },
  eyebrowText: {
    fontSize: 9.5,
    fontWeight: '700',
    color: GDS_COLORS.blueSoft,
    letterSpacing: 1,
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: '800',
    color: GDS_COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: 6,
  },
  sectionSub: {
    fontSize: 11.5,
    color: GDS_COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 17,
  },

  gridContainer: { gap: 12 },
  card: {
    borderRadius: 20,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.24,
    shadowRadius: 10,
    elevation: 5,
  },

  avatarRing: {
    width: 72,
    height: 72,
    borderRadius: 36,
    padding: 2.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarBox: {
    width: '100%',
    height: '100%',
    borderRadius: 34,
    backgroundColor: GDS_COLORS.surfaceMuted,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  // Trik memperbesar/zoom foto di dalam lingkaran kecil (fokus ke bagian atas/badan)
  zoomWrapper: { width: '100%', height: '100%', transform: [{ scale: 1.5 }], top: 10 },
  avatarImg: { width: '100%', height: '100%', resizeMode: 'cover' },

  cardInfo: {
    flex: 1,
    marginLeft: 14,
    marginRight: 8,
  },
  memberName: {
    fontSize: 14.5,
    fontWeight: '800',
    color: GDS_COLORS.textPrimary,
    marginBottom: 6,
  },
  rolePill: {
    alignSelf: 'flex-start',
    backgroundColor: GDS_COLORS.blueTint,
    borderWidth: 1,
    borderColor: 'rgba(96, 165, 250, 0.25)',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 8,
    marginBottom: 7,
  },
  memberRole: { fontSize: 10.5, fontWeight: '700', color: GDS_COLORS.blueSoft, lineHeight: 14 },
  tapRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  tapDetailText: { fontSize: 9.5, color: GDS_COLORS.textDim, fontStyle: 'italic' },
  chevronCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(30, 41, 59, 0.75)',
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Styling Modal Pop-up Besar
  modalOverlay: {
    flex: 1,
    backgroundColor: GDS_COLORS.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    width: '100%',
    maxWidth: 340,
    borderRadius: 28,
    padding: 24,
    paddingTop: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.22)',
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.45,
    shadowRadius: 24,
    elevation: 16,
  },
  modalTopAccent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
  },
  closeBtn: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(30, 41, 59, 0.9)',
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  modalImageFrame: {
    padding: 4,
    borderRadius: 22,
    backgroundColor: 'rgba(59, 130, 246, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(96, 165, 250, 0.35)',
    marginBottom: 18,
  },
  modalImage: { width: 210, height: 270, borderRadius: 18, resizeMode: 'cover' },
  modalAvatarPlaceholder: {
    width: 180,
    height: 180,
    borderRadius: 18,
    backgroundColor: GDS_COLORS.surfaceMuted,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalName: {
    fontSize: 19,
    fontWeight: '800',
    color: GDS_COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: 10,
  },
  modalRolePill: {
    backgroundColor: GDS_COLORS.blueTint,
    borderWidth: 1,
    borderColor: 'rgba(96, 165, 250, 0.3)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
  },
  modalRole: { fontSize: 12.5, fontWeight: '700', color: GDS_COLORS.blueSoft, textAlign: 'center', lineHeight: 18 },
});