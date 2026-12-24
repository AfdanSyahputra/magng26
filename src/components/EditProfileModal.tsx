import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Modal, TextInput, TouchableOpacity, Image, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { GDS_COLORS, GDS_GRADIENTS } from '../theme/colors';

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
            <View style={styles.sheetHandle} />

            {/* Header Modal */}
            <View style={styles.modalHeader}>
              <View style={styles.headerTitleRow}>
                <View style={styles.headerIconBox}>
                  <Ionicons name="person-circle" size={19} color={GDS_COLORS.blueSoft} />
                </View>
                <Text style={styles.modalTitle}>Edit Profil Pengguna</Text>
              </View>
              <TouchableOpacity onPress={onClose} style={styles.closeBtn} activeOpacity={0.8}>
                <Ionicons name="close" size={18} color={GDS_COLORS.textSecondary} />
              </TouchableOpacity>
            </View>

            {/* Konten Edit */}
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.formContent}>
              {/* Avatar Picker */}
              <TouchableOpacity style={styles.avatarTouch} onPress={pickImage} activeOpacity={0.85}>
                <LinearGradient
                  colors={GDS_GRADIENTS.brand}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.avatarRing}
                >
                  <View style={styles.avatarWrapper}>
                    {avatar ? (
                      <Image source={{ uri: avatar }} style={styles.avatarImg} />
                    ) : (
                      <View style={styles.avatarPlaceholder}>
                        <Ionicons name="person" size={34} color={GDS_COLORS.blueSoft} />
                      </View>
                    )}
                  </View>
                </LinearGradient>
                <View style={styles.cameraBadge}>
                  <Ionicons name="camera" size={13} color="#fff" />
                </View>
              </TouchableOpacity>
              <Text style={styles.changePhotoText}>Ketuk foto untuk ganti dari galeri</Text>

              <Text style={styles.inputLabel}>Nama Lengkap</Text>
              <View style={styles.inputWrap}>
                <Ionicons name="person-outline" size={17} color={GDS_COLORS.textMuted} />
                <TextInput
                  style={styles.input}
                  value={name}
                  onChangeText={setName}
                  placeholder="Nama Anda"
                  placeholderTextColor={GDS_COLORS.textDim}
                />
              </View>

              <Text style={styles.inputLabel}>Nomor Telepon / WhatsApp</Text>
              <View style={styles.inputWrap}>
                <Ionicons name="call-outline" size={17} color={GDS_COLORS.textMuted} />
                <TextInput
                  style={styles.input}
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="08xxxxxxxxxx"
                  placeholderTextColor={GDS_COLORS.textDim}
                  keyboardType="phone-pad"
                />
              </View>

              <Text style={styles.inputLabel}>Email</Text>
              <View style={styles.inputWrap}>
                <Ionicons name="mail-outline" size={17} color={GDS_COLORS.textMuted} />
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="email@domain.com"
                  placeholderTextColor={GDS_COLORS.textDim}
                  keyboardType="email-address"
                />
              </View>

              {/* Tombol Aksi */}
              <TouchableOpacity style={styles.saveBtnWrap} onPress={handleSave} activeOpacity={0.85}>
                <LinearGradient
                  colors={GDS_GRADIENTS.emeraldBtn}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.saveButton}
                >
                  <Ionicons name="checkmark-circle-outline" size={18} color="#fff" />
                  <Text style={styles.saveButtonText}>Simpan Perubahan</Text>
                </LinearGradient>
              </TouchableOpacity>
            </ScrollView>

          </View>
        </View>
      </Modal>

      {/* CUSTOM SUCCESS MODAL (Tema Dark Mode Sesuai Aplikasi) */}
      <Modal visible={successModalVisible} animationType="fade" transparent={true}>
        <View style={styles.successOverlay}>
          <LinearGradient
            colors={GDS_GRADIENTS.heroCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.successBox}
          >
            <View style={styles.successIconRing}>
              <Ionicons name="checkmark-circle" size={50} color={GDS_COLORS.emeraldSoft} />
            </View>
            <Text style={styles.successTitle}>Berhasil!</Text>
            <Text style={styles.successMessage}>Profil dan foto Anda berhasil diperbarui di perangkat.</Text>

            <TouchableOpacity style={styles.successBtnWrap} onPress={handleFinishSuccess} activeOpacity={0.85}>
              <LinearGradient
                colors={GDS_GRADIENTS.blueBtn}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.successBtn}
              >
                <Text style={styles.successBtnText}>OK</Text>
              </LinearGradient>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  modalOverlay: { flex: 1, backgroundColor: GDS_COLORS.overlay, justifyContent: 'flex-end' },
  modalContainer: {
    backgroundColor: GDS_COLORS.bgElevated,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: GDS_COLORS.border,
    maxHeight: '88%',
  },
  sheetHandle: {
    width: 42,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(148, 163, 184, 0.3)',
    alignSelf: 'center',
    marginBottom: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: GDS_COLORS.borderSubtle,
    paddingBottom: 14,
    marginBottom: 18,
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
  modalTitle: { fontSize: 16.5, fontWeight: '800', color: GDS_COLORS.textPrimary },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: GDS_COLORS.surfaceMuted,
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  formContent: { alignItems: 'center', paddingBottom: 16 },

  avatarTouch: { position: 'relative', marginBottom: 8 },
  avatarRing: {
    width: 94,
    height: 94,
    borderRadius: 47,
    padding: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarWrapper: {
    width: '100%',
    height: '100%',
    borderRadius: 44,
    backgroundColor: GDS_COLORS.surfaceMuted,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: GDS_COLORS.bgElevated,
  },
  avatarImg: { width: '100%', height: '100%' },
  avatarPlaceholder: { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
  cameraBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: GDS_COLORS.blue,
    borderWidth: 2,
    borderColor: GDS_COLORS.bgElevated,
    justifyContent: 'center',
    alignItems: 'center',
  },
  changePhotoText: { fontSize: 11, color: GDS_COLORS.textMuted, marginBottom: 16 },

  inputLabel: {
    alignSelf: 'flex-start',
    fontSize: 11.5,
    fontWeight: '600',
    color: GDS_COLORS.textSecondary,
    marginBottom: 6,
    marginTop: 10,
    marginLeft: 2,
  },
  inputWrap: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: GDS_COLORS.surface,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
  },
  input: {
    flex: 1,
    color: GDS_COLORS.textPrimary,
    paddingVertical: 13,
    fontSize: 13.5,
  },
  saveBtnWrap: {
    width: '100%',
    marginTop: 24,
    borderRadius: 14,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  saveButton: {
    flexDirection: 'row',
    width: '100%',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  saveButtonText: { color: '#fff', fontWeight: '700', fontSize: 13.5 },

  // Styling untuk Custom Success Modal
  successOverlay: {
    flex: 1,
    backgroundColor: GDS_COLORS.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  successBox: {
    width: '88%',
    maxWidth: 310,
    borderRadius: 26,
    padding: 26,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.22)',
  },
  successIconRing: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: GDS_COLORS.emeraldTint,
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  successTitle: { fontSize: 20, fontWeight: '800', color: GDS_COLORS.textPrimary, marginBottom: 8 },
  successMessage: {
    fontSize: 12.5,
    color: GDS_COLORS.textMuted,
    textAlign: 'center',
    marginBottom: 22,
    lineHeight: 19,
  },
  successBtnWrap: { width: '100%', borderRadius: 13 },
  successBtn: { width: '100%', paddingVertical: 13, borderRadius: 13, alignItems: 'center' },
  successBtnText: { color: '#fff', fontWeight: '700', fontSize: 13.5 },
});