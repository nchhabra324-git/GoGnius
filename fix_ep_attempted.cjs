const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'EnglishPractice.jsx');
let content = fs.readFileSync(filePath, 'utf-8');

const target = `const completedC = data.completedChapters || [];
          const completedT = data.completedTopics || [];
          
          let targetModule = null;`;

const replacement = `const completedC = data.completedChapters || [];
          const completedT = data.completedTopics || [];
          const attemptedT = data.attemptedTopics || [];
          
          let targetModule = null;`;

content = content.replace(target, replacement);

const target2 = `const firstIncomplete = targetModule.topics.find(t => !completedT.includes(t)) || targetModule.topics[0];`;
const replacement2 = `const firstIncomplete = targetModule.topics.find(t => !attemptedT.includes(t)) || targetModule.topics.find(t => !completedT.includes(t)) || targetModule.topics[0];`;

content = content.replace(target2, replacement2);

fs.writeFileSync(filePath, content);
console.log('Fixed EnglishPractice async load with attemptedT');
