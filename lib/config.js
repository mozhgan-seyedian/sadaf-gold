
export const API_BASE = process.env.NEXT_PUBLIC_API_BASE;
export const IMAGE_BASE = process.env.NEXT_PUBLIC_IMAGE_BASE;

// ساخت آدرس API
export function apiUrl(endpoint) {
  return API_BASE + "/" + endpoint;
}

// ساخت آدرس تصویر
export function imageUrl(path) {
  return IMAGE_BASE + "/" + path;
}
