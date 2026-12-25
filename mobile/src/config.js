export const API_URL = "http://192.168.100.5:3000/api";

const IMAGE_BASE = API_URL.replace(/\/api$/, "");

export const imageSource = (url) => {
  if (!url) return undefined;
  if (url.startsWith("http")) return { uri: url };
  const clean = url.replace(/^\/public/, "");
  return { uri: `${IMAGE_BASE}${clean}` };
};

export const productImage = (p) => imageSource(p.image || p.imageUrl || p.img);