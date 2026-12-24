import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import ServiceDetailModal from '../components/ServiceDetailModal';
import BroadbandDetailModal from '../components/BroadbandDetailModal';
import BrandLogo from '../components/BrandLogo';
import { GDS_PACKAGES } from '../data/packageData';
import { GDS_COLORS, GDS_GRADIENTS } from '../theme/colors';

export default function ServicesScreen() {
  const [dedicatedModal, setDedicatedModal] = useState(false);
  const [broadbandModal, setBroadbandModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'dedicated' | 'broadband' | 'managed' | 'support'>('dedicated');

  const handleOrder = (serviceName: string, detail: string) => {
    const message = encodeURIComponent(`Halo GDS Network, saya tertarik dengan layanan ${serviceName} (${detail}). Mohon informasi lebih lanjut.`);
    Linking.openURL(`https://wa.me/6281234567890?text=${message}`);
  };

  const dedicatedInfo = {
    title: "Internet Dedicated",
    description: "Internet Dedicated adalah layanan koneksi internet eksklusif yang memberikan jaminan bandwidth penuh tanpa pembagian.",
    advantages: [
      "Bandwidth Eksklusif: 100% bandwidth dialokasikan khusus tanpa sharing.",
      "SLA 99.9%: Jaminan uptime tinggi dengan kompensasi.",
      "Symmetric Speed: Kecepatan upload = download."
    ],
    features: ["Fiber optic backbone Tier-1", "NOC 24/7 monitoring", "IP Public Static"],
    targetAudience: ["Perusahaan Korporat", "Data Center", "E-commerce & FinTech"]
  };

  const renderTabPill = (
    key: 'dedicated' | 'broadband' | 'managed' | 'support',
    label: string,
    icon: React.ComponentProps<typeof Ionicons>['name']
  ) => {
    const isActive = activeTab === key;
    return (
      <TouchableOpacity
        onPress={() => setActiveTab(key)}
        activeOpacity={0.85}
        style={styles.tabTouch}
      >
        {isActive ? (
          <LinearGradient
            colors={GDS_GRADIENTS.blueBtn}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.tabBtn, styles.tabBtnActive]}
          >
            <Ionicons name={icon} size={14} color="#fff" />
            <Text style={[styles.tabText, styles.tabTextActive]}>{label}</Text>
          </LinearGradient>
        ) : (
          <View style={styles.tabBtn}>
            <Ionicons name={icon} size={14} color={GDS_COLORS.textMuted} />
            <Text style={styles.tabText}>{label}</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <LinearGradient colors={GDS_GRADIENTS.pageBg} style={styles.gradientBg}>
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.bgOrbBlue} pointerEvents="none" />

        {/* HEADER & TOGGLE MENU */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <BrandLogo size={42} ringWidth={2} />
            <View style={{ flex: 1 }}>
              <Text style={styles.headerTitle}>Layanan GDS Network</Text>
              <Text style={styles.headerSubtitle}>Pilih solusi infrastruktur jaringan digital terbaik untuk kebutuhan Anda</Text>
            </View>
          </View>

          {/* TAB TOGGLE MENU */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabScroll}>
            {renderTabPill('dedicated', 'Dedicated', 'server-outline')}
            {renderTabPill('broadband', 'Broadband / Wifi', 'wifi-outline')}
            {renderTabPill('managed', 'Managed Network', 'layers-outline')}
            {renderTabPill('support', 'Support 24/7', 'headset-outline')}
          </ScrollView>
        </View>

        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* 1. KONTEN DEDICATED */}
          {activeTab === 'dedicated' && (
            <View>
              <TouchableOpacity style={styles.infoButtonCard} onPress={() => setDedicatedModal(true)} activeOpacity={0.82}>
                <View style={[styles.infoIconBox, { backgroundColor: GDS_COLORS.blueTint, borderColor: 'rgba(96, 165, 250, 0.3)' }]}>
                  <Ionicons name="information-circle" size={22} color={GDS_COLORS.blueSoft} />
                </View>
                <View style={styles.infoTextCol}>
                  <Text style={styles.infoButtonTitle}>Tentang Internet Dedicated</Text>
                  <Text style={styles.infoButtonSub}>Ketuk untuk melihat informasi lengkap & keunggulan layanan</Text>
                </View>
                <View style={styles.chevronCircle}>
                  <Ionicons name="chevron-forward" size={14} color={GDS_COLORS.blueSoft} />
                </View>
              </TouchableOpacity>

              <View style={styles.sectionRow}>
                <Text style={styles.sectionTitle}>Pilihan Paket Dedicated</Text>
                <View style={styles.sectionLine} />
              </View>

              {GDS_PACKAGES.filter(p => p.id === '3' || p.id === '4').map((pkg) => (
                <LinearGradient
                  key={pkg.id}
                  colors={GDS_GRADIENTS.cardSurface}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.card}
                >
                  <View style={styles.cardTopRow}>
                    <View style={styles.tierPill}>
                      <Ionicons name="business-outline" size={11} color={GDS_COLORS.blueSoft} />
                      <Text style={styles.packageName}>{pkg.name}</Text>
                    </View>
                    <View style={styles.dedicatedTag}>
                      <Text style={styles.dedicatedTagText}>1:1</Text>
                    </View>
                  </View>

                  <Text style={styles.packageSpeed}>{pkg.speed}</Text>
                  <View style={styles.pricePill}>
                    <Text style={styles.packagePrice}>{pkg.price}</Text>
                  </View>
                  <Text style={styles.packageDesc}>{pkg.description}</Text>

                  <View style={styles.featureList}>
                    {pkg.features.map((feat, idx) => (
                      <View key={idx} style={styles.featureItem}>
                        <Ionicons name="checkmark-circle" size={15} color={GDS_COLORS.blueSoft} />
                        <Text style={styles.featureItemText}>{feat}</Text>
                      </View>
                    ))}
                  </View>

                  <TouchableOpacity onPress={() => handleOrder(pkg.name, pkg.speed)} activeOpacity={0.85}>
                    <LinearGradient
                      colors={GDS_GRADIENTS.blueBtn}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.orderBtn}
                    >
                      <Ionicons name="logo-whatsapp" size={16} color="#fff" />
                      <Text style={styles.orderBtnText}>Pesan Layanan</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </LinearGradient>
              ))}
            </View>
          )}

          {/* 2. KONTEN BROADBAND / WIFI */}
          {activeTab === 'broadband' && (
            <View>
              <TouchableOpacity style={[styles.infoButtonCard, styles.infoCardEmerald]} onPress={() => setBroadbandModal(true)} activeOpacity={0.82}>
                <View style={[styles.infoIconBox, { backgroundColor: GDS_COLORS.emeraldTint, borderColor: 'rgba(52, 211, 153, 0.3)' }]}>
                  <Ionicons name="information-circle" size={22} color={GDS_COLORS.emeraldSoft} />
                </View>
                <View style={styles.infoTextCol}>
                  <Text style={styles.infoButtonTitle}>Tentang Broadband Internet</Text>
                  <Text style={styles.infoButtonSub}>Solusi internet stabil untuk rumah & UMKM</Text>
                </View>
                <View style={styles.chevronCircle}>
                  <Ionicons name="chevron-forward" size={14} color={GDS_COLORS.emeraldSoft} />
                </View>
              </TouchableOpacity>

              <View style={styles.sectionRow}>
                <Text style={styles.sectionTitle}>Pilihan Paket Broadband / Wifi</Text>
                <View style={styles.sectionLine} />
              </View>

              {GDS_PACKAGES.filter(p => p.id === '1' || p.id === '2').map((pkg) => (
                <LinearGradient
                  key={pkg.id}
                  colors={pkg.popular ? GDS_GRADIENTS.popularCard : GDS_GRADIENTS.cardSurface}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[styles.card, pkg.popular && styles.popularCard]}
                >
                  {pkg.popular && (
                    <LinearGradient
                      colors={GDS_GRADIENTS.brandBtn}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.popularTopBar}
                    />
                  )}
                  <View style={styles.cardTopRow}>
                    <View style={styles.tierPill}>
                      <Ionicons name="home-outline" size={11} color={GDS_COLORS.emeraldSoft} />
                      <Text style={styles.packageName}>{pkg.name}</Text>
                    </View>
                    {pkg.popular && (
                      <LinearGradient
                        colors={GDS_GRADIENTS.brandBtn}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.badge}
                      >
                        <Ionicons name="star" size={10} color="#fff" />
                        <Text style={styles.badgeText}>PALING POPULER</Text>
                      </LinearGradient>
                    )}
                  </View>

                  <Text style={styles.packageSpeed}>{pkg.speed}</Text>
                  <View style={styles.pricePill}>
                    <Text style={styles.packagePrice}>{pkg.price}</Text>
                  </View>
                  <Text style={styles.packageDesc}>{pkg.description}</Text>

                  <View style={styles.featureList}>
                    {pkg.features.map((feat, idx) => (
                      <View key={idx} style={styles.featureItem}>
                        <Ionicons name="checkmark-circle" size={15} color={GDS_COLORS.emeraldSoft} />
                        <Text style={styles.featureItemText}>{feat}</Text>
                      </View>
                    ))}
                  </View>

                  <TouchableOpacity onPress={() => handleOrder(pkg.name, pkg.speed)} activeOpacity={0.85}>
                    <LinearGradient
                      colors={pkg.popular ? GDS_GRADIENTS.brandBtn : GDS_GRADIENTS.blueBtn}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.orderBtn}
                    >
                      <Ionicons name="logo-whatsapp" size={16} color="#fff" />
                      <Text style={styles.orderBtnText}>Pesan Paket</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </LinearGradient>
              ))}
            </View>
          )}

          {/* 3. KONTEN MANAGED NETWORK */}
          {activeTab === 'managed' && (
            <LinearGradient
              colors={GDS_GRADIENTS.heroCard}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.card}
            >
              <LinearGradient
                colors={GDS_GRADIENTS.brandBtn}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.popularTopBar}
              />
              <View style={[styles.spotlightIcon, { backgroundColor: GDS_COLORS.violetTint, borderColor: 'rgba(167, 139, 250, 0.35)' }]}>
                <Ionicons name="layers" size={26} color={GDS_COLORS.violetSoft} />
              </View>
              <View style={styles.tierPill}>
                <Text style={styles.packageName}>Managed Network Service</Text>
              </View>
              <Text style={styles.packageSpeed}>Full Support & Maintenance</Text>
              <View style={styles.pricePill}>
                <Text style={styles.packagePrice}>Custom / Berdasarkan Kebutuhan</Text>
              </View>
              <Text style={styles.packageDesc}>
                Layanan pengelolaan infrastruktur jaringan perusahaan secara menyeluruh oleh tim engineer ahli kami.
              </Text>
              <TouchableOpacity onPress={() => handleOrder('Managed Network', 'Custom')} activeOpacity={0.85}>
                <LinearGradient
                  colors={GDS_GRADIENTS.brandBtn}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.orderBtn}
                >
                  <Ionicons name="chatbubbles-outline" size={16} color="#fff" />
                  <Text style={styles.orderBtnText}>Konsultasi Kebutuhan</Text>
                </LinearGradient>
              </TouchableOpacity>
            </LinearGradient>
          )}

          {/* 4. KONTEN SUPPORT 24/7 */}
          {activeTab === 'support' && (
            <LinearGradient
              colors={GDS_GRADIENTS.heroCard}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.card}
            >
              <LinearGradient
                colors={GDS_GRADIENTS.emeraldBtn}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.popularTopBar}
              />
              <View style={[styles.spotlightIcon, { backgroundColor: GDS_COLORS.emeraldTint, borderColor: 'rgba(52, 211, 153, 0.35)' }]}>
                <Ionicons name="headset" size={26} color={GDS_COLORS.emeraldSoft} />
              </View>
              <View style={styles.tierPill}>
                <Text style={styles.packageName}>NOC & Technical Support</Text>
              </View>
              <Text style={styles.packageSpeed}>24 Jam / 7 Hari</Text>
              <View style={styles.pricePill}>
                <Text style={[styles.packagePrice, { color: GDS_COLORS.emeraldSoft }]}>Layanan Pelanggan Utama</Text>
              </View>
              <Text style={styles.packageDesc}>
                Tim pusat operasi jaringan siap memantau dan menangani kendala teknis Anda kapan saja.
              </Text>
              <TouchableOpacity onPress={() => handleOrder('Technical Support', '24/7')} activeOpacity={0.85}>
                <LinearGradient
                  colors={GDS_GRADIENTS.emeraldBtn}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.orderBtn}
                >
                  <Ionicons name="logo-whatsapp" size={16} color="#fff" />
                  <Text style={styles.orderBtnText}>Hubungi Support</Text>
                </LinearGradient>
              </TouchableOpacity>
            </LinearGradient>
          )}
        </ScrollView>

        {/* MODAL DETAIL */}
        <ServiceDetailModal visible={dedicatedModal} onClose={() => setDedicatedModal(false)} data={dedicatedInfo} />
        <BroadbandDetailModal visible={broadbandModal} onClose={() => setBroadbandModal(false)} />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradientBg: { flex: 1 },
  container: { flex: 1 },
  bgOrbBlue: {
    position: 'absolute',
    top: -40,
    left: -80,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(37, 99, 235, 0.14)',
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: GDS_COLORS.borderSubtle,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  headerTitle: { fontSize: 17, fontWeight: '800', color: GDS_COLORS.textPrimary, letterSpacing: 0.2 },
  headerSubtitle: { fontSize: 11, color: GDS_COLORS.textMuted, marginTop: 2, lineHeight: 15 },

  tabScroll: { gap: 8, paddingVertical: 2 },
  tabTouch: { borderRadius: 999 },
  tabBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 999,
    backgroundColor: GDS_COLORS.surface,
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
  },
  tabBtnActive: {
    borderColor: 'rgba(96, 165, 250, 0.5)',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 5,
  },
  tabText: { fontSize: 12, fontWeight: '600', color: GDS_COLORS.textMuted },
  tabTextActive: { color: '#fff', fontWeight: '700' },

  content: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 36 },

  infoButtonCard: {
    backgroundColor: GDS_COLORS.surface,
    borderRadius: 18,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
    borderWidth: 1,
    borderColor: 'rgba(96, 165, 250, 0.22)',
  },
  infoCardEmerald: {
    borderColor: 'rgba(52, 211, 153, 0.24)',
  },
  infoIconBox: {
    width: 42,
    height: 42,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  infoTextCol: { flex: 1, marginLeft: 12, marginRight: 8 },
  infoButtonTitle: { fontSize: 13.5, fontWeight: '700', color: GDS_COLORS.textPrimary },
  infoButtonSub: { fontSize: 10.5, color: GDS_COLORS.textMuted, marginTop: 2, lineHeight: 15 },
  chevronCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(30, 41, 59, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
  },

  sectionRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  sectionTitle: { fontSize: 15.5, fontWeight: '800', color: GDS_COLORS.textPrimary },
  sectionLine: { flex: 1, height: 1, backgroundColor: GDS_COLORS.border },

  card: {
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 14,
    elevation: 6,
  },
  popularCard: {
    borderColor: 'rgba(96, 165, 250, 0.48)',
    borderWidth: 1.5,
  },
  popularTopBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3.5,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  tierPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(30, 41, 59, 0.8)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
  },
  dedicatedTag: {
    backgroundColor: GDS_COLORS.blueTint,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(96, 165, 250, 0.35)',
  },
  dedicatedTagText: { color: GDS_COLORS.blueSoft, fontSize: 10, fontWeight: '800' },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: { color: '#fff', fontSize: 9, fontWeight: '800', letterSpacing: 0.4 },

  spotlightIcon: {
    width: 54,
    height: 54,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    marginBottom: 14,
  },

  packageName: {
    fontSize: 11,
    color: GDS_COLORS.textSecondary,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  packageSpeed: {
    fontSize: 24,
    fontWeight: '800',
    color: GDS_COLORS.textPrimary,
    marginBottom: 8,
    letterSpacing: -0.3,
  },
  pricePill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(37, 99, 235, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(96, 165, 250, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    marginBottom: 12,
  },
  packagePrice: { fontSize: 13, fontWeight: '800', color: GDS_COLORS.blueSoft },
  packageDesc: { fontSize: 12, color: GDS_COLORS.textMuted, lineHeight: 18, marginBottom: 16 },

  featureList: {
    backgroundColor: 'rgba(2, 6, 23, 0.32)',
    borderRadius: 14,
    padding: 12,
    gap: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: GDS_COLORS.borderSubtle,
  },
  featureItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  featureItemText: { fontSize: 11.5, color: GDS_COLORS.textSecondary, flex: 1 },

  orderBtn: {
    flexDirection: 'row',
    paddingVertical: 13,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  orderBtnText: { color: '#fff', fontWeight: '700', fontSize: 13.5, letterSpacing: 0.2 },
});