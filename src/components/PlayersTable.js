import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native"
import { useRouter } from "expo-router"
import { useDispatch, useSelector } from "react-redux"
import { api } from "../api/client"
import { clearTeamFilter, changePage } from "../store/slices/lineupSlice"

export default function PlayersTable({ players }) {
  const router = useRouter()
  const dispatch = useDispatch()
  const { lineup, selectionIndex, position } = useSelector((state) => state.lineup)
  const { leagueId, teamId } = useSelector((state) => state.league)
  const { viewingWeek } = useSelector((state) => state.week)

  const handleAddPlayer = async (player) => {
    const selection = {
      position,
      locked: false,
      index: selectionIndex,
      playerId: player.playerId,
      playerName: player.playerName,
      teamId: player.teamId,
      teamAbbreviation: player.teamAbbreviation,
      opponent: player.projection?.opponent,
      gameTime: player.projection?.gameTime,
      location: player.projection?.location,
    }
    try {
      const res = await api.put(`/lineups/${lineup._id}`, selection)
      if (res.status === 200) {
        dispatch(clearTeamFilter())
        dispatch(changePage({ page: 1 }))
        router.replace(`/league/${leagueId}/team/${teamId}`)
      }
    } catch (error) {
      console.error("[PlayersTable] failed to add player", error?.message)
    }
  }

  return (
    <ScrollView horizontal style={styles.wrap}>
      <View>
        <View style={[styles.row, styles.headerRow]}>
          <Cell style={styles.playerCol} text="Player" header />
          <Cell style={styles.col} text="Team" header />
          <Cell style={styles.col} text="Pos" header />
          <Cell style={styles.addCol} text="" header />
          <Cell style={styles.col} text="Status" header />
          <Cell style={styles.oppCol} text="Opponent" header />
          <Cell style={styles.col} text="Game Time" header />
          <Cell style={styles.col} text="Proj Pts" header />
          <Cell style={styles.col} text="Games" header />
          <Cell style={styles.col} text="PPG" header />
        </View>
        {players.map((player) => {
          const ppg = player.seasonStats?.stats?.games
            ? Math.round((player.seasonStats.stats.yahooPts / player.seasonStats.stats.games) * 100) / 100
            : 0
          const opponentText = player.projection?.location
            ? player.projection.location === "Away"
              ? `@ ${player.projection.opponent}`
              : `vs ${player.projection.opponent}`
            : "No Opponent"
          return (
            <View key={player._id} style={styles.row}>
              <Cell style={styles.playerCol} text={player.playerName} bold />
              <Cell style={styles.col} text={player.teamAbbreviation} />
              <Cell style={styles.col} text={player.position} />
              <View style={[styles.cell, styles.addCol]}>
                <Pressable style={styles.addButton} onPress={() => handleAddPlayer(player)}>
                  <Text style={styles.addButtonText}>Add</Text>
                </Pressable>
              </View>
              <Cell style={styles.col} text={player.status || ""} />
              <Cell style={styles.oppCol} text={opponentText} />
              <Cell style={styles.col} text={player.projection?.gameTime || ""} />
              <Cell
                style={styles.col}
                text={String(
                  player.projection?.stats?.score ? Math.round(player.projection.stats.score * 100) / 100 : 0
                )}
              />
              <Cell style={styles.col} text={String(player.seasonStats?.stats?.games ?? 0)} />
              <Cell style={styles.col} text={String(ppg)} />
            </View>
          )
        })}
      </View>
    </ScrollView>
  )
}

function Cell({ style, text, header, bold }) {
  return (
    <View style={[styles.cell, style]}>
      <Text style={[header && styles.headerText, bold && styles.bold]}>{text}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: {
    width: "100%",
  },
  row: {
    flexDirection: "row",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#94a3b8",
  },
  headerRow: {
    borderBottomWidth: 1,
  },
  cell: {
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: "#94a3b8",
    justifyContent: "center",
  },
  playerCol: {
    width: 160,
  },
  oppCol: {
    width: 110,
  },
  addCol: {
    width: 70,
  },
  col: {
    width: 80,
  },
  headerText: {
    fontWeight: "700",
  },
  bold: {
    fontWeight: "700",
  },
  addButton: {
    backgroundColor: "#0a7ea4",
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: 8,
    alignSelf: "flex-start",
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
  },
})
