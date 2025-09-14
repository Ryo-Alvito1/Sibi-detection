import type { Metadata } from "next";
import Detector from "./Detector";

export const metadata: Metadata = {
  title: "Deteksi",
};

export default function DeteksiPage() {
  return <Detector />;
}
