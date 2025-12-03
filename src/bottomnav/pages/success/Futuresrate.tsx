import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Optionsrate() {
  const tipsData = {
    oneDay: { total: 15, passed: 13, failed: 2 },
    oneWeek: { total: 20, passed: 15, failed: 5 },
    oneMonth: { total: 40, passed: 25, failed: 15 },
  };

  const calculateRate = (obj: any) => {
    if (!obj || obj.total === 0) return 0;
    return Math.round((obj.passed / obj.total) * 100);
  };

  const chartData = [
    { label: "1 Day", value: calculateRate(tipsData.oneDay), color: "#0052cc" },
    { label: "1 Week", value: calculateRate(tipsData.oneWeek), color: "#198cff" },
    { label: "1 Month", value: calculateRate(tipsData.oneMonth), color: "#3ec7d1" },
  ];

  return (
    <View style={styles.card}>

      {/* BLUE TITLE BAR */}
      <View style={styles.textbg}>
        <Text style={styles.title}>Futures Success Rate</Text>
      </View>

      {/* CHART + LEGEND AREA */}
      <View style={styles.chartWrapper}>

        {/* BAR CHART */}
        <View style={styles.chartRow}>
          {chartData.map((item, index) => (
            <View key={index} style={styles.barContainer}>
              <Text style={styles.valueText}>{item.value}%</Text>
              <View
                style={[
                  styles.bar,
                  {
                    height: Math.min(item.value * 1.2, 110), // fixed max height
                    backgroundColor: item.color,
                  },
                ]}
              />
            </View>
          ))}
        </View>

        {/* LEGEND */}
        <View style={styles.legend}>
          {chartData.map((item, index) => (
            <View key={index} style={styles.legendRow}>
              <View style={[styles.colorDot, { backgroundColor: item.color }]} />
              <Text style={styles.legendText}>{item.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <Text style={styles.footer}>Recommendations Growth</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    //borderRadius: 12,
    borderBottomLeftRadius: 20,
    width: "82%",
    alignSelf: "center",
    marginTop: 30,
    borderWidth: 0.7,
    borderColor: "#7fa3ff",
    overflow: "hidden",
    paddingBottom: 10,
  },

  textbg: {
    backgroundColor: "#1E2A78",
    width: "100%",
    paddingVertical: 10,
    alignItems: "center",
    justifyContent: "center",
    // borderTopLeftRadius: 12,
    // borderTopRightRadius: 12,
  },

  title: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },

  chartWrapper: {
    flexDirection: "row",
    paddingHorizontal: 25,
    paddingTop: 30,
    justifyContent: "space-between",
  },

  chartRow: {
    flexDirection: "row",
    //justifyContent: "space-around",
    alignItems: "flex-end",
    height: 110, // FIXED HEIGHT → card stays stable
    gap: 20,
    marginLeft: 10,
  },

  barContainer: {
    alignItems: "center",
  },

  valueText: {
    color: "#1E2A78",
    marginBottom: 4,
    fontSize: 11,
    fontWeight: "bold",
  },

  bar: {
    width: 30,
    //borderRadius: 5,
  },

  legend: {
    justifyContent: "center",
    marginRight: 10,
  },

  legendRow: {
    flexDirection: "row",
    alignItems: "center",
    //marginBottom: 10,
    marginTop: 10
  },

  colorDot: {
    width: 13,
    height: 13,
    borderRadius: 3,
    marginRight: 5,
  },

  legendText: {
    color: "#1E2A78",
    fontSize: 12,
   fontWeight: "500",
  },

  footer: {
    textAlign: "center",
    color: "#1E2A78",
    marginTop: 12,
    fontSize: 13,
    fontWeight: "600",
  },
});
