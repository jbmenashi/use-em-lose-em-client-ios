import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native"
import { useRouter } from "expo-router"
import { useDispatch, useSelector } from "react-redux"
import { getLineup, lineupLoadingTrue } from "../store/slices/lineupSlice"

const STAT_LABELS = {
  passYds: "PassY",
  passTds: "PassTD",
  ints: "PassInt",
  rushYds: "RushY",
  receptions: "Rec",
  recYds: "RecY",
  fumbles: "Fum",
  tds: "TD",
  twoPtConv: "2PT",
  defPtsAllowed: "PtsA",
  defSacks: "Sack",
  defInts: "Int",
  defFumbleRec: "FumRec",
  defBlkKicks: "Blk",
  defSafeties: "Saf",
  defTdsScored: "DefTD",
}

export default function LineupTable({ lineup, selections, statistics }) {
  const router = useRouter()
  const dispatch = useDispatch()
  const { leagueId, teamId } = useSelector((state) => state.league)

  const statKeys = Object.keys(statistics).filter((key) => STAT_LABELS[key])

  const handleStartSelection = (selectionIndex, position) => {
    dispatch(getLineup({ lineup, selectionIndex, position }))
    dispatch(lineupLoadingTrue())
    router.push(`/league/${leagueId}/team/${teamId}/player-search`)
  }

  return (
    <ScrollView horizontal style={styles.wrap}>
      <View>
        <View style={[styles.row, styles.headerRow]}>
          <Cell style={styles.posCol} text="Pos" header />
          <Cell style={styles.playerCol} text="Player" header />
          <Cell style={styles.col} text="Team" header />
          <Cell style={styles.col} text="Opp" header />
          <Cell style={styles.col} text="When" header />
          <Cell style={styles.col} text="Score" header />
          {statKeys.map((key) => (
            <Cell key={key} style={styles.statCol} text={STAT_LABELS[key]} header />
          ))}
        </View>
        {selections.map((sel) => (
          <View key={sel.index} style={styles.row}>
            <Cell style={styles.posCol} text={sel.position.toUpperCase()} bold />
            <View style={[styles.cell, styles.playerCol]}>
              {sel.playerName ? (
                <View style={styles.playerCellRow}>
                  <Text style={styles.bold}>{sel.playerName}</Text>
                  {!sel.locked && (
                    <Pressable
                      style={styles.changeButton}
                      onPress={() => handleStartSelection(sel.index, sel.position.toUpperCase())}
                    >
                      <Text style={styles.changeButtonText}>Change</Text>
                    </Pressable>
                  )}
                </View>
              ) : (
                <Pressable onPress={() => handleStartSelection(sel.index, sel.position.toUpperCase())}>
                  <Text style={styles.link}>Select Player</Text>
                </Pressable>
              )}
            </View>
            <Cell style={styles.col} text={sel.teamAbbreviation || ""} />
            <Cell
              style={styles.col}
              text={sel.location ? (sel.location === "Away" ? `@ ${sel.opponent}` : `vs ${sel.opponent}`) : sel.opponent || ""}
            />
            <Cell style={styles.col} text={sel.gameTime || ""} />
            <Cell style={styles.col} text={sel.totalPoints ? sel.totalPoints.toFixed(2) : "0"} />
            {statKeys.map((key) => (
              <Cell key={key} style={styles.statCol} text={String(sel.fantasyStats ? sel.fantasyStats[key] ?? 0 : 0)} />
            ))}
          </View>
        ))}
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
  posCol: {
    width: 60,
  },
  playerCol: {
    width: 180,
  },
  col: {
    width: 70,
  },
  statCol: {
    width: 60,
  },
  headerText: {
    fontWeight: "700",
  },
  bold: {
    fontWeight: "700",
  },
  link: {
    color: "#0a7ea4",
    textDecorationLine: "underline",
  },
  playerCellRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
  },
  changeButton: {
    backgroundColor: "#0a7ea4",
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 6,
  },
  changeButtonText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "700",
  },
})
