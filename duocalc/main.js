const resultEl = document.getElementById('result');
const expressionEl = document.getElementById('expression');

let current = '0', expression = '', shouldReset = false;

const keyMap = {
  '0':'0','1':'1','2':'2','3':'3','4':'4',
  '5':'5','6':'6','7':'7','8':'8','9':'9',
  '+':'+','-':'-','*':'*','/':'/',
  '%':'%','.':'.','Enter':'=','=':'=',
  'Backspace':'backspace','Escape':'clear'
};

function updateDisplay() {
  resultEl.textContent = current;
  resultEl.className = current.length > 14 ? 'xsmall' : current.length > 9 ? 'small' : '';
}

function appendValue(val) {
  if (shouldReset) { current = '0'; shouldReset = false; }
  if (val === '.' && current.includes('.')) return;
  current = current === '0' && val !== '.' ? val : current + val;
  updateDisplay();
}

function appendOperator(op) {
  if (expression && !shouldReset) calculate(false);
  expression = `${current} ${op}`;
  expressionEl.textContent = expression;
  shouldReset = true;
}

function calculate(final = true) {
  if (!expression) return;
  const parts = expression.trim().split(' ');
  const a = parseFloat(parts[0]), op = parts[1], b = parseFloat(current);
  const ops = { '+': a+b, '-': a-b, '*': a*b, '/': b !== 0 ? a/b : 'Error', '%': a*(b/100) };
  const res = ops[op];
  if (final) {
    expressionEl.textContent = `${expression} ${current} =`;
    expression = '';
  }
  current = res === undefined ? 'Error' : String(parseFloat(res.toFixed(10)));
  shouldReset = final;
  updateDisplay();
}

function clear() {
  current = '0'; expression = ''; shouldReset = false;
  expressionEl.textContent = '';
  updateDisplay();
}

function toggleSign() {
  current = current.startsWith('-') ? current.slice(1) : '-' + current;
  updateDisplay();
}

function backspace() {
  if (shouldReset) return;
  current = current.length > 1 ? current.slice(0, -1) : '0';
  updateDisplay();
}

document.querySelector('.buttons').addEventListener('click', e => {
  const btn = e.target.closest('.btn');
  if (!btn) return;
  const { value, action } = btn.dataset;
  if (action === 'clear') clear();
  else if (action === 'sign') toggleSign();
  else if (action === 'equals') calculate();
  else if (['+','-','*','/',  '%'].includes(value)) appendOperator(value);
  else appendValue(value);
});

document.addEventListener('keydown', e => {
  const key = keyMap[e.key];
  if (!key) return;
  if (key === 'clear') clear();
  else if (key === 'backspace') backspace();
  else if (key === '=') calculate();
  else if (['+','-','*','/','%'].includes(key)) appendOperator(key);
  else appendValue(key);

  const selector = key === '=' ? '[data-action="equals"]'
    : key === 'clear' ? '[data-action="clear"]'
    : `[data-value="${key}"]`;
  const el = document.querySelector(selector);
  if (el) {
    el.classList.add('active-key');
    setTimeout(() => el.classList.remove('active-key'), 120);
  }
});
