import React from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface Props {
  value: string;
  onPress?: () => void;
  placeholder?: string;
}
const NumberInput = ({
  value,
  onPress,
  placeholder = "Tap to enter number",
}: Props) => {
  console.log("NumberInput Rendered");
  const [scaleAnim] = React.useState(new Animated.Value(1));

  const handlePress = () => {
    onPress && onPress();
  };

  return (
    <Animated.View
      style={[styles.container, { transform: [{ scale: scaleAnim }] }]}
    >
      <TouchableOpacity
        style={styles.inputContainer}
        onPress={handlePress}
        activeOpacity={0.7}
      >
        <View style={styles.inputField}>
          <Text style={[styles.inputText, !value && styles.placeholderText]}>
            {value || placeholder}
          </Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    maxWidth: 500,
    alignSelf: "center",
  },
  inputContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 2,
    borderColor: "#E5E5EA",
  },
  inputField: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 18,
    minHeight: 70,
  },
  inputText: {
    fontSize: 24,
    fontWeight: "400",
    color: "#1C1C1E",
    flex: 1,
    textAlign: "left",
  },
  placeholderText: {
    color: "#8E8E93",
    fontSize: 20,
  },
  keyboardIcon: {
    marginLeft: 12,
    padding: 8,
    backgroundColor: "#F2F2F7",
    borderRadius: 8,
  },
  keyboardIconText: {
    fontSize: 20,
  },
});

export default NumberInput;
