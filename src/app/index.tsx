import { Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AppBar from '@/components/top-app-bar'
import Groups from '@/components/groups'
import PastBills from '@/components/past_bills'
import FloatingButton from '@/components/floating-camera'

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.container}>
        <AppBar />
        <Groups />
        <PastBills />
        <FloatingButton />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
    backgroundColor: "#F5F5F5",
  }
})

