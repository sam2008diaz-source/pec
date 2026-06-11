lucide.createIcons();
// Contact form
document.getElementById('contact-form').addEventListener('submit', function(e) {
e.preventDefault();
this.querySelector('button').disabled = true;
this.querySelector('button').innerHTML = '<span class="animate-pulse">Enviando...</span>';
setTimeout(() => {
document.getElementById('form-success').classList.remove('hidden');
this.reset();
this.querySelector('button').disabled = false;
this.querySelector('button').innerHTML = '<i data-lucide="send" class="w-5 h-5"></i> Enviar Mensaje';
lucide.createIcons();
setTimeout(() => document.getElementById('form-success').classList.add('hidden'), 4000);
}, 1200);
};

// Scroll animations
const observer = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.style.opacity = '1';
entry.target.style.transform = 'translateY(0)';
}
});
}, { threshold: 0.1 });

document.querySelectorAll('.animate-fade-up').forEach(el => observer.observe(el));

// Element SDK
const defaultConfig = {
site_title: 'EPO 5',
hero_heading: 'Repositorio de Conocimientos',
background_color: '#f8faf9',
surface_color: '#ffffff',
text_color: '#0d5b2b',
primary_action_color: '#0d5b2b',
secondary_action_color: '#A91D18',
font_family: 'DM Sans',
font_size: 16
};

function applyConfig(config) {
const c = { ...defaultConfig, ...config };
document.getElementById('site-title').textContent = c.site_title;
document.getElementById('hero-heading').textContent = c.hero_heading;
document.body.style.fontFamily = ${c.font_family}, sans-serif;
}

window.elementSdk.init({
defaultConfig,
onConfigChange: async (config) => applyConfig(config),
mapToCapabilities: (config) => ({
recolorables: [
{ get: () => config.background_color || defaultConfig.background_color, set: (v) => { config.background_color = v; window.elementSdk.setConfig({ background_color: v }); } },
{ get: () => config.surface_color || defaultConfig.surface_color, set: (v) => { config.surface_color = v; window.elementSdk.setConfig({ surface_color: v }); } },
{ get: () => config.text_color || defaultConfig.text_color, set: (v) => { config.text_color = v; window.elementSdk.setConfig({ text_color: v }); } },
{ get: () => config.primary_action_color || defaultConfig.primary_action_color, set: (v) => { config.primary_action_color = v; window.elementSdk.setConfig({ primary_action_color: v }); } },
{ get: () => config.secondary_action_color || defaultConfig.secondary_action_color, set: (v) => { config.secondary_action_color = v; window.elementSdk.setConfig({ secondary_action_color: v }); } }
 ],
borderables: [],
fontEditable: { get: () => config.font_family || defaultConfig.font_family, set: (v) => { config.font_family = v; window.elementSdk.setConfig({ font_family: v }); } },
fontSizeable: { get: () => config.font_size || defaultConfig.font_size, set: (v) => { config.font_size = v; window.elementSdk.setConfig({ font_size: v }); } }
}),
mapToEditPanelValues: (config) => new Map([
['site_title', config.site_title || defaultConfig.site_title],
['hero_heading', config.hero_heading || defaultConfig.hero_heading]
])
});

</script>
<script>(function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF``$cv$params={r:'a0a22329bd03cb91',t:'MTc4MTE5Njg2Mg=='};var a=document.createElement('script');a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();</script></body>