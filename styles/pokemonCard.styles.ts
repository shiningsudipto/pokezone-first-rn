import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");
const columnWidth = (width - 40) / 2;

export const pokemonCardStyles = StyleSheet.create({
  cardContainer: {
    width: columnWidth,
    padding: 8,
    marginBottom: 12,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    overflow: "hidden",
  },
  pokemonImage: {
    width: 60,
    height: 60,
    marginBottom: 8,
    marginTop: 4,
  },
  pokemonName: {
    fontSize: 12,
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: 6,
  },
  typesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 4,
    marginBottom: 12,
  },
  typeBadge: {
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 8,
  },
  typeText: {
    color: "#fff",
    fontSize: 8,
    fontWeight: "bold",
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    paddingHorizontal: 4,
    marginTop: "auto",
  },
  levelText: {
    fontSize: 10,
    color: "#666",
    fontWeight: "600",
  },
});
