import { useCallback, useState } from "react"
import { View, Text, ScrollView, StyleSheet } from "react-native"
import { useFocusEffect, useLocalSearchParams } from "expo-router"
import { useSelector } from "react-redux"
import { api } from "../api/client"
import LeagueNavActions from "../components/LeagueNavActions"
import Loading from "../components/Loading"

function TeamLineupTable({ teamName, teamScore, lineup, isMyTeam }) {
  return (
    <View style={styles.teamPanel}>
      <Text style={styles.teamName}>{teamName}</Text>
      <Text style={styles.teamScore}>{teamScore.toFixed(2)}</Text>
      <View style={styles.table}>
        <View style={[styles.row, styles.headerRow]}>
          <Cell style={styles.posCol} text="Pos" header />
          <Cell style={styles.playerCol} text="Player" header />
          <Cell style={styles.col} text="Team" header />
          <Cell style={styles.gameCol} text="Game" header />
          <Cell style={styles.col} text="Score" header />
        </View>
        {lineup.selections.map((sel) => {
          const canSee = sel.playerId !== null && (isMyTeam || sel.locked === true)
          if (canSee) {
            return (
              <View key={sel.index} style={styles.row}>
                <Cell style={styles.posCol} text={sel.position.toUpperCase()} bold />
                <Cell style={styles.playerCol} text={sel.playerName} bold />
                <Cell style={styles.col} text={sel.teamAbbreviation} />
                <View style={[styles.cell, styles.gameCol]}>
                  <Text style={styles.small}>
                    {sel.location ? (sel.location === "Away" ? `@ ${sel.opponent}` : `vs ${sel.opponent}`) : sel.opponent}
                  </Text>
                  <Text style={styles.small}>{sel.gameTime}</Text>
                </View>
                <Cell style={styles.col} text={sel.totalPoints ? sel.totalPoints.toFixed(2) : "0"} bold />
              </View>
            )
          }
          return (
            <View key={sel.index} style={styles.row}>
              <Cell style={styles.posCol} text={sel.position.toUpperCase()} bold />
              <View style={[styles.cell, styles.hiddenCell]}>
                <Text style={styles.italic}>
                  {isMyTeam ? "Select on 'Set Lineup' Page" : "Selection Hidden"}
                </Text>
              </View>
            </View>
          )
        })}
      </View>
    </View>
  )
}

function Cell({ style, text, header, bold }) {
  return (
    <View style={[styles.cell, style]}>
      <Text style={[header && styles.headerText, bold && styles.bold]}>{text}</Text>
    </View>
  )
}

export default function MatchupScreen() {
  const { matchupId } = useLocalSearchParams()
  const { leagueName, teamId } = useSelector((state) => state.league)

  const [matchup, setMatchup] = useState(null)
  const [loading, setLoading] = useState(true)

  useFocusEffect(
    useCallback(() => {
      let cancelled = false
      setLoading(true)
      api
        .get(`/matchups/${matchupId}`)
        .then((res) => {
          if (!cancelled) setMatchup(res.data)
        })
        .catch((error) => {
          if (error?.response?.status === 404) {
            if (!cancelled) setMatchup(null)
            return
          }
          console.error("[Matchup] failed to load matchup data", error?.message)
        })
        .finally(() => {
          if (!cancelled) setLoading(false)
        })
      return () => {
        cancelled = true
      }
    }, [matchupId])
  )

  if (loading) {
    return <Loading />
  }

  if (!matchup) {
    return (
      <View style={styles.flex}>
        <LeagueNavActions />
        <View style={styles.centered}>
          <Text style={styles.subtitle}>Matchup Will Become Available Once League Is Full</Text>
        </View>
      </View>
    )
  }

  return (
    <View style={styles.flex}>
      <LeagueNavActions />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>
          {leagueName} - Week {matchup.week} {matchup.seasonType === "REG" ? "(Regular Season)" : "(Playoffs)"}
        </Text>
        <TeamLineupTable
          teamName={matchup.team1Name}
          teamScore={matchup.team1Score}
          lineup={matchup.team1Lineup}
          isMyTeam={teamId === matchup.team1Lineup.contestantId}
        />
        <TeamLineupTable
          teamName={matchup.team2Name}
          teamScore={matchup.team2Score}
          lineup={matchup.team2Lineup}
          isMyTeam={teamId === matchup.team2Lineup.contestantId}
        />
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    padding: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 16,
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  teamPanel: {
    backgroundColor: "#bae6fd",
    borderRadius: 10,
    padding: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  teamName: {
    fontSize: 20,
    fontWeight: "700",
  },
  teamScore: {
    fontSize: 36,
    fontWeight: "800",
    marginVertical: 8,
  },
  table: {
    width: "100%",
  },
  row: {
    flexDirection: "row",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#0369a1",
  },
  headerRow: {
    borderBottomWidth: 1,
  },
  cell: {
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: "#0369a1",
    justifyContent: "center",
  },
  posCol: {
    width: 50,
  },
  playerCol: {
    flex: 2,
    minWidth: 110,
  },
  gameCol: {
    flex: 1.5,
    minWidth: 90,
  },
  col: {
    flex: 1,
    minWidth: 60,
  },
  hiddenCell: {
    flex: 4,
  },
  headerText: {
    fontWeight: "700",
  },
  bold: {
    fontWeight: "700",
  },
  italic: {
    fontStyle: "italic",
  },
  small: {
    fontSize: 12,
  },
})
