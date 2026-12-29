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

/**
 * Прибирає інлайн-стилі, які лишив GSAP на елементі й словах у ньому. Потрібно після повернення
 * на сторінку: відкат анімації може повернути прозорий початковий стан (Next лише ховає сторінку).
 */
function resetMotion(el: Element) {
  [el, ...el.querySelectorAll("[data-intro-word]")].forEach((node) => node.removeAttribute("style"));
}

export { Draggable, gsap, motionQueries, resetMotion, ScrollTrigger, useGSAP };
