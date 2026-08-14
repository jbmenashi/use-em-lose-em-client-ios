import { useCallback, useState } from "react"
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native"
import { useFocusEffect } from "expo-router"
import { useDispatch, useSelector } from "react-redux"
import { api } from "../api/client"
import { changeViewingWeek } from "../store/slices/weekSlice"
import { changePage as changeLineupPage } from "../store/slices/lineupSlice"
import LeagueNavActions from "../components/LeagueNavActions"
import UnavailableBlock from "../components/UnavailableBlock"
import LineupTable from "../components/LineupTable"
import Loading from "../components/Loading"

export default function TeamHomeScreen() {
  const dispatch = useDispatch()
  const { leagueId, teamId } = useSelector((state) => state.league)
  const { viewingWeek } = useSelector((state) => state.week)
  const { lineupLoading } = useSelector((state) => state.lineup)

  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useFocusEffect(
    useCallback(() => {
      let cancelled = false
      setLoading(true)
      Promise.all([api.get(`/contestants/${teamId}`), api.get(`/leagues/${leagueId}`)])
        .then(([contestantRes, leagueRes]) => ({
          contestant: contestantRes.data,
          league: leagueRes.data,
        }))
        .then(async ({ contestant, league }) => {
          let lineup = null
          try {
            const lineupRes = await api.get(`/lineups/contestant/${teamId}?week=${viewingWeek}`)
            lineup = lineupRes.data
          } catch (lineupError) {
            if (lineupError?.response?.status !== 404) throw lineupError
          }
          if (cancelled) return
          dispatch(changeLineupPage({ page: 1 }))
          setData({ contestant, lineup, league })
        })
        .catch((error) => {
          console.error("[TeamHome] failed to load team data", error?.message)
        })
        .finally(() => {
          if (!cancelled) setLoading(false)
        })
      return () => {
        cancelled = true
      }
    }, [leagueId, teamId, viewingWeek, dispatch])
  )

  const handleWeekBack = () => {
    dispatch(changeViewingWeek({ newWeek: viewingWeek - 1 }))
  }

  const handleWeekForward = () => {
    dispatch(changeViewingWeek({ newWeek: viewingWeek + 1 }))
  }

  if (loading || lineupLoading || !data) {
    return <Loading />
  }

  const { contestant, lineup, league } = data

  if (!lineup) {
    return (
      <View style={styles.flex}>
        <LeagueNavActions />
        <View style={styles.centered}>
          <Text style={styles.subtitle}>Lineup Will Become Available Once League Is Full</Text>
        </View>
      </View>
    )
  }

  return (
    <View style={styles.flex}>
      <LeagueNavActions />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>
          {contestant.teamName} - Week {viewingWeek}
        </Text>

        <UnavailableBlock contestant={contestant} />

        <View style={styles.weekNav}>
          {viewingWeek !== 1 && (
            <Pressable style={styles.weekButton} onPress={handleWeekBack}>
              <Text style={styles.weekButtonText}>Week {viewingWeek - 1}</Text>
            </Pressable>
          )}
          {viewingWeek !== league.regularSeasonWeeks && (
            <Pressable style={styles.weekButton} onPress={handleWeekForward}>
              <Text style={styles.weekButtonText}>Week {viewingWeek + 1}</Text>
            </Pressable>
          )}
        </View>

        <LineupTable lineup={lineup} selections={lineup.selections} statistics={league.scoring.statistics} />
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
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 12,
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
  weekNav: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 12,
    gap: 12,
  },
  weekButton: {
    backgroundColor: "#0a7ea4",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  weekButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
})
