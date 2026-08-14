import { useCallback, useState } from "react"
import { View, Text, ScrollView, StyleSheet } from "react-native"
import { useFocusEffect } from "expo-router"
import { useSelector, useDispatch } from "react-redux"
import { api } from "../api/client"
import { getMatchupIdUser } from "../store/slices/matchupSlice"
import LeagueNavActions from "../components/LeagueNavActions"
import Standings from "../components/Standings"
import LeagueRules from "../components/LeagueRules"
import Schedule from "../components/Schedule"
import Loading from "../components/Loading"

export default function LeagueHomeScreen() {
  const dispatch = useDispatch()
  const { leagueId, teamId, leagueName } = useSelector((state) => state.league)
  const { viewingWeek } = useSelector((state) => state.week)

  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useFocusEffect(
    useCallback(() => {
      let cancelled = false
      setLoading(true)
      Promise.all([
        api.get(`/leagues/${leagueId}/schedule`),
        api.get(`/contestants/league/${leagueId}`),
        api.get(`/leagues/${leagueId}`),
      ])
        .then(([scheduleRes, contestantsRes, leagueRes]) => {
          if (cancelled) return
          const schedule = Array.isArray(scheduleRes.data) ? scheduleRes.data : null
          const matchup =
            schedule?.find((e) => e.week === viewingWeek && (e.team1Id === teamId || e.team2Id === teamId)) || {}
          dispatch(getMatchupIdUser({ matchupIdUser: matchup._id || null }))
          setData({ schedule, standings: contestantsRes.data, league: leagueRes.data })
        })
        .catch((error) => {
          console.error("[LeagueHome] failed to load league data", error?.message)
        })
        .finally(() => {
          if (!cancelled) setLoading(false)
        })
      return () => {
        cancelled = true
      }
    }, [leagueId, teamId, viewingWeek, dispatch])
  )

  if (loading || !data) {
    return <Loading />
  }

  const { league, standings, schedule } = data

  if (league && league.full === false) {
    return (
      <View style={styles.flex}>
        <LeagueNavActions />
        <View style={styles.notFullContainer}>
          <Text style={styles.title}>{leagueName}</Text>
          <Text style={styles.subtitle}>This league isn't full yet.</Text>
          {league.size ? (
            <Text style={styles.info}>
              {standings.length} of {league.size} teams have joined
            </Text>
          ) : null}
          <Text style={styles.sectionHeading}>Teams In League</Text>
          {standings.length ? (
            standings.map((c) => (
              <View key={c._id} style={styles.teamPill}>
                <Text>{c.teamName || "Team Not Yet Named"}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.italic}>No teams have joined yet</Text>
          )}
        </View>
      </View>
    )
  }

  return (
    <View style={styles.flex}>
      <LeagueNavActions />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>{leagueName}</Text>
        <View style={styles.section}>
          <Standings standings={standings} />
        </View>
        <View style={styles.section}>
          <LeagueRules league={league} />
        </View>
        <View style={styles.section}>
          {schedule ? (
            <Schedule league={league} schedule={schedule} />
          ) : (
            <Text style={styles.subtitle}>Schedule Will Become Available Once League Is Full</Text>
          )}
        </View>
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
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 16,
  },
  section: {
    marginBottom: 16,
  },
  notFullContainer: {
    padding: 20,
    alignItems: "center",
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 8,
  },
  info: {
    fontSize: 16,
    marginBottom: 16,
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  teamPill: {
    backgroundColor: "#dbeafe",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginBottom: 8,
    width: "100%",
    maxWidth: 320,
  },
  italic: {
    fontStyle: "italic",
  },
})
