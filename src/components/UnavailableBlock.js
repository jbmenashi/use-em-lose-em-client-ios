import { View, Text, ScrollView, StyleSheet } from "react-native"

export default function UnavailableBlock({ contestant }) {
  let players = ""
  for (const player of contestant.unavailablePlayers) {
    players += player.playerName + ", "
  }

  let teams = ""
  for (const team of contestant.unavailableTeams) {
    teams += team.teamAbbreviation + ", "
  }

  const sortedTeamCount = Object.entries(contestant.teamCount).sort((a, b) => b[1] - a[1])
  let teamCount = ""
  for (const [key, value] of sortedTeamCount) {
    teamCount += `${key}: ${value}, `
  }

  return (
    <ScrollView style={styles.container}>
      <Text>
        <Text style={styles.bold}>Current Team Count:</Text> {teamCount}
      </Text>
      <Text>
        <Text style={styles.bold}>Unavailable Teams:</Text> {teams}
      </Text>
      <Text>
        <Text style={styles.bold}>Unavailable Players:</Text> {players}
      </Text>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    maxHeight: 120,
    backgroundColor: "#fde68a",
    borderRadius: 8,
    padding: 10,
    width: "100%",
  },
  bold: {
    fontWeight: "700",
  },
})
