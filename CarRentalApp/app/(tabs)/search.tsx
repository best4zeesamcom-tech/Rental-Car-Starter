import React from "react";
import {
FlatList,
SafeAreaView,
ScrollView,
StyleSheet,
Text,
TextInput,
TouchableOpacity,
View,
} from "react-native";

import { Feather, Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import BrandItem from "@/components/home/BrandItem";
import PopularCarCard from "@/components/search/PopularCarCard";
import SearchCarCard from "@/components/search/SearchCarCard";

const brands = [
{
id: "1",
name: "ALL",
logo: require("@/assets/images/brands/all.png"),
},
{
id: "2",
name: "Ferrari",
logo: require("@/assets/images/brands/ferrari.png"),
},
{
id: "3",
name: "Tesla",
logo: require("@/assets/images/brands/tesla.png"),
},
{
id: "4",
name: "BMW",
logo: require("@/assets/images/brands/bmw.png"),
},
{
id: "5",
name: "Lamborghini",
logo: require("@/assets/images/brands/lamborghini.png"),
},
];

const recommendCars = [
{
id: "1",
name: "Tesla Model S",
image: require("@/assets/images/cars/tesla.png"),
rating: "5.0",
location: "Chicago, USA",
price: 100,
},
{
id: "2",
name: "Ferrari LaFerrari",
image: require("@/assets/images/cars/ferrari-red.png"),
rating: "5.0",
location: "Washington DC",
price: 100,
},
{
id: "3",
name: "Lamborghini Aventador",
image: require("@/assets/images/cars/lamborghini.png"),
rating: "4.9",
location: "Washington DC",
price: 100,
},
{
id: "4",
name: "BMW GTS3 M2",
image: require("@/assets/images/cars/bmw-white.png"),
rating: "5.0",
location: "New York, USA",
price: 100,
},
];

const popularCars = [
{
id: "1",
name: "Ferrari LaFerrari",
image: require("@/assets/images/cars/ferrari-white.png"),
rating: "5.0",
price: 100,
},
{
id: "2",
name: "BMW M8",
image: require("@/assets/images/cars/bmw-blue.png"),
rating: "4.9",
price: 120,
},
];

export default function SearchScreen() {
const router = useRouter();

return (
<SafeAreaView style={styles.container}>
<ScrollView
showsVerticalScrollIndicator={false}
>
{/* Header */}

<View style={styles.header}>
<TouchableOpacity style={styles.circle}>
<Ionicons
name="chevron-back"
size={22}
color="#222"
/>
</TouchableOpacity>

<Text style={styles.title}>
Search
</Text>

<TouchableOpacity style={styles.circle}>
<Feather
name="more-horizontal"
size={22}
color="#222"
/>
</TouchableOpacity>
</View>

{/* Search */}

<View style={styles.searchRow}>
<View style={styles.searchBox}>
<Ionicons
name="search"
size={22}
color="#888"
/>

<TextInput
placeholder="Search your dream car..."
placeholderTextColor="#888"
style={styles.input}
/>
</View>

<TouchableOpacity
style={styles.filterBtn}
>
<Feather
name="sliders"
size={22}
color="#333"
/>
</TouchableOpacity>
</View>

{/* Brands */}

<FlatList
horizontal
data={brands}
keyExtractor={(item) => item.id}
showsHorizontalScrollIndicator={false}
contentContainerStyle={{
paddingHorizontal: 20,
paddingTop: 22,
}}
renderItem={({ item }) => (
<BrandItem item={item} />
)}
/>

{/* Recommend */}

<View style={styles.sectionHeader}>
<Text style={styles.sectionTitle}>
Recommend For You
</Text>

<TouchableOpacity>
<Text style={styles.viewAll}>
View All
</Text>
</TouchableOpacity>
</View>

<FlatList
data={recommendCars}
numColumns={2}
scrollEnabled={false}
keyExtractor={(item) => item.id}
columnWrapperStyle={{
justifyContent: "space-between",
paddingHorizontal: 20,
}}
renderItem={({ item }) => (
<SearchCarCard item={item} />
)}
/>

{/* Popular */}

<View style={styles.sectionHeader}>
<Text style={styles.sectionTitle}>
Our Popular Cars
</Text>

<TouchableOpacity>
<Text style={styles.viewAll}>
View All
</Text>
</TouchableOpacity>
</View>

<FlatList
horizontal
data={popularCars}
keyExtractor={(item) => item.id}
showsHorizontalScrollIndicator={false}
contentContainerStyle={{
paddingHorizontal: 20,
paddingBottom: 120,
}}
renderItem={({ item }) => (
<PopularCarCard item={item} />
)}
/>
</ScrollView>
</SafeAreaView>
);
}

const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: "#FFF",
},

header: {
marginTop: 20,
paddingHorizontal: 20,
flexDirection: "row",
justifyContent: "space-between",
alignItems: "center",
},

circle: {
width: 46,
height: 46,
borderRadius: 23,
borderWidth: 1,
borderColor: "#E5E5E5",
justifyContent: "center",
alignItems: "center",
backgroundColor: "#FFF",
},

title: {
fontSize: 24,
fontWeight: "700",
color: "#111",
},

searchRow: {
flexDirection: "row",
alignItems: "center",
paddingHorizontal: 20,
marginTop: 24,
},

searchBox: {
flex: 1,
height: 56,
borderWidth: 1,
borderColor: "#E5E5E5",
borderRadius: 16,
flexDirection: "row",
alignItems: "center",
paddingHorizontal: 15,
},

input: {
flex: 1,
marginLeft: 10,
fontSize: 16,
},

filterBtn: {
width: 56,
height: 56,
borderRadius: 18,
borderWidth: 1,
borderColor: "#E5E5E5",
justifyContent: "center",
alignItems: "center",
marginLeft: 14,
},

sectionHeader: {
marginTop: 30,
marginBottom: 18,
paddingHorizontal: 20,
flexDirection: "row",
justifyContent: "space-between",
alignItems: "center",
},

sectionTitle: {
fontSize: 22,
fontWeight: "700",
color: "#111",
},

viewAll: {
fontSize: 16,
color: "#888",
fontWeight: "600",
},
});