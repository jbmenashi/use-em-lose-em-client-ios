import { useState } from "react"
import { View, Text, Pressable, Modal, ActivityIndicator, StyleSheet } from "react-native"
import { useRouter } from "expo-router"
import { useDispatch } from "react-redux"
import Toast from "react-native-toast-message"
import { api } from "../api/client"
import { getLeagueTeamInfo } from "../store/slices/leagueSlice"
import FormInput from "./FormInput"

export default function JoinLeagueCard({ league }) {
  const { leagueName, sport, style } = league
  const leagueId = league._id
  const router = useRouter()
  const dispatch = useDispatch()

  const [modalVisible, setModalVisible] = useState(false)
  const [teamName, setTeamName] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleJoin = async () => {
    setIsSubmitting(true)
    try {
      const res = await api.post(`/contestants/${leagueId}?teamName=${encodeURIComponent(teamName)}`, null)
      if (res.status === 201) {
        const contestantId = res.data.contestant._id
        dispatch(getLeagueTeamInfo({ leagueId, leagueName, contestantId, teamName }))
        if (res.data.leagueFull && style === "Head to Head") {
          try {
            await api.post(`/leagues/${leagueId}/schedule`)
          } catch (scheduleError) {
            console.error("[JoinLeagueCard] failed to generate schedule", scheduleError?.message)
          }
        }
        setModalVisible(false)
        router.push(`/league/${leagueId}`)
      }
    } catch (error) {
      Toast.show({ type: "error", text1: "You must be logged in to join a league" })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{leagueName}</Text>
      <Text>Sport: {sport}</Text>
      <Text>Style: {style}</Text>
      <Pressable style={styles.button} onPress={() => setModalVisible(true)}>
        <Text style={styles.buttonText}>Join League</Text>
      </Pressable>

      <Modal visible={modalVisible} animationType="slide" transparent onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalBox}>
            <Pressable style={styles.closeButton} onPress={() => setModalVisible(false)}>
              <Text>✕</Text>
            </Pressable>
            <Text style={styles.modalTitle}>Join {leagueName}</Text>
            <FormInput label="team name" value={teamName} onChangeText={setTeamName} />
            <Pressable style={styles.button} onPress={handleJoin} disabled={isSubmitting}>
              {isSubmitting ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Join!</Text>}
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f2eefc",
    borderRadius: 10,
    padding: 16,
    margin: 8,
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
  },
  button: {
    backgroundColor: "#0a7ea4",
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 24,
  },
  modalBox: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
  },
  closeButton: {
    position: "absolute",
    right: 12,
    top: 12,
    padding: 6,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },
})
