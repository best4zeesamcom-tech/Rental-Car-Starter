import CapacityChip from "@/components/filter/CapacityChip";
import ColorItem from "@/components/filter/ColorItem";
import FilterChip from "@/components/filter/FilterChip";
import FuelChip from "@/components/filter/FuelChip";
import PriceHistogram from "@/components/filter/PriceHistogram";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
SafeAreaView,
ScrollView,
StyleSheet,
Text,
TouchableOpacity,
View,
} from "react-native";

export default function FilterScreen() {
const [carType, setCarType] = useState("All Cars");
const [time, setTime] = useState("Day");
const [capacity, setCapacity] = useState("4");
const [fuel, setFuel] = useState("Electric");
const [color, setColor] = useState("Blue");
const router = useRouter();

return (
<SafeAreaView style={styles.container}>
<View style={styles.header}>
<TouchableOpacity
activeOpacity={0.8}
onPress={() => router.back()}
>
<Ionicons
name="close"
size={26}
color="#222"
/>
</TouchableOpacity>

<Text style={styles.headerTitle}>
Filters
</Text>

<View style={{ width: 26 }} />
</View>

<ScrollView
showsVerticalScrollIndicator={false}
contentContainerStyle={{ paddingBottom: 130 }}
>
{/* Type */}

<Text style={styles.heading}>Type of Cars</Text>

<View style={styles.segment}>
<FilterChip
title="All Cars"
selected={carType === "All Cars"}
onPress={() => setCarType("All Cars")}
/>

<FilterChip
title="Regular Cars"
selected={carType === "Regular Cars"}
onPress={() => setCarType("Regular Cars")}
/>

<FilterChip
title="Luxury Cars"
selected={carType === "Luxury Cars"}
onPress={() => setCarType("Luxury Cars")}
/>
</View>

<View style={styles.divider} />

{/* Price */}

<Text style={styles.heading}>Price range</Text>

<View style={{ overflow: "visible" }}>
<PriceHistogram />
</View>

<View style={styles.priceRow}>
<View>
<Text style={styles.small}>Minimum</Text>

<View style={styles.priceBox}>
<Text>$10</Text>
</View>
</View>

<View>
<Text style={styles.small}>Maximum</Text>

<View style={styles.priceBox}>
<Text>$230+</Text>
</View>
</View>
</View>

<View style={styles.divider} />

{/* Rental */}

<Text style={styles.heading}>Rental Time</Text>

<View style={styles.row}>
{["Hour", "Day", "Weekly", "Monthly"].map((item) => (
<FilterChip
key={item}
title={item}
selected={time === item}
onPress={() => setTime(item)}
/>
))}
</View>

{/* Date */}

<View style={styles.infoRow}>
<Text style={styles.label}>
Pick up and Drop Date
</Text>

<TouchableOpacity
style={styles.dateRow}
activeOpacity={0.8}
onPress={() =>
router.push("/")
}
>
<Feather
name="calendar"
size={18}
color="#888"
/>

<Text style={styles.date}>
05, Jun, 2024
</Text>

<Ionicons
name="chevron-down"
size={18}
color="#444"
/>
</TouchableOpacity>
</View>

{/* Location */}

<Text style={styles.label}>Car Location</Text>

<View style={styles.location}>
<Ionicons
name="location-outline"
size={18}
color="#888"
/>

<Text style={styles.locationText}>
Shore Dr, Chicago 0062 Usa
</Text>
</View>

<View style={styles.divider} />

{/* Colors */}

<View style={styles.sectionRow}>
<Text style={styles.heading}>Colors</Text>
<Text style={styles.seeAll}>See All</Text>
</View>

<View style={styles.row}>
<ColorItem
color="#fff"
label="White"
selected={color === "White"}
onPress={() => setColor("White")}
/>

<ColorItem
color="#D9D9D9"
label="Gray"
selected={color === "Gray"}
onPress={() => setColor("Gray")}
/>

<ColorItem
color="#1E4DFF"
label="Blue"
selected={color === "Blue"}
onPress={() => setColor("Blue")}
/>

<ColorItem
color="#000"
label="Black"
selected={color === "Black"}
onPress={() => setColor("Black")}
/>
</View>

{/* Seats */}

<Text style={styles.heading}>Sitting Capacity</Text>

<View style={styles.row}>
{["2", "4", "6", "8"].map((item) => (
<CapacityChip
key={item}
title={item}
selected={capacity === item}
onPress={() => setCapacity(item)}
/>
))}
</View>

{/* Fuel */}

<Text style={styles.heading}>Fuel Type</Text>

<View style={styles.row}>
{["Electric", "Petrol", "Diesel", "Hybrid"].map((item) => (
<FuelChip
key={item}
title={item}
selected={fuel === item}
onPress={() => setFuel(item)}
/>
))}
</View>
</ScrollView>

<View style={styles.bottomBar}>
<TouchableOpacity
activeOpacity={0.8}
onPress={() => {
setCarType("All Cars");
setTime("Day");
setCapacity("4");
setFuel("Electric");
setColor("Blue");
}}
>
<Text style={styles.clear}>
Clear All
</Text>
</TouchableOpacity>

<TouchableOpacity
style={styles.button}
activeOpacity={0.85}
onPress={() => router.back()}
>
<Text style={styles.buttonText}>
Show 100+ Cars
</Text>
</TouchableOpacity>
</View>
</SafeAreaView>
);
}

const styles = StyleSheet.create({
container:{flex:1,backgroundColor:"#FFF"},

header:{
height:70,
flexDirection:"row",
alignItems:"center",
justifyContent:"space-between",
paddingHorizontal:20,
borderBottomWidth:1,
borderColor:"#ECECEC"
},

headerTitle:{
fontSize:24,
fontWeight:"700",
color:"#111"
},

heading:{
fontSize:24,
fontWeight:"700",
marginTop:25,
marginHorizontal:20
},

divider:{
height:1,
backgroundColor:"#ECECEC",
marginVertical:25,
marginHorizontal:20
},

segment:{
flexDirection:"row",
justifyContent:"space-between",
marginHorizontal:20,
marginTop:20
},

row:{
flexDirection:"row",
justifyContent:"space-between",
marginHorizontal:20,
marginTop:20
},

priceRow:{
flexDirection:"row",
justifyContent:"space-between",
marginHorizontal:20,
marginTop:20
},

small:{
color:"#888",
marginBottom:10
},

priceBox:{
borderWidth:1,
borderColor:"#DDD",
borderRadius:22,
paddingHorizontal:25,
paddingVertical:12
},

infoRow:{
marginHorizontal:20,
marginTop:28,
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center"
},

label:{
fontSize:17,
fontWeight:"600",
marginHorizontal:20,
marginTop:22
},

dateRow:{
flexDirection:"row",
alignItems:"center"
},

date:{
marginHorizontal:6,
color:"#666"
},

location:{
marginHorizontal:20,
marginTop:15,
height:58,
borderWidth:1,
borderColor:"#DDD",
borderRadius:14,
flexDirection:"row",
alignItems:"center",
paddingHorizontal:15
},

locationText:{
marginLeft:10,
color:"#666"
},

sectionRow:{
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
marginHorizontal:20
},

seeAll:{
color:"#888",
fontSize:16
},

bottomBar:{
position:"absolute",
bottom:0,
left:0,
right:0,
height:95,
borderTopWidth:1,
borderColor:"#ECECEC",
backgroundColor:"#FFF",
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
paddingHorizontal:20
},

clear:{
fontSize:18,
color:"#222"
},

button:{
backgroundColor:"#22292B",
paddingHorizontal:28,
height:54,
borderRadius:27,
justifyContent:"center",
alignItems:"center"
},

buttonText:{
color:"#FFF",
fontSize:17,
fontWeight:"700"
}
});