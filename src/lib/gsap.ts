"use client";

// Єдине місце, де налаштовується GSAP. Анімації імпортують gsap, useGSAP і плагіни звідси, а не з пакетів:
// так плагіни завжди зареєстровані до першої анімації.
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export { gsap, ScrollTrigger, SplitText, useGSAP };
