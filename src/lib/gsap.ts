// Єдине місце, де налаштовується GSAP. Імпортуй звідси, не напряму з "gsap",
// і лише в клієнтських компонентах ("use client").
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };
