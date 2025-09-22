import NumberInput from "@/components/NumberInput";
import NumericKeypad from "@/components/NumericKeypad";
import { StatusBar } from "expo-status-bar";
import React, { useCallback, useState } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [displayValue, setDisplayValue] = useState("");
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const [keyboardAnim] = useState(new Animated.Value(0));
  const [showDemo, setShowDemo] = useState(false);

  const [renderCount, setRenderCount] = useState(0);
  console.log("Home Screen Render");

  const showKeyboard = () => {
    setIsKeyboardVisible(true);
  };

  const hideKeyboard = () => {
    setIsKeyboardVisible(false);
  };

  const handleInputPress = () => {
    showKeyboard();
  };

  const handleNumberPress = useCallback((num: string) => {
    setDisplayValue((prev) => prev + num);
  }, []);

  const handleDeletePress = useCallback(() => {
    setDisplayValue((prev) => prev.slice(0, -1));
  }, []);

  const handleClearPress = useCallback(() => {
    setDisplayValue("");
  }, []);

  const handleBackgroundPress = () => {
    if (isKeyboardVisible) {
      hideKeyboard();
    }
  };

  return (
    <TouchableWithoutFeedback onPress={handleBackgroundPress}>
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />

        <View style={styles.header}>
          <Text style={styles.title}>Numeric Keypad for iPad</Text>
          <Text style={styles.subtitle}>
            Tap the input field to open the custom keyboard
          </Text>
        </View>
        <Text style={styles.subtitle}>
          Keyboard render count: {renderCount}
        </Text>

        <View style={styles.inputContainer}>
          <NumberInput
            value={displayValue}
            onPress={handleInputPress}
            placeholder="Tap to enter number"
          />
        </View>

        {isKeyboardVisible && (
          <View style={styles.keyboardWrapper}>
            <NumericKeypad
              onRender={() => setRenderCount((prev) => prev + 1)}
              onNumberPress={handleNumberPress}
              onDeletePress={handleDeletePress}
              onClearPress={handleClearPress}
            />
          </View>
        )}

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            {isKeyboardVisible
              ? "Tap outside to close keyboard • C to clear • ⌫ to delete"
              : "Tap the input field above to open the custom numeric keyboard"}
          </Text>
        </View>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F7",
    paddingHorizontal: 24,
  },
  header: {
    alignItems: "center",
    marginTop: 60,
    marginBottom: 50,
  },
  title: {
    fontSize: 36,
    fontWeight: "700",
    color: "#1C1C1E",
    marginBottom: 12,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 20,
    color: "#8E8E93",
    fontWeight: "400",
    textAlign: "center",
    lineHeight: 28,
    marginBottom: 8,
  },
  inputContainer: {
    width: "100%",
    marginBottom: 40,
    alignItems: "center",
  },
  keyboardOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0, 0, 0, 0.1)",
    paddingTop: 20,
    paddingBottom: 40,
    paddingHorizontal: 24,
  },
  keyboardWrapper: {
    alignItems: "center",
  },
  footer: {
    position: "absolute",
    bottom: 40,
    left: 24,
    right: 24,
    alignItems: "center",
  },
  footerText: {
    fontSize: 16,
    color: "#8E8E93",
    textAlign: "center",
    lineHeight: 24,
    fontWeight: "400",
  },
  demoButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 8,
  },
  demoButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  demoHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 10,
  },
  backButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  backButtonText: {
    fontSize: 16,
    color: "#007AFF",
    fontWeight: "600",
  },
});
