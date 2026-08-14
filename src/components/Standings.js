import { View, Text, ScrollView, StyleSheet } from "react-native"
import { useSelector } from "react-redux"

export default function Standings({ standings }) {
  const { teamId } = useSelector((state) => state.league)

  const newStandings = standings
    .map((s) => ({
      teamId: s._id,
      teamName: s.teamName,
      wins: s.standings.wins || 0,
      losses: s.standings.losses || 0,
      winPct: (s.standings.winPct || 0).toFixed(3),
      pointsFor: (s.standings.totalPointsFor || 0).toFixed(2),
      pointsAgainst: (s.standings.totalPointsAg || 0).toFixed(2),
    }))
    .sort((a, b) => {
      if (b.wins === a.wins) {
        return b.pointsFor - a.pointsFor
      }
      return b.wins - a.wins
    })

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Standings</Text>
      <ScrollView horizontal>
        <View>
          <View style={[styles.row, styles.headerRow]}>
            <Cell style={styles.rankCol} text="Rank" header />
            <Cell style={styles.teamCol} text="Team" header />
            <Cell style={styles.col} text="W" header />
            <Cell style={styles.col} text="L" header />
            <Cell style={styles.col} text="PCT" header />
            <Cell style={styles.col} text="PF" header />
            <Cell style={styles.col} text="PA" header />
          </View>
          {newStandings.map((item, index) => (
            <View key={item.teamId} style={[styles.row, item.teamId === teamId && styles.myRow]}>
              <Cell style={styles.rankCol} text={String(index + 1)} bold={item.teamId === teamId} />
              <Cell style={styles.teamCol} text={item.teamName} bold={item.teamId === teamId} />
              <Cell style={styles.col} text={String(item.wins)} bold={item.teamId === teamId} />
              <Cell style={styles.col} text={String(item.losses)} bold={item.teamId === teamId} />
              <Cell style={styles.col} text={item.winPct} bold={item.teamId === teamId} />
              <Cell style={styles.col} text={item.pointsFor} bold={item.teamId === teamId} />
              <Cell style={styles.col} text={item.pointsAgainst} bold={item.teamId === teamId} />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  )
}

function Cell({ style, text, header, bold }) {
  return (
    <View style={[styles.cell, style]}>
      <Text style={[header && styles.headerText, bold && styles.boldText]}>{text}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#dbeafe",
    borderRadius: 10,
    padding: 12,
  },
  heading: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 8,
  },
  row: {
    flexDirection: "row",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#94a3b8",
  },
  headerRow: {
    borderBottomWidth: 1,
  },
  myRow: {
    backgroundColor: "#bfdbfe",
  },
  cell: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: "#94a3b8",
    justifyContent: "center",
  },
  rankCol: {
    width: 48,
  },
  teamCol: {
    width: 140,
  },
  col: {
    width: 60,
  },
  headerText: {
    fontWeight: "700",
  },
  boldText: {
    fontWeight: "700",
  },
})
