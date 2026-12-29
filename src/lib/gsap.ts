// Єдине місце, де налаштовується GSAP. Імпортуй звідси, не напряму з "gsap",
// і лише в клієнтських компонентах ("use client").
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger, Draggable);

/** Умови для `gsap.matchMedia()`: callback виконується за будь-якого значення налаштування «зменшити рух». */
const motionQueries = {
  full: "(prefers-reduced-motion: no-preference)",
  calm: "(prefers-reduced-motion: reduce)",
};

export { Draggable, gsap, motionQueries, ScrollTrigger, useGSAP };
