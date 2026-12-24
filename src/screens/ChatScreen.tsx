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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { GoogleGenAI } from '@google/genai';
import BrandLogo from '../components/BrandLogo';
import { GDS_COLORS, GDS_GRADIENTS } from '../theme/colors';
import { GIVA_SYSTEM_INSTRUCTION, getLocalChatbotReply } from '../data/chatbotKnowledge';

// Inisialisasi Google Gen AI dengan API Key Anda (jika kosong, GIVA otomatis menjawab dari knowledge base lokal)
const GEMINI_API_KEY = '';
const ai = GEMINI_API_KEY ? new GoogleGenAI({ apiKey: GEMINI_API_KEY }) : null;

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
      text: 'Halo Sobat GDS! 👋 Saya GIVA (GDS Intelligent Virtual Assistant). Ada yang bisa saya bantu terkait paket WiFi, layanan internet, atau penggunaan aplikasi hari ini?',
      sender: 'bot',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const flatListRef = useRef<FlatList>(null);

  const sendMessage = async () => {
    if (inputText.trim() === '' || isLoading) return;

    const userQuery = inputText.trim();
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newUserMsg: Message = {
      id: Date.now().toString(),
      text: userQuery,
      sender: 'user',
      time: currentTime
    };

    const historyContext = [...messages.slice(-6), newUserMsg]
      .map((m) => `${m.sender === 'user' ? 'Pengguna' : 'GIVA'}: ${m.text}`)
      .join('\n');

    setMessages(prev => [...prev, newUserMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      let botReply = '';

      if (ai) {
        const response = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: `${historyContext}\nGIVA:`,
          config: {
            systemInstruction: GIVA_SYSTEM_INSTRUCTION,
          }
        });
        botReply = response.text?.trim() || getLocalChatbotReply(userQuery);
      } else {
        await new Promise((resolve) => setTimeout(resolve, 400));
        botReply = getLocalChatbotReply(userQuery);
      }

      const newBotMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: botReply,
        sender: 'bot',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, newBotMsg]);

    } catch (error) {
      console.warn('Fallback ke knowledge base lokal GIVA:', error);
      const fallbackMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: getLocalChatbotReply(userQuery),
        sender: 'bot',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, fallbackMsg]);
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
          <View style={styles.botAvatarWrap}>
            <BrandLogo size={34} ringWidth={1.5} />
          </View>
        )}

        {isUser ? (
          <LinearGradient
            colors={GDS_GRADIENTS.blueBtn}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.messageBubble, styles.messageBubbleUser]}
          >
            <Text style={[styles.messageText, styles.messageTextUser]}>
              {item.text}
            </Text>
            <Text style={[styles.messageTime, styles.messageTimeUser]}>
              {item.time}
            </Text>
          </LinearGradient>
        ) : (
          <View style={[styles.messageBubble, styles.messageBubbleBot]}>
            <Text style={[styles.messageText, styles.messageTextBot]}>
              {item.text}
            </Text>
            <Text style={[styles.messageTime, styles.messageTimeBot]}>
              {item.time}
            </Text>
          </View>
        )}

        {/* Ikon Profil User */}
        {isUser && (
          <LinearGradient
            colors={GDS_GRADIENTS.brand}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.userAvatar}
          >
            <Ionicons name="person" size={15} color="#fff" />
          </LinearGradient>
        )}

      </View>
    );
  };

  const canSend = Boolean(inputText.trim() && !isLoading);

  return (
    <LinearGradient colors={GDS_GRADIENTS.pageBg} style={styles.gradientBg}>
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        {/* HEADER DENGAN TEMA GELAP ELEGAN */}
        <View style={styles.header}>
          <View style={styles.headerAvatarWrap}>
            <BrandLogo size={46} ringWidth={2} />
            <View style={styles.avatarOnlineBadge} />
          </View>
          <View style={styles.headerInfo}>
            <View style={styles.titleRow}>
              <Text style={styles.headerTitle}>GIVA</Text>
              <View style={styles.aiPill}>
                <Ionicons name="sparkles" size={10} color={GDS_COLORS.blueSoft} />
                <Text style={styles.aiPillText}>AI</Text>
              </View>
            </View>
            <Text style={styles.headerSubtitle}>GDS Intelligent Virtual Assistant</Text>
            <View style={styles.statusRow}>
              <View style={styles.onlineDot} />
              <Text style={styles.statusText}>Online</Text>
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
            showsVerticalScrollIndicator={false}
          />

          {isLoading && (
            <View style={styles.loadingRow}>
              <View style={styles.botAvatarWrap}>
                <BrandLogo size={34} ringWidth={1.5} />
              </View>
              <View style={styles.loadingBubble}>
                <ActivityIndicator size="small" color={GDS_COLORS.blueSoft} />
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
                placeholderTextColor={GDS_COLORS.textDim}
                value={inputText}
                onChangeText={setInputText}
                multiline
              />
            </View>
            <TouchableOpacity
              onPress={sendMessage}
              disabled={!canSend}
              activeOpacity={0.85}
            >
              {canSend ? (
                <LinearGradient
                  colors={GDS_GRADIENTS.brandBtn}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.sendBtn}
                >
                  <Ionicons name="send" size={16} color="#fff" />
                </LinearGradient>
              ) : (
                <View style={[styles.sendBtn, styles.sendBtnDisabled]}>
                  <Ionicons name="send" size={16} color={GDS_COLORS.textDim} />
                </View>
              )}
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradientBg: { flex: 1 },
  container: { flex: 1 },

  // Header Style Dark Mode
  header: {
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: GDS_COLORS.border,
  },
  headerAvatarWrap: {
    marginRight: 13,
    position: 'relative',
  },
  avatarOnlineBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: GDS_COLORS.emerald,
    borderWidth: 2,
    borderColor: GDS_COLORS.surface,
  },
  headerInfo: { flex: 1 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  headerTitle: { color: GDS_COLORS.textPrimary, fontSize: 17, fontWeight: '800', letterSpacing: 0.3 },
  aiPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: GDS_COLORS.blueTint,
    borderWidth: 1,
    borderColor: 'rgba(96, 165, 250, 0.32)',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 999,
  },
  aiPillText: { color: GDS_COLORS.blueSoft, fontSize: 9, fontWeight: '800', letterSpacing: 0.5 },
  headerSubtitle: { color: GDS_COLORS.textMuted, fontSize: 11, marginTop: 1, marginBottom: 3 },
  statusRow: { flexDirection: 'row', alignItems: 'center' },
  onlineDot: { width: 6.5, height: 6.5, borderRadius: 3.5, backgroundColor: GDS_COLORS.emerald, marginRight: 6 },
  statusText: { color: GDS_COLORS.emeraldSoft, fontSize: 10, fontWeight: '600' },

  chatArea: { flex: 1 },
  flatListContent: { padding: 16, paddingBottom: 20 },
  messageWrapper: { flexDirection: 'row', marginBottom: 16, alignItems: 'flex-end' },
  messageWrapperUser: { justifyContent: 'flex-end' },
  messageWrapperBot: { justifyContent: 'flex-start' },

  // Avatar Bot & User di Chat
  botAvatarWrap: { marginRight: 9 },
  userAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 9,
  },

  // Bubble Chat Gelap Elegan
  messageBubble: { maxWidth: '75%', paddingHorizontal: 14, paddingVertical: 11, borderRadius: 18 },
  messageBubbleUser: {
    borderBottomRightRadius: 5,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 8,
    elevation: 4,
  },
  messageBubbleBot: {
    backgroundColor: GDS_COLORS.surface,
    borderBottomLeftRadius: 5,
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
  },
  messageText: { fontSize: 13, lineHeight: 19 },
  messageTextUser: { color: '#fff', fontWeight: '500' },
  messageTextBot: { color: GDS_COLORS.textSecondary },
  messageTime: { fontSize: 9.5, marginTop: 5, alignSelf: 'flex-end' },
  messageTimeUser: { color: 'rgba(255,255,255,0.75)' },
  messageTimeBot: { color: GDS_COLORS.textDim },

  loadingRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginBottom: 12 },
  loadingBubble: {
    backgroundColor: GDS_COLORS.surface,
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
  },
  loadingText: { fontSize: 11.5, color: GDS_COLORS.textMuted, fontStyle: 'italic' },

  // Input Bagian Bawah
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 20 : 12,
    backgroundColor: 'rgba(11, 17, 32, 0.94)',
    borderTopWidth: 1,
    borderTopColor: GDS_COLORS.border,
    gap: 10,
  },
  inputWrapper: {
    flex: 1,
    backgroundColor: GDS_COLORS.surfaceAlt,
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === 'ios' ? 11 : 7,
    maxHeight: 110,
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
  },
  textInput: { fontSize: 13.5, color: GDS_COLORS.textPrimary, maxHeight: 86 },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 5,
  },
  sendBtnDisabled: {
    backgroundColor: GDS_COLORS.surfaceMuted,
    borderWidth: 1,
    borderColor: GDS_COLORS.border,
    shadowOpacity: 0,
    elevation: 0,
  },
});