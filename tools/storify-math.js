/* 把純算式題改成情境應用題，選項和答案位置保持不變。 */
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..', 'data');

function hash(s) {
  let h = 0;
  for (const c of s) h = (h * 33 + c.charCodeAt(0)) >>> 0;
  return h;
}
function pick(id, list) { return list[hash(id) % list.length]; }

const THINGS = [
  ['竹筍', '根'], ['地圖碎片', '片'], ['船票', '張'], ['故事書', '本'],
  ['蘋果', '顆'], ['彩色珠子', '顆'], ['鉛筆', '枝'], ['郵票', '張']
];

function thing(id) { return pick(id, THINGS); }

function add(a, b, id) {
  const [name, unit] = thing(id);
  return pick(id + 'a', [
    `竹籃裡有 ${a} ${unit}${name}，又放進 ${b} ${unit}。現在一共有多少${unit}？`,
    `勇者先收集 ${a} ${unit}${name}，同伴再給 ${b} ${unit}。一共有多少${unit}？`,
    `上午賣掉 ${a} ${unit}${name}，下午又賣掉 ${b} ${unit}。整天一共賣掉多少${unit}？`
  ]);
}
function sub(a, b, id) {
  const [name, unit] = thing(id);
  return pick(id + 's', [
    `架子上有 ${a} ${unit}${name}，拿走 ${b} ${unit}。還剩下多少${unit}？`,
    `口袋裡有 ${a} ${unit}${name}，用掉 ${b} ${unit}。還剩多少${unit}？`
  ]);
}
function mul(a, b, id) {
  const [name, unit] = thing(id);
  return pick(id + 'm', [
    `有 ${b} 箱${name}，每箱 ${a} ${unit}。一共有多少${unit}？`,
    `每條路上有 ${a} 張${name === '船票' ? '船票' : name}，這樣的路有 ${b} 條。一共有多少${unit}？`
  ]);
}
function div(a, b, id) {
  const [name, unit] = thing(id);
  return `${a} ${unit}${name}要平分給 ${b} 人，每人分到多少${unit}？`;
}

function story(expr, id) {
  let m;
  if ((m = /^(\d+(?:\.\d+)?) \+ (\d+(?:\.\d+)?)$/.exec(expr))) return add(m[1], m[2], id);
  if ((m = /^(\d+(?:\.\d+)?) - (\d+(?:\.\d+)?)$/.exec(expr))) return sub(m[1], m[2], id);
  if ((m = /^(\d+(?:\.\d+)?) × (\d+(?:\.\d+)?)$/.exec(expr))) return mul(m[1], m[2], id);
  if ((m = /^(\d+(?:\.\d+)?) ÷ (\d+(?:\.\d+)?)$/.exec(expr))) return div(m[1], m[2], id);
  if ((m = /^(\d+) 公尺 (\d+) 公分 \+ (\d+) 公分$/.exec(expr))) return `城牆步道長 ${m[1]} 公尺 ${m[2]} 公分，工人又接上 ${m[3]} 公分。現在一共多長？`;
  if ((m = /^(\d+) - (\d+\/\d+)$/.exec(expr))) return `一條繩子長 ${m[1]} 公尺，剪掉 ${m[2]} 公尺。還剩幾公尺？`;
  if ((m = /^(\d+\/\d+) \+ (\d+\/\d+)$/.exec(expr))) return `一杯果汁先倒了 ${m[1]} 公升，再倒 ${m[2]} 公升。一共是幾公升？`;
  if ((m = /^(\d+\/\d+) - (\d+\/\d+)$/.exec(expr))) return `水壺裡有 ${m[1]} 公升水，喝掉 ${m[2]} 公升。還剩幾公升？`;
  if ((m = /^(\d+) \+ (\d+) × (\d+)$/.exec(expr))) return `籃子裡原來有 ${m[1]} 根竹筍，又拿來 ${m[2]} 捆、每捆 ${m[3]} 根。現在一共有幾根？`;
  if ((m = /^(\d+) - (\d+) ÷ (\d+)$/.exec(expr))) return `架子上有 ${m[1]} 本書，其中 ${m[2]} 本要平分放進 ${m[3]} 個書包，其餘留在架子上。架子上留下幾本？`;
  if ((m = /^\((\d+) \+ (\d+)\) × (\d+)$/.exec(expr))) return `一箱有 ${m[1]} 本故事書、另一箱有 ${m[2]} 本，這樣的箱子有 ${m[3]} 箱。一共有幾本？`;
  if ((m = /^(\d+又\d+\/\d+) \+ (\d+又\d+\/\d+)$/.exec(expr))) return `一瓶果汁有 ${m[1]} 公升，另一瓶有 ${m[2]} 公升。合起來是幾公升？`;
  if ((m = /^(\d+又\d+\/\d+) - (\d+又\d+\/\d+)$/.exec(expr))) return `水桶裡有 ${m[1]} 公升，倒出 ${m[2]} 公升。還剩幾公升？`;
  if ((m = /^(\d+) × (\d+) \+ (\d+) × (\d+)$/.exec(expr))) return `${m[1]} 盒各有 ${m[2]} 顆珠子，${m[3]} 袋各有 ${m[4]} 顆。一共有幾顆？`;
  if ((m = /^(\d+) × (\d+) × (\d+)$/.exec(expr))) return `書架有 ${m[1]} 層，每層 ${m[2]} 排，每排 ${m[3]} 本。一共有幾本？`;
  if ((m = /^(\d+\/\d+) × (\d+)$/.exec(expr))) return `每段繩子長 ${m[1]} 公尺，這樣的繩子有 ${m[2]} 段。一共有多長？`;
  if ((m = /^(\d+\/\d+) × (\d+\/\d+)$/.exec(expr))) return `一塊布長 ${m[1]} 公尺、寬 ${m[2]} 公尺。面積是多少平方公尺？`;
  if ((m = /^(\d+) ÷ (\d+\/\d+)$/.exec(expr))) return `${m[1]} 公尺的繩子，每段剪成 ${m[2]} 公尺。可以剪成幾段？`;
  if ((m = /^(\d+\/\d+) ÷ (\d+\/\d+)$/.exec(expr))) return `${m[1]} 公升果汁，每杯裝 ${m[2]} 公升。可以裝幾杯？`;
  return null;
}

let changed = 0;
for (const file of fs.readdirSync(dir).filter(name => name.startsWith('math-'))) {
  const full = path.join(dir, file);
  const data = JSON.parse(fs.readFileSync(full, 'utf8'));
  const seen = new Set();
  for (const q of data.questions) {
    if (/下面哪一個數最大/.test(q.question)) {
      q.question = '四個攤位的竹筍數量分別是 ' + q.choices.join('、') + '。哪一攤最多？';
      q.explain = '比較這四個數量，最多的是 ' + q.choices[q.answer] + '。';
      changed++;
    } else if (/下面哪一個數最小/.test(q.question)) {
      q.question = '四個攤位的竹筍數量分別是 ' + q.choices.join('、') + '。哪一攤最少？';
      q.explain = '比較這四個數量，最少的是 ' + q.choices[q.answer] + '。';
      changed++;
    } else if (/=\s*\?$/.test(q.question)) {
      const expr = q.question.replace(/\s*=\s*\?$/, '');
      const text = story(expr, q.id);
      if (text) {
        q.question = text;
        q.explain = '先算 ' + expr + '。答案是 ' + q.choices[q.answer] + '。';
        changed++;
      }
    }
    if (seen.has(q.question)) q.question = q.question.replace(/？$/, '，請再確認一次？');
    seen.add(q.question);
  }
  fs.writeFileSync(full, JSON.stringify(data, null, 2) + '\n');
}
console.log('rewrote ' + changed);
