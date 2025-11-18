import React from "react";
import { View, Text, Image, StyleSheet, Pressable, ImageSourcePropType } from "react-native";

type Props = {
  label?: string;
  name: string;
  vision: string;
  photo: ImageSourcePropType;
  votes: number;
  locked?: boolean;
  selected?: boolean;
  onPress: () => void;
};

export default function CandidateCard({
  label,
  name,
  vision,
  photo,
  votes,
  locked,
  selected,
  onPress,
}: Props) {
  const isLocked = Boolean(locked);

  return (
    <View style={[styles.card, selected && styles.cardSelected]}>
      <View style={styles.illustration}>
        <Image source={photo} style={styles.photo} resizeMode="cover" />
      </View>

      <View style={styles.body}>
        {label ? <Text style={styles.label}>{label}</Text> : null}
        <Text style={styles.name} numberOfLines={2} ellipsizeMode="tail">
          {name}
        </Text>
        <Text style={styles.vision} numberOfLines={4} ellipsizeMode="tail">
          {vision}
        </Text>

        <View style={styles.footer}>
          <View style={styles.tallyCard}>
            <Text style={styles.tallyLabel}>Total Suara</Text>
            <Text style={styles.tallyValue}>{votes}</Text>
          </View>

          <Pressable
            onPress={onPress}
            disabled={isLocked}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.voteButton,
              isLocked && styles.voteButtonLocked,
              pressed && !isLocked && styles.voteButtonPressed,
            ]}
          >
            <Text
              style={[
                styles.voteButtonText,
                isLocked && styles.voteButtonTextLocked,
              ]}
            >
              {selected ? "Dipilih" : "Pilih Kandidat"}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    flexDirection: "column",
    minHeight: 220,
    backgroundColor: "#12285a",
    borderRadius: 26,
    borderWidth: 1,
    borderColor: "#2a3e79",
    padding: 16,
    gap: 14,
    shadowColor: "#050e24",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    overflow: "hidden",
  },
  cardSelected: {
    borderColor: "#4f7dff",
    shadowColor: "#4f7dff",
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.35,
    shadowRadius: 22,
  },
  illustration: {
    backgroundColor: "#0d1a3e",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#1b2d61",
    overflow: "hidden",
    width: "100%",
    aspectRatio: 3 / 2,
  },
  photo: { width: "100%", height: "100%" },
  body: {
    flex: 1,
    gap: 10,
    paddingVertical: 4,
    flexShrink: 1,
  },
  label: {
    textAlign: "left",
    color: "#a5b9ff",
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  name: { fontSize: 20, fontWeight: "700", color: "#f8fbff" },
  vision: {
    fontSize: 14,
    lineHeight: 20,
    color: "#d7e1ff",
    flexShrink: 1,
  },
  footer: {
    marginTop: 8,
    width: "100%",
    flexDirection: "row",
    gap: 12,
  },
  tallyCard: {
    backgroundColor: "#1a3070",
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#2f4a97",
    alignItems: "center",
    flex: 0.45,
  },
  tallyLabel: {
    color: "#b8c6ff",
    fontSize: 12,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  tallyValue: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 24,
    marginTop: 4,
  },
  voteButton: {
    backgroundColor: "#08122b",
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 12,
    alignItems: "center",
    justifyContent: "center",
    flex: 0.55,
  },
  voteButtonLocked: {
    backgroundColor: "#111b33",
    borderWidth: 1,
    borderColor: "#1c2a46",
  },
  voteButtonPressed: {
    backgroundColor: "#1b3d7a",
  },
  voteButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
    letterSpacing: 0.3,
  },
  voteButtonTextLocked: {
    color: "#99a7d8",
  },
});
