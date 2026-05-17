import { TYPE_COLORS } from "@/constants/color-types";
import { Image } from "expo-image";
import { Stack, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { detailsStyles as styles } from "../../styles/details.styles";

export default function PokemonDetails() {
  const { id } = useLocalSearchParams();
  const [pokemon, setPokemon] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const data = await res.json();
        setPokemon(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchPokemon();
  }, [id]);

  if (loading || !pokemon) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#E3350D" />
      </View>
    );
  }

  const capitalizedName =
    pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
  const primaryType = pokemon.types[0].type.name;
  const bgColor = TYPE_COLORS[primaryType] || "#ccc";
  const formattedId = `#${pokemon.id.toString().padStart(3, "0")}`;

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: capitalizedName }} />
      {/* Background Gradient / Color */}
      <View
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: bgColor, opacity: 0.6 },
        ]}
      />
      {/* Hero Image */}
      <View style={styles.imageContainer}>
        <Image
          source={{
            uri:
              pokemon.sprites.other["official-artwork"].front_default ||
              pokemon.sprites.front_default,
          }}
          style={styles.image}
          contentFit="contain"
          transition={300}
        />
      </View>
      {/* Bottom Sheet Card */}
      <View style={styles.sheet}>
        <ScrollView
          showsVerticalScrollIndicator={true}
          contentContainerStyle={styles.sheetContent}
        >
          {/* Header Row */}
          <View style={styles.titleRow}>
            <Text style={styles.name}>{pokemon.name.toUpperCase()}</Text>
            <Text style={styles.id}>{formattedId}</Text>
          </View>

          {/* Types */}
          <View style={styles.typesRow}>
            {pokemon.types.map((t: any) => (
              <View
                key={t.type.name}
                style={[
                  styles.typeBadge,
                  { backgroundColor: TYPE_COLORS[t.type.name] },
                ]}
              >
                <Text style={styles.typeText}>
                  {t.type.name.charAt(0).toUpperCase() + t.type.name.slice(1)}
                </Text>
              </View>
            ))}
          </View>

          {/* Stats */}
          <Text style={styles.sectionTitle}>Stats</Text>
          <View style={styles.statsContainer}>
            {pokemon.stats.map((s: any) => {
              const statName = s.stat.name.replace("-", " ").toUpperCase();
              const progress = Math.min(s.base_stat / 150, 1) * 100;
              const barColor = s.base_stat > 60 ? "#4BC0C0" : "#FF6384";

              return (
                <View key={s.stat.name} style={styles.statRow}>
                  <Text style={styles.statLabel}>
                    {statName === "SPECIAL ATTACK"
                      ? "SP. ATK"
                      : statName === "SPECIAL DEFENSE"
                        ? "SP. DEF"
                        : statName}
                  </Text>
                  <Text style={styles.statValue}>{s.base_stat}</Text>
                  <View style={styles.barBackground}>
                    <View
                      style={[
                        styles.barFill,
                        { width: `${progress}%`, backgroundColor: barColor },
                      ]}
                    />
                  </View>
                </View>
              );
            })}
          </View>

          {/* Abilities */}
          <Text style={styles.sectionTitle}>Abilities</Text>
          <View style={styles.pillsRow}>
            {pokemon.abilities.map((a: any) => (
              <View
                key={a.ability.name}
                style={[styles.pill, { backgroundColor: "#81C784" }]}
              >
                <Text style={styles.pillText}>
                  {a.ability.name.replace("-", " ").toUpperCase()}
                </Text>
              </View>
            ))}
          </View>

          {/* Moves */}
          <Text style={styles.sectionTitle}>Moves</Text>
          <View style={styles.pillsRow}>
            {pokemon.moves.slice(0, 5).map((m: any) => (
              <View
                key={m.move.name}
                style={[styles.pill, { backgroundColor: "#64B5F6" }]}
              >
                <Text style={styles.pillText}>
                  {m.move.name.replace("-", " ").toUpperCase()}
                </Text>
              </View>
            ))}
          </View>

          <View style={{ height: 60 }} />
        </ScrollView>
      </View>
    </View>
  );
}
