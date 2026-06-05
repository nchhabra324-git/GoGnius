const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'EnglishPractice.jsx');
let content = fs.readFileSync(filePath, 'utf-8');

// Replace useEffect for WOTD
content = content.replace(
  /useEffect\(\(\) => \{\s*const saved = JSON\.parse\(localStorage\.getItem\('wordOfTheDay'\)\);\s*if \(saved && saved\.word\) \{\s*setWotdData\(saved\);\s*\}\s*\}, \[\]\);/,
  `useEffect(() => {
    const fetchWotd = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:5000/api/wotd', {
          headers: { 'Authorization': \`Bearer \${token}\` }
        });
        if (res.ok) {
          const saved = await res.json();
          if (saved && saved.word) {
            setWotdData(saved);
          }
        }
      } catch (err) {
        console.error("Failed to fetch WOTD", err);
      }
    };
    fetchWotd();
  }, []);`
);

fs.writeFileSync(filePath, content);
console.log('Fixed EnglishPractice.jsx WOTD');
