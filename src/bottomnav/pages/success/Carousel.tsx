import React, { useState } from "react";
import { ScrollView, View, StyleSheet, Dimensions } from "react-native";

import Equityrate from "./Equityrate";
import Futuresrate from "./Futuresrate";
import Optionsrate from "./Optionsrate";

const { width } = Dimensions.get("window");

export default function Carousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Update dots on swipe
  const onScroll = (event: any) => {
    const slide = Math.round(
      event.nativeEvent.contentOffset.x / width
    );
    setActiveIndex(slide);
  };

  return (
    <View>
      {/* CAROUSEL */}
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
      >
        <View style={{ width }}>
          <Equityrate />
        </View>

        <View style={{ width }}>
          <Futuresrate />
        </View>

        <View style={{ width }}>
          <Optionsrate />
        </View>
      </ScrollView>

      {/* PAGINATION DOTS */}
      <View style={styles.dotsContainer}>
        {[0, 1, 2].map((index) => (
          <View
            key={index}
            style={[
              styles.dot,
              activeIndex === index && styles.activeDot,
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 6,
  },
  dot: {
    width: 8, 
    height: 8,
    borderRadius: 4,
    backgroundColor: "#d3d3d3",
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: "#1E2A78", // active color
    width: 10,
    height: 10,
  },
});
