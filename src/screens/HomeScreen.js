import { View, StyleSheet } from "react-native"
import { useCallback } from "react"
import { useFocusEffect } from "expo-router"
import { useUser } from "@clerk/clerk-expo"
import { useDispatch } from "react-redux"
import TopNavActions from "../components/TopNavActions"
import HomeLoggedIn from "../components/HomeLoggedIn"
import HomeLoggedOut from "../components/HomeLoggedOut"
import { getLeagues } from "../store/slices/userSlice"

export default function HomeScreen() {
  const { isSignedIn } = useUser()
  const dispatch = useDispatch()

  // Refetch "My Leagues" every time the user returns to Home, mirroring
  // the web app's route loader firing on every navigation to "/".
  useFocusEffect(
    useCallback(() => {
      if (isSignedIn) {
        dispatch(getLeagues())
      }
    }, [isSignedIn, dispatch])
  )

  return (
    <View style={styles.container}>
      <TopNavActions />
      {isSignedIn ? <HomeLoggedIn /> : <HomeLoggedOut />}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
})
