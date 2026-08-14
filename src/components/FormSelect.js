import { View, Text, StyleSheet } from "react-native"
import { Picker } from "@react-native-picker/picker"

export default function FormSelect({ label, value, onValueChange, list, disabled }) {
  const options = list ?? [1, 2, 3, 4, 5]
  return (
    <View style={styles.control}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.pickerWrap}>
        <Picker enabled={!disabled} selectedValue={value} onValueChange={onValueChange}>
          {options.map((item) => (
            <Picker.Item key={item} label={String(item)} value={item} />
          ))}
        </Picker>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  control: {
    marginBottom: 16,
  },
  label: {
    fontWeight: "600",
    marginBottom: 4,
    textTransform: "capitalize",
  },
  pickerWrap: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
  },
})
