const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '.gitignore');
let content = fs.readFileSync(filePath, 'utf-8');

if (!content.includes('.env')) {
  content += '\n# Environment Variables\n.env\n';
  fs.writeFileSync(filePath, content);
  console.log('.env added to .gitignore');
} else {
  console.log('.env already in .gitignore');
}
