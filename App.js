import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  FlatList, 
  TextInput, 
  SafeAreaView, 
  KeyboardAvoidingView, 
  Platform,
  TouchableOpacity 
} from 'react-native';

export default function App() {
  const [messages, setMessages] = useState([
    { id: '1', text: 'Bienvenue dans le MiniChat ! 👋', sender: 'bot' }
  ]);
  const [inputText, setInputText] = useState('');

  
  useEffect(() => {
    const lastMessage = messages[messages.length - 1];

    if (lastMessage && lastMessage.sender === 'user') {
      let botText = "Je ne comprends pas encore tout... 🤖";
      const userText = lastMessage.text.toLowerCase().trim();

      if (userText === 'cv' || userText === 'ca va') {
        botText = "Ça va super, et toi ? 😊";
      } else if (userText === 'bonjour' || userText === 'salut') {
        botText = "Salut ! Comment puis-je t'aider ? 👋";
      }

      const timer = setTimeout(() => {
        const botReply = {
          id: Date.now().toString(),
          text: botText,
          sender: 'bot',
        };
        setMessages((prevMessages) => [...prevMessages, botReply]);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [messages]);

  const handleSend = () => {
    if (inputText.trim().length > 0) {
      const newMessage = {
        id: Date.now().toString(),
        text: inputText,
        sender: 'user',
      };
      setMessages([...messages, newMessage]);
      setInputText('');
    }
  };

  const renderItem = ({ item }) => (
    <View style={[
      styles.bubble, 
      item.sender === 'user' ? styles.rightBubble : styles.leftBubble
    ]}>
      <Text style={[styles.messageText, item.sender === 'user' ? styles.rightText : styles.leftText]}>
        {item.text}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={messages}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
      />
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Tapez votre message..."
          />
          <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
            <Text style={styles.sendButtonText}>Envoyer</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F7F7' },
  listContent: { padding: 15 },
  bubble: { padding: 12, borderRadius: 20, marginBottom: 10, maxWidth: '80%' },
  leftBubble: { alignSelf: 'flex-start', backgroundColor: '#E9E9EB' },
  rightBubble: { alignSelf: 'flex-end', backgroundColor: '#007AFF' },
  leftText: { color: '#000' },
  rightText: { color: '#FFF' },
  messageText: { fontSize: 16 },
  inputContainer: { flexDirection: 'row', padding: 10, backgroundColor: '#FFF', alignItems: 'center' },
  input: { flex: 1, height: 40, backgroundColor: '#F0F0F0', borderRadius: 20, paddingHorizontal: 15, marginRight: 10 },
  sendButton: { backgroundColor: '#007AFF', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 20 },
  sendButtonText: { color: '#FFF', fontWeight: 'bold' },
});