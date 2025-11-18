import { useState } from "react";
import { Alert } from "react-native";

type Key = "a" | "b";

type SelectedInfo = {
  key: Key;
  name: string;
};

export function useVotes() {
  const [fullName, setFullName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [hasVoted, setHasVoted] = useState(false);
  const [tally, setTally] = useState<Record<Key, number>>({ a: 0, b: 0 });
  const [selectedCandidate, setSelectedCandidate] = useState<SelectedInfo | null>(null);

  const resetLocal = () => {
    setHasVoted(false);
    setFullName("");
    setStudentId("");
    setSelectedCandidate(null);
  };

  const vote = (key: Key, displayName: string) => {
    setTally((prev) => ({ ...prev, [key]: prev[key] + 1 }));
    setHasVoted(true);
    setSelectedCandidate({ key, name: displayName });
    const trimmedName = fullName.trim();
    const trimmedId = studentId.trim();
    const identity = [trimmedName, trimmedId].filter(Boolean).join(" / ") || "Pemilih";
    Alert.alert(
      "Terima kasih!",
      `Suara atas Nama ${trimmedName} dengan NIM ${trimmedId} untuk kandidat ${displayName} telah tercatat.`,
      [
        { text: "Tutup", onPress: resetLocal },
      ]
    );
  };

  return {
    fullName,
    setFullName,
    studentId,
    setStudentId,
    hasVoted,
    tally,
    selectedCandidate,
    vote,
    resetLocal,
  };
}
