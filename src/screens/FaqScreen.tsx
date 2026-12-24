import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { GDS_COLORS, GDS_GRADIENTS } from '../theme/colors';

// 1. Kita buat komponen untuk setiap item FAQ (Accordion)
const FaqItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isActive, setIsActive] = useState(false);

  return (
    <TouchableOpacity
      style={[styles.faqItem, isActive && styles.faqItemActive]}
      onPress={() => setIsActive(!isActive)}
      activeOpacity={0.82}
    >
      <View style={styles.faqQuestionContainer}>
        <Text style={[styles.faqQuestion, isActive && styles.faqQuestionActive]}>{question}</Text>
        <View style={[styles.chevronCircle, isActive && styles.chevronCircleActive]}>
          <Ionicons
            name={isActive ? 'chevron-up' : 'chevron-down'}
            size={15}
            color={isActive ? '#fff' : GDS_COLORS.blueSoft}
          />
        </View>
      </View>

      {isActive && (
        <View style={styles.faqAnswerContainer}>
          <Text style={styles.faqAnswer}>{answer}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

// 2. Komponen Halaman Utama
export default function FaqScreen() {
  // Data FAQ dipisahkan ke dalam array agar rapi dan tidak mengulang kode UI
  const faqData = [
    {
      q: "Apa perbedaan Internet Dedicated dan Broadband?",
      a: "Internet Dedicated memberikan bandwidth eksklusif 1:1 yang tidak di-share dengan pengguna lain, cocok untuk bisnis yang membutuhkan koneksi stabil dan konsisten. Internet Broadband adalah koneksi shared dengan ratio tertentu, lebih ekonomis dan cocok untuk UKM dengan kebutuhan standar."
    },
    {
      q: "Berapa lama proses instalasi?",
      a: "Internet Broadband: 3-5 hari kerja.\nInternet Dedicated: 7-14 hari kerja.\n\nPerlu diperhatikan bahwa waktu instalasi bisa berbeda tergantung lokasi dan ketersediaan infrastruktur."
    },
    {
      q: "Apakah ada biaya instalasi?",
      a: "Untuk paket tertentu kami memberikan free instalasi. Silakan hubungi sales kami untuk informasi promo terkini."
    },
    {
      q: "Bagaimana jika terjadi gangguan?",
      a: "Kami memiliki NOC 24/7 yang siap menangani gangguan. Untuk Internet Dedicated, kami menjamin response time 15 menit untuk critical issue dengan SLA 99.9%."
    },
    {
      q: "Apakah bisa upgrade/downgrade paket?",
      a: "Ya, Anda bisa upgrade atau downgrade paket sesuai kebutuhan. Hubungi customer service kami untuk prosesnya."
    },
    {
      q: "Apakah ada quota atau Fair Usage Policy (FUP)?",
      a: "Semua paket kami adalah unlimited tanpa FUP. Anda bisa menggunakan internet sepuasnya tanpa khawatir quota habis."
    },
    {
      q: "Bagaimana cara pembayaran?",
      a: "Kami menerima pembayaran via transfer bank, virtual account, dan untuk corporate client bisa dengan invoice/PO."
    },
    {
      q: "Apakah GDS melayani di seluruh Indonesia?",
      a: "Saat ini kami fokus melayani wilayah Sumatera, khususnya Riau dan sekitarnya. Untuk area lain, silakan hubungi sales kami untuk ketersediaan."
    },
    {
      q: "Apa itu Managed Network Service?",
      a: "Managed Network adalah layanan pengelolaan infrastruktur jaringan secara menyeluruh oleh tim engineer kami. Kami yang handle monitoring, maintenance, troubleshooting, security, dan optimasi jaringan Anda."
    },
    {
      q: "Apakah support berbayar?",
      a: "Support standar 24/7 sudah termasuk dalam paket. Untuk managed service atau konsultasi khusus, ada biaya tambahan sesuai scope of work."
    }
  ];

  const handleWhatsApp = () => {
    Linking.openURL('https://wa.me/6283869338774');
  };

  return (
    <LinearGradient colors={GDS_GRADIENTS.pageBg} style={styles.gradientBg}>
      <SafeAreaView style={styles.container} edges={['top']}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

          {/* Page Header */}
          <LinearGradient
            colors={GDS_GRADIENTS.profileBanner}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.pageHeader}
          >
            <View style={styles.headerIconCircle}>
              <Ionicons name="help-circle-outline" size={28} color="#fff" />
            </View>
            <Text style={styles.headerTitle}>Frequently Asked Questions</Text>
            <Text style={styles.headerSubtitle}>Temukan jawaban untuk pertanyaan yang sering diajukan</Text>
          </LinearGradient>

          {/* Content Section */}
          <View style={styles.contentSection}>
            {faqData.map((item, index) => (
              <FaqItem key={index} question={item.q} answer={item.a} />
            ))}

            {/* Contact Sales Section */}
            <LinearGradient
              colors={GDS_GRADIENTS.heroCard}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.faqContact}
            >
              <Text style={styles.contactTitle}>Masih Ada Pertanyaan?</Text>
              <Text style={styles.contactSubtitle}>Hubungi tim kami untuk informasi lebih lanjut</Text>

              <TouchableOpacity onPress={handleWhatsApp} activeOpacity={0.85} style={styles.waButtonWrap}>
                <LinearGradient
                  colors={GDS_GRADIENTS.brandBtn}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.waButton}
                >
                  <Ionicons name="logo-whatsapp" size={18} color="#fff" />
                  <Text style={styles.waButtonText}>Chat dengan Sales</Text>
                </LinearGradient>
              </TouchableOpacity>
            </LinearGradient>
          </View>

        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

// 3. StyleSheet React Native
const styles = StyleSheet.create({
  gradientBg: { flex: 1 },
  container: { flex: 1 },
  scrollContent: { paddingBottom: 32 },
  pageHeader: {
    paddingVertical: 34,
    paddingHorizontal: 22,
    alignItems: 'center',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerIconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.16)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.24)',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.82)',
    textAlign: 'center',
    lineHeight: 18,
  },
  contentSection: {
    padding: 20,
  },
  faqItem: {
    backgroundColor: GDS_COLORS.surface,
    padding: 16,
    marginBottom: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
  },
  faqItemActive: {
    borderColor: 'rgba(96, 165, 250, 0.45)',
    backgroundColor: GDS_COLORS.surfaceAlt,
  },
  faqQuestionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  faqQuestion: {
    flex: 1,
    fontWeight: '700',
    color: GDS_COLORS.textPrimary,
    fontSize: 13.5,
    lineHeight: 19,
  },
  faqQuestionActive: {
    color: GDS_COLORS.blueSoft,
  },
  chevronCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: GDS_COLORS.blueTint,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chevronCircleActive: {
    backgroundColor: GDS_COLORS.blue,
  },
  faqAnswerContainer: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: GDS_COLORS.borderSubtle,
  },
  faqAnswer: {
    color: GDS_COLORS.textSecondary,
    lineHeight: 20,
    fontSize: 12.5,
  },
  faqContact: {
    alignItems: 'center',
    marginTop: 18,
    padding: 24,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
  },
  contactTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: GDS_COLORS.textPrimary,
    marginBottom: 6,
  },
  contactSubtitle: {
    fontSize: 12.5,
    color: GDS_COLORS.textMuted,
    marginBottom: 18,
    textAlign: 'center',
  },
  waButtonWrap: {
    width: '100%',
    borderRadius: 14,
  },
  waButton: {
    flexDirection: 'row',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  waButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
});