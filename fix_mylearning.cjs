const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'MyLearning.jsx');
let content = fs.readFileSync(filePath, 'utf-8');

// 1. Add useState, useEffect, and fetch
content = content.replace(
  /import React from 'react';/, 
  "import React, { useState, useEffect } from 'react';"
);

content = content.replace(
  /const MyLearning = \(\) => {/, 
  `const MyLearning = () => {
  const [user, setUser] = useState(null);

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
          setUser(data);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchUser();
  }, []);`
);

// 2. Replace Header Stats
content = content.replace(
  /<div className="pill-text"><strong>12<\/strong><span>Day Streak<\/span><\/div>/,
  '<div className="pill-text"><strong>{user ? user.streak : 0}</strong><span>Day Streak</span></div>'
);

content = content.replace(
  /<div className="pill-text"><strong>Advanced<\/strong><span>Current Batch<\/span><\/div>/,
  '<div className="pill-text"><strong>{user ? user.englishPhase : "Beginner"}</strong><span>Current Batch</span></div>'
);

// 3. Replace Progress Bars
content = content.replace(
  /<div className="p-bar"><div className="p-fill english-bg" style={{width: '45%'}}><\/div><\/div>\s*<span>45%<\/span>/,
  `<div className="p-bar"><div className="p-fill english-bg" style={{width: \`\${user && user.totalXP > 0 ? Math.min(user.totalXP/10, 100) : 0}%\`}}></div></div>
                <span>{user && user.totalXP > 0 ? Math.min(Math.floor(user.totalXP/10), 100) : 0}%</span>`
);

content = content.replace(
  /<div className="p-bar"><div className="p-fill maths-bg" style={{width: '60%'}}><\/div><\/div>\s*<span>60%<\/span>/,
  `<div className="p-bar"><div className="p-fill maths-bg" style={{width: \`\${user && user.totalXP > 0 ? Math.min(user.totalXP/10, 100) : 0}%\`}}></div></div>
                <span>{user && user.totalXP > 0 ? Math.min(Math.floor(user.totalXP/10), 100) : 0}%</span>`
);

content = content.replace(
  /<div className="p-bar"><div className="p-fill apt-bg" style={{width: '30%'}}><\/div><\/div>\s*<span>30%<\/span>/,
  `<div className="p-bar"><div className="p-fill apt-bg" style={{width: \`\${user && user.totalXP > 0 ? Math.min(user.totalXP/10, 100) : 0}%\`}}></div></div>
                <span>{user && user.totalXP > 0 ? Math.min(Math.floor(user.totalXP/10), 100) : 0}%</span>`
);

fs.writeFileSync(filePath, content);
console.log('Fixed MyLearning.jsx');
