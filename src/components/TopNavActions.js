import { View, Text, StyleSheet } from "react-native"
import { useRouter } from "expo-router"
import { useAuth, useUser } from "@clerk/clerk-expo"
import { useDispatch } from "react-redux"
import NavLink from "./NavLink"
import { clearLeagueTeamInfo } from "../store/slices/leagueSlice"
import { clearMatchupInfo } from "../store/slices/matchupSlice"

// Stands in for the web app's <Navbar> - shown on Home / Create League /
// Join League, the routes that used to share the <Base> layout.
export default function TopNavActions() {
  const router = useRouter()
  const { isSignedIn, signOut } = useAuth()
  const { user } = useUser()
  const dispatch = useDispatch()

  const handleLogout = async () => {
    await signOut()
    dispatch(clearLeagueTeamInfo())
    dispatch(clearMatchupInfo())
    router.replace("/")
  }

  return (
    <View style={styles.bar}>
      {isSignedIn ? (
        <>
          <NavLink label="Create League" onPress={() => router.push("/create-league")} />
          <NavLink label="Join League" onPress={() => router.push("/join-league")} />
          <View style={styles.spacer} />
          <Text style={styles.hello} numberOfLines={1}>
            Hello {user?.primaryEmailAddress?.emailAddress}!
          </Text>
          <NavLink label="Logout" onPress={handleLogout} danger />
        </>
      ) : (
        <>
          <NavLink label="Register" onPress={() => router.push("/register")} />
          <NavLink label="Login" onPress={() => router.push("/login")} />
        </>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#ccc",
  },
  spacer: {
    flex: 1,
  },
  hello: {
    marginRight: 8,
    color: "#333",
    flexShrink: 1,
  },
})
