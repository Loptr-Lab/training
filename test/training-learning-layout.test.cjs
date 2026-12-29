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
test('learner route map has five existing stops, real career branches and PIXIE return',()=>{
 const home=read('index.html'),directory=read('site-directory.html');
 const route=home.match(/<ol class="learning-step-list route-line"[^>]*>([\s\S]*?)<\/ol>/);
 assert.ok(route);
 const stops=[...route[1].matchAll(/<a class="learning-step" href="([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(stops,['./threshold.html','./tracks/index.html','./independent-work.html#break-this-build-2027','./pixie-contributors.html#work-to-evidence','./independent-work.html']);
 const branch=home.match(/<aside class="panel route-branches"[\s\S]*?<\/aside>/)[0];
 for(const dest of ['tracks/software-development.html','tracks/game-development.html','tracks/accessible-playtesting-qa.html','tracks/audio.html','tracks/video.html','tracks/design.html','tracks/art-animation.html','tracks/hybrid-creative-technology.html','ai-engineering/index.html','pixie-contributors.html#work-to-evidence']){
  assert.ok(branch.includes('href="./'+dest+'"'),dest);
 }
 for(const [,href] of branch.matchAll(/href="([^"]+)"/g)){
  const [dest,anchor]=href.split('#'), target=path.resolve(root,dest);
  assert.ok(fs.existsSync(target),href);
  if(anchor)assert.ok(read(dest).includes('id="'+anchor+'"'),href);
 }
 assert.match(home,/href="\.\/site-directory.html">Explore the full curriculum and site map/);
 assert.match(directory,/href="\.\/#journey-title">Follow the learner route map/);
});
test('directory inventories every authored HTML page and sitemap lists every canonical route',()=>{
 const directory=read('site-directory.html'),sitemap=read('sitemap.xml');
 const files=all(root).map(file=>path.relative(root,file).split(path.sep).join('/')).sort();
 const listed=[...directory.matchAll(/<code>([^<]+\.html)<\/code>/g)].map(m=>m[1]).sort();
 assert.deepEqual(listed,files);
 assert.match(directory,new RegExp('<strong>Inventory:</strong> '+files.length+' HTML documents'));
 const actual=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]).sort();
 const expected=files.map(file=>{const canonical=read(file).match(/<link rel="canonical" href="([^"]+)"/);assert.ok(canonical,file);return canonical[1]}).sort();
 assert.deepEqual(actual,expected);
 for(const [,href,file] of directory.matchAll(/<a href="([^"]+)">[^<]*<\/a> <code>([^<]+\.html)<\/code>/g)){
  const url=new URL(href,'https://loptrlab.com/training/site-directory.html');
  const relative=url.pathname.replace('/training/','');
  assert.equal(relative.endsWith('/')||relative===''?relative+'index.html':relative,file,href);
 }
});

test('Meridian homepage milestone links to existing practice without exposing evaluation build',()=>{
 const home=read('index.html'),qa=read('tracks/accessible-playtesting-qa.html');
 const card=home.match(/<section class="panel featured-resource" aria-labelledby="meridian-milestone">([\s\S]*?)<\/section>/);
 assert.ok(card);
 assert.match(card[1],/id="meridian-milestone"/);
 assert.match(card[1],/2 of 3/);
 assert.match(card[1],/3 of 3/);
 assert.match(card[1],/not independently repeated/);
 assert.match(card[1],/acceptance remain outstanding/);
 assert.equal((card[1].match(/<li><strong>/g)||[]).length,5);
 assert.doesNotMatch(card[1],/https?:\/\/|<iframe|<img|<style|<script/);
 for(const [,href] of card[1].matchAll(/href="([^"]+)"/g)){
  const [dest,anchor]=href.split('#');
  assert.ok(fs.existsSync(path.resolve(root,dest)),href);
  if(anchor)assert.ok(read(dest).includes('id="'+anchor+'"'),href);
 }
 assert.match(qa,/href="..\/index\.html#meridian-milestone"/);
 assert.match(home,/href="https:\/\/loptrlab\.com\/training\/"/);
});
