const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
  { name: "Sampaguita", moisture: 30 },
  { name: "Mint", moisture: 17 },
  { name: "Basil", moisture: 67 },
];

//I added three more plants to the list above. I also added a function that filters out the plants that need water based on their moisture level.
// The function returns a new array of plants that have a moisture level below 30.

function needsWater(list) {
  return list.filter((p) => p.moisture <= 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));
