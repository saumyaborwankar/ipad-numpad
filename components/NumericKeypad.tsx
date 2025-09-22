import React, { memo, useEffect, useRef } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface Props {
  onNumberPress?: (num: string) => void;
  onDeletePress?: () => void;
  onClearPress?: () => void;
  onRender: () => void;
}
const NumericKeypad = ({
  onNumberPress,
  onDeletePress,
  onClearPress,
  onRender,
}: Props) => {
  useEffect(() => {
    console.log("Rendering with memo");
    onRender();
  });

  const handleKeyPress = (key: string) => {
    if (key === "delete") {
      onDeletePress?.();
    } else if (key === "clear") {
      onClearPress?.();
    } else {
      onNumberPress?.(key);
    }
  };

  interface KeyButtonProps {
    value: string;
    label: string;
    type?: "number" | "action";
  }

  const KeyButton = memo(
    ({ value, label, type = "number" }: KeyButtonProps) => {
      const scaleAnim = useRef(new Animated.Value(1)).current;

      const animatePress = () => {
        Animated.sequence([
          Animated.timing(scaleAnim, {
            toValue: 0.95,
            duration: 100,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 100,
            useNativeDriver: true,
          }),
        ]).start();
      };

      return (
        <Animated.View
          style={[styles.keyContainer, { transform: [{ scale: scaleAnim }] }]}
        >
          <TouchableOpacity
            style={[
              styles.keyButton,
              type === "number" ? styles.numberKey : styles.actionKey,
            ]}
            onPress={() => {
              animatePress();
              handleKeyPress(value);
            }}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.keyText,
                type === "number" ? styles.numberKeyText : styles.actionKeyText,
              ]}
            >
              {label}
            </Text>
          </TouchableOpacity>
        </Animated.View>
      );
    }
  );

  return (
    <View style={styles.keypadContainer}>
      {/* Row 1: 1, 2, 3 */}
      <View style={styles.keyRow}>
        <KeyButton value="1" label="1" />
        <KeyButton value="2" label="2" />
        <KeyButton value="3" label="3" />
      </View>

      {/* Row 2: 4, 5, 6 */}
      <View style={styles.keyRow}>
        <KeyButton value="4" label="4" />
        <KeyButton value="5" label="5" />
        <KeyButton value="6" label="6" />
      </View>

      {/* Row 3: 7, 8, 9 */}
      <View style={styles.keyRow}>
        <KeyButton value="7" label="7" />
        <KeyButton value="8" label="8" />
        <KeyButton value="9" label="9" />
      </View>

      {/* Row 4: Clear, 0, Delete */}
      <View style={styles.keyRow}>
        <KeyButton value="clear" label="C" type="action" />
        <KeyButton value="0" label="0" />
        <KeyButton value="delete" label="⌫" type="action" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  keypadContainer: {
    width: "100%",
    backgroundColor: "#F2F2F7",
    borderRadius: 24,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 12,
    maxWidth: 500,
    alignSelf: "center",
  },
  keyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  keyContainer: {
    flex: 1,
    marginHorizontal: 10,
  },
  keyButton: {
    height: 85,
    borderRadius: 42,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
  numberKey: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E5EA",
  },
  actionKey: {
    backgroundColor: "#007AFF",
  },
  pressedKey: {
    backgroundColor: "#D1D1D6",
    transform: [{ scale: 0.95 }],
  },
  keyText: {
    fontSize: 32,
    fontWeight: "500",
    textAlign: "center",
  },
  numberKeyText: {
    color: "#000000",
  },
  actionKeyText: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "600",
  },
  pressedKeyText: {
    color: "#8E8E93",
  },
});

export default memo(NumericKeypad);
