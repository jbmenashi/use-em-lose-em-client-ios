import { useMemo, useState } from "react"
import { View, Text, Pressable, StyleSheet } from "react-native"
import { useSelector } from "react-redux"
import ScheduleMatchupList from "./ScheduleMatchupList"

export default function Schedule({ league, schedule }) {
  const week = useSelector((state) => state.week)
  const currentWeek = league.sport === "NFL" ? week.nflWeek : week.mlbWeek

  const weeks = useMemo(() => {
    const weeksArray = [...Array(league.regularSeasonWeeks + league.playoffWeeks).keys()].map((w) => w + 1)
    for (let i = 1; i <= weeksArray.length; i++) {
      if (i !== currentWeek) {
        weeksArray.push(weeksArray.shift())
      } else {
        break
      }
    }
    return weeksArray
  }, [league.regularSeasonWeeks, league.playoffWeeks, currentWeek])

  const [activeIndex, setActiveIndex] = useState(0)
  const activeWeek = weeks[activeIndex]

  const handlePrev = () => setActiveIndex((prev) => (prev === 0 ? weeks.length - 1 : prev - 1))
  const handleNext = () => setActiveIndex((prev) => (prev === weeks.length - 1 ? 0 : prev + 1))

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Schedule</Text>
      <ScheduleMatchupList week={activeWeek} schedule={schedule} />
      <View style={styles.nav}>
        <Pressable style={styles.navButton} onPress={handlePrev}>
          <Text style={styles.navText}>❮ Prev Week</Text>
        </Pressable>
        <Pressable style={styles.navButton} onPress={handleNext}>
          <Text style={styles.navText}>Next Week ❯</Text>
        </Pressable>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#bae6fd",
    borderRadius: 10,
    padding: 8,
  },
  heading: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 4,
  },
  nav: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  navButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#0a7ea4",
    borderRadius: 8,
  },
  navText: {
    color: "#0a7ea4",
    fontWeight: "600",
  },
})
