import { View, Text, StyleSheet } from "react-native"

export default function LeagueRules({ league }) {
  let rosterString = ""
  for (const [key, value] of Object.entries(league.roster.positions)) {
    rosterString += `${key.toUpperCase()}: ${value}; `
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>League Rules</Text>
      <Text style={styles.line}>
        <Text style={styles.bold}>Sport:</Text> {league.sport}
      </Text>
      <Text style={styles.line}>
        <Text style={styles.bold}>Season:</Text> {league.season}
      </Text>
      <Text style={styles.line}>
        <Text style={styles.bold}>Style:</Text> {league.style}
      </Text>
      <Text style={styles.line}>
        <Text style={styles.bold}>Schedule:</Text> Regular Season: {league.regularSeasonWeeks} weeks | Playoffs:{" "}
        {league.playoffWeeks} weeks
      </Text>
      <Text style={styles.line}>
        <Text style={styles.bold}>Playoff Teams:</Text> {league.playoffTeams}
      </Text>
      <Text style={styles.line}>
        <Text style={styles.bold}>Times Each Team Can Be Used:</Text> {league.teamCount}
      </Text>
      <Text style={styles.line}>
        <Text style={styles.bold}>Rosters:</Text> {rosterString}
      </Text>
      <Text style={styles.line}>
        <Text style={styles.bold}>Scoring:</Text> Traditional Yahoo
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#cbd5e1",
    borderRadius: 10,
    padding: 12,
  },
  heading: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 8,
  },
  line: {
    marginBottom: 4,
  },
  bold: {
    fontWeight: "700",
  },
})
