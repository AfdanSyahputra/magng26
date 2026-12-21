import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { GoogleGenAI } from '@google/genai';

// Inisialisasi Google Gen AI dengan API Key Anda
const ai = new GoogleGenAI({ apiKey: '' });

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  time: string;
}

export default function ChatScreen() {
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Halo Sobat GDS! 👋 Saya GIVA (GDS Intelligent Virtual Assistant). Ada yang bisa saya bantu terkait layanan internet hari ini?',
      sender: 'bot',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const flatListRef = useRef<FlatList>(null);

  const sendMessage = async () => {
    if (inputText.trim() === '' || isLoading) return;

    const userQuery = inputText;
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newUserMsg: Message = {
      id: Date.now().toString(),
      text: userQuery,
      sender: 'user',
      time: currentTime
    };
    
    setMessages(prev => [...prev, newUserMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: userQuery,
        config: {
          systemInstruction: 'Kamu adalah GIVA (GDS Intelligent Virtual Assistant), asisten virtual resmi untuk GDS (Globalriau Data Solusi), sebuah perusahaan penyedia layanan internet (ISP) di Pekanbaru. Tugasmu adalah membantu pelanggan dengan ramah, memberikan informasi seputar internet Dedicated, Broadband, Managed Network, serta cara penanganan gangguan jaringan dengan bahasa Indonesia yang sopan dan profesional.',
        }
      });

      const botReply = response.text || "Maaf, saya sedang mengalami kendala koneksi. Silakan coba beberapa saat lagi.";

      const newBotMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: botReply,
        sender: 'bot',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages(prev => [...prev, newBotMsg]);

    } catch (error) {
      console.error("Error Gemini API:", error);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: "Maaf, terjadi kesalahan pada sistem AI kami. Silakan hubungi CS manual via WhatsApp.",
        sender: 'bot',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isUser = item.sender === 'user';
    return (
      <View style={[styles.messageWrapper, isUser ? styles.messageWrapperUser : styles.messageWrapperBot]}>
        
        {/* Avatar Bot di Chat */}
        {!isUser && (
          <View style={styles.botAvatarContainer}>
            <Image 
              source={require('../../assets/logo-gds.png')} 
              style={styles.avatarImage} 
            />
          </View>
        )}

        <View style={[styles.messageBubble, isUser ? styles.messageBubbleUser : styles.messageBubbleBot]}>
          <Text style={[styles.messageText, isUser ? styles.messageTextUser : styles.messageTextBot]}>
            {item.text}
          </Text>
          <Text style={[styles.messageTime, isUser ? styles.messageTimeUser : styles.messageTimeBot]}>
            {item.time}
          </Text>
        </View>

        {/* Ikon Profil User */}
        {isUser && (
          <View style={styles.userAvatar}>
            <Ionicons name="person" size={16} color="#fff" />
          </View>
        )}

      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {/* HEADER DENGAN TEMA GELAP ELEGAN */}
      <View style={styles.header}>
        <View style={styles.headerAvatarContainer}>
          <Image 
            source={require('../../assets/logo-gds.png')} 
            style={styles.avatarImage} 
          />
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>GIVA</Text>
          <Text style={styles.headerSubtitle}>GDS Intelligent Virtual Assistant</Text>
          <View style={styles.statusRow}>
            <View style={styles.onlineDot} />
            <Text style={styles.statusText}>Online • Didukung Gemini AI</Text>
          </View>
        </View>
      </View>

      {/* CHAT AREA */}
      <KeyboardAvoidingView 
        style={styles.chatArea} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          contentContainerStyle={styles.flatListContent}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        />

        {isLoading && (
          <View style={styles.loadingRow}>
            <View style={styles.botAvatarContainer}>
              <Image 
                source={require('../../assets/logo-gds.png')} 
                style={styles.avatarImage} 
              />
            </View>
            <View style={styles.loadingBubble}>
              <ActivityIndicator size="small" color="#60a5fa" />
              <Text style={styles.loadingText}>GIVA sedang mengetik...</Text>
            </View>
          </View>
        )}

        {/* INPUT KETIK TEMA GELAP */}
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.textInput}
              placeholder="Tanyakan sesuatu pada GIVA..."
              placeholderTextColor="#64748b"
              value={inputText}
              onChangeText={setInputText}
              multiline
            />
          </View>
          <TouchableOpacity 
            style={[styles.sendBtn, (inputText.trim() && !isLoading) ? styles.sendBtnActive : {}]} 
            onPress={sendMessage}
            disabled={!inputText.trim() || isLoading}
          >
            <Ionicons name="send" size={16} color="#fff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0b0f19' }, // Background utama gelap serasi dengan aplikasi
  
  // Header Style Dark Mode
  header: { 
    backgroundColor: '#111827', 
    paddingHorizontal: 20, 
    paddingVertical: 14, 
    flexDirection: 'row', 
    alignItems: 'center', 
    borderBottomWidth: 1,
    borderBottomColor: '#1f2937'
  },
  headerAvatarContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    overflow: 'hidden',
    backgroundColor: '#1f2937',
    borderWidth: 1.5,
    borderColor: '#3b82f6',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center'
  },
  headerInfo: { flex: 1 },
  headerTitle: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  headerSubtitle: { color: '#94a3b8', fontSize: 11, marginBottom: 2 },
  statusRow: { flexDirection: 'row', alignItems: 'center' },
  onlineDot: { width: 7, height: 7, borderRadius: 3.5, backgroundColor: '#10b981', marginRight: 5 },
  statusText: { color: '#64748b', fontSize: 10 },

  chatArea: { flex: 1 },
  flatListContent: { padding: 15, paddingBottom: 20 },
  messageWrapper: { flexDirection: 'row', marginBottom: 16, alignItems: 'flex-end' },
  messageWrapperUser: { justifyContent: 'flex-end' },
  messageWrapperBot: { justifyContent: 'flex-start' },
  
  // Avatar Bot & User di Chat
  botAvatarContainer: { 
    width: 36, 
    height: 36, 
    borderRadius: 18, 
    overflow: 'hidden', 
    backgroundColor: '#111827', 
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#1f2937',
    justifyContent: 'center',
    alignItems: 'center'
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain'
  },
  userAvatar: { 
    width: 36, 
    height: 36, 
    borderRadius: 18, 
    backgroundColor: '#2563eb', 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginLeft: 8 
  },

  // Bubble Chat Gelap Elegan
  messageBubble: { maxWidth: '75%', padding: 12, borderRadius: 16 },
  messageBubbleUser: { backgroundColor: '#2563eb', borderBottomRightRadius: 4 },
  messageBubbleBot: { backgroundColor: '#111827', borderBottomLeftRadius: 4, borderWidth: 1, borderColor: '#1f2937' },
  messageText: { fontSize: 13, lineHeight: 18 },
  messageTextUser: { color: '#fff' },
  messageTextBot: { color: '#f1f5f9' },
  messageTime: { fontSize: 9, marginTop: 4, alignSelf: 'flex-end' },
  messageTimeUser: { color: 'rgba(255,255,255,0.7)' },
  messageTimeBot: { color: '#64748b' },

  loadingRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, marginBottom: 15 },
  loadingBubble: { backgroundColor: '#111827', padding: 10, borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 8, borderWidth: 1, borderColor: '#1f2937' },
  loadingText: { fontSize: 11, color: '#94a3b8', fontStyle: 'italic' },

  // Input Bagian Bawah
  inputContainer: { flexDirection: 'row', alignItems: 'flex-end', padding: 12, paddingBottom: Platform.OS === 'ios' ? 25 : 12, backgroundColor: '#111827', borderTopWidth: 1, borderTopColor: '#1f2937' },
  inputWrapper: { flex: 1, backgroundColor: '#1f2937', borderRadius: 20, paddingHorizontal: 15, paddingVertical: Platform.OS === 'ios' ? 10 : 6, marginHorizontal: 8, maxHeight: 100 },
  textInput: { fontSize: 13, color: '#fff', maxHeight: 80 },
  sendBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#374151', justifyContent: 'center', alignItems: 'center', marginBottom: 2 },
  sendBtnActive: { backgroundColor: '#2563eb' }
});