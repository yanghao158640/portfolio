import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import ts from 'typescript';
const js=ts.transpile(readFileSync('data/index.ts','utf8'),{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022});
const {projects,stats}=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
assert.equal(new Set(projects.map(p=>p.id)).size,projects.length);assert.deepEqual(projects.slice(0,2).map(p=>p.category),['环境工程','AI应用']);assert.equal(stats.find(s=>s.label==='在线可访问作品').value,String(projects.length));
for(const p of projects){assert.ok(existsSync('public'+p.img),p.img);assert.equal(new URL(p.link).protocol,'https:')}
for(const name of ['out/index.html','out/resume.html']){
 const html=readFileSync(name,'utf8');
 for(const p of projects.slice(0,2))assert.ok(html.includes(p.link),`Missing link: ${p.link} in ${name}`);
 for(const match of html.matchAll(/(?:src|href)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)){
  if(match[1]==='/resume')continue;
  assert.ok(existsSync('out'+match[1]),'Missing static file: '+match[1]);
 }
}
assert.ok(existsSync('out/.nojekyll'));assert.ok(existsSync('out/resume/yangyuhao-resume.pdf'));
const home=readFileSync('out/index.html','utf8');
assert.ok(home.indexOf('id="intro-title"')>0 && home.indexOf('id="intro-title"')<home.indexOf('class="work-cover"'));
assert.equal((home.match(/<h1[ >]/g)||[]).length,1);
assert.equal((home.match(/id="home"/g)||[]).length,1);
assert.ok(home.includes('/films/island-cover.webp') && home.includes('/og-island.jpg'));
assert.equal((home.match(/class="cover-pages"/g)||[]).length,1);
for(const id of ['films','posters','projects','making']){
 assert.ok(home.includes(`id="${id}"`) && home.includes(`href="#${id}"`),id);
}
for(const id of ['01','02','03']){
 assert.ok(home.includes(`/films/scene-${id}.jpg`));
 const bytes=readFileSync(`out/films/scene-${id}.mp4`);
 assert.ok(bytes.indexOf('moov')>0 && bytes.indexOf('moov')<bytes.indexOf('mdat'));
}
for(const name of ['orange','botanical','shoe'])assert.ok(home.includes(`/campaigns/${name}.webp`));
for(const script of home.matchAll(/<script[^>]+src="(\/_next\/static\/[^"]+)"/g)){
 assert.doesNotMatch(readFileSync('out'+script[1],'utf8'),/\/films\/episode-/);
}
assert.doesNotMatch(home,/\/films\/episode-|快捷选集|从第一集开始/);
console.log('Verified sections, three fast-start excerpts, three campaign images, and no full episode links.');
console.log('Portfolio checks passed: correct featured categories, unique projects, automatic counts, real screenshots, both project links in web/print resume, local static assets and PDF.');
