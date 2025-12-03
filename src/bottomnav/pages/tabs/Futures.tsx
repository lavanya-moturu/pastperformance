// import React from "react";
// import { View, Text, StyleSheet } from "react-native";

// interface Props {
//   duration: string;
// }

// export default function Futures({ duration }: Props) {

//   const fakeData = {
//     "1D": [
//       { id: 1, symbol: "BANKNIFTY", price: 47895, change: "+0.9%" },
//       { id: 2, symbol: "NIFTY", price: 21985, change: "+0.4%" }
//     ],
//     "1W": [
//       { id: 1, symbol: "BANKNIFTY", price: 48210, change: "+2.1%" },
//       { id: 2, symbol: "NIFTY", price: 22110, change: "+1.3%" }
//     ],
//     "1M": [
//       { id: 1, symbol: "BANKNIFTY", price: 49800, change: "+5.8%" },
//       { id: 2, symbol: "NIFTY", price: 22500, change: "+3.9%" }
//     ]
//   };

//   const filteredData = fakeData[duration];

//   return (
//     <View>
//       <Text style={styles.title}>Futures Performance ({duration})</Text>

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
