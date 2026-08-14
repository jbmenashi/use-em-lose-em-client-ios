import { View, Text, StyleSheet } from "react-native"
import { useRouter } from "expo-router"
import { useSelector } from "react-redux"
import ScheduleMatchup from "./ScheduleMatchup"

export default function ScheduleMatchupList({ week, schedule }) {
  const router = useRouter()
  const { leagueId } = useSelector((state) => state.league)
  const weekSchedule = schedule.filter((s) => s.week === week)

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Week {week}</Text>
      {weekSchedule.map((matchup) => (
        <ScheduleMatchup
          key={matchup._id}
          matchup={matchup}
          onPress={() => router.push(`/league/${leagueId}/matchup/${matchup._id}`)}
        />
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
  },
  heading: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 8,
  },
})
