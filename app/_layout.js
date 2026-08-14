import { useEffect, useState } from "react"
import { View, Text, Pressable, StyleSheet } from "react-native"
import { Stack, router } from "expo-router"
import { ClerkProvider, useAuth } from "@clerk/clerk-expo"
import * as SecureStore from "expo-secure-store"
import { Provider, useDispatch } from "react-redux"
import { PersistGate } from "redux-persist/integration/react"
import Toast from "react-native-toast-message"

import { store, persistor } from "../src/store/store"
import { setTokenGetter } from "../src/api/client"
import { getWeeks } from "../src/store/slices/weekSlice"
import { getLeagues } from "../src/store/slices/userSlice"
import Loading from "../src/components/Loading"

const tokenCache = {
  getToken: async (key) => {
    try {
      return await SecureStore.getItemAsync(key)
    } catch {
      return null
    }
  },
  saveToken: async (key, value) => {
    try {
      await SecureStore.setItemAsync(key, value)
    } catch {
      // ignore
    }
  },
}

// Mirrors the web app's App.jsx: waits for a real, usable Clerk token
// before letting any screen fire an authenticated request, then loads
// the app-wide week/league data once.
function AuthGate({ children }) {
  const { isLoaded, isSignedIn, getToken } = useAuth()
  const dispatch = useDispatch()
  const [authReady, setAuthReady] = useState(false)

  useEffect(() => {
    setTokenGetter(getToken)
  }, [getToken])

  useEffect(() => {
    if (!isLoaded) return
    let cancelled = false
    const waitForAuthReady = async () => {
      if (isSignedIn) {
        for (let attempt = 0; attempt < 10; attempt++) {
          const token = await getToken()
          if (token) break
          await new Promise((resolve) => setTimeout(resolve, 200))
        }
      }
      if (!cancelled) setAuthReady(true)
    }
    waitForAuthReady()
    return () => {
      cancelled = true
    }
  }, [isLoaded, isSignedIn, getToken])

  useEffect(() => {
    if (!authReady) return
    dispatch(getWeeks())
    if (isSignedIn) {
      dispatch(getLeagues())
    }
  }, [authReady, isSignedIn, dispatch])

  if (!isLoaded || !authReady) {
    return <Loading />
  }
  return children
}

// Mirrors the web app's <ErrorElement> route error boundary. Expo Router
// swaps this in for the whole layout (Clerk/Redux providers included) when
// a screen throws, so there's no signOut/dispatch access here - just a
// reset path back to "/", same as the web fallback's "Go to Home Screen".
export function ErrorBoundary({ error, retry }) {
  console.error(error)
  return (
    <View style={styles.errorContainer}>
      <Text style={styles.errorHeading}>Whoops</Text>
      <Text style={styles.errorSubheading}>There's an Error</Text>
      <Pressable
        style={styles.errorButton}
        onPress={() => {
          retry()
          router.replace("/")
        }}
      >
        <Text style={styles.errorButtonText}>Go to Home Screen</Text>
      </Pressable>
    </View>
  )
}

export default function RootLayout() {
  const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY
  if (!publishableKey) {
    throw new Error("Missing EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY. Add it to .env and restart Expo.")
  }

  return (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <Provider store={store}>
        <PersistGate loading={<Loading />} persistor={persistor}>
          <AuthGate>
            <Stack
              screenOptions={{
                headerBackTitle: "Back",
              }}
            >
              <Stack.Screen name="index" options={{ title: "Use 'Em, Lose 'Em" }} />
              <Stack.Screen name="register" options={{ title: "Register" }} />
              <Stack.Screen name="login" options={{ title: "Login" }} />
              <Stack.Screen name="create-league" options={{ title: "Create League" }} />
              <Stack.Screen name="join-league" options={{ title: "Join League" }} />
              <Stack.Screen name="league/[id]/index" options={{ title: "League Home" }} />
              <Stack.Screen name="league/[id]/team/[teamId]/index" options={{ title: "Set Lineup" }} />
              <Stack.Screen
                name="league/[id]/team/[teamId]/player-search"
                options={{ title: "Player Search" }}
              />
              <Stack.Screen name="league/[id]/matchup/[matchupId]" options={{ title: "Matchup" }} />
            </Stack>
          </AuthGate>
        </PersistGate>
      </Provider>
      <Toast />
    </ClerkProvider>
  )
}

const styles = StyleSheet.create({
  errorContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#fff",
  },
  errorHeading: {
    fontSize: 56,
    fontWeight: "700",
    color: "#0a7ea4",
  },
  errorSubheading: {
    fontSize: 24,
    fontWeight: "700",
    marginTop: 8,
    marginBottom: 24,
  },
  errorButton: {
    backgroundColor: "#0a7ea4",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  errorButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
})
