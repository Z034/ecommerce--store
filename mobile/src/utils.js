import { imageSource } from "./config";

export const CURRENCY = "DA";
export const formatPrice = (n) => `${n} ${CURRENCY}`;
export const pad = (n) => String(n).padStart(2, "0");

export const heroSource = imageSource("/images/hero.png");
export const artworkSource = (p) => imageSource(p.image || p.imageUrl || p.img);