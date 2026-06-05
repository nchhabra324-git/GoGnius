const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'EnglishPractice.jsx');
let content = fs.readFileSync(filePath, 'utf-8');

// 1. Add user state and fetch inside EnglishPractice
if (!content.includes('const fetchUser = async () => {')) {
  content = content.replace(
    /const EnglishPractice = \(\) => {/,
    `const EnglishPractice = () => {
  const [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const res = await fetch('http://localhost:5000/api/profile', {
          headers: { 'Authorization': \`Bearer \${token}\` }
        });
        if (res.ok) {
          const data = await res.json();
          setUserProfile(data);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchUser();
  }, []);`
  );
}

// 2. Replace hardcoded streak
content = content.replace(
  /<div className="pill-text"><strong>12<\/strong><span>Day Streak<\/span><\/div>/,
  '<div className="pill-text"><strong>{userProfile ? userProfile.streak : 1}</strong><span>Day Streak</span></div>'
);

// 3. Replace hardcoded XP with user XP + session score
content = content.replace(
  /<div className="pill-text"><strong>{score}<\/strong><span>Total XP<\/span><\/div>/,
  '<div className="pill-text"><strong>{userProfile ? userProfile.totalXP + score : score}</strong><span>Total XP</span></div>'
);

fs.writeFileSync(filePath, content);
console.log('Fixed EnglishPractice.jsx');
