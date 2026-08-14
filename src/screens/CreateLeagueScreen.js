import { useState } from "react"
import { View, Text, ScrollView, Pressable, ActivityIndicator, StyleSheet } from "react-native"
import { useRouter } from "expo-router"
import Toast from "react-native-toast-message"
import { api } from "../api/client"
import FormInput from "../components/FormInput"
import FormSelect from "../components/FormSelect"
import FormRange from "../components/FormRange"

const sports = ["NFL", "MLB"]
const styleOptions = ["Head to Head", "Rotisserie"]
const playoffFormats = [
  { label: "1 week, 2 teams", playoffWeeks: 1, playoffTeams: 2 },
  { label: "2 weeks, 4 teams", playoffWeeks: 2, playoffTeams: 4 },
  { label: "3 weeks, 6 teams", playoffWeeks: 3, playoffTeams: 6 },
  { label: "3 weeks, 8 teams", playoffWeeks: 3, playoffTeams: 8 },
]

export default function CreateLeagueScreen() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [leagueName, setLeagueName] = useState("")
  const [teamName, setTeamName] = useState("")
  const [sport, setSport] = useState(sports[0])
  const [style, setStyle] = useState(styleOptions[0])
  const [numTeams, setNumTeams] = useState(12)
  const [regularSeasonWeeks, setRegularSeasonWeeks] = useState(14)
  const [playoffFormat, setPlayoffFormat] = useState(playoffFormats[0].label)
  const [numPlayersFranchise, setNumPlayersFranchise] = useState(5)

  const [qb, setQb] = useState(1)
  const [rb, setRb] = useState(2)
  const [wr, setWr] = useState(2)
  const [te, setTe] = useState(1)
  const [flex, setFlex] = useState(1)
  const [def, setDef] = useState(1)

  const [c, setC] = useState(1)
  const [ifield, setIfield] = useState(2)
  const [of, setOf] = useState(2)
  const [ut, setUt] = useState(1)

  const handleSubmit = async () => {
    const isHeadToHead = style === "Head to Head"
    const format = playoffFormats.find((f) => f.label === playoffFormat)
    const playoffWeeks = isHeadToHead ? (format?.playoffWeeks ?? 0) : 0

    if (regularSeasonWeeks + playoffWeeks > 18) {
      Toast.show({ type: "error", text1: "Regular season weeks plus playoff weeks can't be more than 18" })
      return
    }

    // MLB roster fields (c/if/of/ut) are collected but not sent, matching
    // the web app's CreateLeague action - only NFL positions are submitted.
    const transformedData = {
      leagueName,
      teamName,
      sport,
      season: 2024,
      style,
      size: String(numTeams),
      playoffTeams: isHeadToHead ? (format?.playoffTeams ?? 0) : 0,
      regularSeasonWeeks,
      playoffWeeks,
      teamCount: String(numPlayersFranchise),
      roster: {
        rosterSize: 8,
        positions: { QB: qb, RB: rb, WR: wr, TE: te, FLEX: flex, DEF: def },
      },
      scoring: {
        statistics: {
          passYds: 0.04,
          passTds: 4,
          ints: -1,
          rushYds: 0.1,
          receptions: 0.5,
          recYds: 0.1,
          tds: 6,
          fumbles: -2,
          twoPtConv: 2,
          defSacks: 1,
          defFumbleRec: 2,
          defInts: 2,
          defBlkKicks: 2,
          defSafeties: 3,
          defTdsScored: 6,
          defPtsAllowed: 0,
        },
      },
      scheduled: false,
      active: false,
      full: false,
    }

    setIsSubmitting(true)
    try {
      const res = await api.post("/leagues", transformedData)
      if (res.status === 201) {
        Toast.show({ type: "success", text1: "New League Created" })
        if (res.data.leagueFull && res.data.league.style === "Head to Head") {
          try {
            await api.post(`/leagues/${res.data.league._id}/schedule`)
          } catch (scheduleError) {
            console.error("[CreateLeague] failed to generate schedule", scheduleError?.message)
          }
        }
      }
      router.replace("/")
    } catch (error) {
      Toast.show({ type: "error", text1: "You must be logged in to create a league" })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Create League</Text>

      <FormInput label="league name" value={leagueName} onChangeText={setLeagueName} />
      <FormSelect label="select sport" value={sport} onValueChange={setSport} list={sports} />
      <FormSelect label="select style" value={style} onValueChange={setStyle} list={styleOptions} />
      <FormRange
        label="select number of teams"
        value={numTeams}
        onValueChange={setNumTeams}
        min={2}
        max={20}
        step={2}
      />
      <FormRange
        label="select number of regular season weeks"
        value={regularSeasonWeeks}
        onValueChange={setRegularSeasonWeeks}
        min={1}
        max={20}
        step={1}
      />
      {style === "Head to Head" && (
        <FormSelect
          label="select playoff format"
          value={playoffFormat}
          onValueChange={setPlayoffFormat}
          list={playoffFormats.map((f) => f.label)}
        />
      )}
      <FormRange
        label="max players usable per franchise"
        value={numPlayersFranchise}
        onValueChange={setNumPlayersFranchise}
        min={4}
        max={10}
        step={1}
      />

      <Text style={styles.sectionHeading}>Positions</Text>
      {sport === "NFL" ? (
        <>
          <FormSelect label="QB" value={qb} onValueChange={setQb} />
          <FormSelect label="RB" value={rb} onValueChange={setRb} />
          <FormSelect label="WR" value={wr} onValueChange={setWr} />
          <FormSelect label="TE" value={te} onValueChange={setTe} />
          <FormSelect label="FLEX" value={flex} onValueChange={setFlex} />
          <FormSelect label="DEF" value={def} onValueChange={setDef} />
        </>
      ) : (
        <>
          <FormSelect label="C" value={c} onValueChange={setC} />
          <FormSelect label="IF" value={ifield} onValueChange={setIfield} />
          <FormSelect label="OF" value={of} onValueChange={setOf} />
          <FormSelect label="UT" value={ut} onValueChange={setUt} />
        </>
      )}

      <Text style={styles.sectionHeading}>Scoring</Text>
      {sport === "NFL" ? (
        <>
          <FormSelect label="Pass Yds" value={0.04} list={[0.04]} disabled />
          <FormSelect label="Pass TDs" value={4} list={[4]} disabled />
          <FormSelect label="Ints" value={-1} list={[-1]} disabled />
          <FormSelect label="Rush Yds" value={0.1} list={[0.1]} disabled />
          <FormSelect label="Rec" value={0.5} list={[0.5]} disabled />
          <FormSelect label="Rec Yds" value={0.1} list={[0.1]} disabled />
          <FormSelect label="TDs" value={6} list={[6]} disabled />
          <FormSelect label="Fumbles" value={-2} list={[-2]} disabled />
          <FormSelect label="2pt Conv" value={2} list={[2]} disabled />
        </>
      ) : (
        <>
          <FormSelect label="Hits" value={1} list={[1]} disabled />
          <FormSelect label="Home Runs" value={1} list={[1]} disabled />
          <FormSelect label="RBIs" value={1} list={[1]} disabled />
        </>
      )}

      <FormInput label="team name" value={teamName} onChangeText={setTeamName} />

      <Pressable style={styles.button} onPress={handleSubmit} disabled={isSubmitting}>
        {isSubmitting ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Create!</Text>}
      </Pressable>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 8,
    marginBottom: 8,
  },
  button: {
    backgroundColor: "#0a7ea4",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 16,
    marginBottom: 40,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
})
