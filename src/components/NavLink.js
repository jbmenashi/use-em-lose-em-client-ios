import { Pressable, Text, StyleSheet } from "react-native"

// Small reusable "link" styled as a button, used to build the nav-action
// rows that stand in for the web app's Navbar / LeagueNavbar.
export default function NavLink({ label, onPress, danger }) {
  return (
    <Pressable onPress={onPress} style={styles.link} hitSlop={8}>
      <Text style={[styles.text, danger && styles.dangerText]}>{label}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  link: {
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  text: {
    color: "#0a7ea4",
    fontWeight: "600",
  },
  dangerText: {
    color: "#c0392b",
  },
})
