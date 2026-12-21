// Run from the repository root: node --test demo/tests/forecast-history.cjs
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {test} = require('node:test');
const vm = require('node:vm');

const demo = join(__dirname, '..');
const html = readFileSync(join(demo, 'index.html'), 'utf8');
const app = readFileSync(join(demo, 'app.js'), 'utf8');
const model = readFileSync(join(demo, 'forecast-model.js'), 'utf8');
const noPrior = 'No comparable prior forecast.';

function openLab(storage) {
 const controls = new Map();
 const baseline = html.split('class="form-grid baseline-fields">')[1].split('</details>')[0];
 const baselineIds = [...baseline.matchAll(/<(?:input|select) id="([^"]+)"/g)].map(match => match[1]);
 const form = html.split('id="forecast-form"')[1].split('</form>')[0];
 const formIds = [...form.matchAll(/<(?:input|select) id="([^"]+)"/g)].map(match => match[1]);

 function element(id) {
  if (!controls.has(id)) {
   const input = html.match(new RegExp(`<input id="${id}"([^>]*)>`));
   const select = html.match(new RegExp(`<select id="${id}"[^>]*>(.*?)</select>`, 's'));
   const options = [...(select?.[1] ?? '').matchAll(/<option value="([^"]*)"([^>]*)>([^<]*)/g)]
    .map(([, value, attrs, text]) => ({value, text, dataset: {country: attrs.match(/data-country="([^"]+)"/)?.[1]}, selected: attrs.includes('selected')}));
   const value = input?.[1].match(/value="([^"]*)"/)?.[1]
    ?? (options.find(option => option.selected) ?? options[0])?.value ?? '';
   const checked = /\bchecked\b/.test(input?.[1] ?? '');
   controls.set(id, {
    id, value, checked, options, style: {}, classList: {add() {}}, innerHTML: '', textContent: '',
    type: input?.[1].match(/type="([^"]*)"/)?.[1],
    get selectedIndex() { return options.findIndex(option => option.value === this.value); },
    reset() {
     for (const field of formIds) Object.assign(element(field), defaults[field]);
    }
   });
  }
  return controls.get(id);
 }

 const defaults = Object.fromEntries(formIds.map(id => {
  const {value, checked} = element(id);
  return [id, {value, checked}];
 }));
 const localStorage = new Proxy(storage, {
  get(values, key) {
   if (key === 'getItem') return id => values[id] ?? null;
   if (key === 'setItem') return (id, value) => { values[id] = value; };
   return values[key];
  }
 });
 const context = vm.createContext({
  localStorage, setTimeout: () => {}, clearTimeout: () => {},
  document: {
   querySelector: selector => element(selector.slice(1)),
   querySelectorAll: selector => selector === '.baseline-fields input,.baseline-fields select'
    ? baselineIds.map(element) : []
  }
 });

 vm.runInContext(model, context);
 // Load the application functions before the portfolio's DOM event wiring.
 vm.runInContext(app.slice(0, app.indexOf('\nrenderBars();renderProjectList();')), context);
 vm.runInContext(`
  const calculate = IzereForecast.calculate;
  IzereForecast.calculate = (input, weather) => ({
   ...calculate(input, weather),
   probability: input.progress
  });
  restoreBaseline();
 `, context);

 return {
  element,
  freeze: () => vm.runInContext('freezeBaseline()', context),
  revise: () => vm.runInContext('reviseBaseline()', context),
  select: reference => vm.runInContext(`selectForecastProject(${JSON.stringify(reference)})`, context),
  save(date, probability) {
   element('execution-date').value = date;
   element('execution-progress').value = String(probability);
   vm.runInContext('renderForecast(true); generateReport(false)', context);
   return element('report-preview').innerHTML.match(/id="forecast-comparison">([^<]+)/)[1];
  }
 };
}

test('the executive report compares only the same project and frozen baseline', () => {
 const storage = {'izere-last-forecast': '{"probability":99,"asOfDate":"2026-12-20"}'};
 let lab = openLab(storage);
 lab.select('Synthetic A');
 lab.element('forecast-name').value = 'Synthetic Package A';
 lab.freeze();
 assert.equal(lab.save('2026-12-21', 65), noPrior);

 lab.select('Synthetic B');
 lab.element('forecast-name').value = 'Synthetic Package B';
 lab.freeze();
 assert.equal(lab.save('2026-12-22', 40), noPrior);

 lab.select('Synthetic A');
 assert.equal(lab.element('forecast-name').value, 'Synthetic Package A');
 assert.equal(lab.element('baseline-status').textContent, 'Frozen v1');
 const downFive = 'Down 5 percentage points from 2026-12-21 to 2026-12-23 (frozen baseline v1).';
 assert.equal(lab.save('2026-12-23', 60), downFive);

 lab = openLab(storage);
 assert.equal(lab.element('forecast-reference').value, 'Synthetic A');
 assert.equal(lab.save('2026-12-23', 60), downFive);
 assert.equal(lab.save('2026-12-20', 70), noPrior);
 assert.equal(lab.save('', 70), noPrior);
 lab.revise();
 assert.equal(lab.save('2026-12-24', 70), noPrior);
 lab.freeze();
 assert.equal(lab.save('2026-12-24', 70), noPrior);
 assert.equal(lab.save('2026-12-25', 70), 'No change from 2026-12-24 to 2026-12-25 (frozen baseline v2).');
});

test('an older frozen profile is restored without inheriting unscoped forecast history', () => {
 const lab = openLab({
  'izere-baseline-v2': JSON.stringify({version: 2, locked: true, history: [
   {version: 2, frozenAt: '2026-12-20T12:00:00Z', values: {
    'forecast-reference': 'Legacy-1', 'forecast-name': 'Legacy package'
   }}
  ]}),
  'izere-last-forecast': '{"probability":99,"asOfDate":"2026-12-20"}'
 });
 assert.equal(lab.element('baseline-status').textContent, 'Frozen v2');
 assert.equal(lab.element('forecast-reference').value, 'Legacy-1');
 assert.equal(lab.element('forecast-name').value, 'Legacy package');
 assert.equal(lab.save('2026-12-22', 57), noPrior);
});
