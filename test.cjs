const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const src=source.split('<script>')[1].split('function label(){')[0];
function engine(language='zh-CN'){
 const ctx={navigator:{language},document:{getElementById:()=>null}};
 return vm.runInNewContext(src+'\n({parse,clean,plain,doc,safeCell,chinese,english})',ctx);
}
const {parse,clean,plain,doc,safeCell,chinese}=engine();
test('Chat headings and bullets',()=>{
 const rows=parse('## 计划\n- **八点**出发');
 assert.equal(rows.map(plain).join('\n'),'【计划】\n• 八点出发');
});
test('English example',()=>{
 const e=engine('en');
 assert.match(e.parse(e.english[0]).map(e.plain).join('\n'),/08:30  Check in \(May\)/);
});
test('Chat table reads naturally',()=>{
 const rows=parse(chinese[0]);
 assert.match(rows.map(plain).join('\n'),/09:00  出发登山（小林负责）/);
});
test('Word headings and bold without pasted active HTML',()=>{
 const html=parse('# Hello\n**Hi** <img onerror="alert(1)"> & <script>bad()</script>').map(doc).join('');
 assert.match(html,/<h2 /);
 assert.match(html,/<strong>Hi<\/strong>/);
 assert.match(html,/&lt;img/);
 assert.doesNotMatch(html,/<img|<script/);
});
test('Word table keeps its cells and row labels',()=>{
 const html=parse(chinese[0]).map(doc).join('');
 assert.equal(html.match(/<tr>/g).length,4);
 assert.equal(html.match(/<th /g).length,3);
 assert.equal(html.match(/<td /g).length,9);
});
test('Pipes inside a cell and blank cells',()=>{
 const b=parse('|A|B|\n|:---|---:|\n|u\\|v||')[0];
 assert.equal(b.rows[1][0],'u|v');
 assert.equal(b.rows[1][1],'');
});
test('TSV selection excludes unrelated paragraphs',()=>{
 const r=parse('Notes\r\n\r\nx\ty\r\n1\t2\r\n\r\na\tb\r\n3\t4');
 assert.equal(r.filter(b=>b.type==='table').length,2);
 assert.equal(r.at(-1).rows[1].join('\t'),'3\t4');
});
test('Leading empty column is retained',()=>{
 assert.equal(parse('\tx\n\ty')[0].rows[0].join('\t'),'\tx');
});
test('Formula-like values are prefixed, ordinary numbers remain numeric',()=>{
 for(const a of ['=cmd','@bad',' +test','-test','＝text','**=hidden**','\u200b=1'])assert.ok(safeCell(a).startsWith("'"));
 assert.equal(safeCell('-12.34'),'-12.34');
});
test('PDF wrap preserves paragraph breaks and separates English words',()=>{
 const t='One line\nwraps here.\n\n第二\n段。';
 assert.equal(parse(t,true).map(plain).join('\n'),'One line wraps here.\n\n第二段。');
 assert.equal(parse(t,false).map(plain).join('\n'),t);
});
test('Fenced code stays literal',()=>{
 const result=parse('~~~\n# abc **bold**\n~~~');
 assert.equal(plain(result[0]),'# abc **bold**');
 assert.equal(clean('\x60**foo**\x60'),'**foo**');
});
