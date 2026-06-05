const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src', 'components');

const dynamicAvatarBase = `
          <div className="profile-nav-base">
            <Bell size={18} className="text-gray cursor-pointer hover-effect" />
            {(() => {
              const uStr = localStorage.getItem('currentUser');
              const u = uStr ? JSON.parse(uStr) : null;
              return u ? (
                <Link to="/profile" className="profile-btn-base" style={{textDecoration: 'none'}}>
                  {u.photo ? (
                     <img src={u.photo} alt="Profile" className="avatar-img-base" style={{objectFit: 'cover'}} />
                  ) : (
                     <div className="avatar-img-base" style={{background: 'linear-gradient(135deg, #3b82f6, #059669)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold'}}>
                       {u.name.charAt(0).toUpperCase()}
                     </div>
                  )}
                  <span>{u.name.split(' ')[0]}</span>
                  <ChevronDown size={14} className="text-gray"/>
                </Link>
              ) : (
                <Link to="/auth" style={{ background: '#0f172a', color: 'white', padding: '0.5rem 1.2rem', borderRadius: '8px', fontWeight: '600', textDecoration: 'none', fontSize: '0.85rem' }}>
                  Sign In
                </Link>
              );
            })()}
          </div>
`;

const dynamicAvatarDash = `
          <div className="dash-profile">
            <Bell size={18} className="text-gray cursor-pointer hover-effect" />
            {(() => {
              const uStr = localStorage.getItem('currentUser');
              const u = uStr ? JSON.parse(uStr) : null;
              return u ? (
                <Link to="/profile" className="profile-btn" style={{textDecoration: 'none'}}>
                  {u.photo ? (
                     <img src={u.photo} alt="Profile" className="avatar-img" style={{objectFit: 'cover'}} />
                  ) : (
                     <div className="avatar-img" style={{background: 'linear-gradient(135deg, #3b82f6, #059669)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold'}}>
                       {u.name.charAt(0).toUpperCase()}
                     </div>
                  )}
                  <span>{u.name.split(' ')[0]}</span>
                  <ChevronDown size={14} className="text-gray"/>
                </Link>
              ) : (
                <Link to="/auth" style={{ background: '#0f172a', color: 'white', padding: '0.5rem 1.2rem', borderRadius: '8px', fontWeight: '600', textDecoration: 'none', fontSize: '0.85rem' }}>
                  Sign In
                </Link>
              );
            })()}
          </div>
`;

const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf-8');
  let changed = false;

  // Replace Header Avatar Blocks
  const oldBaseBlockRegex = /<div className="profile-nav-base">[\s\S]*?<\/Link>\s*\)\s*:\s*\([\s\S]*?<\/Link>\s*\)\}\s*<\/div>/g;
  if (oldBaseBlockRegex.test(content) && file !== 'Hero.jsx' && file !== 'Dashboard.jsx' && file !== 'AdminPanel.jsx') {
    content = content.replace(oldBaseBlockRegex, dynamicAvatarBase.trim());
    changed = true;
  }
  
  // Dashboard Bot Message
  if (file === 'Dashboard.jsx') {
    content = content.replace(
      /Hi Swayam! 👋<br \/>/g, 
      "Hi {user ? user.name.split(' ')[0] : 'Learner'}! 👋<br />"
    );
    changed = true;
  }

  // EnglishPractice Bot Message & old header
  if (file === 'EnglishPractice.jsx') {
    content = content.replace(
      /Hi Swayam!/g, 
      "Hi ${JSON.parse(localStorage.getItem('currentUser'))?.name.split(' ')[0] || 'Learner'}!"
    );
    // English practice might have the older dash-profile or profile-nav-base. It has dash-profile! Let's check for it:
    const regexOldDash = /<div className="dash-profile">[\s\S]*?<\/Link>\s*\):\s*\([\s\S]*?<\/Link>\s*\)\}\s*<\/div>/g;
    if (regexOldDash.test(content)) {
      content = content.replace(regexOldDash, dynamicAvatarDash.trim());
    } else {
      // In case it hasn't been replaced by the prev script
      const originalStaticDash = /<div className="dash-profile">[\s\S]*?<span>Swayam<\/span>[\s\S]*?<\/div>\s*<\/div>/g;
      if (originalStaticDash.test(content)) {
        content = content.replace(originalStaticDash, dynamicAvatarDash.trim());
      }
    }
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(filePath, content);
    console.log('Fixed names in ' + file);
  }
}
