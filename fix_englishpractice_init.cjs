const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'EnglishPractice.jsx');
let content = fs.readFileSync(filePath, 'utf-8');

// Replace initialState logic
content = content.replace(
  /const initialState = \(\(\) => \{[\s\S]*?\}\)\(\);/,
  `const initialState = (() => {
    if (location.state?.module && location.state?.topic) {
      return { module: location.state.module, topic: location.state.topic };
    }
    // Default to first module while loading from DB
    return { 
      module: { ...englishData[0].modules[0], phase: englishData[0].level }, 
      topic: englishData[0].modules[0].topics[0] 
    };
  })();`
);

// Add fetchInit to the existing useEffect or a new one below setActiveTopic
content = content.replace(
  /const \[activeTopic, setActiveTopic\] = useState\(initialState\.topic\);/,
  `const [activeTopic, setActiveTopic] = useState(initialState.topic);

  useEffect(() => {
    const fetchInit = async () => {
      if (location.state?.module && location.state?.topic) return;
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const res = await fetch('http://localhost:5000/api/progress/English', {
          headers: { 'Authorization': \`Bearer \${token}\` }
        });
        if (res.ok) {
          const data = await res.json();
          const completedC = data.completedChapters || [];
          const completedT = data.completedTopics || [];
          
          let targetModule = null;
          outerLoop:
          for (const stage of englishData) {
            for (const mod of stage.modules) {
              if (!completedC.includes(mod.id)) {
                targetModule = { ...mod, phase: stage.level };
                break outerLoop;
              }
            }
          }
          if (!targetModule) {
            const lastStage = englishData[englishData.length - 1];
            targetModule = { ...lastStage.modules[lastStage.modules.length - 1], phase: lastStage.level };
          }
          const firstIncomplete = targetModule.topics.find(t => !completedT.includes(t)) || targetModule.topics[0];
          
          setActiveModule(targetModule);
          setActiveTopic(firstIncomplete);
        }
      } catch (err) {
        console.error("Failed to load initial progress", err);
      }
    };
    fetchInit();
  }, [location.state]);`
);

fs.writeFileSync(filePath, content);
console.log('Fixed EnglishPractice async load');
