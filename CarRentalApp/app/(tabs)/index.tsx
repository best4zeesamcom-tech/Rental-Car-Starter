import React from "react";

import {
FlatList,
Image,
ScrollView,
StyleSheet,
Text,
TextInput,
TouchableOpacity,
View,
} from "react-native";

import {
Feather,
Ionicons,
MaterialCommunityIcons,
} from "@expo/vector-icons";

import BrandItem from "@/components/home/BrandItem";
import CarCard from "@/components/home/CarCard";

const brands = [
{
id: "1",
name: "Tesla",
logo: require("@/assets/images/brands/tesla.png"),
},
{
id: "2",
name: "Lamborghini",
logo: require("@/assets/images/brands/lamborghini.png"),
},
{
id: "3",
name: "BMW",
logo: require("@/assets/images/brands/bmw.png"),
},
{
id: "4",
name: "Ferrari",
logo: require("@/assets/images/brands/ferrari.png"),
},
];

const bestCars = [
{
id: "1",
name: "Ferrari FF",
image: require("@/assets/images/cars/ferrari.png"),
rating: "5.0",
location: "Washington DC",
seats: 4,
price: 200,
},
{
id: "2",
name: "Tesla Model S",
image: require("@/assets/images/cars/tesla.png"),
rating: "5.0",
location: "Chicago, USA",
seats: 5,
price: 100,
},
];

const nearbyCars = [
{
id: "3",
name: "BMW M4",
image: require("@/assets/images/cars/bmw.png"),
rating: "4.9",
location: "New York",
seats: 4,
price: 180,
},
];

export default function HomeScreen() {
return (
<ScrollView
style={styles.container}
showsVerticalScrollIndicator={false}
>
{/* Header */}

<View style={styles.header}>
<View style={styles.logoRow}>
<Image
source={require("@/assets/images/logo.png")}
style={styles.logo}
/>

<Text style={styles.logoText}>
Qent
</Text>
</View>

<View style={styles.rightIcons}>
<TouchableOpacity
style={styles.notification}
>
<Ionicons
name="notifications-outline"
size={24}
color="#222"
/>

<View style={styles.badge}>
<Text
style={styles.badgeText}
>
2
</Text>
</View>
</TouchableOpacity>

<Image
source={require("@/assets/images/profile.jpg")}
style={styles.profile}
/>
</View>
</View>

{/* Search */}

<View style={styles.searchRow}>
<View style={styles.searchBox}>
<Feather
name="search"
size={22}
color="#777"
/>

<TextInput
placeholder="Search your dream car..."
placeholderTextColor="#888"
style={styles.searchInput}
/>
</View>

<TouchableOpacity
style={styles.filter}
>
<MaterialCommunityIcons
name="tune-variant"
size={26}
color="#444"
/>
</TouchableOpacity>
</View>

{/* Brands */}

<Text style={styles.sectionTitle}>
Brands
</Text>

<FlatList
horizontal
data={brands}
keyExtractor={(item) => item.id}
showsHorizontalScrollIndicator={
false
}
renderItem={({ item }) => (
<BrandItem item={item} />
)}
contentContainerStyle={{
paddingBottom: 25,
}}
/>

{/* Best Cars */}

<View style={styles.titleRow}>
<Text style={styles.sectionTitle}>
Best Cars
</Text>

<TouchableOpacity>
<Text style={styles.viewAll}>
View All
</Text>
</TouchableOpacity>
</View>

<Text style={styles.available}>
Available
</Text>

<FlatList
horizontal
data={bestCars}
keyExtractor={(item) => item.id}
renderItem={({ item }) => (
<CarCard item={item} />
)}
showsHorizontalScrollIndicator={
false
}
/>

{/* Nearby */}

<View
style={[
styles.titleRow,
{ marginTop: 30 },
]}
>
<Text style={styles.sectionTitle}>
Nearby
</Text>

<TouchableOpacity>
<Text style={styles.viewAll}>
View All
</Text>
</TouchableOpacity>
</View>

<FlatList
horizontal
data={nearbyCars}
keyExtractor={(item) => item.id}
renderItem={({ item }) => (
<CarCard item={item} />
)}
showsHorizontalScrollIndicator={
false
}
contentContainerStyle={{
paddingBottom: 35,
}}
/>
</ScrollView>
);
}

const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: "#FFF",
paddingTop: 60,
paddingHorizontal: 20,
},

header: {
flexDirection: "row",
justifyContent: "space-between",
alignItems: "center",
marginBottom: 28,
},

logoRow: {
flexDirection: "row",
alignItems: "center",
},

logo: {
width: 46,
height: 46,
borderRadius: 23,
},

logoText: {
fontSize: 34,
fontWeight: "800",
marginLeft: 12,
color: "#111",
},

rightIcons: {
flexDirection: "row",
alignItems: "center",
},

notification: {
width: 50,
height: 50,
borderRadius: 25,
borderWidth: 1,
borderColor: "#E4E4E4",
justifyContent: "center",
alignItems: "center",
marginRight: 14,
},

badge: {
position: "absolute",
right: -2,
top: -2,
backgroundColor: "#444",
width: 22,
height: 22,
borderRadius: 11,
justifyContent: "center",
alignItems: "center",
},

badgeText: {
color: "#FFF",
fontSize: 11,
fontWeight: "700",
},

profile: {
width: 48,
height: 48,
borderRadius: 24,
},

searchRow: {
flexDirection: "row",
alignItems: "center",
marginBottom: 30,
},

searchBox: {
flex: 1,
height: 58,
borderRadius: 16,
borderWidth: 1,
borderColor: "#DDD",
flexDirection: "row",
alignItems: "center",
paddingHorizontal: 16,
},

searchInput: {
flex: 1,
marginLeft: 10,
fontSize: 16,
},

filter: {
width: 58,
height: 58,
borderRadius: 29,
borderWidth: 1,
borderColor: "#DDD",
justifyContent: "center",
alignItems: "center",
marginLeft: 15,
},

sectionTitle: {
fontSize: 28,
fontWeight: "800",
color: "#111",
marginBottom: 20,
},

titleRow: {
flexDirection: "row",
justifyContent: "space-between",
alignItems: "center",
},

viewAll: {
fontSize: 18,
color: "#777",
fontWeight: "600",
},

available: {
color: "#999",
marginBottom: 18,
fontSize: 18,
},
});