import { useCallback, useState } from "react"
import { View, Text, StyleSheet } from "react-native"
import { useFocusEffect } from "expo-router"
import { useDispatch, useSelector } from "react-redux"
import { api } from "../api/client"
import { filterByTeam, clearTeamFilter, changePage, lineupLoadingFalse } from "../store/slices/lineupSlice"
import LeagueNavActions from "../components/LeagueNavActions"
import UnavailableBlock from "../components/UnavailableBlock"
import FormSelect from "../components/FormSelect"
import PlayersTable from "../components/PlayersTable"
import Loading from "../components/Loading"

export default function PlayerSearchScreen() {
  const dispatch = useDispatch()
  const { teamId } = useSelector((state) => state.league)
  const { position, teamFilter, page } = useSelector((state) => state.lineup)

  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useFocusEffect(
    useCallback(() => {
      let cancelled = false
      setLoading(true)
      let url = `/players/nfl/${teamId}?position=${position}&page=${page}`
      if (teamFilter !== "") {
        url += `&teamFilter=${teamFilter}`
      }
      Promise.all([api.get(url), api.get(`/contestants/${teamId}`), api.get("/teams/nfl")])
        .then(([playersRes, contestantRes, teamsRes]) => {
          if (cancelled) return
          setData({ players: playersRes.data, contestant: contestantRes.data, teams: teamsRes.data })
        })
        .catch((error) => {
          console.error("[PlayerSearch] failed to load player search data", error?.message)
        })
        .finally(() => {
          if (!cancelled) {
            setLoading(false)
            dispatch(lineupLoadingFalse())
          }
        })
      return () => {
        cancelled = true
      }
    }, [teamId, position, teamFilter, page, dispatch])
  )

  if (loading || !data) {
    return <Loading />
  }

  const teamsAbbv = data.teams.map((team) => team.abbreviation).sort()
  const teamFilterOptions = ["No Filter", ...teamsAbbv]

  const handleTeamFilterSelect = (val) => {
    if (val !== "No Filter") {
      dispatch(filterByTeam({ teamFilter: val }))
    } else {
      dispatch(clearTeamFilter())
    }
  }

  const handlePageSelect = (val) => {
    dispatch(changePage({ page: val }))
  }

  return (
    <View style={styles.flex}>
      <LeagueNavActions />
      <View style={styles.header}>
        <Text style={styles.title}>Player Search: {position}</Text>
        <UnavailableBlock contestant={data.contestant} />
      </View>
      <View style={styles.filters}>
        <View style={styles.filterItem}>
          <FormSelect
            label="Filter By Team"
            value={teamFilter === "" ? "No Filter" : teamFilter}
            onValueChange={handleTeamFilterSelect}
            list={teamFilterOptions}
          />
        </View>
        <View style={styles.filterItem}>
          <FormSelect label="Page" value={page} onValueChange={handlePageSelect} list={[1, 2, 3, 4, 5]} />
        </View>
      </View>
      <PlayersTable players={data.players} />
    </View>
  )
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  header: {
    padding: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 12,
  },
  filters: {
    flexDirection: "row",
    paddingHorizontal: 12,
    gap: 12,
  },
  filterItem: {
    flex: 1,
  },
})
