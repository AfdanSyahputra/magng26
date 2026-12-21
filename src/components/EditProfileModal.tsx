import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Modal, TextInput, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';

interface EditProfileModalProps {
  visible: boolean;
  onClose: () => void;
  onSaveSuccess: () => void;
}

export default function EditProfileModal({ visible, onClose, onSaveSuccess }: EditProfileModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [avatar, setAvatar] = useState<string | null>(null);

  // State untuk Custom Success Modal
  const [successModalVisible, setSuccessModalVisible] = useState(false);

  useEffect(() => {
    if (visible) {
      loadProfileData();
    }
  }, [visible]);

  const loadProfileData = async () => {
    try {
      const savedName = await AsyncStorage.getItem('PROFILE_NAME');
      const savedPhone = await AsyncStorage.getItem('PROFILE_PHONE');
      const savedEmail = await AsyncStorage.getItem('PROFILE_EMAIL');
      const savedAvatar = await AsyncStorage.getItem('PROFILE_AVATAR');

      if (savedName) setName(savedName);
      if (savedPhone) setPhone(savedPhone);
      if (savedEmail) setEmail(savedEmail);
      if (savedAvatar) setAvatar(savedAvatar);
    } catch (error) {
      console.log('Gagal memuat profil', error);
    }
  };

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setAvatar(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    try {
      await AsyncStorage.setItem('PROFILE_NAME', name);
      await AsyncStorage.setItem('PROFILE_PHONE', phone);
      await AsyncStorage.setItem('PROFILE_EMAIL', email);
      if (avatar) {
        await AsyncStorage.setItem('PROFILE_AVATAR', avatar);
      }
      
      // Tampilkan Custom Success Modal (bukan alert putih bawaan HP)
      setSuccessModalVisible(true);
    } catch (error) {
      console.log('Gagal menyimpan profil', error);
    }
  };

  const handleFinishSuccess = () => {
    setSuccessModalVisible(false);
    onSaveSuccess();
    onClose();
  };

  return (
    <>
      {/* MODAL UTAMA EDIT PROFIL */}
      <Modal visible={visible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            
            {/* Header Modal */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Edit Profil Pengguna</Text>
              <TouchableOpacity onPress={onClose}>
                <Ionicons name="close" size={22} color="#94a3b8" />
              </TouchableOpacity>
            </View>

            {/* Konten Edit */}
            <View style={styles.formContent}>
              {/* Avatar Picker */}
              <TouchableOpacity style={styles.avatarWrapper} onPress={pickImage} activeOpacity={0.8}>
                {avatar ? (
                  <Image source={{ uri: avatar }} style={styles.avatarImg} />
                ) : (
                  <View style={styles.avatarPlaceholder}>
                    <Ionicons name="person" size={32} color="#60a5fa" />
                  </View>
                )}
                <View style={styles.cameraBadge}>
                  <Ionicons name="camera" size={12} color="#fff" />
                </View>
              </TouchableOpacity>
              <Text style={styles.changePhotoText}>Ketuk foto untuk ganti dari galeri</Text>

              <Text style={styles.inputLabel}>Nama Lengkap</Text>
              <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Nama Anda" placeholderTextColor="#64748b" />

              <Text style={styles.inputLabel}>Nomor Telepon / WhatsApp</Text>
              <TextInput style={styles.input} value={phone} onChangeText={setPhone} placeholder="08xxxxxxxxxx" placeholderTextColor="#64748b" keyboardType="phone-pad" />

              <Text style={styles.inputLabel}>Email</Text>
              <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="email@domain.com" placeholderTextColor="#64748b" keyboardType="email-address" />

              {/* Tombol Aksi */}
              <TouchableOpacity style={styles.saveButton} onPress={handleSave} activeOpacity={0.8}>
                <Text style={styles.saveButtonText}>Simpan Perubahan</Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>
      </Modal>

      {/* CUSTOM SUCCESS MODAL (Tema Dark Mode Sesuai Aplikasi) */}
      <Modal visible={successModalVisible} animationType="fade" transparent={true}>
        <View style={styles.successOverlay}>
          <View style={styles.successBox}>
            <View style={styles.successIconBox}>
              <Ionicons name="checkmark-circle" size={50} color="#10b981" />
            </View>
            <Text style={styles.successTitle}>Berhasil!</Text>
            <Text style={styles.successMessage}>Profil dan foto Anda berhasil diperbarui di perangkat.</Text>
            
            <TouchableOpacity style={styles.successBtn} onPress={handleFinishSuccess} activeOpacity={0.8}>
              <Text style={styles.successBtnText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  modalContainer: { backgroundColor: '#111827', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, borderWidth: 1, borderColor: '#1f2937', maxHeight: '85%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#1f2937', paddingBottom: 12, marginBottom: 16 },
  modalTitle: { fontSize: 16, fontWeight: 'bold', color: '#fff' },
  formContent: { alignItems: 'center', paddingBottom: 20 },
  
  avatarWrapper: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#1f2937', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', borderWidth: 2, borderColor: '#3b82f6', position: 'relative', marginBottom: 6 },
  avatarImg: { width: '100%', height: '100%' },
  avatarPlaceholder: { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
  cameraBadge: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#2563eb', padding: 6, borderTopLeftRadius: 10 },
  changePhotoText: { fontSize: 10, color: '#94a3b8', marginBottom: 16 },
  
  inputLabel: { alignSelf: 'flex-start', fontSize: 11, color: '#94a3b8', marginBottom: 6, marginTop: 10 },
  input: { width: '100%', backgroundColor: '#1f2937', color: '#fff', padding: 12, borderRadius: 10, fontSize: 13, borderWidth: 1, borderColor: '#374151' },
  saveButton: { width: '100%', backgroundColor: '#10b981', padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 24 },
  saveButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },

  // Styling untuk Custom Success Modal
  successOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  successBox: { width: '85%', maxWidth: 300, backgroundColor: '#111827', borderRadius: 20, padding: 24, alignItems: 'center', borderWidth: 1, borderColor: '#1f2937' },
  successIconBox: { marginBottom: 14 },
  successTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff', marginBottom: 8 },
  successMessage: { fontSize: 12, color: '#94a3b8', textAlign: 'center', marginBottom: 20, lineHeight: 18 },
  successBtn: { width: '100%', backgroundColor: '#2563eb', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
  successBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 13 }
});