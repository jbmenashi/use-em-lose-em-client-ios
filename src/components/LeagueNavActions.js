import { View, Text, StyleSheet } from "react-native"
import { useRouter } from "expo-router"
import { useAuth, useUser } from "@clerk/clerk-expo"
import { useDispatch, useSelector } from "react-redux"
import NavLink from "./NavLink"
import { changeViewingWeek } from "../store/slices/weekSlice"
import { clearLeagueTeamInfo } from "../store/slices/leagueSlice"
import { clearMatchupInfo } from "../store/slices/matchupSlice"

// Stands in for the web app's <LeagueNavbar> - shown on League Home / Team
// Home / Player Search / Matchup, the routes that used to share the
// <League> layout.
export default function LeagueNavActions() {
  const router = useRouter()
  const { signOut } = useAuth()
  const { user } = useUser()
  const dispatch = useDispatch()
  const { leagueId, teamId } = useSelector((state) => state.league)
  const { matchupIdUser } = useSelector((state) => state.matchup)
  const { nflWeek } = useSelector((state) => state.week)

  const handleLogout = async () => {
    await signOut()
    dispatch(clearLeagueTeamInfo())
    dispatch(clearMatchupInfo())
    router.replace("/")
  }

  const handleSetLineup = () => {
    // Same as web: jumping to "Set Lineup" always resets to the live week.
    dispatch(changeViewingWeek({ newWeek: nflWeek }))
    router.push(`/league/${leagueId}/team/${teamId}`)
  }

  return (
    <View style={styles.bar}>
      <NavLink label="League Home" onPress={() => router.push(`/league/${leagueId}`)} />
      <NavLink label="Set Lineup" onPress={handleSetLineup} />
      {matchupIdUser ? (
        <NavLink
          label="My Matchup"
          onPress={() => router.push(`/league/${leagueId}/matchup/${matchupIdUser}`)}
        />
      ) : null}
      <View style={styles.spacer} />
      <Text style={styles.hello} numberOfLines={1}>
        Hello {user?.primaryEmailAddress?.emailAddress}!
      </Text>
      <NavLink label="Logout" onPress={handleLogout} danger />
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
