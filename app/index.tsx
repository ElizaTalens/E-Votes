import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import VoterForm from "@/components/VoterForm";
import CandidateCard from "@/components/CandidateCard";
import { CANDIDATES } from "@/constants/candidates";
import { useVotes } from "@/constants/useVotes";

export default function HomeScreen() {
  const {
    fullName,
    setFullName,
    studentId,
    setStudentId,
    hasVoted,
    tally,
    vote,
    selectedCandidate,
  } = useVotes();

  const handleVote = (key: "a" | "b", displayName: string) => {
    const trimmedName = fullName.trim();
    const trimmedId = studentId.trim();
    if (!trimmedName || !trimmedId) {
      Alert.alert("Data belum lengkap", "Isi Nama Lengkap dan NIM terlebih dahulu.");
      return;
    }
    if (trimmedId.length !== 14) {
      Alert.alert("NIM tidak valid", "NIM harus berjumlah 14 karakter.");
      return;
    }
    if (hasVoted) {
      Alert.alert("Sudah memilih", "Anda hanya dapat memilih satu kali.");
      return;
    }
    Alert.alert(
      "Konfirmasi Pilihan",
      `Anda dengan Nama ${trimmedName} dan NIM ${trimmedId}, apakah yakin memilih ${displayName}?`,
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Ya, Pilih",
          onPress: () => vote(key, displayName),
        },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.hero}>
          <Text style={styles.heroEyebrow}>Pemilihan Ketua Himpunan</Text>
          <Text style={styles.heroDescription}>
            Berikan suara terbaikmu untuk menentukan ketua himpunan periode ini. Pastikan data
            pemilih sudah lengkap sebelum mengirim suara.
          </Text>
        </View>

        <VoterForm
          fullName={fullName}
          onChangeFullName={setFullName}
          studentId={studentId}
          onChangeStudentId={setStudentId}
          nimError={
            studentId && studentId.trim().length > 0 && studentId.trim().length !== 14
              ? "NIM harus tepat 14 karakter"
              : undefined
          }
        />

        <View style={styles.row}>
          {CANDIDATES.map((c, index) => (
            <CandidateCard
              key={c.key}
              label={`Kandidat ${index + 1}`}
              name={c.name}
              vision={c.vision}
              photo={c.photo}
              votes={tally[c.key]}
              locked={hasVoted && selectedCandidate?.key !== c.key}
              selected={selectedCandidate?.key === c.key}
              onPress={() => handleVote(c.key, c.name)}
            />
          ))}
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#e6efff" },
  scroll: { backgroundColor: "#e6efff" },
  container: { padding: 20, gap: 20 },
  hero: {
    borderRadius: 24,
    paddingVertical: 16,
    paddingHorizontal: 18,
    backgroundColor: "#132b63",
    alignItems: "center",
    gap: 8,
    borderWidth: 2,
    borderColor: "#0a1a3b",
    shadowColor: "#08112b",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
  },
  heroEyebrow: {
    color: "#f4f7ff",
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
  },
  heroDescription: {
    color: "#cfd8ff",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
  row: {
    flexDirection: "column",
    gap: 16,
  },
});
