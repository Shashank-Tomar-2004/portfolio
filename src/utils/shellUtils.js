import { useEffect, useState } from "react";

const GSAP_URL = "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js";
let gsapPromise = null;

const loadGsap = () => {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (window.gsap) return Promise.resolve(window.gsap);
  if (gsapPromise) return gsapPromise;
  gsapPromise = new Promise((resolve) => {
    const existing = document.querySelector(`script[src="${GSAP_URL}"]`);
    if (existing) {
      existing.addEventListener("load", () => resolve(window.gsap || null), {
        once: true,
      });
      existing.addEventListener("error", () => resolve(null), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = GSAP_URL;
    script.async = true;
    script.onload = () => resolve(window.gsap || null);
    script.onerror = () => resolve(null);
    document.head.appendChild(script);
  });
  return gsapPromise;
};

export const animateWithGsap = async (element, from, to) => {
  if (!element) return;
  const gsap = await loadGsap();
  if (!gsap) {
    Object.assign(element.style, from);
    requestAnimationFrame(() => {
      Object.assign(element.style, to);
    });
    return;
  }
  gsap.fromTo(element, from, to);
};

export const useMediaQuery = (query) => {
  const getMatches = () =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false;
  const [matches, setMatches] = useState(getMatches);

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    const onChange = () => setMatches(mediaQuery.matches);
    onChange();
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, [query]);

  return matches;
};

export const normalizeUrl = (value) => {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.includes("localhost") || trimmed.includes(".")) {
    return `https://${trimmed}`;
  }
  return `https://www.google.com/search?igu=1&q=${encodeURIComponent(trimmed)}`;
};

export const callGeminiAPI = async (prompt) => {
  try {
    const response = await fetch("/api/gemini", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });
    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.error || "AI request failed.");
    }
    return result.text;
  } catch (error) {
    return `I could not reach the AI service right now: ${error.message}`;
  }
};

const createSystemSound = () => {
  let context;
  return async (volume, muted) => {
    if (muted || volume <= 0) return false;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return false;
    if (!context || context.state === "closed") {
      context = new AudioContextClass();
    }
    if (context.state === "suspended") {
      await context.resume();
    }
    const now = context.currentTime;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(520, now);
    oscillator.frequency.linearRampToValueAtTime(760, now + 0.12);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.01, volume / 140), now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.24);
    return true;
  };
};

export const systemSound = createSystemSound();

export const calculateExpression = (expression) => {
  if (!/^[\d+\-*/%.()\s]+$/.test(expression)) {
    throw new Error("Invalid expression");
  }
  const tokens = expression.match(/\d*\.?\d+|[+\-*/%()]/g) || [];
  const precedence = { "+": 1, "-": 1, "*": 2, "/": 2, "%": 2 };
  const values = [];
  const operators = [];

  const applyOperator = () => {
    const operator = operators.pop();
    const right = values.pop();
    const left = values.pop();
    if (left === undefined || right === undefined) {
      throw new Error("Invalid expression");
    }
    if (operator === "+") values.push(left + right);
    if (operator === "-") values.push(left - right);
    if (operator === "*") values.push(left * right);
    if (operator === "/") values.push(left / right);
    if (operator === "%") values.push(left % right);
  };

  tokens.forEach((token) => {
    if (!Number.isNaN(Number(token))) {
      values.push(Number(token));
      return;
    }
    if (token === "(") {
      operators.push(token);
      return;
    }
    if (token === ")") {
      while (operators.length && operators[operators.length - 1] !== "(") {
        applyOperator();
      }
      operators.pop();
      return;
    }
    while (
      operators.length &&
      precedence[operators[operators.length - 1]] >= precedence[token]
    ) {
      applyOperator();
    }
    operators.push(token);
  });

  while (operators.length) {
    applyOperator();
  }
  if (values.length !== 1 || !Number.isFinite(values[0])) {
    throw new Error("Invalid expression");
  }
  return String(values[0]);
};