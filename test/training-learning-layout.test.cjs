const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {applyLearningLayout,VERSION}=require('../scripts/training-learning-layout.cjs');
const root=path.resolve(__dirname,'../docs');
function all(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?all(path.join(dir,e.name)):e.name.endsWith('.html')?[path.join(dir,e.name)]:[])}
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
test('all learner pages use one versioned shared stylesheet and static named navigation; printable evidence stays separate',()=>{
 let count=0;
 for(const file of all(root)){
  const name=path.relative(root,file).split(path.sep).join('/');
  const html=fs.readFileSync(file,'utf8');
  if(name==='legal-rights/report.html'){assert.ok(!html.includes('data-training-learning-nav'));continue;}
  count++;
  assert.equal(applyLearningLayout(html,name),html,name);
  assert.equal((html.match(/rel="stylesheet"/g)||[]).length,1,name);
  assert.match(html,new RegExp('training\\.css\\?v='+VERSION),name);
  assert.equal((html.match(/data-training-learning-nav/g)||[]).length,1,name);
  const nav=html.match(/<nav[^>]+data-training-learning-nav[^>]*>([\s\S]*?)<\/nav>/)[1];
  assert.equal((nav.match(/<a href=/g)||[]).length,12,name);
  assert.match(nav,/class="learning-nav-mobile"/);
  for(const [,href] of nav.matchAll(/href="([^"]+)"/g)){
   const [dest,anchor]=href.split('#'),resolved=path.resolve(path.dirname(file),dest);
   assert.ok(fs.existsSync(resolved),name+' '+href);
   if(anchor)assert.ok(fs.readFileSync(resolved,'utf8').includes('id="'+anchor+'"'),name+' '+href);
  }
 }
 assert.ok(count>=89);
});
test('home leads with learner action then journey before the featured labs; developer link is secondary',()=>{
 const html=read('index.html');
 const order=['class="button learner-primary" href="./threshold.html"','id="journey-title"','id="field-labs-title"','id="opportunity-resources-title"','Find code and contribute'];
 for(let i=0;i<order.length;i++){assert.ok(html.includes(order[i]),order[i]);if(i)assert.ok(html.indexOf(order[i])>html.indexOf(order[i-1]));}
 assert.match(html,/id="process-title"/); // existing deep links retained
});
test('career selection comes before equipment; QA lesson and lab have direct first actions',()=>{
 const tracks=read('tracks/index.html'),qa=read('tracks/accessible-playtesting-qa.html'),lab=read('ai-engineering/applied-projects/play-it-forward/index.html');
 assert.ok(tracks.indexOf('id="select-track"')<tracks.indexOf('See development equipment requirements'));
 assert.equal((tracks.match(/class="learning-track-card"/g)||[]).length,11);
 assert.ok(qa.indexOf('id="qa-1"')<qa.indexOf('id="qa-0"'));
 assert.match(qa,/href="#qa-1">Start lesson 1/);
 assert.match(lab,/href="\.\/01-footage-to-adventure.html">Start experiment 01/);
 assert.match(lab,/id="repairing-babel"/);
});
