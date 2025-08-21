const fs = require('fs');

exports.readJSON = (file) => {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf-8'));
  } catch (err) {
    return [];
  }
};

exports.writeJSON = (file, data) => {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
};
