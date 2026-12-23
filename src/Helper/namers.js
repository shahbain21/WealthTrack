// Turns an asset type key into a display name.
// Example: cleanName("real_estate") => "Real Estate", cleanName("stocks") => "Stocks"

function cleanName(str) {
  return str
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// Write a function that takes a string and replaces any spaces with underscores and makes the entire thing lowercase.
// Example: cleanName("Hello World") => "hello_world"

function underscoreName(str) {
   return str.toLowerCase().split(" ").join("_");
}

export { cleanName, underscoreName };