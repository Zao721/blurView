/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { ScrollView, StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import { BlurView } from '@sbaiahmed1/react-native-blur'

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  return (
    <View style={styles.container}>
      <TestScreen/>
      <BlurView
        blurType='regular'
        blurAmount={40}
        overlayColor={"#FFFFFFAF"}
        style={styles.blurViewUniform}
      >
        <Text style={styles.blurText}>Uniform</Text>
        <Text style={styles.blurSubtext}>borderRadius: 10</Text>
      </BlurView>
      <BlurView
        blurType='regular'
        blurAmount={40}
        overlayColor={"#FFFFFFAF"}
        style={styles.blurViewIndividual}
      >
        <Text style={styles.blurText}>Individual</Text>
        <Text style={styles.blurSubtext}>borderTopLeftRadius, etc.</Text>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  blurViewUniform: {
    position: 'absolute',
    top: 100,
    left: 75,
    height: 200,
    width: 200,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    overflow: 'hidden',
  },
  blurViewIndividual: {
    position: 'absolute',
    bottom: 100,
    left: 75,
    height: 200,
    width: 200,
    justifyContent: 'center',
    alignItems: 'center',
    borderTopLeftRadius: 0,
    borderTopRightRadius: 30,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 0,
    overflow: 'hidden',
  },
  blurText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  blurSubtext: {
    fontSize: 11,
    color: '#333',
    marginTop: 5,
    textAlign: 'center',
  },
});

export default App;

const getRandomRGBA = () => {
  const red = Math.floor(Math.random() * 256);
  const green = Math.floor(Math.random() * 256);
  const blue = Math.floor(Math.random() * 256);
  const alpha = Math.random().toFixed(2);

  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
};

const array = new Array(30).fill(0);

export const TestScreen = () => {
  return (
    <ScrollView style={{ flex: 1}}>
      {array.map((_item, index) => {
        return (
          <View
            key={index}
            style={{
              height: 100,
              backgroundColor: getRandomRGBA(),
            }}
          >
            <Text>
              {index}
            </Text>
          </View>
        );
      })}
    </ScrollView>
  );
};