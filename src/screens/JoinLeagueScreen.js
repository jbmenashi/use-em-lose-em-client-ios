import { useCallback, useState } from "react"
import { Text, FlatList, StyleSheet } from "react-native"
import { useFocusEffect } from "expo-router"
import { api } from "../api/client"
import JoinLeagueCard from "../components/JoinLeagueCard"
import Loading from "../components/Loading"

export default function JoinLeagueScreen() {
  const [leagues, setLeagues] = useState(null)
  const [loading, setLoading] = useState(true)

  useFocusEffect(
    useCallback(() => {
      let cancelled = false
      setLoading(true)
      api
        .get("/leagues/available")
        .then((res) => {
          if (!cancelled) setLeagues(res.data)
        })
        .catch((error) => {
          console.error("[JoinLeague] failed to load available leagues", error?.message)
          if (!cancelled) setLeagues([])
        })
        .finally(() => {
          if (!cancelled) setLoading(false)
        })
      return () => {
        cancelled = true
      }
    }, [])
  )

  if (loading || leagues === null) {
    return <Loading />
  }

  return (
    <FlatList
      data={leagues}
      keyExtractor={(item) => item._id}
      numColumns={1}
      contentContainerStyle={styles.list}
      ListHeaderComponent={<Text style={styles.title}>Join A League</Text>}
      renderItem={({ item }) => <JoinLeagueCard league={item} />}
    />
  )
}

const styles = StyleSheet.create({
  list: {
    padding: 12,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    textAlign: "center",
    marginVertical: 16,
  },
})
