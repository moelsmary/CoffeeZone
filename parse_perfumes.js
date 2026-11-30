const fs = require('fs');
const path = require('path');

const dir = 'D:/coffee-hub/public/images/perfumes';
const files = fs.readdirSync(dir);

files.forEach(f => {
  const clean = f.replace(/\s+/g, '_');
  if (clean !== f) {
    fs.renameSync(path.join(dir, f), path.join(dir, clean));
    console.log('Renamed:', f, '->', clean);
  }
});

// Read and display text contents
for (let i = 1; i <= 7; i++) {
  const p = path.join(dir, `as_${i}.txt`);
  if (fs.existsSync(p)) {
    console.log(`=== as_${i}.txt ===`);
    console.log(fs.readFileSync(p, 'utf8'));
  }
}
