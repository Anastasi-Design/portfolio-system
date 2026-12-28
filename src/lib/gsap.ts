"use client";

// Єдине місце, де налаштовується GSAP. Анімації імпортують gsap, ScrollTrigger і useGSAP звідси, а не з пакетів:
// так плагіни завжди зареєстровані до першої анімації.
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };
