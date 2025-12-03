// import React from "react";
// import { View, Text, StyleSheet } from "react-native";

// import React from "react";
// import { View, Text, StyleSheet } from "react-native";

// interface Props {
//   duration: string;
// }

// export default function Equity({ duration }: Props) {

//   // ---------------- FAKE DATA ------------------
//   const fakeData = {
//     "1D": [
//       { id: 1, symbol: "TCS", price: 3985, change: "+1.2%" },
//       { id: 2, symbol: "HDFC", price: 1620, change: "-0.6%" }
//     ],
//     "1W": [
//       { id: 1, symbol: "TCS", price: 4010, change: "+2.1%" },
//       { id: 2, symbol: "HDFC", price: 1640, change: "+1.2%" }
//     ],
//     "1M": [
//       { id: 1, symbol: "TCS", price: 4205, change: "+6.3%" },
//       { id: 2, symbol: "HDFC", price: 1700, change: "+4.8%" }
//     ]
//   };

//   const filteredData = fakeData[duration];

//   return (
//     <View>
//       <Text style={styles.title}>Equity Performance ({duration})</Text>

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




// // export default function Equity({ duration }) {
// //   return (
// //     <View>
// //       <Text>Equity Data for {duration}</Text>
// //     </View>
// //   );
// // }