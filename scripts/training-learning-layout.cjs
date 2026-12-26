/* Build-time Training chrome. Static, accessible, no new runtime or stylesheet. */
const fs = require('node:fs');
const path = require('node:path');
const VERSION = '20261226-learning-map';
const routes = [
  ['Training home','index.html'], ['Start','threshold.html'],
  ['Choose your work','tracks/index.html'], ['Practice','independent-work.html#break-this-build-2027'],
  ['Portfolio evidence','pixie-contributors.html#work-to-evidence'], ['Opportunities','independent-work.html'],
];
function applyLearningLayout(html, relative) {
  const name = relative.split(path.sep).join('/');
  if (name === 'legal-rights/report.html' || /<body[^>]*class=["'][^"']*\blegal-report\b/.test(html)) return html;
  // Preserve exactly one shared CSS path; only standardize its cache key.
  html = html.replace(/(href=["'][^"']*training\.css)(?:\?[^"']*)?(["'])/g, '$1?v='+VERSION+'$2');
  html = html.replace(/<body(?![^>]*data-training-learning)([^>]*)>/i,'<body data-training-learning$1>');
  html = html.replace(/<nav\b[^>]*data-training-learning-nav[^>]*>[\s\S]*?<\/nav>\s*/gi,'');
  const dir = path.posix.dirname(name);
  const links = routes.map(([label,destination])=>{
    const [file,anchor] = destination.split('#');
    const rel = path.posix.relative(dir,file) || 'index.html';
    return '<a href="'+rel+(anchor?'#'+anchor:'')+'"'+(!anchor&&file===name?' aria-current="page"':'')+'>'+label+'</a>';
  }).join('');
  const nav = '<nav class="learning-nav" data-training-learning-nav aria-label="Training navigation"><div class="learning-nav-desktop">'+links+'</div><details class="learning-nav-mobile"><summary>Training menu</summary><div class="learning-nav-mobile-links">'+links+'</div></details></nav>\n';
  html = html.replace(/(<a\b[^>]*class=["'][^"']*\bskip-link\b[^"']*["'][^>]*>[\s\S]*?<\/a>\s*)/i,'$1'+nav);
  if (!html.includes('data-training-learning-nav')) throw Error('Missing skip-link insertion point: '+name);
  return html;
}
function run(root,check=false){
  let n=0;
  const walk=(dir)=>{for(const ent of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,ent.name);if(ent.isDirectory())walk(f);else if(ent.name.endsWith('.html')){const before=fs.readFileSync(f,'utf8'),after=applyLearningLayout(before,path.relative(root,f));if(before!==after){n++;if(check)throw Error('Learning layout stale: '+path.relative(root,f));fs.writeFileSync(f,after)}}}};
  walk(root); console.log(check?'Training learning layout current.':'Updated '+n+' Training HTML pages.');
}
module.exports={applyLearningLayout,VERSION,run};
if(require.main===module)run(path.resolve(process.argv.find(x=>x.startsWith('--root='))?.slice(7)||path.join(__dirname,'../docs')),process.argv.includes('--check'));
