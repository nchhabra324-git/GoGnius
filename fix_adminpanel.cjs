const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'AdminPanel.jsx');
let content = fs.readFileSync(filePath, 'utf-8');

// Replace useEffect
content = content.replace(
  /React\.useEffect\(\(\) => \{\s*const saved = JSON\.parse\(localStorage\.getItem\('wordOfTheDay'\)\);\s*if \(saved\) \{\s*setWotdWord\(saved\.word \|\| ''\);\s*setWotdPhonetic\(saved\.phonetic \|\| ''\);\s*setWotdDef\(saved\.def \|\| ''\);\s*setWotdExample\(saved\.example \|\| ''\);\s*\}\s*\}, \[\]\);/,
  `React.useEffect(() => {
    const fetchWotd = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:5000/api/wotd', {
          headers: { 'Authorization': \`Bearer \${token}\` }
        });
        if (res.ok) {
          const saved = await res.json();
          setWotdWord(saved.word || '');
          setWotdPhonetic(saved.phonetic || '');
          setWotdDef(saved.def || '');
          setWotdExample(saved.example || '');
        }
      } catch (err) {
        console.error("Failed to fetch WOTD");
      }
    };
    fetchWotd();
  }, []);`
);

// Replace handleWotdSave
content = content.replace(
  /const handleWotdSave = \(\) => \{\s*const wotdData = \{\s*word: wotdWord,\s*phonetic: wotdPhonetic,\s*def: wotdDef,\s*example: wotdExample\s*\};\s*localStorage\.setItem\('wordOfTheDay', JSON\.stringify\(wotdData\)\);\s*setWotdStatus\('Saved successfully!'\);\s*setTimeout\(\(\) => setWotdStatus\(''\), 3000\);\s*\};/,
  `const handleWotdSave = async () => {
    try {
      const wotdData = {
        word: wotdWord,
        phonetic: wotdPhonetic,
        def: wotdDef,
        example: wotdExample
      };
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/wotd/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': \`Bearer \${token}\`
        },
        body: JSON.stringify(wotdData)
      });
      if (res.ok) {
        setWotdStatus('Saved successfully to database!');
      } else {
        setWotdStatus('Failed to save to database.');
      }
    } catch (err) {
      setWotdStatus('Network error.');
    }
    setTimeout(() => setWotdStatus(''), 3000);
  };`
);

fs.writeFileSync(filePath, content);
console.log('Fixed AdminPanel.jsx');
