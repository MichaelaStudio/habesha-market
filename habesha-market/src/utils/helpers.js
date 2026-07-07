export const slugify = (text) => {
  return text
    .toLowerCase()
    .trim()
    .replace(/ /g, "-")
    .replace(/[^\w-]+/g, "");
};

export const truncate = (text, length = 100) => {
  if (!text) return "";
  return text.length > length
    ? text.substring(0, length) + "..."
    : text;
};

export const isEmpty = (value) => {
  return (
    value === null ||
    value === undefined ||
    value === "" ||
    (Array.isArray(value) && value.length === 0)
  );
};

export const delay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const COLOR_MAP = {
  'Black': '#000000',
  'White': '#ffffff',
  'Grey': '#9ca3af',
  'Red': '#ef4444',
  'Blue': '#3b82f6',
  'Green': '#22c55e',
  'Yellow': '#eab308',
  'Brown': '#78350f',
  'Gold': '#eab308',
  'Silver': '#9ca3af'
};

export const getColorCode = (colorName) => {
  return COLOR_MAP[colorName] || '#e5e7eb';
};