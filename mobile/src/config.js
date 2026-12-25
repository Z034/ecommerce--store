export const API_URL = "http://192.168.100.5:3000/api";

const IMAGE_BASE = "https://starry-gallery-store.vercel.app";

export const imageSource = (url) => ({
  uri: url && url.startsWith("http") ? url : `${IMAGE_BASE}${url}`,
});