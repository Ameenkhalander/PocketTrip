
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>✈️ PocketTrip</Text>

      <Text style={styles.heading}>
        Explore the World
      </Text>

      <Text style={styles.description}>
        Your next adventure starts here.
      </Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>
          Start Exploring
        </Text>
      </TouchableOpacity>

      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAF6FF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  logo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1677B8',
    marginBottom: 45,
  },
  heading: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#123B5D',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#526779',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#1677B8',
    paddingVertical: 15,
    paddingHorizontal: 35,
    borderRadius: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
