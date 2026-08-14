import { View, Text, StyleSheet } from "react-native"
import Slider from "@react-native-community/slider"

export default function FormRange({ label, value, onValueChange, min, max, step }) {
  return (
    <View style={styles.control}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
      <Slider
        minimumValue={min}
        maximumValue={max}
        step={step}
        value={value}
        onValueChange={onValueChange}
        minimumTrackTintColor="#0a7ea4"
      />
    </View>
  )
}

const styles = StyleSheet.create({
  control: {
    marginBottom: 16,
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  label: {
    fontWeight: "600",
    marginBottom: 4,
    textTransform: "capitalize",
    flexShrink: 1,
  },
  value: {
    fontWeight: "700",
  },
})
