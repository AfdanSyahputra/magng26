import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ServiceDetailModal from '../components/ServiceDetailModal';
import BroadbandDetailModal from '../components/BroadbandDetailModal';
import { GDS_PACKAGES } from '../data/packageData';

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

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* HEADER & TOGGLE MENU */}
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <Image source={require('../../assets/logo-gds.png')} style={styles.brandLogo} />
          <Text style={styles.headerTitle}>Layanan GDS Network</Text>
        </View>
        <Text style={styles.headerSubtitle}>Pilih solusi infrastruktur jaringan digital terbaik untuk kebutuhan Anda</Text>

        {/* TAB TOGGLE MENU */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabScroll}>
          <TouchableOpacity 
            style={[styles.tabBtn, activeTab === 'dedicated' && styles.tabBtnActive]}
            onPress={() => setActiveTab('dedicated')}
          >
            <Text style={[styles.tabText, activeTab === 'dedicated' && styles.tabTextActive]}>Dedicated</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.tabBtn, activeTab === 'broadband' && styles.tabBtnActive]}
            onPress={() => setActiveTab('broadband')}
          >
            <Text style={[styles.tabText, activeTab === 'broadband' && styles.tabTextActive]}>Broadband / Wifi</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.tabBtn, activeTab === 'managed' && styles.tabBtnActive]}
            onPress={() => setActiveTab('managed')}
          >
            <Text style={[styles.tabText, activeTab === 'managed' && styles.tabTextActive]}>Managed Network</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.tabBtn, activeTab === 'support' && styles.tabBtnActive]}
            onPress={() => setActiveTab('support')}
          >
            <Text style={[styles.tabText, activeTab === 'support' && styles.tabTextActive]}>Support 24/7</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* 1. KONTEN DEDICATED */}
        {activeTab === 'dedicated' && (
          <View>
            <TouchableOpacity style={styles.infoButtonCard} onPress={() => setDedicatedModal(true)} activeOpacity={0.8}>
              <Ionicons name="information-circle" size={22} color="#60a5fa" />
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={styles.infoButtonTitle}>Tentang Internet Dedicated</Text>
                <Text style={styles.infoButtonSub}>Ketuk untuk melihat informasi lengkap & keunggulan layanan</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#64748b" />
            </TouchableOpacity>

            <Text style={styles.sectionTitle}>Pilihan Paket Dedicated</Text>
            
            {GDS_PACKAGES.filter(p => p.id === '3' || p.id === '4').map((pkg) => (
              <View key={pkg.id} style={styles.card}>
                <Text style={styles.packageName}>{pkg.name}</Text>
                <Text style={styles.packageSpeed}>{pkg.speed}</Text>
                <Text style={styles.packagePrice}>{pkg.price}</Text>
                <Text style={styles.packageDesc}>{pkg.description}</Text>
                
                <TouchableOpacity style={styles.orderBtn} onPress={() => handleOrder(pkg.name, pkg.speed)}>
                  <Text style={styles.orderBtnText}>Pesan Layanan</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        {/* 2. KONTEN BROADBAND / WIFI */}
        {activeTab === 'broadband' && (
          <View>
            <TouchableOpacity style={styles.infoButtonCard} onPress={() => setBroadbandModal(true)} activeOpacity={0.8}>
              <Ionicons name="information-circle" size={22} color="#34d399" />
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={styles.infoButtonTitle}>Tentang Broadband Internet</Text>
                <Text style={styles.infoButtonSub}>Solusi internet stabil untuk rumah & UMKM</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#64748b" />
            </TouchableOpacity>

            <Text style={styles.sectionTitle}>Pilihan Paket Broadband / Wifi</Text>
            
            {GDS_PACKAGES.filter(p => p.id === '1' || p.id === '2').map((pkg) => (
              <View key={pkg.id} style={[styles.card, pkg.popular && styles.popularCard]}>
                {pkg.popular && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>PALING POPULER</Text>
                  </View>
                )}
                <Text style={styles.packageName}>{pkg.name}</Text>
                <Text style={styles.packageSpeed}>{pkg.speed}</Text>
                <Text style={styles.packagePrice}>{pkg.price}</Text>
                <Text style={styles.packageDesc}>{pkg.description}</Text>
                
                <TouchableOpacity style={styles.orderBtn} onPress={() => handleOrder(pkg.name, pkg.speed)}>
                  <Text style={styles.orderBtnText}>Pesan Paket</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        {/* 3. KONTEN MANAGED NETWORK */}
        {activeTab === 'managed' && (
          <View style={styles.card}>
            <Text style={styles.packageName}>Managed Network Service</Text>
            <Text style={styles.packageSpeed}>Full Support & Maintenance</Text>
            <Text style={styles.packagePrice}>Custom / Berdasarkan Kebutuhan</Text>
            <Text style={styles.packageDesc}>Layanan pengelolaan infrastruktur jaringan perusahaan secara menyeluruh oleh tim engineer ahli kami.</Text>
            <TouchableOpacity style={styles.orderBtn} onPress={() => handleOrder('Managed Network', 'Custom')}>
              <Text style={styles.orderBtnText}>Konsultasi Kebutuhan</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* 4. KONTEN SUPPORT 24/7 */}
        {activeTab === 'support' && (
          <View style={styles.card}>
            <Text style={styles.packageName}>NOC & Technical Support</Text>
            <Text style={styles.packageSpeed}>24 Jam / 7 Hari</Text>
            <Text style={styles.packagePrice}>Layanan Pelanggan Utama</Text>
            <Text style={styles.packageDesc}>Tim pusat operasi jaringan siap memantau dan menangani kendala teknis Anda kapan saja.</Text>
            <TouchableOpacity style={styles.orderBtn} onPress={() => handleOrder('Technical Support', '24/7')}>
              <Text style={styles.orderBtnText}>Hubungi Support</Text>
            </TouchableOpacity>
          </View>
        )}

      </ScrollView>

      {/* MODAL DETAIL */}
      <ServiceDetailModal visible={dedicatedModal} onClose={() => setDedicatedModal(false)} data={dedicatedInfo} />
      <BroadbandDetailModal visible={broadbandModal} onClose={() => setBroadbandModal(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0b0f19' },
  header: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#1e293b' },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 4 },
  brandLogo: { width: 36, height: 36, resizeMode: 'contain' },
  headerTitle: { fontSize: 16, fontWeight: 'bold', color: '#fff' },
  headerSubtitle: { fontSize: 11, color: '#94a3b8', marginBottom: 12 },
  
  tabScroll: { gap: 8, paddingVertical: 4 },
  tabBtn: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, backgroundColor: '#111827', borderWidth: 1, borderColor: '#1f2937' },
  tabBtnActive: { backgroundColor: '#2563eb', borderColor: '#3b82f6' },
  tabText: { fontSize: 12, fontWeight: 'bold', color: '#94a3b8' },
  tabTextActive: { color: '#fff' },

  content: { padding: 20 },
  infoButtonCard: { backgroundColor: '#111827', borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center', marginBottom: 20, borderWidth: 1, borderColor: '#1f2937' },
  infoButtonTitle: { fontSize: 13, fontWeight: 'bold', color: '#fff' },
  infoButtonSub: { fontSize: 10, color: '#94a3b8', marginTop: 2 },

  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#fff', marginBottom: 12 },
  
  card: { backgroundColor: '#111827', borderRadius: 20, padding: 20, marginBottom: 16, borderWidth: 1, borderColor: '#1f2937', position: 'relative' },
  popularCard: { borderColor: '#3b82f6', borderWidth: 2 },
  badge: { position: 'absolute', top: -12, right: 20, backgroundColor: '#2563eb', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  badgeText: { color: '#fff', fontSize: 9, fontWeight: 'bold' },

  packageName: { fontSize: 14, color: '#94a3b8', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: 4 },
  packageSpeed: { fontSize: 22, fontWeight: 'bold', color: '#fff', marginBottom: 4 },
  packagePrice: { fontSize: 14, fontWeight: 'bold', color: '#60a5fa', marginBottom: 10 },
  packageDesc: { fontSize: 12, color: '#94a3b8', lineHeight: 18, marginBottom: 16 },
  
  orderBtn: { backgroundColor: '#2563eb', paddingVertical: 12, borderRadius: 12, alignItems: 'center' },
  orderBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 13 }
});