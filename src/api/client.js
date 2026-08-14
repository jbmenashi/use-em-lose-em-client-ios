import axios from "axios"

export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_BACKEND_URL,
})

// Clerk's Expo SDK exposes getToken() only through the useAuth() hook, so it
// can't be imported directly here like the web app does with window.Clerk.
// The root layout calls setTokenGetter() once it has a live getToken
// reference, and this module holds onto it for the axios interceptor.
let tokenGetter = null
export const setTokenGetter = (fn) => {
  tokenGetter = fn
}

api.interceptors.request.use(async (config) => {
  const token = await tokenGetter?.()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Right after app start, Clerk can report isLoaded before getToken()
// reliably returns a token yet - the first request or two can go out
// unauthenticated and get a 401 even though the user is still signed in.
// Retry once with a freshly-fetched (non-cached) token before giving up.
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { config, response } = error
    if (response?.status === 401 && config && !config._retriedAfterAuthRace) {
      const token = await tokenGetter?.({ skipCache: true })
      if (token) {
        config._retriedAfterAuthRace = true
        config.headers.Authorization = `Bearer ${token}`
        return api(config)
      }
    }
    return Promise.reject(error)
  }
)
