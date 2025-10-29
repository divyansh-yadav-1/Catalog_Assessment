import fs from "fs";

function lagrangeAtZero(xVals, yVals) {
  const k = xVals.length;
  let sum = 0n;

  for (let i = 0; i < k; i++) {
    let num = 1n;
    let den = 1n;
    const xi = BigInt(xVals[i]);

    for (let j = 0; j < k; j++) {
      if (i === j) continue;
      const xj = BigInt(xVals[j]);
      num *= -xj;
      den *= xi - xj;
    }

    const li = num / den;
    sum += yVals[i] * li;
  }

  return sum;
}

function readPoints(fileName) {
  const data = JSON.parse(fs.readFileSync(fileName, "utf8"));
  const k = data.keys.k;
  const xVals = [];
  const yVals = [];

  for (const [key, item] of Object.entries(data)) {
    if (key === "keys") continue;
    const base = parseInt(item.base);
    const value = BigInt(parseInt(item.value, base));
    xVals.push(parseInt(key));
    yVals.push(value);
  }

  const sorted = xVals.map((x, i) => ({ x, y: yVals[i] }))
    .sort((a, b) => a.x - b.x)
    .slice(0, k);

  return { 
    xVals: sorted.map(p => p.x), 
    yVals: sorted.map(p => p.y) 
  };
}

function findSecret(fileName) {
  const { xVals, yVals } = readPoints(fileName);
  const rawSecret = lagrangeAtZero(xVals, yVals);

  const MOD = 2n ** 256n;
  const finalSecret = ((rawSecret % MOD) + MOD) % MOD; 

  console.log(`Secret for ${fileName}:`, finalSecret.toString());
}

findSecret("testcase1.json");
findSecret("testcase2.json");
