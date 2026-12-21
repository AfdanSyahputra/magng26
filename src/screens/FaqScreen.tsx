import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Linking,
  SafeAreaView
} from 'react-native';

// 1. Kita buat komponen untuk setiap item FAQ (Accordion)
const FaqItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isActive, setIsActive] = useState(false);

  return (
    <TouchableOpacity 
      style={[styles.faqItem, isActive && styles.faqItemActive]} 
      onPress={() => setIsActive(!isActive)}
      activeOpacity={0.8}
    >
      <View style={styles.faqQuestionContainer}>
        <Text style={styles.faqQuestion}>{question}</Text>
        {/* Menggunakan teks panah sederhana sebagai pengganti icon bootstrap */}
        <Text style={styles.icon}>{isActive ? '▲' : '▼'}</Text>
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
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* Placeholder untuk Header / Navigasi nantinya */}
        {/* <Header /> */}

        {/* Page Header (Pengganti Gradient background) */}
        <View style={styles.pageHeader}>
          <Text style={styles.headerTitle}>Frequently Asked Questions</Text>
          <Text style={styles.headerSubtitle}>Temukan jawaban untuk pertanyaan yang sering diajukan</Text>
        </View>

        {/* Content Section */}
        <View style={styles.contentSection}>
          {faqData.map((item, index) => (
            <FaqItem key={index} question={item.q} answer={item.a} />
          ))}

          {/* Contact Sales Section */}
          <View style={styles.faqContact}>
            <Text style={styles.contactTitle}>Masih Ada Pertanyaan?</Text>
            <Text style={styles.contactSubtitle}>Hubungi tim kami untuk informasi lebih lanjut</Text>
            
            <TouchableOpacity style={styles.waButton} onPress={handleWhatsApp}>
              <Text style={styles.waButtonText}>Chat dengan Sales</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Catatan: Bagian Footer panjang dihilangkan karena di mobile app biasanya diganti dengan Bottom Navigation Bar */}

      </ScrollView>
    </SafeAreaView>
  );
}

// 3. Terjemahan CSS ke StyleSheet React Native
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  pageHeader: {
    backgroundColor: '#0033CC', // Menggunakan warna primary GDS
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: 'white',
    textAlign: 'center',
    marginBottom: 10,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
  contentSection: {
    padding: 20,
  },
  faqItem: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 12,
    borderRadius: 10,
    elevation: 2, // Shadow untuk Android
    shadowColor: '#000', // Shadow untuk iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  faqItemActive: {
    borderColor: '#0033CC',
    borderWidth: 1,
  },
  faqQuestionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  faqQuestion: {
    flex: 1,
    fontWeight: '700',
    color: '#0033CC',
    fontSize: 15,
    paddingRight: 10,
  },
  icon: {
    color: '#0033CC',
    fontWeight: 'bold',
  },
  faqAnswerContainer: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  faqAnswer: {
    color: '#2c3e50',
    lineHeight: 22,
    fontSize: 14,
  },
  faqContact: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 40,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  contactSubtitle: {
    color: '#666',
    marginBottom: 20,
  },
  waButton: {
    backgroundColor: '#0047AB',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    elevation: 3,
  },
  waButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  }
});