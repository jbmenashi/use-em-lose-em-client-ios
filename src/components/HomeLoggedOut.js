import { View, Text, StyleSheet } from "react-native"
import { useRouter } from "expo-router"
import NavLink from "./NavLink"

export default function HomeLoggedOut() {
  const router = useRouter()
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Welcome To Use 'Em, Lose 'Em Fantasy Sports!</Text>
      <View style={styles.actions}>
        <NavLink label="Register" onPress={() => router.push("/register")} />
        <Text style={styles.or}>Or</Text>
        <NavLink label="Login" onPress={() => router.push("/login")} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  heading: {
    fontSize: 26,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 24,
  },
  actions: {
    alignItems: "center",
  },
  or: {
    fontSize: 18,
    fontWeight: "600",
    marginVertical: 4,
  },
})
