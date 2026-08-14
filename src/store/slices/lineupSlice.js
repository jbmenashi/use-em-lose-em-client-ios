import { createSlice } from "@reduxjs/toolkit"

// Persisted via redux-persist (see store.js) instead of manual
// AsyncStorage reads/writes, unlike the web app's localStorage version.
const initialState = {
  lineup: null,
  selectionIndex: 0,
  position: "",
  teamFilter: "",
  page: 1,
  lineupLoading: false,
}

const lineupSlice = createSlice({
  name: "lineup",
  initialState,
  reducers: {
    getLineup: (state, action) => {
      const { lineup, selectionIndex, position } = action.payload
      state.lineup = lineup
      state.selectionIndex = selectionIndex
      state.position = position
    },
    clearLineup: (state) => {
      state.lineup = null
      state.selectionIndex = null
      state.position = ""
    },
    filterByTeam: (state, action) => {
      const { teamFilter } = action.payload
      state.teamFilter = teamFilter
    },
    clearTeamFilter: (state) => {
      state.teamFilter = ""
    },
    lineupLoadingTrue: (state) => {
      state.lineupLoading = true
    },
    lineupLoadingFalse: (state) => {
      state.lineupLoading = false
    },
    changePage: (state, action) => {
      const { page } = action.payload
      state.page = page
    },
  },
})

export const {
  getLineup,
  clearLineup,
  filterByTeam,
  clearTeamFilter,
  lineupLoadingTrue,
  lineupLoadingFalse,
  changePage,
} = lineupSlice.actions

export const lineupReducer = lineupSlice.reducer
