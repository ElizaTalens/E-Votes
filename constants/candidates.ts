import { ImageSourcePropType } from "react-native";

type Candidate = {
  key: "a" | "b";
  name: string;
  photo: ImageSourcePropType;
  vision: string;
};

export const CANDIDATES: Candidate[] = [
  {
    key: "a",
    name: "Lany Jenkein",
    photo: require("../assets/images/lany.jpg"),
    vision: "Membangun himpunan yang transparan lewat program mentoring dan teknologi.",
  },
  {
    key: "b",
    name: "Soy Pablo",
    photo: require("../assets/images/pablo.jpg"),
    vision: "Fokus pada kolaborasi lintas angkatan serta pengabdian masyarakat rutin.",
  },
];
