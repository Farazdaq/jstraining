/**
 * Hash Table / Map
 * ----------------
 * Stores data as key-value pairs.
 * Access, insert, delete: O(1) average.
 * Used in: caching, dictionaries, frequency counting.
 */

let map = new Map();
map.set("name", "Farazdaq");
map.set("age", 28);

console.log(map.get("name")); // Farazdaq
map.delete("age");
console.log(map.has("age")); // false
