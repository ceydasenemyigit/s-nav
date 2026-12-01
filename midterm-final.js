import { useState } from 'react';
import { Button, SafeAreaView, Text, TextInput, View } from 'react-native';

export default function App() {
  const [midterm, setMidterm] = useState('');
  const [finalGrade, setFinalGrade] = useState('');
  const [average, setAverage] = useState(null);

  const handleCalculate = () => {
    const result = Number(midterm) * 0.4 + Number(finalGrade) * 0.6;
    setAverage(Number.isFinite(result) ? result.toFixed(2) : null);
  };

  const handleReset = () => {
    setMidterm('');
    setFinalGrade('');
    setAverage(null);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          padding: 24,
          gap: 16,
        }}
      >
        <Text style={{ fontSize: 20, fontWeight: '600', color: '#0f172a' }}>
          Midterm & Final Grade Calculator
        </Text>

        <View
          style={{
            backgroundColor: '#fff',
            padding: 20,
            borderRadius: 16,
            gap: 16,
            shadowColor: '#000',
            shadowOpacity: 0.05,
            shadowRadius: 12,
            elevation: 2,
          }}
        >
          <View style={{ gap: 6 }}>
            <Text style={{ fontWeight: '600', color: '#334155' }}>
              Midterm (40%)
            </Text>
            <TextInput
              value={midterm}
              onChangeText={setMidterm}
              keyboardType="numeric"
              placeholder="Enter midterm score"
              style={{
                borderWidth: 1,
                borderColor: '#d4d4d8',
                borderRadius: 10,
                paddingHorizontal: 12,
                paddingVertical: 10,
              }}
            />
          </View>

          <View style={{ gap: 6 }}>
            <Text style={{ fontWeight: '600', color: '#334155' }}>
              Final (60%)
            </Text>
            <TextInput
              value={finalGrade}
              onChangeText={setFinalGrade}
              keyboardType="numeric"
              placeholder="Enter final score"
              style={{
                borderWidth: 1,
                borderColor: '#d4d4d8',
                borderRadius: 10,
                paddingHorizontal: 12,
                paddingVertical: 10,
              }}
            />
          </View>

          <Button title="Calculate Average" onPress={handleCalculate} />
          <Button title="Reset" onPress={handleReset} />

          <View>
            <Text style={{ color: '#475569' }}>Result:</Text>
            <Text style={{ fontSize: 24, fontWeight: '700', color: '#2563eb' }}>
              {average === null ? 'Enter two valid scores' : average}
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
