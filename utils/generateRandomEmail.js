export function generateRandomEmail(name = "testuser") {
  const safeName = name.toLowerCase().replace(/\s+/g, "");
  const uniquePart = Date.now();

  return `${safeName}${uniquePart}@gmail.com`;
}
