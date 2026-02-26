import React, { useState } from 'react';
import { Dimensions, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const BUTTONS = [
  ['C', '+/-', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '−'],
  ['1', '2', '3', '+'],
  ['0', '.', '='],
];

const SCREEN_WIDTH = Dimensions.get('window').width;
const BUTTON_SIZE = (SCREEN_WIDTH - 40 - 12) / 4;

const HomeScreen = () => {
  const [password, setPassword] = useState('');
  const [display, setDisplay] = useState('');
  const [operator, setOperator] = useState<string | null>(null);
  const [firstValue, setFirstValue] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const handlePress = (val: string) => {
    if (val === 'C') {
      setDisplay('');
      setOperator(null);
      setFirstValue(null);
      setWaitingForOperand(false);
      setPassword('');
      return;
    }
    if (val === '+/-') {
      if (display) setDisplay((parseFloat(display) * -1).toString());
      return;
    }
    if (val === '%') {
      if (display) setDisplay((parseFloat(display) / 100).toString());
      return;
    }
    if (['÷', '×', '−', '+'].includes(val)) {
      if (display) {
        setOperator(val);
        setFirstValue(display);
        setWaitingForOperand(true);
      }
      return;
    }
    if (val === '=') {
      if (operator && firstValue !== null && display) {
        const a = parseFloat(firstValue);
        const b = parseFloat(display);
        let result = 0;
        switch (operator) {
          case '+': result = a + b; break;
          case '−': result = a - b; break;
          case '×': result = a * b; break;
          case '÷': result = b !== 0 ? a / b : 0; break;
        }
        setDisplay(result.toString());
        setOperator(null);
        setFirstValue(null);
        setWaitingForOperand(false);
      }
      if (/^\d{6}$/.test(display)) setPassword(display);
      return;
    }
    if (val === '.') {
      if (!display.includes('.')) setDisplay(display ? display + '.' : '0.');
      return;
    }
    if (/\d/.test(val)) {
      if (waitingForOperand) {
        setDisplay(val);
        setWaitingForOperand(false);
      } else {
        setDisplay(display === '0' ? val : display + val);
      }
      return;
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#101820] px-4">
      {/* Title and subtitle */}
      <View className="items-center mt-6 mb-2">
        <Text className="text-white text-2xl font-semibold mb-1">Create New Password</Text>
        <Text className="text-[#b0b8c1] text-base">Enter a 6-digit password and then press "="</Text>
      </View>
      {/* Password boxes */}
      <View className="flex-row justify-center mb-8 mt-4 space-x-2">
        {[...Array(6)].map((_, i) => (
          <View
            key={i}
            className="w-10 h-12 rounded-lg border-2 border-[#2c3440] bg-[#181f2a] items-center justify-center"
            style={{
              shadowColor: '#000',
              shadowOpacity: 0.08,
              shadowRadius: 4,
              shadowOffset: { width: 0, height: 2 },
            }}
          >
            <Text className="text-white text-xl font-medium">{password[i] || ''}</Text>
          </View>
        ))}
      </View>
      {/* Keypad */}
      <View className="flex-1 w-full items-center justify-end pb-6">
        {BUTTONS.map((row, rowIndex) => (
          <View key={rowIndex} className="flex-row justify-center mb-3">
            {row.map((btn, btnIndex) => {
              // 0 button spans two columns
              if (btn === '0') {
                return (
                  <TouchableOpacity
                    key={btn}
                    className="flex-2 w-[152px] items-start pl-8 bg-[#232b36] h-16 rounded-2xl m-1"
                    onPress={() => handlePress(btn)}
                  >
                    <Text className="text-[#cfd8e3] text-2xl font-semibold">{btn}</Text>
                  </TouchableOpacity>
                );
              }
              // = button is blue
              if (btn === '=') {
                return (
                  <TouchableOpacity
                    key={btn}
                    className="bg-[#0090ff] h-16 w-16 rounded-2xl m-1 items-center justify-center"
                    onPress={() => handlePress(btn)}
                  >
                    <Text className="text-white text-2xl font-bold">{btn}</Text>
                  </TouchableOpacity>
                );
              }
              return (
                <TouchableOpacity
                  key={btn}
                  className="bg-[#232b36] h-16 w-16 rounded-2xl m-1 items-center justify-center"
                  onPress={() => handlePress(btn)}
                >
                  <Text className="text-[#cfd8e3] text-2xl font-semibold">{btn}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
