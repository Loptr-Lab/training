const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {readBooks,build}=require('../scripts/build-threshold.cjs');
const root=path.resolve(__dirname,'..');
const plan=JSON.parse(fs.readFileSync(path.join(root,'docs/threshold-reading-plan.json'),'utf8'));
test('reader preserves the original catalogue and supplies a distinct proposed task per book',()=>{
 const books=readBooks();
 assert.deepEqual(books.map(({title,author})=>[title,author]),[
  ['Altered Carbon','Richard K. Morgan'],
  ['Ancillary Justice','Ann Leckie'],
  ['Annihilation','Jeff VanderMeer'],
  ['The Left Hand of Darkness','Ursula K. Le Guin'],
  ['Children of Time','Adrian Tchaikovsky'],
  ['Rules of Play','Katie Salen & Eric Zimmerman'],
  ['The Art of Game Design','Jesse Schell']
 ]);
 assert.match(books[0].connection,/^The direct reference point/);
 assert.match(books[3].connection,/^Myth functioning/);
 assert.equal(new Set(plan.books.map(b=>b.id)).size,books.length);
 assert.deepEqual(plan.books.map(b=>b.title),books.map(b=>b.title));
 for(const b of plan.books){assert.match(b.id,/^[a-z][a-z-]+$/);for(const k of ['focus','question','task','review'])assert.ok(b[k].length>25,`${b.title}: ${k}`);}
 assert.match(plan.status,/Proposed/);
});
test('static reader offers borrowing, comprehension and contribution routes without JavaScript',()=>{
 const html=build();
 assert.equal((html.match(/class="panel threshold-book"/g)||[]).length,7);
 assert.equal((html.match(/https:\/\/openlibrary.org\/search\?/g)||[]).length,7);
 for(const term of ['local public library','resale bookstore','Evidence:','Clarify:','Consider another reading:','made-sick.org/join.html','./threshold-book-club.html','Reversing the Feed'])assert.ok(html.includes(term),term);
 assert.equal((html.match(/rel="stylesheet"/g)||[]).length,1);
 assert.doesNotMatch(html,/<style\b|\sstyle=|amazon\.com|<iframe\b/);
 assert.match(html,/id="threshold-save-local" type="checkbox">/);
 assert.match(html,/id="threshold-timer" role="timer" aria-live="off">15:00/);
 for(const b of readBooks()){
  const author=b.author.replaceAll('&','&amp;');
  const query=new URLSearchParams({title:b.title,author:b.author}).toString().replaceAll('&','&amp;');
  assert.ok(html.includes('<h3>'+b.title+'</h3><p>By '+author+'</p>'),b.title+' author credit');
  assert.ok(html.includes('href="https://openlibrary.org/search?'+query+'"'),b.title+' edition lookup');
  assert.ok(html.includes('>'+b.title+' — '+author+'</option>'),b.title+' reading selector credit');
 }
});
test('generated reader remains current with its owning sources',()=>{
 assert.equal(fs.readFileSync(path.join(root,'docs/threshold.html'),'utf8'),build());
});

test('accessible reading pathways provide direct resources without requiring enrollment',()=>{
 const html=build();
 assert.match(html,/<div id="accessible-reading"><h3>Choose an accessible reading format<\/h3>/);
 for(const url of ['https://openlibrary.org/help/faq/reading','https://help.archive.org/help/program-overview/','https://www.loc.gov/nls/how-to-enroll/apply-for-nls-services/','https://www.loc.gov/nls/how-to-enroll/sign-up-for-bard-and-bard-mobile/bard-mobile-ios-version/','https://www.bookshare.org/help-and-learning-articles/adults-who-qualifies-for-bookshare','https://www.bookshare.org/adults','https://daisy.org/guidance/info-help/guidance-training/reading-systems/thorium-epub-reader-quick-start-guide/'])assert.ok(html.includes('href="'+url+'"'),url);
 assert.match(html,/No listed service, account, paid membership or proof of disability is required by Loptr Lab/);
 assert.match(html,/protected editions may require a loan or verified eligibility/);
});

test('accessibility and preservation shelf retains independent organizations and existing learning pathway',()=>{
 const html=build();
 assert.match(html,/<section class="panel" id="accessibility-preservation"/);
 for(const url of ['https://ablegamers.org/our-programs/accessibility-unlocked/player-panels/','https://www.specialeffect.org.uk/','https://www.museumofplay.org/collections/icheg/women-in-games-initiative/','https://archive.gamehistory.org/','https://www.softwarepreservationnetwork.org/about-spn/','./independent-work.html#break-this-build-2027'])assert.ok(html.includes('href="'+url+'"'),url);
 assert.match(html,/not Loptr Lab partnerships or endorsements/);
});

test('Raye Montague is a distinct optional science reading with credited portrait and accessible media',()=>{
 const html=build();
 assert.match(html,/<article id="raye-montague" class="panel"/);
 for(const url of ['https://www.ipgbook.com/overnight-code-products-9781641602617.php','https://www.pbs.org/video/arkansas-womens-hall-of-fame-raye-montigue-zrdt5o/','https://www.youtube.com/watch?v=1ejoOFulfmQ','https://arstudies.contentdm.oclc.org/digital/collection/findingaids/id/12895/rec/1','https://commons.wikimedia.org/wiki/File:Raye_Montague_in_2017.jpg']) assert.ok(html.includes('href="'+url+'"'),url);
 assert.match(html,/3 minutes 13 seconds, closed captions/);
 assert.match(html,/src="\.\/assets\/raye-montague-2017\.png" alt="Raye Montague/);
 assert.ok(fs.statSync(path.join(root,'docs/assets/raye-montague-2017.png')).size>1000);
 assert.match(html,/optional reflection, not a technical ship-design lesson, required reading, employment promise, or canon change/);
});

test('optional Women Who Investigate shelf keeps fiction, evidence and consent distinct',()=>{
 const html=build();
 assert.match(html,/<section id="women-who-investigate" class="panel"/);
 assert.match(html,/href="#women-who-investigate"/);
 for(const term of ['Jet Slootmaekers','Violet Yee','Bernadette Manuelito','Roz Friendly','Kasie Hines','Rosa Diaz','Amy Santiago','Shutter','Murder on the Red River','The Verifiers','The Intuitionist','Grad Student:','PIXIE:','Violet:']) assert.ok(html.includes(term),term);
 for(const u of ['sohopress.com/books/shutter/','sohopress.com/books/murder-on-the-red-river/','penguinrandomhouse.com/books/671896/the-verifiers-by-jane-pek/','www.iamconnieshi.com/about','www.youtube.com/watch?v=8_AfbDIHbzk']) assert.ok(html.includes(u),u);
 assert.match(html,/Synthetic or voluntarily supplied data|synthetic or voluntarily supplied data/);
 assert.match(html,/does not alter the seven-book reading list/);
});


test('optional memoir resource leads with free private practice and discloses the independent paid offer',()=>{
 const html=build();
 const section=html.match(/<section id="memoir-workshop"[^>]*>[\s\S]*?<\/section>/);
 assert.ok(section,'memoir resource section');
 assert.match(section[0],/Start free/);
 assert.match(section[0],/private chronology/);
 assert.match(section[0],/href="https:\/\/www\.tellyourstory\.academy\/"/);
 assert.match(section[0],/full program at \$25,000/);
 assert.match(section[0],/workshop pricing and upcoming availability must be confirmed/);
 assert.match(section[0],/not a recommendation to buy/);
 assert.doesNotMatch(section[0],/<form\b|<iframe\b|<script\b|\?ref=/);
});


test('optional founder reading preserves seven-book plan and independent free participation',()=>{
 const html=build();
 assert.match(html,/<section id="founder-community-reading" class="panel"/);
 for(const value of ['Startup Communities','The Startup Community Way','Brad Feld and Ian Hathaway','https://www.freecodecamp.org/learn/','https://kentcdodds.com/blog/how-i-learn-an-open-source-codebase','Five-minute exercise:','No private correspondence or personal history is published.']) assert.ok(html.includes(value),value);
 assert.equal((html.match(/class="panel threshold-book"/g)||[]).length,7);
});
