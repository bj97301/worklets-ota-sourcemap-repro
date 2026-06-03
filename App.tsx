import { StyleSheet, Text, View } from 'react-native'
import Animated, { useSharedValue } from 'react-native-reanimated'

export default function App() {
  let opacity = useSharedValue(1)

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.box, { opacity }]} />
      <Text style={styles.label}>worklets OTA source map repro</Text>
    </View>
  )
}

let styles = StyleSheet.create({
  box: {
    backgroundColor: '#3b82f6',
    borderRadius: 8,
    height: 48,
    marginBottom: 16,
    width: 48,
  },
  container: {
    alignItems: 'center',
    backgroundColor: '#fff',
    flex: 1,
    justifyContent: 'center',
  },
  label: {
    fontSize: 16,
  },
})
