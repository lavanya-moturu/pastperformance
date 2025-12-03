// import React from "react";
// import { View, Text, StyleSheet } from "react-native";

// interface Props {
//   duration: string;
// }

// export default function Options({ duration }: Props) {

//   const fakeData = {
//     "1D": [
//       { id: 1, symbol: "RELIANCE 2500 CE", price: 85, change: "+4.5%" },
//       { id: 2, symbol: "INFY 1650 PE", price: 42, change: "-2.1%" }
//     ],
//     "1W": [
//       { id: 1, symbol: "RELIANCE 2500 CE", price: 110, change: "+7.2%" },
//       { id: 2, symbol: "INFY 1650 PE", price: 55, change: "+3.7%" }
//     ],
//     "1M": [
//       { id: 1, symbol: "RELIANCE 2500 CE", price: 150, change: "+15%" },
//       { id: 2, symbol: "INFY 1650 PE", price: 68, change: "+8%" }
//     ]
//   };

//   const filteredData = fakeData[duration];

//   return (
//     <View>
//       <Text style={styles.title}>Options Performance ({duration})</Text>

//       {filteredData.map((item) => (
//         <View key={item.id} style={styles.card}>
//           <Text style={styles.symbol}>{item.symbol}</Text>
//           <Text style={styles.price}>₹ {item.price}</Text>
//           <Text style={styles.change}>{item.change}</Text>
//         </View>
//       ))}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   title: { fontSize: 16, fontWeight: "700", marginBottom: 10 },
//   card: {
//     padding: 12,
//     borderWidth: 1,
//     borderColor: "#1E2A78",
//     borderRadius: 10,
//     marginBottom: 10
//   },
//   symbol: { fontSize: 16, fontWeight: "600" },
//   price: { fontSize: 14, marginTop: 5 },
//   change: { marginTop: 3, fontWeight: "600" }
// });
