const translations = {
  en: {
    skip:'Skip to content',navVision:'Our perspective',navAbout:'About Curvima',contact:'Contact',company:'SHAPING WHAT’S NEXT',headline1:'Intelligence,',headline2:'in the making.',heroDescription:'Starting with an idea. Exploring what technology can bring to everyday life.',discover:'Explore our perspective',preview:'A new chapter is taking shape',scroll:'Scroll to explore',visionLabel:'OUR PERSPECTIVE',visionNote:'Start with a real need.',vision1:'Good technology.',vision2:'Less complexity.',visionBody:'We care about the difference technology makes: more natural interactions, less repetition, and more room for everyday life. This is the direction we want to explore.',principle1:'Begin with understanding',principle1Body:'Understand the problem before looking for a meaningful technical answer.',principle2:'Connect to the real world',principle2Body:'Bring digital possibilities closer to the needs of everyday life.',principle3:'Make it feel natural',principle3Body:'Let technology handle the complexity. Let people enjoy the simplicity.',aboutLabel:'ABOUT CURVIMA',about1:'Every possibility',about2:'starts with exploration.',aboutBody:'We are Curvima Tech. We are shaping our next steps and making room for new ideas. This is where we will share what we learn and build along the way.',comingSoon:'In the making. Moving forward.',contactLabel:'LET’S CONNECT',contactTitle:'It starts with a conversation.',contactBody:'Have an idea, or simply curious about Curvima? We’d love to hear from you.',copy:'Copy email',footerCompany:'',footerPreview:'Website preview',backTop:'Back to top'
  }
};
const elements = [...document.querySelectorAll('[data-i18n]')];
const chinese = Object.fromEntries(elements.map(el => [el.dataset.i18n, el.textContent]));
const languageButton = document.querySelector('#language');
let language = 'zh';
function setLanguage(next) {
  language = next;
  const dictionary = next === 'en' ? translations.en : chinese;
  for (const el of elements) el.textContent = dictionary[el.dataset.i18n];
  document.documentElement.lang = next === 'en' ? 'en' : 'zh-CN';
  languageButton.textContent = next === 'en' ? '中文' : 'EN';
  languageButton.setAttribute('aria-label', next === 'en' ? '切换为中文' : 'Switch to English');
  document.querySelector('.brand').setAttribute('aria-label', next === 'en' ? 'Curvima Tech home' : 'Curvima Tech 首页');
  document.querySelector('.desktop-nav').setAttribute('aria-label', next === 'en' ? 'Main navigation' : '主要导航');
  document.querySelector('.footer-wordmark').setAttribute('aria-label', next === 'en' ? 'Curvima back to top' : 'Curvima 返回顶部');
  document.querySelector('#copy-status').textContent = '';
  updateMotionLabel();
  try { localStorage.setItem('curvima-language', next); } catch {}
}
languageButton.addEventListener('click', () => setLanguage(language === 'zh' ? 'en' : 'zh'));
const motionButton = document.querySelector('#motion');
function updateMotionLabel() {
  const paused = document.body.classList.contains('paused');
  motionButton.setAttribute('aria-label', language === 'en' ? (paused ? 'Play background animation' : 'Pause background animation') : (paused ? '播放背景动画' : '暂停背景动画'));
}
motionButton.addEventListener('click', () => {
  const paused = document.body.classList.toggle('paused');
  motionButton.setAttribute('aria-pressed', String(paused));
  updateMotionLabel();
});
document.querySelector('#copy-email').addEventListener('click', async () => {
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText('weijianzeng@curvima.com');
    status.textContent = language === 'en' ? 'Email copied.' : '邮箱已复制。';
  } catch {
    status.textContent = language === 'en' ? 'Please select and copy the email address above.' : '请选中上方邮箱地址并手动复制。';
  }
});
document.querySelector('#year').textContent = new Date().getFullYear();
try { if (localStorage.getItem('curvima-language') === 'en') setLanguage('en'); } catch {}
