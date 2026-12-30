"use client";

import { useEffect } from "react";
import { animar } from "@/lib/animar";

export function Animaciones() {
  useEffect(() => animar(), []);
  return null;
}
