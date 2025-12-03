import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";

// ✅ IMPORT TAB FILES WITH .tsx EXTENSIONS
//import Equity from "./tabs/Equity.tsx";
//import Futures from "./tabs/Futures.tsx";
//import Options from "./tabs/Options.tsx";

// IMPORT CAROUSEL
import Carousel from "./success/Carousel";

export default function PastPerformance() {
  const [selectedTab, setSelectedTab] = useState("Equity");
  const [selectedDuration, setSelectedDuration] = useState("1D");

  const isActive = (tab: string) => selectedTab === tab;

  return (
    <LinearGradient
      colors={["#FF2E4C", "#1E2A78"]}
      style={styles.container}
      start={{ x: 0, y: 0.5 }}
      end={{ x: 1, y: 0.5 }}
    >
      {/* TOP BAR */}
      <SafeAreaView style={styles.topBar}>
        <View style={styles.iconCircle}>
          <Ionicons name="menu" size={24} color="#1E2A78" />
        </View>

        <Text style={styles.header}>Past Performance</Text>

        <View style={styles.iconCircle}>
          <Ionicons name="notifications" size={24} color="#1E2A78" />
        </View>
      </SafeAreaView>

      {/* SLIDER CAROUSEL */}
      <Carousel />

      <View style={styles.card}>
        {/* TAB BUTTONS */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[
              styles.button,
              isActive("Equity") ? styles.activeButton : styles.inactiveButton
            ]}
            onPress={() => setSelectedTab("Equity")}
          >
            <Text style={isActive("Equity") ? styles.activeText : styles.inactiveText}>
              Equity
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.button,
              isActive("Futures") ? styles.activeButton : styles.inactiveButton
            ]}
            onPress={() => setSelectedTab("Futures")}
          >
            <Text style={isActive("Futures") ? styles.activeText : styles.inactiveText}>
              Futures
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.button,
              isActive("Options") ? styles.activeButton : styles.inactiveButton
            ]}
            onPress={() => setSelectedTab("Options")}
          >
            <Text style={isActive("Options") ? styles.activeText : styles.inactiveText}>
              Options
            </Text>
          </TouchableOpacity>
        </View>

        {/* MAIN FILTER ROW */}
        <View style={styles.mainFilterRow}>
          {/* LEFT : 1D / 1W / 1M */}
          <View style={styles.leftRow}>
            {["1D", "1W", "1M"].map((d) => (
              <TouchableOpacity
                key={d}
                style={[
                  styles.durationBtn,
                  selectedDuration === d ? styles.durationActive : styles.durationInactive
                ]}
                onPress={() => setSelectedDuration(d)}
              >
                <Text
                  style={
                    selectedDuration === d
                      ? styles.durationActiveText
                      : styles.durationInactiveText
                  }
                >
                  {d}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* RIGHT : FROM / TO / FILTER */}
          <View style={styles.rightRow}>
            <TouchableOpacity style={styles.dateButton}>
              <Text style={styles.dateButtonText}>From</Text>
              <Ionicons name="calendar" size={16} color="#1E2A78" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.dateButton}>
              <Text style={styles.dateButtonText}>To</Text>
              <Ionicons name="calendar" size={16} color="#1E2A78" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.filterIcon}>
              <Ionicons name="funnel" size={20} color="#1E2A78" />
            </TouchableOpacity>
          </View>
        </View>

        {/* CONTENT BELOW */}
        {/* <View style={{ marginTop: 20 }}>
          {selectedTab === "Equity" && (
            <Equity duration={selectedDuration} />       
            )}
          {selectedTab === "Futures" && (
            <Futures duration={selectedDuration} />
            )}
          {selectedTab === "Options" && (
            <Options duration={selectedDuration} />
          )}
        </View> */}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: {
    paddingHorizontal: 20,
    paddingTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },

  header: {
    fontSize: 22,
    fontWeight: "500",
    color: "white",
    top: "20%"
  },

  iconCircle: {
    top: "20%",
    width: 40,
    height: 40,
    borderRadius: 25,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
    elevation: 5
  },

  card: {
    position: "absolute",
    top: "42%",
    height: "80%",
    width: "100%",
    backgroundColor: "white",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 20
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between"
  },

  button: {
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 8
  },

  activeButton: {
    backgroundColor: "white",
    borderWidth: 2,
    borderColor: "#1E2A78"
  },

  inactiveButton: {
    backgroundColor: "#1E2A78"
  },

  activeText: {
    color: "#1E2A78",
    fontSize: 16,
    fontWeight: "600"
  },

  inactiveText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600"
  },

  mainFilterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
    width: "100%"
  },

  leftRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  durationBtn: {
    width: 35,
    height: 35,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center"
  },

  durationActive: {
    backgroundColor: "white",
    borderColor: "#1E2A78",
    borderWidth: 2
  },

  durationInactive: {
    backgroundColor: "#1E2A78"
  },

  durationActiveText: {
    color: "#1E2A78",
    fontWeight: "600"
  },

  durationInactiveText: {
    color: "white",
    fontWeight: "600"
  },

  rightRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginLeft: 20,
  },

  dateButton: {
    width: 95,
    height: 35,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#1E2A78",
    paddingHorizontal: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },

  dateButtonText: {
    color: "#1E2A78",
    fontWeight: "500"
  },

  filterIcon: {
    width: 40,
    height: 35,
    right: 10,
    justifyContent: "center",
    alignItems: "center"
  }
});
