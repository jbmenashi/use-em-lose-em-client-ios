import { Pressable, View, Text, StyleSheet } from "react-native"
import { useRouter } from "expo-router"
import { useDispatch } from "react-redux"
import { getLeagueTeamInfo } from "../store/slices/leagueSlice"
import { getWeeks } from "../store/slices/weekSlice"

export default function LeagueCard({ league }) {
  const router = useRouter()
  const dispatch = useDispatch()
  const { leagueId, leagueName, sport, style, teamName, contestantId } = league

  const handlePress = () => {
    dispatch(getLeagueTeamInfo({ leagueId, leagueName, contestantId, teamName }))
    dispatch(getWeeks())
    router.push(`/league/${leagueId}`)
  }

  return (
    <Pressable onPress={handlePress} style={styles.card}>
      <Text style={styles.title}>{leagueName}</Text>
      <Text>Sport: {sport}</Text>
      <Text>Style: {style}</Text>
      <Text>Team: {teamName ? teamName : "Create your team"}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#eef6f9",
    borderRadius: 10,
    padding: 16,
    marginVertical: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
  },
})
