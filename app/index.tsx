import { PokemonCard } from "@/components/PokemonCard";
import { Ionicons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Modal,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { homeStyles as styles } from "../styles/home.styles";

export default function Index() {
  const router = useRouter();
  const [pokemons, setPokemons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [nextUrl, setNextUrl] = useState<string | null>(
    "https://pokeapi.co/api/v2/pokemon?limit=20",
  );
  const [isFetchingMore, setIsFetchingMore] = useState(false);

  // Search, Sort, and Filter State
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sortBy, setSortBy] = useState("Name (A-Z)");
  const [filterType, setFilterType] = useState("All Types");

  const [isSortModalVisible, setIsSortModalVisible] = useState(false);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);

  // Debounce effect
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  const sortOptions = [
    "Name (A-Z)",
    "Name (Z-A)",
    "ID (Low-High)",
    "ID (High-Low)",
  ];

  const filterOptions = [
    "All Types",
    "Grass",
    "Fire",
    "Water",
    "Bug",
    "Normal",
    "Poison",
    "Electric",
    "Ground",
    "Fairy",
  ];

  const filteredAndSortedPokemons = useMemo(() => {
    let result = [...pokemons];

    if (debouncedSearch) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(debouncedSearch.toLowerCase()),
      );
    }

    if (filterType !== "All Types") {
      result = result.filter((p) =>
        p.types.some((t: any) => t.type.name === filterType.toLowerCase()),
      );
    }

    if (sortBy === "Name (A-Z)") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "Name (Z-A)") {
      result.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === "ID (Low-High)") {
      result.sort((a, b) => a.id - b.id);
    } else if (sortBy === "ID (High-Low)") {
      result.sort((a, b) => b.id - a.id);
    }

    return result;
  }, [pokemons, debouncedSearch, filterType, sortBy]);

  const fetchPokemons = async (url: string, isLoadMore = false) => {
    if (!url) return;
    try {
      if (isLoadMore) setIsFetchingMore(true);
      else setLoading(true);

      const response = await fetch(url);
      const data = await response.json();
      setNextUrl(data.next);

      const detailedData = await Promise.all(
        data.results.map(async (p: any) => {
          const res = await fetch(p.url);
          return res.json();
        }),
      );

      setPokemons((prev) =>
        isLoadMore ? [...prev, ...detailedData] : detailedData,
      );
    } catch (error) {
      console.error("Error fetching pokemons:", error);
    } finally {
      setLoading(false);
      setIsFetchingMore(false);
    }
  };

  useEffect(() => {
    fetchPokemons("https://pokeapi.co/api/v2/pokemon?limit=20");
  }, []);

  const handleLoadMore = () => {
    if (!isFetchingMore && nextUrl) {
      fetchPokemons(nextUrl, true);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <Stack.Screen options={{ title: "Home" }} />
      <StatusBar style="dark" />

      {/* Header section */}
      <View style={styles.header}>
        <View style={styles.topRow}>
          <View style={styles.titleRow}>
            <View style={styles.iconCircle}>
              <Ionicons name="aperture" size={20} color="#E3350D" />
            </View>
            <Text style={styles.title}>PokéZone</Text>
          </View>
        </View>

        <View style={styles.searchRow}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={18} color="#999" />
            <TextInput
              placeholder="Search"
              style={styles.searchInput}
              placeholderTextColor="#999"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        <View style={styles.filtersRow}>
          <View style={styles.filterSection}>
            <Text style={styles.filterLabel}>Sort By:</Text>
            <TouchableOpacity
              style={styles.pill}
              onPress={() => setIsSortModalVisible(true)}
            >
              <Text style={styles.pillText}>{sortBy}</Text>
              <Ionicons name="chevron-down" size={14} color="#666" />
            </TouchableOpacity>
          </View>
          <View style={[styles.filterSection, { flex: 1.5 }]}>
            <Text style={styles.filterLabel}>Filter:</Text>
            <View style={styles.pillGroup}>
              <TouchableOpacity
                style={styles.pill}
                onPress={() => setIsFilterModalVisible(true)}
              >
                <Text style={styles.pillText}>{filterType}</Text>
                <Ionicons name="chevron-down" size={14} color="#666" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      {/* List section */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#E3350D" />
        </View>
      ) : (
        <FlatList
          data={filteredAndSortedPokemons}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <PokemonCard item={item} />}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={styles.columnWrapper}
          showsVerticalScrollIndicator={false}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            isFetchingMore ? (
              <ActivityIndicator
                size="small"
                color="#E3350D"
                style={{ marginVertical: 16 }}
              />
            ) : null
          }
        />
      )}

      {/* Sort Modal */}
      <Modal visible={isSortModalVisible} transparent animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setIsSortModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Sort By</Text>
            {sortOptions.map((option) => (
              <TouchableOpacity
                key={option}
                style={[
                  styles.modalOption,
                  sortBy === option && styles.modalOptionActive,
                ]}
                onPress={() => {
                  setSortBy(option);
                  setIsSortModalVisible(false);
                }}
              >
                <Text
                  style={[
                    styles.modalOptionText,
                    sortBy === option && styles.modalOptionTextActive,
                  ]}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Filter Modal */}
      <Modal visible={isFilterModalVisible} transparent animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setIsFilterModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Filter By Type</Text>
            <FlatList
              data={filterOptions}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.modalOption,
                    filterType === item && styles.modalOptionActive,
                  ]}
                  onPress={() => {
                    setFilterType(item);
                    setIsFilterModalVisible(false);
                  }}
                >
                  <Text
                    style={[
                      styles.modalOptionText,
                      filterType === item && styles.modalOptionTextActive,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}
