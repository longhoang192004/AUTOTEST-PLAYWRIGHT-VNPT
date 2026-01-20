const fs = require('fs');
const path = require('path');

function readCsv(filePath) {
  const absPath = path.resolve(__dirname, '..', filePath);
  const content = fs.readFileSync(absPath, 'utf-8').trim();

  const [header, ...rows] = content.split('\n');
  const keys = header.split(',');

  return rows.map(row => {
    const values = row.split(',');
    const obj = {};
    keys.forEach((k, i) => {
      obj[k.trim()] = values[i].trim();
    });
    return obj;
  });
}

module.exports = { readCsv };
