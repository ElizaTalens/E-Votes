import React from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";

type Props = {
  fullName: string;
  onChangeFullName: (v: string) => void;
  studentId: string;
  onChangeStudentId: (v: string) => void;
  nimError?: string;
};

export default function VoterForm({
  fullName,
  onChangeFullName,
  studentId,
  onChangeStudentId,
  nimError,
}: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>Nama Lengkap</Text>

      <TextInput
        placeholder="Isi nama lengkap Anda"
        placeholderTextColor="#6b7a99"
        value={fullName}
        onChangeText={onChangeFullName}
        style={styles.input}
        autoCapitalize="words"
        autoCorrect={false}
        returnKeyType="done"
      />

      <Text style={styles.label}>NIM</Text>
      <TextInput
        placeholder="Masukkan NIM"
        placeholderTextColor="#6b7a99"
        value={studentId}
        onChangeText={onChangeStudentId}
        style={[styles.input, nimError && styles.inputError]}
        keyboardType="number-pad"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="done"
        maxLength={14}
      />
      {nimError ? <Text style={styles.errorText}>{nimError}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#0f1f44",
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: "#20356b",
    gap: 14,
    shadowColor: "#08112b",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 18,
  },
  label: { color: "#f8fbff", fontWeight: "600", fontSize: 16 },
  input: {
    backgroundColor: "#182f66",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#f8fbff",
    fontWeight: "600",
    borderWidth: 1,
    borderColor: "#3c5dac",
  },
  inputError: {
    borderColor: "#f87171",
  },
  errorText: {
    color: "#fca5a5",
    fontSize: 13,
    fontWeight: "500",
  },
});
