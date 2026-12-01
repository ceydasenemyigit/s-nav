import { useState } from 'react';
import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import { mesajGetir } from './mesaj';

export default function CourseCard() {
  const [isFavorite, setFavorite] = useState(false);
  const [yazi, setYazi] = useState('');
  const courseTitle = 'Welcome to Ece!';

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0f172a' }}>
      <View style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
        <View
          style={{
            backgroundColor: '#1f2937',
            borderRadius: 20,
            padding: 24,
            gap: 16,
          }}
        >
          <Text style={{ color: '#f8fafc', fontSize: 20, fontWeight: '700' }}>
            {courseTitle}
          </Text>

          <Text style={{ color: '#cbd5f5', lineHeight: 20 }}>
            {yazi}
          </Text>

          <TouchableOpacity
            onPress={() => setFavorite((prev) => !prev)}
            style={{
              alignSelf: 'flex-start',
              paddingVertical: 10,
              paddingHorizontal: 16,
              borderRadius: 999,
              backgroundColor: isFavorite ? '#f59e0b' : '#334155',
            }}
          >
            <Text style={{ color: '#fef3c7', fontWeight: '600' }}>
              Click me
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setYazi(mesajGetir())}
            style={{
              alignSelf: 'flex-start',
              paddingVertical: 10,
              paddingHorizontal: 16,
              borderRadius: 999,
              backgroundColor: '#334155',
            }}
          >
            <Text style={{ color: '#fef3c7', fontWeight: '600' }}>
              Get External JS
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
