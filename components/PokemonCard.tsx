
import { TYPE_COLORS } from "@/constants/color-types";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { pokemonCardStyles as styles } from "../styles/pokemonCard.styles";

export const PokemonCard = ({ item }: { item: any }) => {
  const router = useRouter();
  const primaryType = item.types[0].type.name;
  const color = TYPE_COLORS[primaryType] || "#ccc";

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => router.push(`/pokemon/${item.id}`)}
      style={[styles.cardContainer, { backgroundColor: "#ffffff" }]}
    >
      <View
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: color, opacity: 0.15, borderRadius: 16 },
        ]}
      />

      <Image
        source={{
          uri:
            item.sprites.other["official-artwork"].front_default ||
            item.sprites.front_default,
        }}
        style={styles.pokemonImage}
        contentFit="contain"
        transition={200}
      />

      <Text style={styles.pokemonName} numberOfLines={1}>
        {item.name.charAt(0).toUpperCase() + item.name.slice(1)}
      </Text>

      <View style={styles.typesContainer}>
        {item.types.map((t: any) => (
          <View
            key={t.type.name}
            style={[
              styles.typeBadge,
              { backgroundColor: TYPE_COLORS[t.type.name] || "#ccc" },
            ]}
          >
            <Text style={styles.typeText}>
              {t.type.name.charAt(0).toUpperCase() + t.type.name.slice(1)}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.cardFooter}>
        <Text style={styles.levelText}>Lv. 15</Text>
        <Ionicons name="star" size={12} color="#FFD700" />
      </View>
    </TouchableOpacity>
  );
};
