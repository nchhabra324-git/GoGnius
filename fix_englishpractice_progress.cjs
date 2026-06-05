const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'EnglishPractice.jsx');
let content = fs.readFileSync(filePath, 'utf-8');

const target = `await fetch('http://localhost:5000/api/progress/topic', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': \`Bearer \${token}\` },
            body: JSON.stringify({ subject: 'English', topic: activeTopic, incorrectQuestions: [] })
          });
          
          const maxScore = quizQuestions.length * 10;
          // Calculate score based on actual MCQ correct vs wrong. We can assume max score for simplicity if score > maxScore 
          const currentPercent = (score / (maxScore || 10)) * 100;
          
          await fetch('http://localhost:5000/api/progress/chapter', {
             method: 'POST',
             headers: { 'Content-Type': 'application/json', 'Authorization': \`Bearer \${token}\` },
             body: JSON.stringify({ subject: 'English', chapterId: activeModule.id, score: currentPercent })
          });`;

const replacement = `const maxScore = quizQuestions.length * 10;
          const currentPercent = (score / (maxScore || 10)) * 100;

          await fetch('http://localhost:5000/api/progress/topic', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': \`Bearer \${token}\` },
            body: JSON.stringify({ 
              subject: 'English', 
              topic: activeTopic, 
              chapterId: activeModule.id,
              chapterTopics: activeModule.topics,
              score: currentPercent,
              incorrectQuestions: [] 
            })
          });`;

content = content.replace(target, replacement);

fs.writeFileSync(filePath, content);
console.log('Fixed EnglishPractice progress POST');
