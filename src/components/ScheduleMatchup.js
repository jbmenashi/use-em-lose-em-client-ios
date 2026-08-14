import { Pressable, View, Text, StyleSheet } from "react-native"
import { useSelector } from "react-redux"

export default function ScheduleMatchup({ matchup, onPress }) {
  const { teamId } = useSelector((state) => state.league)
  const { team1Id, team1Name, team1Score, team2Id, team2Name, team2Score, winner, finished } = matchup

  const isMyTeam = (id) => id === teamId
  const isWinner = (id) => finished && id === winner

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={[styles.row, isMyTeam(team1Id) && !finished && styles.myRow]}>
        <Text style={[styles.name, isWinner(team1Id) && styles.bold]}>{team1Name}</Text>
        <Text style={[styles.score, isWinner(team1Id) && styles.bold]}>{team1Score.toFixed(2)}</Text>
      </View>
      <View style={[styles.row, isMyTeam(team2Id) && !finished && styles.myRow]}>
        <Text style={[styles.name, isWinner(team2Id) && styles.bold]}>{team2Name}</Text>
        <Text style={[styles.score, isWinner(team2Id) && styles.bold]}>{team2Score.toFixed(2)}</Text>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    marginVertical: 6,
    width: "100%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  myRow: {
    backgroundColor: "#bfdbfe",
  },
  name: {
    fontSize: 16,
  },
  score: {
    fontSize: 16,
  },
  bold: {
    fontWeight: "700",
  },
})
