import { View, Text, FlatList, StyleSheet } from "react-native"
import { useRouter } from "expo-router"
import { useSelector } from "react-redux"
import NavLink from "./NavLink"
import LeagueCard from "./LeagueCard"

export default function HomeLoggedIn() {
  const router = useRouter()
  const { leagues } = useSelector((state) => state.user)

  if (leagues.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.heading}>Your Leagues Will Appear Here</Text>
        <View style={styles.actions}>
          <NavLink label="Create League" onPress={() => router.push("/create-league")} />
          <Text style={styles.or}>Or</Text>
          <NavLink label="Join League" onPress={() => router.push("/join-league")} />
        </View>
      </View>
    )
  }

  return (
    <FlatList
      data={leagues}
      keyExtractor={(item) => item.leagueId}
      contentContainerStyle={styles.list}
      ListHeaderComponent={<Text style={styles.title}>My Leagues</Text>}
      renderItem={({ item }) => <LeagueCard league={item} />}
    />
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
    fontSize: 24,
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
  list: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 12,
    textAlign: "center",
  },
})
