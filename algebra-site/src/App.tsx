import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Copy,
  Download,
  FileText,
  Filter,
  Flame,
  Layers,
  Lightbulb,
  Palette,
  Play,
  RotateCcw,
  Search,
  Share2,
  Shuffle,
  Sparkles,
  Target,
  Trash2,
  Trophy,
  Upload,
  X,
  XCircle
} from 'lucide-react';

// ============================================================================
// 1. ЦВЕТОВЫЕ ТЕМЫ (CSS-ПЕРЕМЕННЫЕ)
// ============================================================================
const COLOR_THEMES = {
  beigeDark: {
    id: 'beigeDark',
    nameRu: 'Уголь и беж',
    swatch: '#d6b38a',
    isLight: false,
    vars: {
      '--bg-app': '#12100e',
      '--bg-surface': '#1b1815',
      '--bg-surface-elevated': '#25211c',
      '--bg-control': '#161310',
      '--bg-control-hover': '#29241e',
      '--text-primary': '#f7f1e8',
      '--text-secondary': '#e3d5c3',
      '--text-muted': '#a89782',
      '--border-subtle': 'rgba(214, 179, 138, 0.16)',
      '--border-strong': 'rgba(214, 179, 138, 0.32)',
      '--accent': '#d6b38a',
      '--accent-hover': '#c49d70',
      '--accent-soft': 'rgba(214, 179, 138, 0.16)',
      '--accent-border': 'rgba(214, 179, 138, 0.45)',
      '--accent-text': '#ecd2b3'
    }
  },
  graphite: {
    id: 'graphite',
    nameRu: 'Графит',
    swatch: '#6366f1',
    isLight: false,
    vars: {
      '--bg-app': '#0b0e17',
      '--bg-surface': '#121726',
      '--bg-surface-elevated': '#182034',
      '--bg-control': '#101522',
      '--bg-control-hover': '#1a2338',
      '--text-primary': '#f1f5f9',
      '--text-secondary': '#cbd5e1',
      '--text-muted': '#8b9bb4',
      '--border-subtle': 'rgba(148, 163, 184, 0.14)',
      '--border-strong': 'rgba(148, 163, 184, 0.28)',
      '--accent': '#6366f1',
      '--accent-hover': '#4f46e5',
      '--accent-soft': 'rgba(99, 102, 241, 0.15)',
      '--accent-border': 'rgba(99, 102, 241, 0.42)',
      '--accent-text': '#a5b4fc'
    }
  },
  emerald: {
    id: 'emerald',
    nameRu: 'Изумруд',
    swatch: '#10b981',
    isLight: false,
    vars: {
      '--bg-app': '#08120f',
      '--bg-surface': '#0e1d18',
      '--bg-surface-elevated': '#142922',
      '--bg-control': '#0c1915',
      '--bg-control-hover': '#162425',
      '--text-primary': '#ecfdf5',
      '--text-secondary': '#bbf7d0',
      '--text-muted': '#7ca998',
      '--border-subtle': 'rgba(16, 185, 129, 0.15)',
      '--border-strong': 'rgba(16, 185, 129, 0.30)',
      '--accent': '#10b981',
      '--accent-hover': '#059669',
      '--accent-soft': 'rgba(16, 185, 129, 0.15)',
      '--accent-border': 'rgba(16, 185, 129, 0.42)',
      '--accent-text': '#6ee7b7'
    }
  },
  plum: {
    id: 'plum',
    nameRu: 'Слива',
    swatch: '#a855f7',
    isLight: false,
    vars: {
      '--bg-app': '#100a19',
      '--bg-surface': '#191026',
      '--bg-surface-elevated': '#231636',
      '--bg-control': '#150e20',
      '--bg-control-hover': '#27193c',
      '--text-primary': '#faf5ff',
      '--text-secondary': '#e9d5ff',
      '--text-muted': '#a18ec0',
      '--border-subtle': 'rgba(168, 85, 247, 0.16)',
      '--border-strong': 'rgba(168, 85, 247, 0.30)',
      '--accent': '#a855f7',
      '--accent-hover': '#9333ea',
      '--accent-soft': 'rgba(168, 85, 247, 0.16)',
      '--accent-border': 'rgba(168, 85, 247, 0.44)',
      '--accent-text': '#d8b4fe'
    }
  },
  ocean: {
    id: 'ocean',
    nameRu: 'Океан',
    swatch: '#0ea5e9',
    isLight: false,
    vars: {
      '--bg-app': '#07131c',
      '--bg-surface': '#0d1e2b',
      '--bg-surface-elevated': '#132a3c',
      '--bg-control': '#0a1823',
      '--bg-control-hover': '#163146',
      '--text-primary': '#f0f9ff',
      '--text-secondary': '#bae6fd',
      '--text-muted': '#7ca3ba',
      '--border-subtle': 'rgba(14, 165, 233, 0.16)',
      '--border-strong': 'rgba(14, 165, 233, 0.32)',
      '--accent': '#0ea5e9',
      '--accent-hover': '#0284c7',
      '--accent-soft': 'rgba(14, 165, 233, 0.16)',
      '--accent-border': 'rgba(14, 165, 233, 0.44)',
      '--accent-text': '#7dd3fc'
    }
  },
  sunset: {
    id: 'sunset',
    nameRu: 'Закат',
    swatch: '#f97316',
    isLight: false,
    vars: {
      '--bg-app': '#160d0a',
      '--bg-surface': '#221410',
      '--bg-surface-elevated': '#2f1c16',
      '--bg-control': '#1b100d',
      '--bg-control-hover': '#352019',
      '--text-primary': '#fff7ed',
      '--text-secondary': '#fed7aa',
      '--text-muted': '#b9927b',
      '--border-subtle': 'rgba(249, 115, 22, 0.16)',
      '--border-strong': 'rgba(249, 115, 22, 0.32)',
      '--accent': '#f97316',
      '--accent-hover': '#ea580c',
      '--accent-soft': 'rgba(249, 115, 22, 0.16)',
      '--accent-border': 'rgba(249, 115, 22, 0.44)',
      '--accent-text': '#fdba74'
    }
  },
  notebook: {
    id: 'notebook',
    nameRu: 'Тетрадь',
    swatch: '#2563eb',
    isLight: true,
    vars: {
      '--bg-app': '#f4f6fb',
      '--bg-surface': '#ffffff',
      '--bg-surface-elevated': '#eef2ff',
      '--bg-control': '#f8fafc',
      '--bg-control-hover': '#e2e8f0',
      '--text-primary': '#0f172a',
      '--text-secondary': '#334155',
      '--text-muted': '#64748b',
      '--border-subtle': 'rgba(15, 23, 42, 0.10)',
      '--border-strong': 'rgba(15, 23, 42, 0.22)',
      '--accent': '#2563eb',
      '--accent-hover': '#1d4ed8',
      '--accent-soft': 'rgba(37, 99, 235, 0.10)',
      '--accent-border': 'rgba(37, 99, 235, 0.35)',
      '--accent-text': '#1d4ed8'
    }
  }
};

function getThemeLabel(theme) {
  return theme.nameRu;
}

function getAccentButtonTextColor(theme) {
  return theme?.id === 'beigeDark' ? '#16120e' : '#ffffff';
}

// ============================================================================
// 2. РЕНДЕРИНГ ФОРМУЛ (KaTeX + БЕЗОПАСНЫЙ DOM-ФОЛЛБЭК БЕЗ СКРОЛЛБАРОВ)
// ============================================================================
function readBracedGroup(str, startIdx) {
  if (str[startIdx] !== '{') return null;
  let depth = 0;
  for (let i = startIdx; i < str.length; i++) {
    if (str[i] === '{') depth++;
    else if (str[i] === '}') {
      depth--;
      if (depth === 0) {
        return {
          content: str.slice(startIdx + 1, i),
          nextIndex: i + 1
        };
      }
    }
  }
  return null;
}

function replaceSimpleTexCommands(str) {
  return String(str || '')
    .replace(/\\cdot/g, '·')
    .replace(/\\times/g, '×')
    .replace(/\\pm/g, '±')
    .replace(/\\neq/g, '≠')
    .replace(/\\le/g, '≤')
    .replace(/\\ge/g, '≥')
    .replace(/\\infty/g, '∞')
    .replace(/\\varnothing/g, '∅')
    .replace(/\\Rightarrow/g, '⇒')
    .replace(/\\Leftrightarrow/g, '⇔')
    .replace(/\\cup/g, '∪')
    .replace(/\\begin\{cases\}|\\end\{cases\}|\\\\/g, ' ; ')
    .replace(/\\quad/g, ' ');
}

function buildFallbackNodes(rawInput) {
  const nodes = [];

  const appendFormattedText = (parent, rawStr) => {
    if (!rawStr) return;
    const str = replaceSimpleTexCommands(rawStr);
    let i = 0;
    let textBuf = '';

    const flushText = () => {
      if (!textBuf) return;
      parent.appendChild(document.createTextNode(textBuf.replace(/[{}]/g, '')));
      textBuf = '';
    };

    while (i < str.length) {
      if (str.startsWith('\\text{', i)) {
        const grp = readBracedGroup(str, i + 5);
        if (grp) {
          flushText();
          appendFormattedText(parent, grp.content);
          i = grp.nextIndex;
          continue;
        }
      }

      if (str.startsWith('\\frac{', i)) {
        const numGrp = readBracedGroup(str, i + 5);
        const denGrp = numGrp ? readBracedGroup(str, numGrp.nextIndex) : null;
        if (numGrp && denGrp) {
          flushText();
          const fracWrap = document.createElement('span');
          fracWrap.className =
            'inline-flex flex-col items-center align-middle mx-1 leading-tight text-[0.82em] overflow-hidden';
          const num = document.createElement('span');
          num.className = 'border-b border-current px-1 text-center';
          appendFormattedText(num, numGrp.content);
          const den = document.createElement('span');
          den.className = 'px-1 text-center';
          appendFormattedText(den, denGrp.content);
          fracWrap.appendChild(num);
          fracWrap.appendChild(den);
          parent.appendChild(fracWrap);
          i = denGrp.nextIndex;
          continue;
        }
      }

      if (str.startsWith('\\sqrt{', i)) {
        const bodyGrp = readBracedGroup(str, i + 5);
        if (bodyGrp) {
          flushText();
          const rootWrap = document.createElement('span');
          rootWrap.className = 'inline-flex items-center align-middle mx-0.5 overflow-hidden';
          const sign = document.createElement('span');
          sign.className = 'mr-0.5';
          sign.textContent = '√';
          const body = document.createElement('span');
          body.className = 'border-t border-current pt-0.5';
          appendFormattedText(body, bodyGrp.content);
          rootWrap.appendChild(sign);
          rootWrap.appendChild(body);
          parent.appendChild(rootWrap);
          i = bodyGrp.nextIndex;
          continue;
        }
      }

      if (str[i] === '^' || str[i] === '_') {
        const tagName = str[i] === '^' ? 'sup' : 'sub';
        if (str[i + 1] === '{') {
          const grp = readBracedGroup(str, i + 1);
          if (grp) {
            flushText();
            const el = document.createElement(tagName);
            el.className = 'text-[0.72em] leading-none';
            appendFormattedText(el, grp.content);
            parent.appendChild(el);
            i = grp.nextIndex;
            continue;
          }
        } else if (i + 1 < str.length && /[0-9a-zA-Z-]/.test(str[i + 1])) {
          flushText();
          const el = document.createElement(tagName);
          el.className = 'text-[0.72em] leading-none';
          el.textContent = str[i + 1];
          parent.appendChild(el);
          i += 2;
          continue;
        }
      }

      textBuf += str[i];
      i += 1;
    }

    flushText();
  };

  const segments = String(rawInput || '').split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);
  segments.forEach((seg) => {
    if (!seg) return;
    if (seg.startsWith('$$') && seg.endsWith('$$')) {
      const div = document.createElement('div');
      div.className = 'my-2 text-center overflow-hidden';
      appendFormattedText(div, seg.slice(2, -2).trim());
      nodes.push(div);
    } else if (seg.startsWith('$') && seg.endsWith('$')) {
      const span = document.createElement('span');
      span.className = 'mx-0.5 inline-flex items-center align-middle overflow-hidden';
      appendFormattedText(span, seg.slice(1, -1).trim());
      nodes.push(span);
    } else {
      const lines = seg.split('\n');
      lines.forEach((line, idx) => {
        if (idx > 0) nodes.push(document.createElement('br'));
        if (line) {
          const span = document.createElement('span');
          appendFormattedText(span, line);
          nodes.push(span);
        }
      });
    }
  });

  return nodes;
}

function MathText({ text, block = false, className = '' }) {
  const containerRef = useRef(null);
  const [katexReadyTick, setKatexReadyTick] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.katex && typeof window.katex.render === 'function') return;

    const timer = window.setInterval(() => {
      if (window.katex && typeof window.katex.render === 'function') {
        setKatexReadyTick((t) => t + 1);
        window.clearInterval(timer);
      }
    }, 200);

    const stopTimer = window.setTimeout(() => {
      window.clearInterval(timer);
    }, 5000);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(stopTimer);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const katexGlobal = typeof window !== 'undefined' ? window.katex : null;
    el.textContent = '';

    if (!katexGlobal || typeof katexGlobal.render !== 'function') {
      buildFallbackNodes(text).forEach((node) => el.appendChild(node));
      return;
    }

    try {
      const raw = String(text || '');
      const segments = raw.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);

      segments.forEach((seg) => {
        if (!seg) return;
        if (seg.startsWith('$$') && seg.endsWith('$$')) {
          const div = document.createElement('div');
          div.className = 'my-2 overflow-hidden';
          katexGlobal.render(seg.slice(2, -2).trim(), div, {
            displayMode: true,
            throwOnError: false
          });
          el.appendChild(div);
        } else if (seg.startsWith('$') && seg.endsWith('$')) {
          const span = document.createElement('span');
          span.className = 'mx-0.5 inline-block align-middle overflow-hidden';
          katexGlobal.render(seg.slice(1, -1).trim(), span, {
            displayMode: false,
            throwOnError: false
          });
          el.appendChild(span);
        } else {
          const lines = seg.split('\n');
          lines.forEach((line, lIdx) => {
            if (lIdx > 0) {
              el.appendChild(document.createElement('br'));
            }
            if (line) {
              buildFallbackNodes(line).forEach((node) => el.appendChild(node));
            }
          });
        }
      });
    } catch {
      el.textContent = '';
      buildFallbackNodes(text).forEach((node) => el.appendChild(node));
    }
  }, [text, katexReadyTick]);

  if (block) {
    return <div ref={containerRef} className={`leading-relaxed break-words overflow-hidden ${className}`} />;
  }

  return <span ref={containerRef} className={`leading-relaxed break-words overflow-hidden ${className}`} />;
}

// ============================================================================
// 3. СПРАВОЧНИК ФОРМУЛ И ТЕОРИИ (8–9 КЛАСС)
// ============================================================================
const FORMULA_SECTIONS = [
  {
    id: 'fsu',
    title: 'Формулы сокращённого умножения (ФСУ)',
    badge: 'База 7–9 класс',
    items: [
      {
        name: 'Квадрат суммы',
        formula: '$(a + b)^2 = a^2 + 2ab + b^2$',
        note: 'Не забывай удвоенное произведение $2ab$ в середине!'
      },
      {
        name: 'Квадрат разности',
        formula: '$(a - b)^2 = a^2 - 2ab + b^2$',
        note: 'Знак перед $2ab$ минус, а у $b^2$ всегда плюс.'
      },
      {
        name: 'Разность квадратов',
        formula: '$a^2 - b^2 = (a - b)(a + b)$',
        note: 'Сумма квадратов $a^2 + b^2$ на множители по этой формуле не раскладывается.'
      }
    ]
  },
  {
    id: 'quad',
    title: 'Квадратные уравнения, Виет и трёхчлен',
    badge: '8–9 класс',
    items: [
      {
        name: 'Общий вид',
        formula: '$ax^2 + bx + c = 0, \\quad a \\neq 0$',
        note: 'Сначала перенеси всё в одну часть и приведи подобные слагаемые.'
      },
      {
        name: 'Дискриминант',
        formula: '$D = b^2 - 4ac$',
        note: 'Если $D > 0$ — два корня; $D = 0$ — один корень; $D < 0$ — нет действительных корней.'
      },
      {
        name: 'Корни уравнения',
        formula: '$x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a}$',
        note: 'При $D = 0$ корень один: $x = -\\frac{b}{2a}$.'
      },
      {
        name: 'Теорема Виета ($a = 1$)',
        formula: '$x_1 + x_2 = -p, \\quad x_1 \\cdot x_2 = q$',
        note: 'Удобно для быстрой проверки корней приведённого уравнения $x^2 + px + q = 0$.'
      },
      {
        name: 'Разложение квадратного трёхчлена',
        formula: '$ax^2 + bx + c = a(x - x_1)(x - x_2)$',
        note: 'Применяется при сокращении дробей и решении неравенств методом интервалов.'
      }
    ]
  },
  {
    id: 'roots_pow',
    title: 'Степени и квадратные корни',
    badge: '8 класс',
    items: [
      {
        name: 'Свойства степеней',
        formula: '$a^m \\cdot a^n = a^{m+n}, \\quad \\frac{a^m}{a^n} = a^{m-n}, \\quad (a^m)^n = a^{mn}$',
        note: 'Основания при перемножении и делении должны быть одинаковыми.'
      },
      {
        name: 'Отрицательный показатель',
        formula: '$a^{-n} = \\frac{1}{a^n} \\quad (a \\neq 0)$',
        note: 'Минус в показателе степени переворачивает число в дробь, а не делает его отрицательным.'
      },
      {
        name: 'Произведение и частное корней',
        formula: '$\\sqrt{ab} = \\sqrt{a}\\sqrt{b}, \\quad \\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}$',
        note: 'Подкоренные выражения должны быть неотрицательными (знаменатель не равен $0$).'
      },
      {
        name: 'Корень из квадрата',
        formula: '$\\sqrt{a^2} = |a|$',
        note: 'Всегда неотрицательное число! Например, $\\sqrt{(-5)^2} = 5$.'
      }
    ]
  },
  {
    id: 'frac_eq',
    title: 'Дроби, модули и дробно-рациональные уравнения',
    badge: '8–9 класс',
    items: [
      {
        name: 'Сложение дробей с разными знаменателями',
        formula: '$\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{ad \\pm bc}{bd}$',
        note: 'Сначала приводим к общему знаменателю, затем складываем или вычитаем числители.'
      },
      {
        name: 'Дробное уравнение ($\\text{ОДЗ}$)',
        formula: '$\\frac{A(x)}{B(x)} = 0 \\Leftrightarrow A(x) = 0, \\quad B(x) \\neq 0$',
        note: 'Обязательно проверяй, чтобы знаменатель не обратился в ноль!'
      },
      {
        name: 'Модуль числа и уравнение $|x| = a$',
        formula: '$|x| = a \\Leftrightarrow x = a \\text{ или } x = -a \\quad (a \\ge 0)$',
        note: 'Расстояние от начала отсчёта не может быть отрицательным.'
      }
    ]
  },
  {
    id: 'ineq_sys',
    title: 'Неравенства, системы неравенств и уравнений',
    badge: '8–9 класс',
    items: [
      {
        name: 'Деление на отрицательное число',
        formula: '$-2x > 6 \\Rightarrow x < -3$',
        note: 'При умножении или делении обеих частей неравенства на отрицательное число знак разворачивается!'
      },
      {
        name: 'Метод интервалов',
        formula: '$(x - x_1)(x - x_2) > 0$',
        note: 'Отмечаем корни на числовой прямой и чередуем знаки интервалов справа налево.'
      },
      {
        name: 'Системы неравенств',
        formula: '$\\begin{cases} x > a \\\\ x > b \\end{cases}$',
        note: 'Решение системы — пересечение промежутков (где выполнены оба условия сразу).'
      },
      {
        name: 'Метод сложения в системах',
        formula: '$\\begin{cases} x + y = S \\\\ x - y = D \\end{cases} \\Rightarrow 2x = S + D$',
        note: 'Складываем или вычитаем уравнения, чтобы избавиться от одной переменной.'
      }
    ]
  },
  {
    id: 'functions_graphs',
    title: 'Функции и графики (Парабола, гипербола)',
    badge: '8–9 класс',
    items: [
      {
        name: 'Уравнение параболы и вершина',
        formula: '$y = ax^2 + bx + c, \\quad x_0 = -\\frac{b}{2a}$',
        note: 'Если $a > 0$ — ветви вверх; если $a < 0$ — ветви вниз.'
      },
      {
        name: 'Пересечение с осью $Oy$',
        formula: '$(0; c)$',
        note: 'Свободный член $c$ показывает высоту пересечения с осью $Oy$.'
      },
      {
        name: 'Гипербола и обратная пропорциональность',
        formula: '$y = \\frac{k}{x} \\quad (x \\neq 0)$',
        note: 'При $k > 0$ ветви в I и III четвертях; при $k < 0$ — во II и IV. Значение $x = 0$ исключено.'
      }
    ]
  },
  {
    id: 'progressions',
    title: 'Арифметическая и геометрическая прогрессии',
    badge: '9 класс',
    items: [
      {
        name: 'n-й член арифм. прогрессии',
        formula: '$a_n = a_1 + d(n - 1)$',
        note: '$d = a_{n+1} - a_n$ — разность прогрессии.'
      },
      {
        name: 'Сумма $n$ членов арифм. прогрессии',
        formula: '$S_n = \\frac{a_1 + a_n}{2} \\cdot n$',
        note: 'Удобно, когда известны первый и последний складываемые члены.'
      },
      {
        name: 'n-й член геом. прогрессии',
        formula: '$b_n = b_1 \\cdot q^{n-1}$',
        note: '$q = \\frac{b_{n+1}}{b_n}$ — знаменатель прогрессии.'
      },
      {
        name: 'Сумма $n$ членов геом. прогрессии',
        formula: '$S_n = \\frac{b_1(q^n - 1)}{q - 1} \\quad (q \\neq 1)$',
        note: 'Используй, когда нужно сложить несколько первых членов.'
      }
    ]
  }
];

function getFormulaSectionTitle(sec) {
  return sec.title;
}

function getFormulaSectionBadge(sec) {
  return sec.badge;
}

function getFormulaItemName(item) {
  return item.name;
}

function getFormulaItemNote(item) {
  return item.note;
}

// ============================================================================
// 4. ГЕНЕРАТОР ЗАДАЧ И УЧЕБНАЯ ПРОГРАММА (8–9 КЛАСС, 12 ЗАДАЧ/ТЕМА)
// ============================================================================
const TASKS_PER_SUBLEVEL = 12;

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function gcd(a, b) {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function formatFractionLatex(num, den) {
  if (den === 0) return '0';
  const sign = num * den < 0 ? '-' : '';
  const absNum = Math.abs(Math.trunc(num));
  const absDen = Math.abs(Math.trunc(den));
  const divisor = gcd(absNum, absDen);
  const n = absNum / divisor;
  const d = absDen / divisor;
  if (d === 1) return `${sign}${n}`;
  return `${sign}\\frac{${n}}{${d}}`;
}

function normalizeOptionKey(str) {
  return String(str).replace(/\$/g, '').replace(/\s+/g, '').toLowerCase();
}

function buildOptions(correct, distractors) {
  const noRootsLabel = 'корней нет';
  const used = new Set([normalizeOptionKey(correct)]);
  const uniqueDistractors = [];

  for (const item of distractors) {
    const key = normalizeOptionKey(item);
    if (!used.has(key)) {
      used.add(key);
      uniqueDistractors.push(item);
    }
    if (uniqueDistractors.length === 3) break;
  }

  const fallbackPool = [
    '$0$',
    '$1$',
    '$-1$',
    '$2$',
    '$-2$',
    '$3$',
    '$-3$',
    '$\\frac{1}{2}$',
    '$-\\frac{1}{2}$',
    '$\\frac{1}{4}$',
    noRootsLabel
  ];

  let idx = 0;
  while (uniqueDistractors.length < 3 && idx < fallbackPool.length) {
    const cand = fallbackPool[idx++];
    const key = normalizeOptionKey(cand);
    if (!used.has(key)) {
      used.add(key);
      uniqueDistractors.push(cand);
    }
  }

  const combined = [correct, ...uniqueDistractors.slice(0, 3)];
  for (let i = combined.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [combined[i], combined[j]] = [combined[j], combined[i]];
  }

  return {
    options: combined,
    correctIndex: combined.indexOf(correct)
  };
}

function fmtSigned(val, suffix = '') {
  if (val === 0) return '';
  const absVal = Math.abs(val);
  const coeffText = absVal === 1 && suffix ? '' : `${absVal}`;
  if (val > 0) {
    return ` + ${coeffText}${suffix}`;
  }
  return ` - ${coeffText}${suffix}`;
}

function makeVariantGenerator(variants) {
  return (_lang = 'ru', variantIndex = null) => {
    const idx =
      typeof variantIndex === 'number' && variantIndex >= 0
        ? variantIndex % variants.length
        : randInt(0, variants.length - 1);
    return variants[idx]();
  };
}

const TASK_GENERATORS = {
  m1_s1: makeVariantGenerator([
    () => {
      const a = randInt(2, 8);
      const b = randInt(2, 6);
      const correct = `$\\frac{x - ${a}}{${b}}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$\\frac{x + ${a}}{${b}}$`,
        `$\\frac{x - ${a}}{x + ${a}}$`,
        `$${b}(x - ${a})$`
      ]);
      return {
        patternId: 'm1_s1',
        variantTag: 'diff-sq-num',
        prompt: `Сократите рациональную дробь: $$\\frac{x^2 - ${a * a}}{${b}x + ${b * a}}$$`,
        options,
        correctIndex,
        hints: [
          `Разложи числитель по разности квадратов: $x^2 - ${a * a} = (x - ${a})(x + ${a})$.`,
          `В знаменателе вынеси $${b}$ за скобку: $${b}(x + ${a})$.`,
          `Сократи общую скобку $(x + ${a})$.`
        ],
        explanation: `$\\frac{(x - ${a})(x + ${a})}{${b}(x + ${a})} = \\frac{x - ${a}}{${b}}$.`
      };
    },
    () => {
      const a = randInt(2, 7);
      const correct = `$\\frac{x - ${a}}{x + ${a}}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$\\frac{x + ${a}}{x - ${a}}$`,
        `$\\frac{1}{x + ${a}}$`,
        `$\\frac{x - ${a}}{1}$`
      ]);
      return {
        patternId: 'm1_s1',
        variantTag: 'sq-diff-over-diff-sq',
        prompt: `Сократите дробь: $$\\frac{x^2 - ${2 * a}x + ${a * a}}{x^2 - ${a * a}}$$`,
        options,
        correctIndex,
        hints: [
          `Числитель сворачивается в квадрат разности: $(x - ${a})^2$.`,
          `Знаменатель раскладывается на $(x - ${a})(x + ${a})$.`,
          `Сократи одну скобку $(x - ${a})$.`
        ],
        explanation: `$\\frac{(x - ${a})^2}{(x - ${a})(x + ${a})} = \\frac{x - ${a}}{x + ${a}}$.`
      };
    },
    () => {
      const a = randInt(2, 6);
      const b = randInt(2, 5);
      const correct = `$\\frac{x + ${a}}{${b}}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$\\frac{x - ${a}}{${b}}$`,
        `$\\frac{1}{${b}(x - ${a})}$`,
        `$${b}(x + ${a})$`
      ]);
      return {
        patternId: 'm1_s1',
        variantTag: 'sq-sum-over-factor',
        prompt: `Упростите и сократите дробь: $$\\frac{x^2 + ${2 * a}x + ${a * a}}{${b}x + ${b * a}}$$`,
        options,
        correctIndex,
        hints: [
          `Числитель — квадрат суммы $(x + ${a})^2$.`,
          `В знаменателе общий множитель $${b}$: $${b}(x + ${a})$.`,
          `Сократи одну скобку $(x + ${a})$.`
        ],
        explanation: `$\\frac{(x + ${a})^2}{${b}(x + ${a})} = \\frac{x + ${a}}{${b}}$.`
      };
    },
    () => {
      const k = randInt(2, 5);
      const a = randInt(2, 7);
      const correct = `$\\frac{${k}}{x + ${a}}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$\\frac{${k}}{x - ${a}}$`,
        `$\\frac{x - ${a}}{${k}}$`,
        `$\\frac{1}{${k}(x + ${a})}$`
      ]);
      return {
        patternId: 'm1_s1',
        variantTag: 'common-factor-diff-sq',
        prompt: `Сократите дробь: $$\\frac{${k}x - ${k * a}}{x^2 - ${a * a}}$$`,
        options,
        correctIndex,
        hints: [
          `В числителе вынеси $${k}$ за скобку: $${k}(x - ${a})$.`,
          `Знаменатель разложи по разности квадратов: $(x - ${a})(x + ${a})$.`,
          `Сократи скобку $(x - ${a})$.`
        ],
        explanation: `$\\frac{${k}(x - ${a})}{(x - ${a})(x + ${a})} = \\frac{${k}}{x + ${a}}$.`
      };
    }
  ]),

  m1_s2: makeVariantGenerator([
    () => {
      const n1 = randInt(4, 8);
      const n2 = randInt(3, 7);
      const n3 = randInt(2, n1 + n2 - 1);
      const ansPow = n1 + n2 - n3;
      const correct = `$a^{${ansPow}}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$a^{${n1 * n2 - n3}}$`,
        `$a^{${n1 + n2 + n3}}$`,
        `$a^{${ansPow + 2}}$`
      ]);
      return {
        patternId: 'm1_s2',
        variantTag: 'prod-over-pow',
        prompt: `Упростите выражение: $$\\frac{a^{${n1}} \\cdot a^{${n2}}}{a^{${n3}}}$$`,
        options,
        correctIndex,
        hints: [
          `В числителе при умножении показатели складываются: $${n1} + ${n2} = ${n1 + n2}$.`,
          `При делении на $a^{${n3}}$ показатели вычитаются.`,
          `Итоговый показатель равен $${ansPow}$.`
        ],
        explanation: `$\\frac{a^{${n1 + n2}}}{a^{${n3}}} = a^{${n1 + n2} - ${n3}} = a^{${ansPow}}$.`
      };
    },
    () => {
      const inner = randInt(2, 4);
      const outer = randInt(2, 4);
      const divPow = randInt(1, inner * outer - 1);
      const ansPow = inner * outer - divPow;
      const correct = `$x^{${ansPow}}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$x^{${inner + outer - divPow}}$`,
        `$x^{${inner * outer + divPow}}$`,
        `$x^{${ansPow + 1}}$`
      ]);
      return {
        patternId: 'm1_s2',
        variantTag: 'pow-of-pow-div',
        prompt: `Упростите выражение: $$\\frac{(x^{${inner}})^{${outer}}}{x^{${divPow}}}$$`,
        options,
        correctIndex,
        hints: [
          `При возведении степени в степень показатели умножаются: $(x^{${inner}})^{${outer}} = x^{${inner * outer}}$.`,
          `Вычти показатель знаменателя $${divPow}$.`,
          `Получаем степень $${ansPow}$.`
        ],
        explanation: `$\\frac{x^{${inner * outer}}}{x^{${divPow}}} = x^{${inner * outer} - ${divPow}} = x^{${ansPow}}$.`
      };
    },
    () => {
      const p1 = randInt(3, 5);
      const p2 = randInt(3, 4);
      const topPow = p1 * p2;
      let p3 = randInt(2, 4);
      let p4 = randInt(2, 3);
      while (p3 * p4 >= topPow) {
        p3 = randInt(2, 3);
        p4 = 2;
      }
      const botPow = p3 * p4;
      const ansPow = topPow - botPow;
      const correct = `$b^{${ansPow}}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$b^{${ansPow + 2}}$`,
        `$b^{${topPow + botPow}}$`,
        `$b^{${Math.max(1, p1 + p2 - p3 - p4)}}$`
      ]);
      return {
        patternId: 'm1_s2',
        variantTag: 'two-nested-pows',
        prompt: `Упростите выражение: $$\\frac{(b^{${p1}})^{${p2}}}{(b^{${p3}})^{${p4}}}$$`,
        options,
        correctIndex,
        hints: [
          `Показатель числителя: $${p1} \\cdot ${p2} = ${topPow}$.`,
          `Показатель знаменателя: $${p3} \\cdot ${p4} = ${botPow}$.`,
          `Вычти показатели: $${topPow} - ${botPow} = ${ansPow}$.`
        ],
        explanation: `$\\frac{b^{${topPow}}}{b^{${botPow}}} = b^{${topPow} - ${botPow}} = b^{${ansPow}}$.`
      };
    },
    () => {
      const k = randInt(2, 4);
      const p1 = randInt(3, 6);
      const p2 = randInt(2, 5);
      const p3 = randInt(1, p1 + p2 - 1);
      const ansPow = p1 + p2 - p3;
      const kSquared = k * k;
      const correct = `$${kSquared}y^{${ansPow}}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${k}y^{${ansPow}}$`,
        `$${kSquared}y^{${p1 + p2 + p3}}$`,
        `$${kSquared * 2}y^{${ansPow}}$`
      ]);
      return {
        patternId: 'm1_s2',
        variantTag: 'coeff-with-powers',
        prompt: `Упростите выражение: $$\\frac{(${k}y^{${p1}}) \\cdot (${k}y^{${p2}})}{y^{${p3}}}$$`,
        options,
        correctIndex,
        hints: [
          `Сначала перемножь числовые коэффициенты: $${k} \\cdot ${k} = ${kSquared}$.`,
          `Сложи степени $y$ в числителе: $${p1} + ${p2}$.`,
          `При делении на $y^{${p3}}$ вычти $${p3}$ из показателя.`
        ],
        explanation: `$\\frac{${kSquared}y^{${p1 + p2}}}{y^{${p3}}} = ${kSquared}y^{${ansPow}}$.`
      };
    }
  ]),

  m1_s3: makeVariantGenerator([
    () => {
      const base = pick([2, 3, 5]);
      const negPow = randInt(2, 4);
      const denom = Math.pow(base, negPow);
      const correct = `$\\frac{1}{${denom}}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$-${denom}$`,
        `$-\\frac{1}{${denom}}$`,
        `$${denom}$`
      ]);
      return {
        patternId: 'm1_s3',
        variantTag: 'single-neg-pow',
        prompt: `Вычислите: $$${base}^{-${negPow}}$$`,
        options,
        correctIndex,
        hints: [
          `Примени правило $a^{-n} = \\frac{1}{a^n}$.`,
          `Вычисли $${base}^{${negPow}} = ${denom}$.`,
          `Запиши дробь с числителем $1$.`
        ],
        explanation: `$${base}^{-${negPow}} = \\frac{1}{${base}^{${negPow}}} = \\frac{1}{${denom}}$.`
      };
    },
    () => {
      const base = pick([2, 3, 5]);
      const p1 = -randInt(2, 3);
      const p2 = Math.abs(p1) + randInt(1, 2);
      const ans = Math.pow(base, p1 + p2);
      const correct = `$${ans}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$\\frac{1}{${ans}}$`,
        `$-${ans}$`,
        `$${Math.pow(base, p2)}$`
      ]);
      return {
        patternId: 'm1_s3',
        variantTag: 'mul-neg-and-pos',
        prompt: `Найдите значение выражения: $$${base}^{${p1}} \\cdot ${base}^{${p2}}$$`,
        options,
        correctIndex,
        hints: [
          `Основание одинаковое ($${base}$), сложи показатели: $${p1} + ${p2}$.`,
          `Сумма показателей равна ${p1 + p2}.`,
          `Возведи $${base}$ в полученную степень.`
        ],
        explanation: `$${base}^{${p1}} \\cdot ${base}^{${p2}} = ${base}^{${p1 + p2}} = ${ans}$.`
      };
    },
    () => {
      const base = pick([2, 3]);
      const topP = -randInt(1, 2);
      const botP = -randInt(3, 4);
      const ansPow = topP - botP;
      const ans = Math.pow(base, ansPow);
      const correct = `$${ans}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$\\frac{1}{${ans}}$`,
        `$-${ans}$`,
        `$${Math.pow(base, Math.abs(topP + botP))}$`
      ]);
      return {
        patternId: 'm1_s3',
        variantTag: 'div-two-neg-pows',
        prompt: `Вычислите частное степеней: $$\\frac{${base}^{${topP}}}{${base}^{${botP}}}$$`,
        options,
        correctIndex,
        hints: [
          `При делении вычти из верхнего показателя нижний: $(${topP}) - (${botP})$.`,
          `Вычитание отрицательного числа даёт плюс: $${topP} + ${Math.abs(botP)} = ${ansPow}$.`,
          `Вычисли $${base}^{${ansPow}}$.`
        ],
        explanation: `$\\frac{${base}^{${topP}}}{${base}^{${botP}}} = ${base}^{${topP} - (${botP})} = ${base}^{${ansPow}} = ${ans}$.`
      };
    },
    () => {
      const base = pick([2, 3, 5]);
      const p1 = -2;
      const p2 = -1;
      const p3 = -4;
      const ansPow = p1 + p2 - p3;
      const ans = Math.pow(base, ansPow);
      const correct = `$${ans}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$\\frac{1}{${ans}}$`,
        `$-${ans}$`,
        `$${base}$`
      ]);
      return {
        patternId: 'm1_s3',
        variantTag: 'compound-neg-exp',
        prompt: `Упростите и вычислите: $$\\frac{${base}^{-2} \\cdot ${base}^{-1}}{${base}^{-4}}$$`,
        options,
        correctIndex,
        hints: [
          `В числителе сложи показатели: $-2 + (-1) = -3$.`,
          `При делении на $${base}^{-4}$ вычти $-4$: $-3 - (-4) = 1$.`,
          `Вычисли $${base}^{1}$.`
        ],
        explanation: `$\\frac{${base}^{-3}}{${base}^{-4}} = ${base}^{-3 - (-4)} = ${base}^{1} = ${ans}$.`
      };
    }
  ]),

  m1_s4: makeVariantGenerator([
    () => {
      const a = randInt(2, 6);
      const b = randInt(2, 5);
      const c = randInt(1, 5);
      const d = randInt(2, 5);
      const numCoeff = a * d + b * c;
      const denVal = b * d;
      const divisor = gcd(numCoeff, denVal);
      const nFinal = numCoeff / divisor;
      const dFinal = denVal / divisor;
      const numStr = nFinal === 1 ? 'x' : `${nFinal}x`;
      const correct = dFinal === 1 ? `$${numStr}$` : `$\\frac{${numStr}}{${dFinal}}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$\\frac{${a + c}x}{${b + d}}$`,
        `$\\frac{${Math.abs(a * d - b * c)}x}{${denVal}}$`,
        `$\\frac{${numCoeff}x}{${b + d}}$`
      ]);
      return {
        patternId: 'm1_s4',
        variantTag: 'add-diff-den',
        prompt: `Сложите дроби: $$\\frac{${a}x}{${b}} + \\frac{${c}x}{${d}}$$`,
        options,
        correctIndex,
        hints: [
          `Приведи дроби к общему знаменателю $${denVal}$.`,
          `Сложи числители: $${a * d}x + ${b * c}x = ${numCoeff}x$.`,
          `При необходимости сократи дробь.`
        ],
        explanation: `$\\frac{${a * d}x + ${b * c}x}{${denVal}} = \\frac{${numCoeff}x}{${denVal}} = ${correct.replace(/\$/g, '')}$.`
      };
    },
    () => {
      const k = randInt(3, 8);
      const m = randInt(1, k - 1);
      const ans = k - m;
      const correct = `$\\frac{${ans}}{x}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$\\frac{${k + m}}{x}$`,
        `$\\frac{${ans}}{2x}$`,
        `$\\frac{${k * m}}{x}$`
      ]);
      return {
        patternId: 'm1_s4',
        variantTag: 'sub-same-den',
        prompt: `Выполните вычитание дробей ($x \\neq 0$): $$\\frac{${k}}{x} - \\frac{${m}}{x}$$`,
        options,
        correctIndex,
        hints: [
          `Знаменатели одинаковые ($x$).`,
          `Вычти числители: $${k} - ${m}$.`,
          `Оставь знаменатель $x$.`
        ],
        explanation: `$\\frac{${k} - ${m}}{x} = \\frac{${ans}}{x}$.`
      };
    },
    () => {
      const a = randInt(4, 9);
      const ans = a - 1;
      const correct = `$\\frac{${ans}}{x - ${a}}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$\\frac{${a + 1}}{x - ${a}}$`,
        `$\\frac{${a}}{x - ${a}}$`,
        `$1$`
      ]);
      return {
        patternId: 'm1_s4',
        variantTag: 'poly-num-sub',
        prompt: `Упростите разность дробей ($x \\neq ${a}$): $$\\frac{${a}}{x - ${a}} - \\frac{1}{x - ${a}}$$`,
        options,
        correctIndex,
        hints: [
          `Знаменатели одинаковые: $(x - ${a})$.`,
          `Вычти числители: $${a} - 1 = ${ans}$.`,
          `Оставь общий знаменатель $(x - ${a})$.`
        ],
        explanation: `$\\frac{${a}}{x - ${a}} - \\frac{1}{x - ${a}} = \\frac{${a} - 1}{x - ${a}} = \\frac{${ans}}{x - ${a}}$.`
      };
    },
    () => {
      const a = randInt(2, 6);
      const correct = `$1$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$0$`,
        `$\\frac{2x}{x - ${a}}$`,
        `$\\frac{x + ${a}}{x - ${a}}$`
      ]);
      return {
        patternId: 'm1_s4',
        variantTag: 'cancel-to-one',
        prompt: `Упростите выражение ($x \\neq ${a}$): $$\\frac{x}{x - ${a}} - \\frac{${a}}{x - ${a}}$$`,
        options,
        correctIndex,
        hints: [
          `Объедини дроби под общим знаменателем: $\\frac{x - ${a}}{x - ${a}}$.`,
          `Числитель и знаменатель совпадают (и не равны $0$ по условию).`,
          `Одинаковые ненулевые выражения при делении дают $1$.`
        ],
        explanation: `$\\frac{x - ${a}}{x - ${a}} = 1$.`
      };
    }
  ]),

  m1_s5: makeVariantGenerator([
    () => {
      const r = randInt(2, 9);
      const correct = `$${r}$ и $-${r}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${r}$`,
        'корней нет',
        `$0$ и $${r}$`
      ]);
      return {
        patternId: 'm1_s5',
        variantTag: 'abs-simple',
        prompt: `Решите уравнение: $$|x| = ${r}$$`,
        options,
        correctIndex,
        hints: [
          `Модуль равен расстоянию от $0$ до числа.`,
          `На расстоянии $${r}$ лежат два числа: $${r}$ и $-${r}$.`,
          `Запиши оба корня.`
        ],
        explanation: `$|x| = ${r} \\Rightarrow x_1 = ${r},\\; x_2 = -${r}$.`
      };
    },
    () => {
      const neg = randInt(2, 9);
      const correct = 'корней нет';
      const { options, correctIndex } = buildOptions(correct, [
        `$${neg}$ и $-${neg}$`,
        `$${neg}$`,
        `$-${neg}$`
      ]);
      return {
        patternId: 'm1_s5',
        variantTag: 'abs-negative-rhs',
        prompt: `Решите уравнение: $$|x| = -${neg}$$`,
        options,
        correctIndex,
        hints: [
          `Модуль числа не может быть отрицательным.`,
          `Справа стоит отрицательное число $-${neg}$.`,
          `Решений нет.`
        ],
        explanation: `Так как $|x| \\ge 0$ для любого $x$, уравнение $|x| = -${neg}$ корней не имеет.`
      };
    },
    () => {
      const shift = randInt(1, 6);
      const dist = randInt(2, 7);
      const r1 = shift + dist;
      const r2 = shift - dist;
      const correct = `$${r1}$ и $${r2}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${r1}$ и $${-r2}$`,
        `$${dist}$ и $-${dist}$`,
        `$${shift}$`
      ]);
      return {
        patternId: 'm1_s5',
        variantTag: 'abs-shifted',
        prompt: `Решите уравнение: $$|x - ${shift}| = ${dist}$$`,
        options,
        correctIndex,
        hints: [
          `Разбей на два случая: $x - ${shift} = ${dist}$ или $x - ${shift} = -${dist}$.`,
          `Из первого получаем $x = ${r1}$.`,
          `Из второго получаем $x = ${r2}$.`
        ],
        explanation: `$x - ${shift} = ${dist} \\Rightarrow x = ${r1}$; $x - ${shift} = -${dist} \\Rightarrow x = ${r2}$.`
      };
    },
    () => {
      const k = randInt(2, 4);
      const val = randInt(2, 6);
      const rhs = k * val;
      const correct = `$${val}$ и $-${val}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${rhs}$ и $-${rhs}$`,
        `$${val}$`,
        `$-${val}$`
      ]);
      return {
        patternId: 'm1_s5',
        variantTag: 'abs-scaled',
        prompt: `Решите уравнение: $$${k}|x| = ${rhs}$$`,
        options,
        correctIndex,
        hints: [
          `Раздели обе части уравнения на $${k}$.`,
          `Получишь $|x| = ${val}$.`,
          `Запиши оба корня.`
        ],
        explanation: `$${k}|x| = ${rhs} \\Rightarrow |x| = ${val} \\Rightarrow x = \\pm ${val}$.`
      };
    }
  ]),

  m2_s1: makeVariantGenerator([
    () => {
      const a = pick([2, 3, 5]);
      const b = pick([2, 3, 5].filter((v) => v !== a));
      const k = randInt(2, 4);
      const ans = k * a * b;
      const correct = `$${ans}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${ans * 2}$`,
        `$${k * (a + b)}$`,
        `$${Math.max(1, Math.round(ans / 2))}$`
      ]);
      return {
        patternId: 'm2_s1',
        variantTag: 'prod-of-roots',
        prompt: `Вычислите: $$\\sqrt{${k * k}} \\cdot \\sqrt{${a * a}} \\cdot \\sqrt{${b * b}}$$`,
        options,
        correctIndex,
        hints: [
          `Корни равны $${k}$, $${a}$ и $${b}$.`,
          `Перемножь их: $${k} \\cdot ${a} \\cdot ${b}$.`,
          `Проверь вычисление.`
        ],
        explanation: `$${k} \\cdot ${a} \\cdot ${b} = ${ans}$.`
      };
    },
    () => {
      const base = pick([3, 4, 6, 8, 9]);
      const correct = `$${base}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$-${base}$`,
        `$${base * base}$`,
        `$\\sqrt{${base}}$`
      ]);
      return {
        patternId: 'm2_s1',
        variantTag: 'sqrt-neg-sq',
        prompt: `Вычислите: $$\\sqrt{(-${base})^2}$$`,
        options,
        correctIndex,
        hints: [
          `По свойству корня $\\sqrt{a^2} = |a|$.`,
          `Здесь $a = -${base}$.`,
          `Значение корня всегда неотрицательно.`
        ],
        explanation: `$\\sqrt{(-${base})^2} = |- ${base}| = ${base}$.`
      };
    },
    () => {
      const a = pick([2, 3, 5, 7]);
      const b = pick([2, 3, 5, 7].filter((v) => v !== a));
      const correct = `$${a * b}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$\\sqrt{${a + b}}$`,
        `$${a + b}$`,
        `$${a * a * b}$`
      ]);
      return {
        patternId: 'm2_s1',
        variantTag: 'sqrt-same-mul',
        prompt: `Найдите значение произведения: $$\\sqrt{${a}} \\cdot \\sqrt{${a}} \\cdot \\sqrt{${b * b}}$$`,
        options,
        correctIndex,
        hints: [
          `Произведение одинаковых корней $\\sqrt{${a}} \\cdot \\sqrt{${a}} = ${a}$.`,
          `$\\sqrt{${b * b}} = ${b}$.`,
          `Умножь $${a}$ на $${b}$.`
        ],
        explanation: `$\\sqrt{${a}} \\cdot \\sqrt{${a}} \\cdot \\sqrt{${b * b}} = ${a} \\cdot ${b} = ${a * b}$.`
      };
    },
    () => {
      const x = pick([2, 3, 5]);
      const y = pick([2, 3, 5]);
      const ans = x + y;
      const correct = `$${ans}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$\\sqrt{${x * x + y * y}}$`,
        `$${x * y}$`,
        `$${Math.abs(x - y) + 1}$`
      ]);
      return {
        patternId: 'm2_s1',
        variantTag: 'sum-of-sq-roots',
        prompt: `Вычислите: $$\\sqrt{${x * x}} + \\sqrt{(-${y})^2}$$`,
        options,
        correctIndex,
        hints: [
          `Первый корень равен $${x}$.`,
          `Второй равен $|- ${y}| = ${y}$.`,
          `Сложи $${x} + ${y}$.`
        ],
        explanation: `$\\sqrt{${x * x}} + \\sqrt{(-${y})^2} = ${x} + ${y} = ${ans}$.`
      };
    }
  ]),

  m2_s2: makeVariantGenerator([
    () => {
      const inside = pick([2, 3, 5, 6, 7]);
      const outer = randInt(2, 6);
      const total = outer * outer * inside;
      const correct = `$${outer}\\sqrt{${inside}}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${outer * inside}\\sqrt{${inside}}$`,
        `$${inside}\\sqrt{${outer}}$`,
        `$${outer * outer}\\sqrt{${inside}}$`
      ]);
      return {
        patternId: 'm2_s2',
        variantTag: 'extract-square',
        prompt: `Вынесите множитель из-под корня: $$\\sqrt{${total}}$$`,
        options,
        correctIndex,
        hints: [
          `Разложи $${total} = ${outer * outer} \\cdot ${inside}$.`,
          `Извлеки корень из $${outer * outer}$.`,
          `Под корнем оставь ${inside}.`
        ],
        explanation: `$\\sqrt{${outer * outer} \\cdot ${inside}} = ${outer}\\sqrt{${inside}}$.`
      };
    },
    () => {
      const inside = pick([2, 3, 5]);
      const k = randInt(2, 4);
      const outer = randInt(2, 4);
      const total = outer * outer * inside;
      const coeff = k * outer;
      const correct = `$${coeff}\\sqrt{${inside}}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${k + outer}\\sqrt{${inside}}$`,
        `$${k * total}\\sqrt{${inside}}$`,
        `$${coeff}\\sqrt{${total}}$`
      ]);
      return {
        patternId: 'm2_s2',
        variantTag: 'coeff-times-root',
        prompt: `Упростите выражение: $$${k}\\sqrt{${total}}$$`,
        options,
        correctIndex,
        hints: [
          `Сначала упрости корень: $\\sqrt{${total}} = ${outer}\\sqrt{${inside}}$.`,
          `Перемножь числа перед корнем: $${k} \\cdot ${outer}$.`,
          `Запиши ответ.`
        ],
        explanation: `$${k}\\sqrt{${outer * outer} \\cdot ${inside}} = ${k} \\cdot ${outer}\\sqrt{${inside}} = ${coeff}\\sqrt{${inside}}$.`
      };
    },
    () => {
      const inside = pick([2, 3, 5]);
      const outer = randInt(2, 5);
      const total = outer * outer * inside;
      const correct = `$${outer * inside}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${outer}\\sqrt{${inside}}$`,
        `$${total}$`,
        `$${outer * inside * inside}$`
      ]);
      return {
        patternId: 'm2_s2',
        variantTag: 'root-times-same-inside',
        prompt: `Упростите произведение: $$\\sqrt{${total}} \\cdot \\sqrt{${inside}}$$`,
        options,
        correctIndex,
        hints: [
          `Вынеси множитель: $\\sqrt{${total}} = ${outer}\\sqrt{${inside}}$.`,
          `Умножь на $\\sqrt{${inside}}$.`,
          `$\\sqrt{${inside}} \\cdot \\sqrt{${inside}} = ${inside}$, затем умножь на $${outer}$.`
        ],
        explanation: `${outer}\\sqrt{${inside}} \\cdot \\sqrt{${inside}} = ${outer} \\cdot ${inside} = ${outer * inside}$.`
      };
    }
  ]),

  m2_s3: makeVariantGenerator([
    () => {
      const inside = pick([2, 3, 5]);
      const m1 = randInt(2, 5);
      const m2 = randInt(2, 5);
      const m3 = randInt(1, m1 + m2 - 1);
      const coeff = m1 + m2 - m3;
      const correct = `$${coeff}\\sqrt{${inside}}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${coeff}\\sqrt{${inside * 2}}$`,
        `$${m1 + m2 + m3}\\sqrt{${inside}}$`,
        `$${coeff + 1}\\sqrt{${inside}}$`
      ]);
      return {
        patternId: 'm2_s3',
        variantTag: 'add-sub-like',
        prompt: `Упростите выражение: $$${m1}\\sqrt{${inside}} + ${m2}\\sqrt{${inside}} - ${m3}\\sqrt{${inside}}$$`,
        options,
        correctIndex,
        hints: [
          `Сложи и вычти коэффициенты перед корнем: $${m1} + ${m2} - ${m3}$.`,
          `Получаем ${coeff}.`,
          `Корень $\\sqrt{${inside}}$ остаётся без изменений.`
        ],
        explanation: `$(${m1} + ${m2} - ${m3})\\sqrt{${inside}} = ${coeff}\\sqrt{${inside}}$.`
      };
    },
    () => {
      const inside = pick([2, 3, 5]);
      const k1 = randInt(2, 4);
      const k2 = randInt(2, 4);
      const bigRoot = k1 * k1 * inside;
      const ansCoeff = k1 + k2;
      const correct = `$${ansCoeff}\\sqrt{${inside}}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${k1 + k2}\\sqrt{${bigRoot}}$`,
        `$${bigRoot + k2}\\sqrt{${inside}}$`,
        `$${Math.abs(k1 - k2) + 1}\\sqrt{${inside}}$`
      ]);
      return {
        patternId: 'm2_s3',
        variantTag: 'extract-then-add',
        prompt: `Упростите выражение, вынеся множитель из первого корня: $$\\sqrt{${bigRoot}} + ${k2}\\sqrt{${inside}}$$`,
        options,
        correctIndex,
        hints: [
          `Вынеси множитель из $\\sqrt{${bigRoot}}$: получится ${k1}\\sqrt{${inside}}$.`,
          `Теперь сложи ${k1}\\sqrt{${inside}} + ${k2}\\sqrt{${inside}}$.`,
          `Сумма коэффициентов равна ${ansCoeff}.`
        ],
        explanation: `${k1}\\sqrt{${inside}} + ${k2}\\sqrt{${inside}} = ${ansCoeff}\\sqrt{${inside}}$.`
      };
    },
    () => {
      const inside = pick([2, 3, 6]);
      const k1 = randInt(3, 5);
      const k2 = randInt(1, k1 - 1);
      const bigRoot = k1 * k1 * inside;
      const ansCoeff = k1 - k2;
      const correct = `$${ansCoeff}\\sqrt{${inside}}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${k1 + k2}\\sqrt{${inside}}$`,
        `$${ansCoeff}\\sqrt{${bigRoot}}$`,
        `$${bigRoot - k2}\\sqrt{${inside}}$`
      ]);
      return {
        patternId: 'm2_s3',
        variantTag: 'extract-then-sub',
        prompt: `Упростите выражение: $$\\sqrt{${bigRoot}} - ${k2}\\sqrt{${inside}}$$`,
        options,
        correctIndex,
        hints: [
          `Упрости $\\sqrt{${bigRoot}} = ${k1}\\sqrt{${inside}}$.`,
          `Вычти ${k2}\\sqrt{${inside}}$.`,
          `Коэффициент равен ${ansCoeff}.`
        ],
        explanation: `${k1}\\sqrt{${inside}} - ${k2}\\sqrt{${inside}} = ${ansCoeff}\\sqrt{${inside}}$.`
      };
    }
  ]),

  m3_s1: makeVariantGenerator([
    () => {
      const k = randInt(2, 8);
      const b = randInt(1, 7);
      const c = b + k * k;
      const correct = `$${k}$ и $-${k}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${k}$`,
        'корней нет',
        `$0$ и $${k}$`
      ]);
      return {
        patternId: 'm3_s1',
        variantTag: 'pure-sq',
        prompt: `Решите уравнение: $$x^2 - ${b} = ${c - b}$$`,
        options,
        correctIndex,
        hints: [
          `Перенеси $-${b}$ направо: $x^2 = ${k * k}$.`,
          `Извлеки квадратный корень с двумя знаками.`,
          `Ответ: $${k}$ и $-${k}$.`
        ],
        explanation: `$x^2 = ${k * k} \\Rightarrow x = \\pm ${k}$.`
      };
    },
    () => {
      const neg = randInt(2, 12);
      const correct = 'корней нет';
      const { options, correctIndex } = buildOptions(correct, [
        `$${neg}$ и $-${neg}$`,
        `$0$`,
        `$${neg}$`
      ]);
      return {
        patternId: 'm3_s1',
        variantTag: 'no-real-roots',
        prompt: `Решите уравнение: $$x^2 + ${neg} = 0$$`,
        options,
        correctIndex,
        hints: [
          `Получаем $x^2 = -${neg}$.`,
          `Квадрат действительного числа не бывает отрицательным.`,
          `Действительных корней нет.`
        ],
        explanation: `$x^2 = -${neg}$ не имеет действительных корней.`
      };
    },
    () => {
      const a = randInt(2, 8);
      const correct = `$0$ и $${a}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${a}$`,
        `$0$ и $-${a}$`,
        'корней нет'
      ]);
      return {
        patternId: 'm3_s1',
        variantTag: 'factor-x',
        prompt: `Решите уравнение: $$x^2 - ${a}x = 0$$`,
        options,
        correctIndex,
        hints: [
          `Вынеси $x$ за скобку: $x(x - ${a}) = 0$.`,
          `Первый корень: $x = 0$.`,
          `Второй корень: $x = ${a}$.`
        ],
        explanation: `$x(x - ${a}) = 0 \\Rightarrow x_1 = 0,\\; x_2 = ${a}$.`
      };
    },
    () => {
      const k = randInt(2, 5);
      const r = randInt(2, 5);
      const rhs = k * r * r;
      const correct = `$${r}$ и $-${r}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${rhs}$ и $-${rhs}$`,
        `$${r}$`,
        `$0$ и $${r}$`
      ]);
      return {
        patternId: 'm3_s1',
        variantTag: 'lead-coeff-incomplete',
        prompt: `Решите уравнение: $$${k}x^2 - ${rhs} = 0$$`,
        options,
        correctIndex,
        hints: [
          `Перенеси $${rhs}$ вправо: $${k}x^2 = ${rhs}$.`,
          `Раздели на $${k}$: $x^2 = ${r * r}$.`,
          `Найди оба корня.`
        ],
        explanation: `$x^2 = ${r * r} \\Rightarrow x = \\pm ${r}$.`
      };
    }
  ]),

  m3_s2: makeVariantGenerator([
    () => {
      const a = randInt(2, 6);
      const r = randInt(2, 5);
      const rhs = r * r;
      const correct = `$${r}$ и $-${r}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${a}$ и $-${a}$`,
        `$${r}$`,
        'корней нет'
      ]);
      return {
        patternId: 'm3_s2',
        variantTag: 'expand-diff-sq',
        prompt: `Решите уравнение: $$(x - ${a})(x + ${a}) + ${a * a} = ${rhs}$$`,
        options,
        correctIndex,
        hints: [
          `Раскрой разность квадратов: $(x - ${a})(x + ${a}) = x^2 - ${a * a}$.`,
          `Свободные члены $-${a * a}$ и $+${a * a}$ взаимно уничтожаются.`,
          `Получаешь $x^2 = ${rhs}$.`
        ],
        explanation: `$x^2 - ${a * a} + ${a * a} = ${rhs} \\Rightarrow x^2 = ${rhs} \\Rightarrow x = \\pm ${r}$.`
      };
    },
    () => {
      const k = randInt(2, 5);
      const r = randInt(2, 5);
      const rhs = r * r + k * k;
      const correct = `$${r}$ и $-${r}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${k}$ и $-${k}$`,
        `$${r}$`,
        `$0$ и $${r}$`
      ]);
      return {
        patternId: 'm3_s2',
        variantTag: 'expand-sq-diff',
        prompt: `Решите уравнение: $$(x - ${k})^2 + ${2 * k}x = ${rhs}$$`,
        options,
        correctIndex,
        hints: [
          `Раскрой квадрат разности: $x^2 - ${2 * k}x + ${k * k}$.`,
          `Слагаемые $-${2 * k}x$ и $+${2 * k}x$ уходят.`,
          `Перенеси $${k * k}$ и получи $x^2 = ${r * r}$.`
        ],
        explanation: `$x^2 + ${k * k} = ${rhs} \\Rightarrow x^2 = ${r * r} \\Rightarrow x = \\pm ${r}$.`
      };
    },
    () => {
      const k = randInt(2, 5);
      const r = randInt(2, 4);
      const rhs = r * r + k * k;
      const correct = `$${r}$ и $-${r}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${k}$ и $-${k}$`,
        `$${r}$`,
        `$-${r}$`
      ]);
      return {
        patternId: 'm3_s2',
        variantTag: 'expand-sq-sum',
        prompt: `Решите уравнение: $$(x + ${k})^2 - ${2 * k}x = ${rhs}$$`,
        options,
        correctIndex,
        hints: [
          `Раскрой квадрат суммы: $x^2 + ${2 * k}x + ${k * k}$.`,
          `Вычти $${2 * k}x$, останется $x^2 + ${k * k}$.`,
          `Найди $x^2 = ${r * r}$.`
        ],
        explanation: `$x^2 + ${k * k} = ${rhs} \\Rightarrow x^2 = ${r * r} \\Rightarrow x = \\pm ${r}$.`
      };
    }
  ]),

  m3_s3: makeVariantGenerator([
    () => {
      const x1 = randInt(1, 5);
      const x2 = randInt(x1 + 1, 8);
      const b = -(x1 + x2);
      const c = x1 * x2;
      const disc = b * b - 4 * c;
      const correct = `$${x1}$ и $${x2}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$-${x1}$ и $-${x2}$`,
        `$-${x1}$ и $${x2}$`,
        `$${x1}$ и $-${x2}$`
      ]);
      return {
        patternId: 'm3_s3',
        variantTag: 'discriminant-pos',
        prompt: `Решите квадратное уравнение через дискриминант: $$x^2${fmtSigned(b, 'x')}${fmtSigned(c)} = 0$$`,
        options,
        correctIndex,
        hints: [
          `Коэффициенты: $a = 1$, $b = ${b}$, $c = ${c}$.`,
          `Дискриминант $D = ${disc}$.`,
          `Подставь в формулу корней.`
        ],
        explanation: `$D = ${disc}$, $\\sqrt{D} = ${Math.round(Math.sqrt(disc))}$. Корни: $${x1}$ и $${x2}$.`
      };
    },
    () => {
      const r1 = randInt(2, 6);
      const r2 = randInt(2, 6);
      const sumR = r1 + r2;
      const prodR = r1 * r2;
      const correct = `Сумма $${sumR}$, произведение $${prodR}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `Сумма $-${sumR}$, произведение $${prodR}$`,
        `Сумма $${sumR}$, произведение $-${prodR}$`,
        `Сумма $${prodR}$, произведение $${sumR}$`
      ]);
      return {
        patternId: 'm3_s3',
        variantTag: 'vieta-sum-prod',
        prompt: `По теореме Виета найдите сумму и произведение корней: $$x^2 - ${sumR}x + ${prodR} = 0$$`,
        options,
        correctIndex,
        hints: [
          `Для $x^2 + px + q = 0$ сумма корней равна $-p$.`,
          `Здесь сумма корней равна $${sumR}$.`,
          `Произведение корней равно свободному члену $${prodR}$.`
        ],
        explanation: `По теореме Виета: $x_1 + x_2 = ${sumR}$, $x_1 \\cdot x_2 = ${prodR}$.`
      };
    },
    () => {
      const r = randInt(2, 6);
      const b = -2 * r;
      const c = r * r;
      const correct = `$${r}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$-${r}$`,
        'корней нет',
        `$0$`
      ]);
      return {
        patternId: 'm3_s3',
        variantTag: 'discriminant-zero',
        prompt: `Найдите единственный корень уравнения ($D = 0$): $$x^2${fmtSigned(b, 'x')}${fmtSigned(c)} = 0$$`,
        options,
        correctIndex,
        hints: [
          `Дискриминант равен $0$.`,
          `При $D = 0$ корень один: $x = \\frac{-b}{2a}$.`,
          `Вычисли $\\frac{${2 * r}}{2}$.`
        ],
        explanation: `$D = 0 \\Rightarrow x = \\frac{${2 * r}}{2} = ${r}$.`
      };
    },
    () => {
      const b = randInt(2, 4);
      const minC = Math.floor((b * b) / 4) + 1;
      const c = minC + randInt(1, 5);
      const disc = b * b - 4 * c;
      const correct = 'корней нет';
      const { options, correctIndex } = buildOptions(correct, [
        `$${b}$`,
        `$-${b}$`,
        `$0$`
      ]);
      return {
        patternId: 'm3_s3',
        variantTag: 'discriminant-neg',
        prompt: `Определите корни через дискриминант: $$x^2 + ${b}x + ${c} = 0$$`,
        options,
        correctIndex,
        hints: [
          `Посчитай $D = ${b}^2 - 4(1)(${c})$.`,
          `Получаем $D = ${disc} < 0$.`,
          `При отрицательном дискриминанте действительных корней нет.`
        ],
        explanation: `$D = ${disc} < 0$, поэтому действительных корней нет.`
      };
    }
  ]),

  m3_s4: makeVariantGenerator([
    () => {
      const n = randInt(4, 10);
      const prod = n * (n + 1);
      const correct = `$${n}$ и $${n + 1}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${n - 1}$ и $${n}$`,
        `$${n + 1}$ и $${n + 2}$`,
        `$${n - 2}$ и $${n + 2}$`
      ]);
      return {
        patternId: 'm3_s4',
        variantTag: 'consecutive-ints',
        prompt: `Произведение двух последовательных натуральных чисел равно $${prod}$. Найдите эти числа.`,
        options,
        correctIndex,
        hints: [
          `Обозначь числа как $x$ и $x + 1$.`,
          `Составляй уравнение $x(x + 1) = ${prod}$.`,
          `Натуральный корень $x = ${n}$, следующее число ${n + 1}.`
        ],
        explanation: `$x(x + 1) = ${prod} \\Rightarrow x = ${n}$ и $x + 1 = ${n + 1}$.`
      };
    },
    () => {
      const v = randInt(40, 80);
      const t = randInt(2, 4);
      const s = v * t;
      const correct = `$${v}$ км/ч`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${v + 10}$ км/ч`,
        `$${v - 10}$ км/ч`,
        `$${Math.max(10, Math.round(s / (t + 1)))} км/ч`
      ]);
      return {
        patternId: 'm3_s4',
        variantTag: 'speed-distance',
        prompt: `Автомобиль проехал $${s}$ км за $${t}$ ч с постоянной скоростью. Найдите его скорость.`,
        options,
        correctIndex,
        hints: [
          `Формула пути: $S = v \\cdot t$.`,
          `Скорость $v = \\frac{S}{t} = \\frac{${s}}{${t}}$.`,
          `Вычисли частное.`
        ],
        explanation: `$v = \\frac{${s}}{${t}} = ${v}$ км/ч.`
      };
    },
    () => {
      const side = randInt(4, 11);
      const area = side * side;
      const correct = `$${side}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${area}$`,
        `$${side * 4}$`,
        `$${side + 2}$`
      ]);
      return {
        patternId: 'm3_s4',
        variantTag: 'square-area',
        prompt: `Площадь квадрата равна $${area}\\text{ см}^2$. Найдите длину его стороны.`,
        options,
        correctIndex,
        hints: [
          `Площадь квадрата со стороной $x$ равна $x^2$.`,
          `Реши уравнение $x^2 = ${area}$.`,
          `Длина стороны положительна.`
        ],
        explanation: `$x^2 = ${area}$, $x > 0 \\Rightarrow x = ${side}$.`
      };
    }
  ]),

  m3_s5: makeVariantGenerator([
    () => {
      const root = randInt(2, 7);
      const bad = randInt(1, 6);
      const bCoef = -(root + bad);
      const cCoef = root * bad;
      const correct = `$${root}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$-${bad}$`,
        `$${bad}$`,
        'корней нет'
      ]);
      return {
        patternId: 'm3_s5',
        variantTag: 'odz-root-excluded',
        prompt: `Решите уравнение ($x \\neq -${bad}$): $$\\frac{x^2${fmtSigned(bCoef, 'x')}${fmtSigned(cCoef)}}{x + ${bad}} = 0$$`,
        options,
        correctIndex,
        hints: [
          `Корни числителя: $${root}$ и $-${bad}$.`,
          `При $x = -${bad}$ знаменатель равен нулю.`,
          `Отбрось корень $-${bad}$.`
        ],
        explanation: `Числитель равен $0$ при $x = ${root}$ и $x = -${bad}$, но $-${bad}$ исключено. Ответ: $${root}$.`
      };
    },
    () => {
      const a = randInt(2, 6);
      const k = randInt(2, 7);
      const ans = a * k;
      const correct = `$${ans}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${k}$`,
        `$-${ans}$`,
        `$\\frac{${k}}{${a}}$`
      ]);
      return {
        patternId: 'm3_s5',
        variantTag: 'simple-frac-eq',
        prompt: `Решите уравнение: $$\\frac{x}{${a}} = ${k}$$`,
        options,
        correctIndex,
        hints: [
          `Умножь обе части на $${a}$.`,
          `$x = ${k} \\cdot ${a}$.`,
          `Вычисли произведение.`
        ],
        explanation: `$x = ${k} \\cdot ${a} = ${ans}$.`
      };
    },
    () => {
      const target = randInt(2, 8);
      const correct = `$${target}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$-${target}$`,
        `$${target * target}$`,
        `$0$`
      ]);
      return {
        patternId: 'm3_s5',
        variantTag: 'frac-equals-num',
        prompt: `Решите уравнение ($x \\neq -${target}$): $$\\frac{x^2 - ${target * target}}{x + ${target}} = 0$$`,
        options,
        correctIndex,
        hints: [
          `Разложи числитель: $(x - ${target})(x + ${target})$.`,
          `При $x \\neq -${target}$ сократи скобку $(x + ${target})$.`,
          `Остаётся $x - ${target} = 0$.`
        ],
        explanation: `При $x \\neq -${target}$ дробь равна $x - ${target}$, поэтому $x = ${target}$.`
      };
    }
  ]),

  m4_s1: makeVariantGenerator([
    () => {
      const a = randInt(2, 6);
      const bound = randInt(2, 7);
      const rhs = -a * bound;
      const correct = `$x < ${bound}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$x > ${bound}$`,
        `$x < -${bound}$`,
        `$x > -${bound}$`
      ]);
      return {
        patternId: 'm4_s1',
        variantTag: 'div-neg-gt',
        prompt: `Решите неравенство: $$-${a}x > ${rhs}$$`,
        options,
        correctIndex,
        hints: [
          `Раздели обе части на $-${a}$.`,
          `Разверни знак $>$ на $<$.`,
          `Вычисли $\\frac{${rhs}}{-${a}} = ${bound}$.`
        ],
        explanation: `$x < \\frac{${rhs}}{-${a}} \\Rightarrow x < ${bound}$.`
      };
    },
    () => {
      const a = randInt(2, 5);
      const x0 = randInt(2, 6);
      const shift = randInt(1, 8);
      const rhs = a * x0 + shift;
      const correct = `$x > ${x0}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$x < ${x0}$`,
        `$x > ${rhs}$`,
        `$x < -${x0}$`
      ]);
      return {
        patternId: 'm4_s1',
        variantTag: 'two-step-lin',
        prompt: `Решите неравенство: $$${a}x + ${shift} > ${rhs}$$`,
        options,
        correctIndex,
        hints: [
          `Перенеси $${shift}$ вправо: $${a}x > ${a * x0}$.`,
          `Раздели на положительное $${a}$ (знак не меняется).`,
          `Получишь $x > ${x0}$.`
        ],
        explanation: `$${a}x > ${a * x0} \\Rightarrow x > ${x0}$.`
      };
    },
    () => {
      const a = randInt(2, 5);
      const x0 = randInt(2, 6);
      const b = randInt(1, 7);
      const rhs = b - a * x0;
      const correct = `$x > ${x0}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$x < ${x0}$`,
        `$x > -${x0}$`,
        `$x < ${-x0}$`
      ]);
      return {
        patternId: 'm4_s1',
        variantTag: 'neg-coeff-with-shift',
        prompt: `Решите неравенство: $$${b} - ${a}x < ${rhs}$$`,
        options,
        correctIndex,
        hints: [
          `Перенеси $${b}$: $-${a}x < ${-a * x0}$.`,
          `Раздели на $-${a}$ и смени знак $<$ на $>$.`,
          `Получаешь $x > ${x0}$.`
        ],
        explanation: `$-${a}x < ${-a * x0} \\Rightarrow x > ${x0}$.`
      };
    }
  ]),

  m4_s2: makeVariantGenerator([
    () => {
      const r = randInt(2, 7);
      const correct = `$(-\\infty; -${r}) \\cup (${r}; +\\infty)$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$(-${r}; ${r})$`,
        `$(${r}; +\\infty)$`,
        `$(-\\infty; ${r})$`
      ]);
      return {
        patternId: 'm4_s2',
        variantTag: 'quad-gt-sq',
        prompt: `Решите неравенство: $$x^2 - ${r * r} > 0$$`,
        options,
        correctIndex,
        hints: [
          `Разложи на множители: $(x - ${r})(x + ${r}) > 0$.`,
          `Граничные точки: $-${r}$ и $${r}$.`,
          `Знак $+$ на крайних интервалах.`
        ],
        explanation: `$(x - ${r})(x + ${r}) > 0 \\Rightarrow (-\\infty; -${r}) \\cup (${r}; +\\infty)$.`
      };
    },
    () => {
      const r = randInt(2, 7);
      const correct = `$(-${r}; ${r})$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$(-\\infty; -${r}) \\cup (${r}; +\\infty)$`,
        `$(-\\infty; -${r})$`,
        `$(${r}; +\\infty)$`
      ]);
      return {
        patternId: 'm4_s2',
        variantTag: 'quad-lt-sq',
        prompt: `Решите неравенство: $$x^2 - ${r * r} < 0$$`,
        options,
        correctIndex,
        hints: [
          `Разложи: $(x - ${r})(x + ${r}) < 0$.`,
          `Ветви параболы направлены вверх.`,
          `Отрицательные значения лежат между корнями $-${r}$ и $${r}$.`
        ],
        explanation: `$(x - ${r})(x + ${r}) < 0 \\Rightarrow (-${r}; ${r})$.`
      };
    },
    () => {
      const x1 = randInt(1, 4);
      const x2 = randInt(x1 + 2, 7);
      const correct = `$(-\\infty; ${x1}) \\cup (${x2}; +\\infty)$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$(${x1}; ${x2})$`,
        `$(-\\infty; ${x2})$`,
        `$(${x1}; +\\infty)$`
      ]);
      return {
        patternId: 'm4_s2',
        variantTag: 'factored-prod-gt',
        prompt: `Решите неравенство: $$(x - ${x1})(x - ${x2}) > 0$$`,
        options,
        correctIndex,
        hints: [
          `Нули множителей: $${x1}$ и $${x2}$.`,
          `Проверь знак при $x = 0$: $(- ${x1})(- ${x2}) > 0$.`,
          `Подходят крайние интервалы.`
        ],
        explanation: `$(x - ${x1})(x - ${x2}) > 0$ на $(-\\infty; ${x1}) \\cup (${x2}; +\\infty)$.`
      };
    }
  ]),

  m4_s3: makeVariantGenerator([
    () => {
      const low = randInt(1, 4);
      const high = randInt(low + 2, 8);
      const correct = `$(${high}; +\\infty)$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$(${low}; ${high})$`,
        `$(-\\infty; ${low})$`,
        `$(${low}; +\\infty)$`
      ]);
      return {
        patternId: 'm4_s3',
        variantTag: 'sys-both-gt',
        prompt: `Решите систему неравенств: $$\\begin{cases} x > ${low} \\\\ x > ${high} \\end{cases}$$`,
        options,
        correctIndex,
        hints: [
          `Должны выполняться оба условия сразу.`,
          `Если $x > ${high}$, то тем более $x > ${low}$.`,
          `Пересечение: $(${high}; +\\infty)$.`
        ],
        explanation: `Пересечение $(${low}; +\\infty)$ и $(${high}; +\\infty)$ — это $(${high}; +\\infty)$.`
      };
    },
    () => {
      const low = randInt(1, 4);
      const high = randInt(low + 2, 8);
      const correct = `$(${low}; ${high})$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$(-\\infty; ${low})$`,
        `$(${high}; +\\infty)$`,
        `$(-\\infty; ${high})$`
      ]);
      return {
        patternId: 'm4_s3',
        variantTag: 'sys-double-ineq',
        prompt: `Решите систему неравенств: $$\\begin{cases} x > ${low} \\\\ x < ${high} \\end{cases}$$`,
        options,
        correctIndex,
        hints: [
          `Число $x$ больше $${low}$.`,
          `И одновременно меньше $${high}$.`,
          `Получается интервал $(${low}; ${high})$.`
        ],
        explanation: `Решение системы — интервал $(${low}; ${high})$.`
      };
    },
    () => {
      const k = randInt(2, 4);
      const low = randInt(1, 3);
      const high = randInt(low + 2, 6);
      const correct = `$(${low}; ${high})$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$(${k * low}; ${k * high})$`,
        `$(${high}; +\\infty)$`,
        `$(-\\infty; ${low})$`
      ]);
      return {
        patternId: 'm4_s3',
        variantTag: 'sys-scaled-lines',
        prompt: `Решите систему неравенств: $$\\begin{cases} ${k}x > ${k * low} \\\\ x < ${high} \\end{cases}$$`,
        options,
        correctIndex,
        hints: [
          `Раздели первое неравенство на $${k}$: $x > ${low}$.`,
          `Второе условие: $x < ${high}$.`,
          `Найди пересечение промежутков.`
        ],
        explanation: `Система равносильна $\\begin{cases} x > ${low} \\\\ x < ${high} \\end{cases}$, ответ: $(${low}; ${high})$.`
      };
    }
  ]),

  m5_s1: makeVariantGenerator([
    () => {
      const up = randInt(0, 1) === 1;
      const a = up ? randInt(1, 4) : -randInt(1, 4);
      const c = pick([-7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7]);
      const aStr = a === 1 ? '' : a === -1 ? '-' : `${a}`;
      const correct = up ? `Ветви вверх, пересекает $Oy$ в $(0; ${c})$` : `Ветви вниз, пересекает $Oy$ в $(0; ${c})$`;
      const { options, correctIndex } = buildOptions(correct, [
        up ? `Ветви вниз, пересекает $Oy$ в $(0; ${c})$` : `Ветви вверх, пересекает $Oy$ в $(0; ${c})$`,
        `Ветви вверх, пересекает $Oy$ в $(0; ${-c})$`,
        `Ветви вниз, пересекает $Oy$ в $(0; ${-c})$`
      ]);
      return {
        patternId: 'm5_s1',
        variantTag: 'parabola-dir-yint',
        prompt: `Определите направление ветвей и точку пересечения с $Oy$: $$y = ${aStr}x^2 + 3x${fmtSigned(c)}$$`,
        options,
        correctIndex,
        hints: [
          `Коэффициент при $x^2$ равен $a = ${a}$.`,
          `Подставь $x = 0$, чтобы найти точку на оси $Oy$.`,
          `Получаешь $(0; ${c})$.`
        ],
        explanation: `При $a = ${a}$ ветви направлены ${up ? 'вверх' : 'вниз'}, точка пересечения с $Oy$ — $(0; ${c})$.`
      };
    },
    () => {
      const up = randInt(0, 1) === 1;
      const a = up ? randInt(2, 5) : -randInt(2, 5);
      const c = randInt(-6, 6);
      const correct = up ? 'Ветви вверх' : 'Ветви вниз';
      const { options, correctIndex } = buildOptions(correct, [
        up ? 'Ветви вниз' : 'Ветви вверх',
        'Горизонтальная прямая',
        'Гипербола'
      ]);
      return {
        patternId: 'm5_s1',
        variantTag: 'parabola-dir-only',
        prompt: `Куда направлены ветви параболы $$y = ${a}x^2 - 5x${fmtSigned(c)}$$?`,
        options,
        correctIndex,
        hints: [
          `Посмотри на знак числа перед $x^2$: здесь $a = ${a}$.`,
          `Если $a > 0$ — ветви вверх.`,
          `Если $a < 0$ — ветви вниз.`
        ],
        explanation: `Так как $a = ${a}$, ветви направлены ${up ? 'вверх' : 'вниз'}.`
      };
    },
    () => {
      const c = pick([-8, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8]);
      const a = pick([-2, -1, 1, 2, 3]);
      const correct = `$(0; ${c})$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$(${c}; 0)$`,
        `$(0; ${-c})$`,
        `$(${-c}; 0)$`
      ]);
      return {
        patternId: 'm5_s1',
        variantTag: 'y-intercept-only',
        prompt: `Найдите координаты точки пересечения графика $y = ${a}x^2 + 4x${fmtSigned(c)}$ с осью $Oy$.`,
        options,
        correctIndex,
        hints: [
          `На оси $Oy$ абсцисса равна $x = 0$.`,
          `Подставь $x = 0$ в выражение.`,
          `Координата $y$ равна ${c}.`
        ],
        explanation: `При $x = 0$ значение $y = ${c}$, точка пересечения с $Oy$: $(0; ${c})$.`
      };
    }
  ]),

  m5_s2: makeVariantGenerator([
    () => {
      const k = randInt(2, 6);
      const xVal = randInt(2, 5);
      const yPoint = k * xVal - k;
      const correct = `$${k}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${yPoint}$`,
        `$-${k}$`,
        `$${xVal}$`
      ]);
      return {
        patternId: 'm5_s2',
        variantTag: 'line-through-point',
        prompt: `График $y = kx - ${k}$ проходит через точку $(${xVal}; ${yPoint})$. Найдите $k$.`,
        options,
        correctIndex,
        hints: [
          `Подставь $x = ${xVal}$ и $y = ${yPoint}$.`,
          `Получишь $${yPoint} = ${xVal}k - ${k}$.`,
          `Вырази $k$.`
        ],
        explanation: `$${yPoint} = ${xVal}k - ${k} \\Rightarrow ${xVal}k = ${k * xVal} \\Rightarrow k = ${k}$.`
      };
    },
    () => {
      const x0 = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
      const y0 = randInt(-4, 4);
      const a = pick([1, -1, 2]);
      const b = -2 * a * x0;
      const c = a * x0 * x0 + y0;
      const aStr = a === 1 ? '' : a === -1 ? '-' : `${a}`;
      const correct = `$x = ${x0}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$x = ${y0}$`,
        `$x = ${-x0}$`,
        `$y = ${y0}$`
      ]);
      return {
        patternId: 'm5_s2',
        variantTag: 'axis-of-symmetry',
        prompt: `Найдите ось симметрии параболы: $$y = ${aStr}x^2${fmtSigned(b, 'x')}${fmtSigned(c)}$$`,
        options,
        correctIndex,
        hints: [
          `Ось симметрии проходит через вершину: $x = x_0$.`,
          `Формула: $x_0 = -\\frac{b}{2a}$.`,
          `Подставь $a = ${a}$ и $b = ${b}$.`
        ],
        explanation: `$x_0 = -\\frac{${b}}{2 \\cdot (${a})} = ${x0}$, ось симметрии: $x = ${x0}$.`
      };
    },
    () => {
      const k = randInt(2, 5);
      const b = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
      const xVal = randInt(1, 5);
      const yVal = k * xVal + b;
      const correct = `$${yVal}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${k * xVal}$`,
        `$${yVal - b}$`,
        `$${k + b}$`
      ]);
      return {
        patternId: 'm5_s2',
        variantTag: 'eval-linear-fn',
        prompt: `Найдите значение функции $y = ${k}x${fmtSigned(b)}$ при $x = ${xVal}$.`,
        options,
        correctIndex,
        hints: [
          `Подставь $x = ${xVal}$ в формулу.`,
          `Умножь $${k} \\cdot ${xVal}$.`,
          `Прибавь ${b}.`
        ],
        explanation: `При $x = ${xVal}$: $y = ${k} \\cdot ${xVal}${fmtSigned(b)} = ${yVal}$.`
      };
    }
  ]),

  m5_s3: makeVariantGenerator([
    () => {
      const k = pick([4, 6, 8, 12]);
      const xVal = pick([2, 3, 4]);
      const ansText = formatFractionLatex(k, xVal);
      const negAnsText = ansText.startsWith('-') ? ansText.slice(1) : `-${ansText}`;
      const correct = `$${ansText}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${negAnsText}$`,
        `$${k * xVal}$`,
        `$${xVal}$`
      ]);
      return {
        patternId: 'm5_s3',
        variantTag: 'hyperbola-value',
        prompt: `Для гиперболы $y = \\frac{${k}}{x}$ найдите значение $y$ при $x = ${xVal}$.`,
        options,
        correctIndex,
        hints: [
          `Подставь $x = ${xVal}$ в формулу.`,
          `Вычисли $\\frac{${k}}{${xVal}}$.`,
          `При необходимости сократи.`
        ],
        explanation: `$y = \\frac{${k}}{${xVal}} = ${ansText}$.`
      };
    },
    () => {
      const pos = randInt(0, 1) === 1;
      const k = pos ? randInt(2, 8) : -randInt(2, 8);
      const correct = pos ? 'I и III четвертях' : 'II и IV четвертях';
      const { options, correctIndex } = buildOptions(correct, [
        pos ? 'II и IV четвертях' : 'I и III четвертях',
        'I и II четвертях',
        'III и IV четвертях'
      ]);
      return {
        patternId: 'm5_s3',
        variantTag: 'hyperbola-quadrants',
        prompt: `В каких четвертях лежат ветви гиперболы $y = \\frac{${k}}{x}$?`,
        options,
        correctIndex,
        hints: [
          `Посмотри на знак $k = ${k}$.`,
          `При $k > 0$ — I и III четверти.`,
          `При $k < 0$ — II и IV четверти.`
        ],
        explanation: `При $k = ${k}$ ветви расположены в ${correct.replace(/\$/g, '')}.`
      };
    },
    () => {
      const x0 = pick([2, 3, 4, 5]);
      const y0 = randInt(2, 6);
      const k = x0 * y0;
      const correct = `$${k}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${x0 + y0}$`,
        `$${Math.abs(x0 - y0) + 1}$`,
        `$-${k}$`
      ]);
      return {
        patternId: 'm5_s3',
        variantTag: 'hyperbola-find-k',
        prompt: `Гипербола $y = \\frac{k}{x}$ проходит через точку $(${x0}; ${y0})$. Найдите $k$.`,
        options,
        correctIndex,
        hints: [
          `Подставь $x = ${x0}$ и $y = ${y0}$.`,
          `$${y0} = \\frac{k}{${x0}}$.`,
          `Умножь: $k = ${x0} \\cdot ${y0}$.`
        ],
        explanation: `$k = x \\cdot y = ${x0} \\cdot ${y0} = ${k}$.`
      };
    }
  ]),

  m6_s1: makeVariantGenerator([
    () => {
      const a1 = randInt(2, 10);
      const d = randInt(2, 6);
      const n = randInt(5, 8);
      const ans = a1 + d * (n - 1);
      const correct = `$${ans}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${a1 + d * n}$`,
        `$${a1 * n + d}$`,
        `$${ans - d}$`
      ]);
      return {
        patternId: 'm6_s1',
        variantTag: 'arith-nth',
        prompt: `Арифметическая прогрессия: $a_1 = ${a1}$, $d = ${d}$. Найдите $a_{${n}}$.`,
        options,
        correctIndex,
        hints: [
          `Формула: $a_n = a_1 + d(n - 1)$.`,
          `$a_{${n}} = ${a1} + ${d} \\cdot ${n - 1}$.`,
          `Вычисли значение.`
        ],
        explanation: `$a_{${n}} = ${a1} + ${d} \\cdot ${n - 1} = ${ans}$.`
      };
    },
    () => {
      const a1 = randInt(3, 12);
      const d = randInt(2, 5);
      const a2 = a1 + d;
      const a3 = a2 + d;
      const correct = `$${d}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${a1}$`,
        `$-${d}$`,
        `$${a3 - a1}$`
      ]);
      return {
        patternId: 'm6_s1',
        variantTag: 'arith-diff',
        prompt: `Найдите разность $d$ арифметической прогрессии: $$${a1};\\; ${a2};\\; ${a3};\\; ...$$`,
        options,
        correctIndex,
        hints: [
          `Разность равна следующему члену минус предыдущий: $d = a_2 - a_1$.`,
          `Вычисли $${a2} - ${a1}$.`,
          `Проверь по третьей паре.`
        ],
        explanation: `$d = ${a2} - ${a1} = ${d}$.`
      };
    },
    () => {
      const a1 = randInt(2, 9);
      const d = randInt(2, 6);
      const a2 = a1 + d;
      const a3 = a2 + d;
      const a4 = a3 + d;
      const correct = `$${a4}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${a3 + d * 2}$`,
        `$${a1 + a3}$`,
        `$${a4 - 1}$`
      ]);
      return {
        patternId: 'm6_s1',
        variantTag: 'arith-next-term',
        prompt: `Найдите следующий член арифметической прогрессии: $$${a1};\\; ${a2};\\; ${a3};\\; ...$$`,
        options,
        correctIndex,
        hints: [
          `Найди разность: $d = ${a2} - ${a1} = ${d}$.`,
          `Прибавь $${d}$ к $${a3}$.`,
          `Получишь $${a4}$.`
        ],
        explanation: `$d = ${d}$, следующий член: $${a3} + ${d} = ${a4}$.`
      };
    }
  ]),

  m6_s2: makeVariantGenerator([
    () => {
      const b1 = pick([1, 2, 3]);
      const q = pick([2, 3]);
      const n = randInt(3, 5);
      const ans = b1 * Math.pow(q, n - 1);
      const correct = `$${ans}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${b1 * Math.pow(q, n)}$`,
        `$${b1 + q * (n - 1)}$`,
        `$${ans * q}$`
      ]);
      return {
        patternId: 'm6_s2',
        variantTag: 'geom-nth',
        prompt: `Геометрическая прогрессия: $b_1 = ${b1}$, $q = ${q}$. Найдите $b_{${n}}$.`,
        options,
        correctIndex,
        hints: [
          `Формула: $b_n = b_1 \\cdot q^{n - 1}$.`,
          `Степень знаменателя: $${q}^{${n - 1}} = ${Math.pow(q, n - 1)}$.`,
          `Умножь на $b_1 = ${b1}$.`
        ],
        explanation: `$b_{${n}} = ${b1} \\cdot ${q}^{${n - 1}} = ${ans}$.`
      };
    },
    () => {
      const b1 = pick([2, 3, 5]);
      const q = pick([2, 3]);
      const b2 = b1 * q;
      const b3 = b2 * q;
      const correct = `$${q}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${b2 - b1}$`,
        `$${b3 - b2}$`,
        `$\\frac{1}{${q}}$`
      ]);
      return {
        patternId: 'm6_s2',
        variantTag: 'geom-ratio',
        prompt: `Найдите знаменатель $q$ геометрической прогрессии: $$${b1};\\; ${b2};\\; ${b3};\\; ...$$`,
        options,
        correctIndex,
        hints: [
          `Знаменатель равен отношению соседних членов: $q = \\frac{b_2}{b_1}$.`,
          `Раздели $${b2}$ на $${b1}$.`,
          `Получишь $${q}$.`
        ],
        explanation: `$q = \\frac{${b2}}{${b1}} = ${q}$.`
      };
    },
    () => {
      const b1 = pick([1, 2, 3]);
      const q = pick([2, 3]);
      const b2 = b1 * q;
      const b3 = b2 * q;
      const b4 = b3 * q;
      const correct = `$${b4}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${b3 + q}$`,
        `$${b3 * b2}$`,
        `$${b4 + q}$`
      ]);
      return {
        patternId: 'm6_s2',
        variantTag: 'geom-next-term',
        prompt: `Найдите следующий член геометрической прогрессии: $$${b1};\\; ${b2};\\; ${b3};\\; ...$$`,
        options,
        correctIndex,
        hints: [
          `Знаменатель равен $q = ${q}$.`,
          `Умножь $${b3}$ на $${q}$.`,
          `Получишь $${b4}$.`
        ],
        explanation: `$q = ${q}$, следующий член: $${b3} \\cdot ${q} = ${b4}$.`
      };
    }
  ]),

  m6_s3: makeVariantGenerator([
    () => {
      const a1 = randInt(2, 6);
      const d = randInt(2, 4);
      const n = 5;
      const an = a1 + d * (n - 1);
      const sum = ((a1 + an) * n) / 2;
      const correct = `$${sum}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${an * n}$`,
        `$${a1 + an}$`,
        `$${sum - a1}$`
      ]);
      return {
        patternId: 'm6_s3',
        variantTag: 'arith-sum-5',
        prompt: `Найдите сумму первых $${n}$ членов арифметической прогрессии, если $a_1 = ${a1}$ и $d = ${d}$.`,
        options,
        correctIndex,
        hints: [
          `Найди $a_5 = ${a1} + 4 \\cdot ${d} = ${an}$.`,
          `Формула: $S_5 = \\frac{a_1 + a_5}{2} \\cdot 5$.`,
          `Вычисли сумму.`
        ],
        explanation: `$a_5 = ${an}$, $S_5 = \\frac{${a1} + ${an}}{2} \\cdot 5 = ${sum}$.`
      };
    },
    () => {
      const b1 = pick([1, 2, 3]);
      const q = 2;
      const n = 4;
      const sumGeom = (b1 * (Math.pow(q, n) - 1)) / (q - 1);
      const correct = `$${sumGeom}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${b1 * Math.pow(q, n - 1)}$`,
        `$${b1 * n + q}$`,
        `$${sumGeom - b1}$`
      ]);
      return {
        patternId: 'm6_s3',
        variantTag: 'geom-sum-4',
        prompt: `Найдите сумму первых $${n}$ членов геометрической прогрессии, если $b_1 = ${b1}$ и $q = ${q}$.`,
        options,
        correctIndex,
        hints: [
          `Члены прогрессии: $${b1}, ${b1 * 2}, ${b1 * 4}, ${b1 * 8}$.`,
          `Сложи их.`,
          `Проверь вычисление.`
        ],
        explanation: `Сумма первых 4 членов: $${b1} + ${b1 * 2} + ${b1 * 4} + ${b1 * 8} = ${sumGeom}$.`
      };
    },
    () => {
      const a1 = randInt(1, 5);
      const d = randInt(2, 4);
      const n = 4;
      const an = a1 + d * (n - 1);
      const sum = ((a1 + an) * n) / 2;
      const correct = `$${sum}$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$${an * n}$`,
        `$${sum + d}$`,
        `$${a1 * n}$`
      ]);
      return {
        patternId: 'm6_s3',
        variantTag: 'arith-sum-4',
        prompt: `Найдите сумму четырёх первых членов арифметической прогрессии ($a_1 = ${a1}$, $d = ${d}$).`,
        options,
        correctIndex,
        hints: [
          `Четвёртый член: $a_4 = ${a1} + 3 \\cdot ${d} = ${an}$.`,
          `$S_4 = \\frac{${a1} + ${an}}{2} \\cdot 4$.`,
          `Посчитай.`
        ],
        explanation: `$a_4 = ${an}$, $S_4 = \\frac{${a1} + ${an}}{2} \\cdot 4 = ${sum}$.`
      };
    }
  ]),

  m7_s1: makeVariantGenerator([
    () => {
      const x = randInt(1, 5);
      const y = randInt(1, 5);
      const sum = x + y;
      const diff = x - y;
      const correct = `$(${x}; ${y})$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$(${y}; ${x})$`,
        `$(${x}; -${y})$`,
        `$(${-x}; ${y})$`
      ]);
      return {
        patternId: 'm7_s1',
        variantTag: 'sys-add-xy',
        prompt: `Решите систему уравнений: $$\\begin{cases} x + y = ${sum} \\\\ x - y = ${diff} \\end{cases}$$`,
        options,
        correctIndex,
        hints: [
          `Сложи уравнения: $2x = ${sum + diff}$.`,
          `Найди $x = ${x}$.`,
          `Подставь и найди $y = ${y}$.`
        ],
        explanation: `$2x = ${sum + diff} \\Rightarrow x = ${x}$, $y = ${y}$. Ответ: $(${x}; ${y})$.`
      };
    },
    () => {
      const x = randInt(2, 5);
      const y = randInt(1, 4);
      const rhs1 = 2 * x + y;
      const rhs2 = x + y;
      const correct = `$(${x}; ${y})$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$(${y}; ${x})$`,
        `$(${x + 1}; ${y - 1})$`,
        `$(${x}; ${y + 1})$`
      ]);
      return {
        patternId: 'm7_s1',
        variantTag: 'sys-sub-eliminate',
        prompt: `Решите систему уравнений: $$\\begin{cases} 2x + y = ${rhs1} \\\\ x + y = ${rhs2} \\end{cases}$$`,
        options,
        correctIndex,
        hints: [
          `Вычти второе уравнение из первого.`,
          `Переменная $y$ уходит: $x = ${rhs1} - ${rhs2} = ${x}$.`,
          `Найди $y = ${rhs2} - ${x} = ${y}$.`
        ],
        explanation: `Вычитая уравнения, получаем $x = ${x}$, затем $y = ${y}$. Ответ: $(${x}; ${y})$.`
      };
    },
    () => {
      const x = randInt(1, 4);
      const y = randInt(2, 6);
      const rhs1 = x + 2 * y;
      const rhs2 = x - y;
      const correct = `$(${x}; ${y})$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$(${y}; ${x})$`,
        `$(${x}; -${y})$`,
        `$(${-x}; ${y})$`
      ]);
      return {
        patternId: 'm7_s1',
        variantTag: 'sys-two-y',
        prompt: `Решите систему уравнений: $$\\begin{cases} x + 2y = ${rhs1} \\\\ x - y = ${rhs2} \\end{cases}$$`,
        options,
        correctIndex,
        hints: [
          `Вычти второе уравнение из первого: $3y = ${rhs1 - rhs2}$.`,
          `Отсюда $y = ${y}$.`,
          `Тогда $x = ${rhs2} + ${y} = ${x}$.`
        ],
        explanation: `$3y = ${rhs1 - rhs2} \\Rightarrow y = ${y}$, $x = ${x}$. Ответ: $(${x}; ${y})$.`
      };
    }
  ]),

  m7_s2: makeVariantGenerator([
    () => {
      const p1 = randInt(25, 45);
      const p2 = randInt(15, 30);
      const total1 = 2 * p1 + p2;
      const total2 = p1 + 2 * p2;
      const correct = `Тетрадь ${p1} руб., ручка ${p2} руб.`;
      const { options, correctIndex } = buildOptions(correct, [
        `Тетрадь ${p2} руб., ручка ${p1} руб.`,
        `Тетрадь ${p1 + 5} руб., ручка ${p2 - 5} руб.`,
        `Тетрадь ${p1 - 5} руб., ручка ${p2 + 5} руб.`
      ]);
      return {
        patternId: 'm7_s2',
        variantTag: 'word-shop',
        prompt: `За 2 тетради и 1 ручку заплатили $${total1}$ руб., а за 1 тетрадь и 2 ручки — $${total2}$ руб. Сколько стоят тетрадь и ручка?`,
        options,
        correctIndex,
        hints: [
          `Составляй систему: $2x + y = ${total1}$ и $x + 2y = ${total2}$.`,
          `Сложи уравнения: $3(x + y) = ${total1 + total2}$.`,
          `Найди $x$ и $y$.`
        ],
        explanation: `Тетрадь стоит ${p1} руб., ручка — ${p2} руб.`
      };
    },
    () => {
      const x = randInt(2, 5);
      const y = randInt(1, 4);
      const sumSq = x * x + y * y;
      const sumLin = x + y;
      const correct = `$(${x}; ${y})$ и $(${y}; ${x})$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$(${x}; ${y})$`,
        `$(${-x}; ${-y})$`,
        `$(${sumLin}; ${sumSq})$`
      ]);
      return {
        patternId: 'm7_s2',
        variantTag: 'nonlinear-sum-sq',
        prompt: `Решите систему уравнений: $$\\begin{cases} x + y = ${sumLin} \\\\ x^2 + y^2 = ${sumSq} \\end{cases}$$`,
        options,
        correctIndex,
        hints: [
          `Вырази $y = ${sumLin} - x$.`,
          `Подставь во второе уравнение: $x^2 + (${sumLin} - x)^2 = ${sumSq}$.`,
          `Получишь пары $(${x}; ${y})$ и $(${y}; ${x})$.`
        ],
        explanation: `Решения системы: пары $(${x}; ${y})$ и $(${y}; ${x})$.`
      };
    },
    () => {
      const x = randInt(2, 6);
      const y = randInt(1, 4);
      const prod = x * y;
      const diff = x - y;
      const correct = `$(${x}; ${y})$`;
      const { options, correctIndex } = buildOptions(correct, [
        `$(${y}; ${x})$`,
        `$(${-x}; -${y})$`,
        `$(${prod}; ${diff})$`
      ]);
      return {
        patternId: 'm7_s2',
        variantTag: 'nonlinear-prod-diff',
        prompt: `Найдите пару положительных чисел $(x; y)$ при $x > y$: $$\\begin{cases} x - y = ${diff} \\\\ x \\cdot y = ${prod} \\end{cases}$$`,
        options,
        correctIndex,
        hints: [
          `Вырази $x = y + ${diff}$.`,
          `Подставь во второе уравнение: $y(y + ${diff}) = ${prod}$.`,
          `Подходят положительные $y = ${y}$ и $x = ${x}$.`
        ],
        explanation: `При $x > 0, y > 0$: $y = ${y}$, $x = ${x}$. Ответ: $(${x}; ${y})$.`
      };
    }
  ])
};

// ============================================================================
// 5. УЧЕБНАЯ ПРОГРАММА (8–9 КЛАСС, 12 ЗАДАЧ/ТЕМА) + БОЛЬШИЕ ЗАДАЧИ ПО ТЕМЕ
// ============================================================================
const CURRICULUM = [
  {
    id: 'mod1',
    grade: '8 класс',
    title: 'Рациональные дроби, степени и модули',
    description:
      'Сокращение дробей, свойства степеней, отрицательные показатели, сложение дробей и уравнения с модулем.',
    color: 'from-sky-500 to-blue-600',
    sublevels: [
      {
        id: 'm1_s1',
        title: 'Сокращение рациональных дробей',
        generatorKey: 'm1_s1',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Чтобы сократить дробь с многочленами, сначала разложи числитель и знаменатель на множители (вынеси общий множитель или примени ФСУ: $a^2 - b^2 = (a - b)(a + b)$, $(a - b)^2 = a^2 - 2ab + b^2$), а затем сократи одинаковые множители.'
      },
      {
        id: 'm1_s2',
        title: 'Свойства степеней с целым показателем',
        generatorKey: 'm1_s2',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'При одинаковом основании $a \\neq 0$: $a^m \\cdot a^n = a^{m+n}$, $\\frac{a^m}{a^n} = a^{m-n}$ и $(a^m)^n = a^{mn}$. Сначала выполни действие в числителе или возведение в степень, а затем подели.'
      },
      {
        id: 'm1_s3',
        title: 'Отрицательные степени чисел',
        generatorKey: 'm1_s3',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Отрицательный показатель означает переход к обратной дроби: $a^{-n} = \\frac{1}{a^n}$ ($a \\neq 0$). Минус в показателе меняет положение числа (числитель ↔ знаменатель), но сам по себе не делает результат отрицательным.'
      },
      {
        id: 'm1_s4',
        title: 'Сложение и вычитание дробей',
        generatorKey: 'm1_s4',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Если знаменатели одинаковые, числители складывают или вычитают, оставляя знаменатель прежним. Если знаменатели разные, сначала приводят дроби к общему знаменателю ($\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{ad \\pm bc}{bd}$), а в конце сокращают полученную дробь.'
      },
      {
        id: 'm1_s5',
        title: 'Простейшие уравнения с модулем',
        generatorKey: 'm1_s5',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Модуль числа $|x|$ равен расстоянию от $0$ до $x$ на координатной прямой. При $a > 0$ уравнение $|x| = a$ имеет два корня: $x = a$ и $x = -a$; при $a < 0$ решений нет.'
      }
    ]
  },
  {
    id: 'mod2',
    grade: '8 класс',
    title: 'Квадратные корни',
    description: 'Вычисление радикалов, вынесение множителя из-под корня и действия с подобными корнями.',
    color: 'from-cyan-500 to-teal-600',
    sublevels: [
      {
        id: 'm2_s1',
        title: 'Вычисление корней и $\\sqrt{a^2}$',
        generatorKey: 'm2_s1',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Арифметический квадратный корень из числа всегда неотрицателен: $\\sqrt{a^2} = |a|$. При произведении корней можно сначала извлечь каждый корень или перемножить числа под общим корнем: $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$.'
      },
      {
        id: 'm2_s2',
        title: 'Вынесение множителя из-под корня',
        generatorKey: 'm2_s2',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Разложи подкоренное число так, чтобы выделить полный квадрат: $\\sqrt{k^2 \\cdot m} = k\\sqrt{m}$ при $k \\ge 0, m \\ge 0$. Под корнем остаётся множитель, из которого целый корень уже не извлекается.'
      },
      {
        id: 'm2_s3',
        title: 'Сложение и вычитание радикалов',
        generatorKey: 'm2_s3',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Складывать и вычитать можно только подобные радикалы — с одинаковым подкоренным выражением: $p\\sqrt{m} + q\\sqrt{m} - r\\sqrt{m} = (p + q - r)\\sqrt{m}$. Само число под корнем при этом не меняется.'
      }
    ]
  },
  {
    id: 'mod3',
    grade: '8–9 класс',
    title: 'Квадратные уравнения и ФСУ',
    description:
      'Неполные уравнения, скобки с ФСУ, дискриминант и теорема Виета, дробно-рациональные уравнения и текстовые задачи.',
    color: 'from-indigo-500 to-violet-600',
    sublevels: [
      {
        id: 'm3_s1',
        title: 'Неполные квадратные уравнения',
        generatorKey: 'm3_s1',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'В уравнении $x^2 - c = 0$ при $c > 0$ получаем два корня $x = \\pm\\sqrt{c}$, а при $x^2 + c = 0$ ($c > 0$) действительных корней нет. В уравнении вида $x^2 - ax = 0$ вынеси $x$ за скобку: $x(x - a) = 0 \\Rightarrow x = 0$ или $x = a$.'
      },
      {
        id: 'm3_s2',
        title: 'Уравнения со скобками и ФСУ',
        generatorKey: 'm3_s2',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Сначала раскрой скобки по ФСУ: $(a - b)(a + b) = a^2 - b^2$ и $(a - b)^2 = a^2 - 2ab + b^2$. Затем перенеси слагаемые, приведи подобные и реши получившееся уравнение.'
      },
      {
        id: 'm3_s3',
        title: 'Дискриминант и теорема Виета',
        generatorKey: 'm3_s3',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Для $ax^2 + bx + c = 0$ дискриминант $D = b^2 - 4ac$, а корни при $D \\ge 0$ равны $x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a}$. В приведённом уравнении $x^2 + px + q = 0$ по теореме Виета $x_1 + x_2 = -p$ и $x_1 \\cdot x_2 = q$.'
      },
      {
        id: 'm3_s4',
        title: 'Текстовые задачи на уравнения',
        generatorKey: 'm3_s4',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Обозначь неизвестную величину за $x$, составь уравнение по условию (например, $x(x + 1) = S$ для последовательных чисел или $S = v \\cdot t$ для движения), реши его и отбери ответ, имеющий физический/числовой смысл.'
      },
      {
        id: 'm3_s5',
        title: 'Дробно-рациональные уравнения и ОДЗ',
        generatorKey: 'm3_s5',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Дробь равна нулю, когда её числитель равен нулю, а знаменатель не равен нулю ($\\text{ОДЗ}$). Найди корни числителя и обязательно проверь, не обращают ли они знаменатель в ноль.'
      }
    ]
  },
  {
    id: 'mod4',
    grade: '8–9 класс',
    title: 'Неравенства и системы неравенств',
    description:
      'Линейные неравенства со сменой знака, квадратные неравенства методом интервалов и системы неравенств.',
    color: 'from-amber-500 to-orange-600',
    sublevels: [
      {
        id: 'm4_s1',
        title: 'Линейные неравенства',
        generatorKey: 'm4_s1',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Линейные неравенства решаются как уравнения, но при умножении или делении обеих частей на отрицательное число знак неравенства разворачивается на противоположный ($>$ на $<$, и наоборот).'
      },
      {
        id: 'm4_s2',
        title: 'Квадратные неравенства',
        generatorKey: 'm4_s2',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Найди корни квадратного трёхчлена, отметь их на числовой прямой и определи знак выражения на каждом интервале. Для $(x - r)(x + r) > 0$ подходят крайние интервалы $(-\\infty; -r) \\cup (r; +\\infty)$.'
      },
      {
        id: 'm4_s3',
        title: 'Системы неравенств',
        generatorKey: 'm4_s3',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Решение системы неравенств — это пересечение решений всех входящих в неё неравенств (значения $x$, которые подходят сразу под каждое условие).'
      }
    ]
  },
  {
    id: 'mod5',
    grade: '8–9 класс',
    title: 'Функции и графики',
    description: 'Парабола, направление ветвей, ось симметрии, пересечение с осями и гипербола.',
    color: 'from-fuchsia-500 to-pink-600',
    sublevels: [
      {
        id: 'm5_s1',
        title: 'Парабола: ветви и точка на $Oy$',
        generatorKey: 'm5_s1',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'В квадратичной функции $y = ax^2 + bx + c$ знак коэффициента $a$ определяет направление ветвей ($a > 0$ — вверх, $a < 0$ — вниз). Точка пересечения с осью $Oy$ находится при $x = 0$ и имеет координаты $(0; c)$.'
      },
      {
        id: 'm5_s2',
        title: 'Коэффициент прямой и ось параболы',
        generatorKey: 'm5_s2',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Если график проходит через точку $A(x; y)$, подставь её координаты в формулу функции и найди неизвестный параметр. Ось симметрии параболы задаётся прямой $x = x_0$, где $x_0 = -\\frac{b}{2a}$.'
      },
      {
        id: 'm5_s3',
        title: 'Гипербола $y = k/x$ и четверти',
        generatorKey: 'm5_s3',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'График обратной пропорциональности $y = \\frac{k}{x}$ ($x \\neq 0$) — гипербола. При $k > 0$ ветви лежат в I и III четвертях, при $k < 0$ — во II и IV. Значение функции в точке находится прямой подстановкой $x$.'
      }
    ]
  },
  {
    id: 'mod6',
    grade: '9 класс',
    title: 'Прогрессии',
    description: 'Арифметическая и геометрическая прогрессии, $n$-й член и сумма первых членов.',
    color: 'from-emerald-500 to-green-600',
    sublevels: [
      {
        id: 'm6_s1',
        title: 'Арифметическая прогрессия ($a_n$)',
        generatorKey: 'm6_s1',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'В арифметической прогрессии каждый следующий член получается прибавлением постоянной разности $d$: формула $n$-го члена $a_n = a_1 + d(n - 1)$.'
      },
      {
        id: 'm6_s2',
        title: 'Геометрическая прогрессия ($b_n$)',
        generatorKey: 'm6_s2',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'В геометрической прогрессии каждый следующий член получается умножением на постоянный знаменатель $q$: формула $n$-го члена $b_n = b_1 \\cdot q^{n - 1}$.'
      },
      {
        id: 'm6_s3',
        title: 'Сумма членов прогрессии ($S_n$)',
        generatorKey: 'm6_s3',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Сумма первых $n$ членов арифметической прогрессии равна $S_n = \\frac{a_1 + a_n}{2} \\cdot n$. Для геометрической прогрессии при $q \\neq 1$ применяется формула $S_n = \\frac{b_1(q^n - 1)}{q - 1}$.'
      }
    ]
  },
  {
    id: 'mod7',
    grade: '8–9 класс',
    title: 'Системы уравнений',
    description: 'Системы линейных и нелинейных уравнений, метод сложения и текстовые задачи.',
    color: 'from-rose-500 to-red-600',
    sublevels: [
      {
        id: 'm7_s1',
        title: 'Системы линейных уравнений',
        generatorKey: 'm7_s1',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Метод сложения позволяет сложить или вычесть уравнения системы, чтобы исключить одну переменную, найти значение другой и затем подставить его обратно для нахождения пары $(x; y)$.'
      },
      {
        id: 'm7_s2',
        title: 'Нелинейные системы и текстовые задачи',
        generatorKey: 'm7_s2',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Вырази одну переменную из линейного уравнения и подставь во второе уравнение (или составь систему по условию текстовой задачи), чтобы найти все пары решений.'
      }
    ]
  }
];

function getModuleTitle(mod) {
  return mod.title;
}

function getModuleDescription(mod) {
  return mod.description;
}

function getModuleGrade(mod) {
  return mod.grade;
}

function getSublevelTitle(sub) {
  return sub.title;
}

function getSublevelTheory(sub) {
  return sub.theory;
}

function findLessonMetaByGeneratorKey(genKey) {
  for (const mod of CURRICULUM) {
    const sub = mod.sublevels.find((s) => s.generatorKey === genKey || s.id === genKey);
    if (sub) return { module: mod, sublevel: sub };
  }
  return { module: CURRICULUM[0], sublevel: CURRICULUM[0].sublevels[0] };
}

function generateTaskByKey(key, variantIndex = null) {
  const gen = TASK_GENERATORS[key] || TASK_GENERATORS.m3_s3;
  return gen('ru', variantIndex);
}

// Большие задачи (индексы 9..11) — только по текущей микротеме, без ссылок на прошлые темы.
function buildBigCurrentTopicTask(key, complexIdx, complexCount) {
  const tierLabel = `Большая задача ${complexIdx + 1}/${complexCount}`;

  if (key === 'm1_s1') {
    const a = randInt(2, 6);
    const b = randInt(2, 5);
    const correct = `$\\frac{x - ${a}}{${b}}$`;
    const { options, correctIndex } = buildOptions(correct, [
      `$\\frac{x + ${a}}{${b}}$`,
      `$\\frac{x - ${a}}{${b * a}}$`,
      `$\\frac{1}{${b}}$`
    ]);
    return {
      patternId: key,
      variantTag: 'big-m1-s1',
      prompt: `Разложи числитель и знаменатель на множители и сократи дробь: $$\\frac{(x^2 - ${a * a})(x + ${a})}{${b}(x + ${a})^2}$$`,
      options,
      correctIndex,
      hints: [
        `Разложи $x^2 - ${a * a} = (x - ${a})(x + ${a})$.`,
        `В числителе получается $(x - ${a})(x + ${a})^2$.`,
        `Сократи общую степень $(x + ${a})^2$ в числителе и знаменателе.`
      ],
      explanation: `$\\frac{(x - ${a})(x + ${a})^2}{${b}(x + ${a})^2} = \\frac{x - ${a}}{${b}}$.`,
      difficultyTier: tierLabel,
      isComplexEnding: true
    };
  }

  if (key === 'm1_s2') {
    const p1 = randInt(2, 4);
    const p2 = randInt(2, 3);
    const p3 = randInt(3, 6);
    const p4 = randInt(1, p1 * p2 + p3 - 1);
    const ansPow = p1 * p2 + p3 - p4;
    const correct = `$a^{${ansPow}}$`;
    const { options, correctIndex } = buildOptions(correct, [
      `$a^{${p1 + p2 + p3 - p4}}$`,
      `$a^{${p1 * p2 + p3 + p4}}$`,
      `$a^{${ansPow + 2}}$`
    ]);
    return {
      patternId: key,
      variantTag: 'big-m1-s2',
      prompt: `Выполни преобразования по шагам: $$\\frac{(a^{${p1}})^{${p2}} \\cdot a^{${p3}}}{a^{${p4}}}$$`,
      options,
      correctIndex,
      hints: [
        `Сначала возведи степень в степень: $(a^{${p1}})^{${p2}} = a^{${p1 * p2}}$.`,
        `Умножь на $a^{${p3}}$: сложи показатели и получи $${p1 * p2 + p3}$.`,
        `Раздели на $a^{${p4}}$, вычтя $${p4}$.`
      ],
      explanation: `$\\frac{a^{${p1 * p2}} \\cdot a^{${p3}}}{a^{${p4}}} = a^{${p1 * p2 + p3} - ${p4}} = a^{${ansPow}}$.`,
      difficultyTier: tierLabel,
      isComplexEnding: true
    };
  }

  if (key === 'm1_s3') {
    const base = pick([2, 3]);
    const n1 = -2;
    const n2 = 3;
    const n3 = -1;
    const ansPow = n1 + n2 - n3;
    const ans = Math.pow(base, ansPow);
    const correct = `$${ans}$`;
    const { options, correctIndex } = buildOptions(correct, [
      `$\\frac{1}{${ans}}$`,
      `$-${ans}$`,
      `$${Math.pow(base, Math.max(1, ansPow - 1))}$`
    ]);
    return {
      patternId: key,
      variantTag: 'big-m1-s3',
      prompt: `Упростите и найдите числовое значение: $$\\frac{${base}^{-2} \\cdot ${base}^{3}}{${base}^{-1}}$$`,
      options,
      correctIndex,
      hints: [
        `В числителе сложи показатели: $-2 + 3 = 1$.`,
        `При делении на $${base}^{-1}$ вычти $-1$: $1 - (-1) = 2$.`,
        `Вычисли $${base}^{2}$.`
      ],
      explanation: `$\\frac{${base}^{-2} \\cdot ${base}^{3}}{${base}^{-1}} = ${base}^{-2 + 3 - (-1)} = ${base}^{2} = ${ans}$.`,
      difficultyTier: tierLabel,
      isComplexEnding: true
    };
  }

  if (key === 'm1_s4') {
    const a = randInt(2, 5);
    const b = randInt(2, 4);
    const c = randInt(1, 4);
    const numCoeff = a * b + c;
    const correct = `$\\frac{${numCoeff}x}{${b}}$`;
    const { options, correctIndex } = buildOptions(correct, [
      `$\\frac{${a + c}x}{${b}}$`,
      `$\\frac{${numCoeff}x}{2${b}}$`,
      `$\\frac{${a * c}x}{${b}}$`
    ]);
    return {
      patternId: key,
      variantTag: 'big-m1-s4',
      prompt: `Приведите к общему знаменателю и сложите: $$${a}x + \\frac{${c}x}{${b}}$$`,
      options,
      correctIndex,
      hints: [
        `Представь $${a}x$ как дробь $\\frac{${a}x}{1}$.`,
        `Домножь числитель и знаменатель на $${b}$: $\\frac{${a * b}x}{${b}}$.`,
        `Сложи числители: $${a * b}x + ${c}x = ${numCoeff}x$.`
      ],
      explanation: `$\\frac{${a * b}x}{${b}} + \\frac{${c}x}{${b}} = \\frac{${numCoeff}x}{${b}}$.`,
      difficultyTier: tierLabel,
      isComplexEnding: true
    };
  }

  if (key === 'm1_s5') {
    const shift = randInt(2, 5);
    const dist = randInt(1, 4);
    const r1 = shift + dist;
    const r2 = shift - dist;
    const correct = `$${r1}$ и $${r2}$`;
    const { options, correctIndex } = buildOptions(correct, [
      `$${r1}$ и $${-r2}$`,
      `$${dist}$ и $-${dist}$`,
      'корней нет'
    ]);
    return {
      patternId: key,
      variantTag: 'big-m1-s5',
      prompt: `Сначала вырази модуль, затем реши уравнение: $$|x - ${shift}| + 3 = ${dist + 3}$$`,
      options,
      correctIndex,
      hints: [
        `Вычти $3$ из обеих частей: $|x - ${shift}| = ${dist}$.`,
        `Рассмотри два случая: $x - ${shift} = ${dist}$ и $x - ${shift} = -${dist}$.`,
        `Запиши оба корня.`
      ],
      explanation: `$|x - ${shift}| = ${dist} \\Rightarrow x_1 = ${r1},\\; x_2 = ${r2}$.`,
      difficultyTier: tierLabel,
      isComplexEnding: true
    };
  }

  const vTask = generateTaskByKey(key, (complexIdx + 1) % 3);
  return {
    ...vTask,
    prompt: `Составное задание по теме: ${vTask.prompt}`,
    hints: [
      ...(Array.isArray(vTask.hints) ? vTask.hints : []),
      'На каждом шаге проверь знаки и арифметику перед выбором ответа.'
    ],
    difficultyTier: tierLabel,
    isComplexEnding: true
  };
}

function buildUniqueShuffledIndices(variantCount, neededCount, offset = 0) {
  if (variantCount <= 0 || neededCount <= 0) return [];
  const base = Array.from({ length: variantCount }, (_, i) => (i + offset) % variantCount);
  for (let i = base.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [base[i], base[j]] = [base[j], base[i]];
  }
  const result = [];
  for (let i = 0; i < neededCount; i++) {
    if (i < base.length) {
      result.push(base[i]);
    } else {
      const prev = result[i - 1];
      let cand = randInt(0, variantCount - 1);
      if (variantCount > 1 && cand === prev) {
        cand = (cand + 1) % variantCount;
      }
      result.push(cand);
    }
  }
  return result;
}

function generateGraduatedTask(key, index, totalCount, presetVariantIndex = null) {
  const baseCount = 4;
  const variedEnd = 9;
  const isComplexEnding = index >= variedEnd;
  const vIdx =
    typeof presetVariantIndex === 'number' ? presetVariantIndex : index % 3;

  if (index < baseCount) {
    const baseTask = generateTaskByKey(key, vIdx);
    return {
      ...baseTask,
      difficultyTier: `Базовая ${index + 1}/${baseCount}`,
      isComplexEnding: false
    };
  }

  if (!isComplexEnding) {
    const variedIdx = index - baseCount;
    const variedTask = generateTaskByKey(key, vIdx);
    return {
      ...variedTask,
      difficultyTier: `Разнообразная ${variedIdx + 1}/${variedEnd - baseCount}`,
      isComplexEnding: false
    };
  }

  const complexCount = Math.max(1, totalCount - variedEnd);
  const complexIdx = index - variedEnd;
  return buildBigCurrentTopicTask(key, complexIdx, complexCount);
}

function buildLessonTaskPool(sublevel) {
  const total = sublevel.count;
  const variants = TASK_GENERATORS[sublevel.generatorKey]?.variants || [];
  const variantCount = variants.length || 3;
  const nonComplexCount = Math.min(total, 9);
  const sequence = buildUniqueShuffledIndices(variantCount, nonComplexCount, 0);

  return Array.from({ length: total }, (_, idx) =>
    generateGraduatedTask(
      sublevel.generatorKey,
      idx,
      total,
      idx < sequence.length ? sequence[idx] : null
    )
  );
}

function findLessonMeta(moduleId, sublevelId) {
  for (const mod of CURRICULUM) {
    if (!moduleId || mod.id === moduleId) {
      const sub = mod.sublevels.find((s) => s.id === sublevelId);
      if (sub) return { module: mod, sublevel: sub };
    }
  }
  const firstMod = CURRICULUM[0];
  return { module: firstMod, sublevel: firstMod.sublevels[0] };
}

function computeCourseStats(progress) {
  const allSublevels = CURRICULUM.flatMap((m) => m.sublevels);
  const totalSublevels = allSublevels.length;
  let masteredCount = 0;
  let totalBestCorrect = 0;
  let totalPossibleTasks = 0;

  for (const sub of allSublevels) {
    totalPossibleTasks += sub.count;
    const best = Math.min(
      sub.count,
      Math.max(0, Number(progress.sublevelStats?.[sub.id]?.bestCorrect || 0))
    );
    totalBestCorrect += best;
    if (best >= Math.max(1, sub.count - 1)) {
      masteredCount += 1;
    }
  }

  const coursePct =
    totalPossibleTasks > 0 ? Math.round((totalBestCorrect / totalPossibleTasks) * 100) : 0;

  return {
    masteredCount,
    totalSublevels,
    coursePct
  };
}

function computeWeakTopics(progress) {
  const counts = progress.mistakeCounts || {};
  const errItems = [];

  for (const mod of CURRICULUM) {
    for (const sub of mod.sublevels) {
      const errCount = Number(counts[sub.generatorKey] || 0);
      if (errCount > 0) {
        const st = progress.sublevelStats?.[sub.id] || { bestCorrect: 0, attempts: 0 };
        const bestPct =
          sub.count > 0 ? Math.min(100, Math.round((st.bestCorrect / sub.count) * 100)) : 0;
        errItems.push({
          moduleId: mod.id,
          moduleTitle: getModuleTitle(mod),
          sublevelId: sub.id,
          sublevelTitle: getSublevelTitle(sub),
          generatorKey: sub.generatorKey,
          pct: bestPct,
          errCount,
          hasPatternError: true,
          attempts: st.attempts
        });
      }
    }
  }

  errItems.sort((a, b) => {
    if (b.errCount !== a.errCount) return b.errCount - a.errCount;
    return a.pct - b.pct;
  });

  if (errItems.length > 0) {
    return errItems.slice(0, 3);
  }

  if (progress.diagnosticResults) {
    const diagWeak = [];
    for (const mod of CURRICULUM) {
      const dScore = progress.diagnosticResults[mod.id];
      if (typeof dScore === 'number' && dScore < 60 && mod.sublevels[0]) {
        const sub = mod.sublevels[0];
        diagWeak.push({
          moduleId: mod.id,
          moduleTitle: getModuleTitle(mod),
          sublevelId: sub.id,
          sublevelTitle: getSublevelTitle(sub),
          generatorKey: sub.generatorKey,
          pct: dScore,
          errCount: 0,
          hasPatternError: false,
          attempts: 0
        });
      }
    }
    return diagWeak.slice(0, 3);
  }

  return [];
}

// ============================================================================
// 6. ХРАНИЛИЩЕ ПРОГРЕССА, ПЕРЕНОС МЕЖДУ УСТРОЙСТВАМИ И ТЕМЫ
// ============================================================================
const STORAGE_KEY = 'algebra89_local_progress_v2';

const DEFAULT_PROGRESS = {
  themeId: 'beigeDark',
  streak: 0,
  totalSolved: 0,
  sublevelStats: {},
  weakPatterns: [],
  mistakeCounts: {},
  diagnosticResults: null,
  lastSession: null
};

function sanitizeProgressPayload(rawObj) {
  if (!rawObj || typeof rawObj !== 'object') return null;

  const cleanSubstats = {};
  if (rawObj.sublevelStats && typeof rawObj.sublevelStats === 'object') {
    for (const [k, v] of Object.entries(rawObj.sublevelStats)) {
      if (v && typeof v === 'object') {
        cleanSubstats[String(k)] = {
          bestCorrect:
            typeof v.bestCorrect === 'number' && v.bestCorrect >= 0 ? Math.floor(v.bestCorrect) : 0,
          lastCorrect:
            typeof v.lastCorrect === 'number' && v.lastCorrect >= 0 ? Math.floor(v.lastCorrect) : 0,
          attempts: typeof v.attempts === 'number' && v.attempts >= 0 ? Math.floor(v.attempts) : 0
        };
      }
    }
  }

  const cleanMistakeCounts = {};
  if (rawObj.mistakeCounts && typeof rawObj.mistakeCounts === 'object') {
    for (const [k, v] of Object.entries(rawObj.mistakeCounts)) {
      if (typeof v === 'number' && v > 0) {
        cleanMistakeCounts[String(k)] = Math.floor(v);
      }
    }
  }

  const cleanDiag =
    rawObj.diagnosticResults && typeof rawObj.diagnosticResults === 'object'
      ? Object.fromEntries(
          Object.entries(rawObj.diagnosticResults)
            .filter(([, val]) => typeof val === 'number' && Number.isFinite(val))
            .map(([key, val]) => [String(key), Math.max(0, Math.min(100, Math.round(val)))])
        )
      : null;

  const cleanSession =
    rawObj.lastSession &&
    typeof rawObj.lastSession === 'object' &&
    typeof rawObj.lastSession.sublevelId === 'string'
      ? {
          moduleId: typeof rawObj.lastSession.moduleId === 'string' ? rawObj.lastSession.moduleId : undefined,
          sublevelId: rawObj.lastSession.sublevelId,
          taskIndex:
            typeof rawObj.lastSession.taskIndex === 'number' && rawObj.lastSession.taskIndex >= 0
              ? Math.floor(rawObj.lastSession.taskIndex)
              : 0,
          sessionCorrectCount:
            typeof rawObj.lastSession.sessionCorrectCount === 'number' &&
            rawObj.lastSession.sessionCorrectCount >= 0
              ? Math.floor(rawObj.lastSession.sessionCorrectCount)
              : 0,
          sessionAnsweredCount:
            typeof rawObj.lastSession.sessionAnsweredCount === 'number' &&
            rawObj.lastSession.sessionAnsweredCount >= 0
              ? Math.floor(rawObj.lastSession.sessionAnsweredCount)
              : 0
        }
      : null;

  const normalizedWeak = Object.keys(cleanMistakeCounts).slice(0, 20);

  return {
    themeId: COLOR_THEMES[rawObj.themeId] ? rawObj.themeId : 'beigeDark',
    streak: typeof rawObj.streak === 'number' && rawObj.streak >= 0 ? Math.floor(rawObj.streak) : 0,
    totalSolved:
      typeof rawObj.totalSolved === 'number' && rawObj.totalSolved >= 0
        ? Math.floor(rawObj.totalSolved)
        : 0,
    sublevelStats: cleanSubstats,
    weakPatterns: normalizedWeak,
    mistakeCounts: cleanMistakeCounts,
    diagnosticResults: cleanDiag,
    lastSession: cleanSession
  };
}

function mergeProgressData(current, incoming) {
  const mergedSubstats = { ...current.sublevelStats };
  for (const [subId, incStat] of Object.entries(incoming.sublevelStats || {})) {
    const prevStat = mergedSubstats[subId] || { bestCorrect: 0, lastCorrect: 0, attempts: 0 };
    mergedSubstats[subId] = {
      bestCorrect: Math.max(prevStat.bestCorrect, incStat.bestCorrect),
      lastCorrect: Math.max(prevStat.lastCorrect, incStat.lastCorrect),
      attempts: Math.max(prevStat.attempts, incStat.attempts)
    };
  }

  const mergedCounts = { ...(current.mistakeCounts || {}) };
  for (const [k, v] of Object.entries(incoming.mistakeCounts || {})) {
    if (v > 0) {
      mergedCounts[k] = Math.max(mergedCounts[k] || 0, v);
    }
  }

  const mergedWeak = Object.keys(mergedCounts).slice(0, 20);

  return {
    themeId: incoming.themeId || current.themeId,
    streak: Math.max(current.streak, incoming.streak),
    totalSolved: Math.max(current.totalSolved, incoming.totalSolved),
    sublevelStats: mergedSubstats,
    weakPatterns: mergedWeak,
    mistakeCounts: mergedCounts,
    diagnosticResults: incoming.diagnosticResults || current.diagnosticResults,
    lastSession: incoming.lastSession || current.lastSession
  };
}

function loadProgress() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { ...DEFAULT_PROGRESS };
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw);
    return sanitizeProgressPayload(parsed) || { ...DEFAULT_PROGRESS };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

function writeProgressToStorage(data) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  } catch {
    // Игнорируем ошибки квоты или приватного режима браузера
  }
}

function encodeTransferCode(progressObj) {
  const jsonStr = JSON.stringify({
    v: 1,
    exportedAt: new Date().toISOString(),
    data: progressObj
  });
  const bytes = new TextEncoder().encode(jsonStr);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeTransferCode(inputStr) {
  const trimmed = String(inputStr || '').trim();
  if (!trimmed) throw new Error('Пустой код или текст');

  if (trimmed.startsWith('{')) {
    const parsed = JSON.parse(trimmed);
    const candidate = parsed?.data && typeof parsed.data === 'object' ? parsed.data : parsed;
    const clean = sanitizeProgressPayload(candidate);
    if (!clean) throw new Error('Некорректный формат данных');
    return clean;
  }

  const base64 = trimmed.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (base64.length % 4)) % 4;
  const padded = base64 + '='.repeat(padLen);
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  const jsonStr = new TextDecoder().decode(bytes);
  const parsed = JSON.parse(jsonStr);
  const candidate = parsed?.data && typeof parsed.data === 'object' ? parsed.data : parsed;
  const clean = sanitizeProgressPayload(candidate);
  if (!clean) throw new Error('Некорректный код прогресса');
  return clean;
}

// ============================================================================
// 7. КОМПОНЕНТ ЭКСПОРТА ИТОГОВ СЕССИИ / ДИАГНОСТИКИ
// ============================================================================
function ExportSummaryBar({ titleText, lines, filenamePrefix }) {
  const [copied, setCopied] = useState(false);

  const reportText = useMemo(() => {
    const dateStr = new Date().toLocaleDateString('ru-RU');
    return [`=== ${titleText} (${dateStr}) ===`, ...lines].join('\n');
  }, [titleText, lines]);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(reportText);
      } else {
        const temp = document.createElement('textarea');
        temp.value = reportText;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Игнорируем ошибку буфера обмена
    }
  };

  const handleDownload = () => {
    try {
      const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${filenamePrefix}-${new Date().toISOString().slice(0, 10)}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      // Игнорируем ошибку скачивания
    }
  };

  return (
    <div
      style={{
        backgroundColor: 'var(--bg-control)',
        borderColor: 'var(--border-subtle)'
      }}
      className="p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left"
    >
      <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
        <FileText className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-text)' }} />
        <span>Экспорт итогов:</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={handleCopy}
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-strong)',
            color: 'var(--text-primary)'
          }}
          className="px-3 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90 cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Скопировано' : 'Скопировать отчёт'}
        </button>

        <button
          onClick={handleDownload}
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-secondary)'
          }}
          className="px-3 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          Скачать .txt
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// 8. МОДАЛЬНЫЕ ОКНА: СПРАВОЧНИК ФОРМУЛ (С ПОИСКОМ) И ПЕРЕНОС ПРОГРЕССА
// ============================================================================
function FormulaModal({ open, onClose, accentTextColor }) {
  const [activeTab, setActiveTab] = useState('all');
  const [query, setQuery] = useState('');

  if (!open) return null;

  const q = query.trim().toLowerCase();

  const visibleSections = FORMULA_SECTIONS.map((sec) => {
    if (activeTab !== 'all' && sec.id !== activeTab) {
      return { ...sec, filteredItems: [] };
    }
    if (!q) {
      return { ...sec, filteredItems: sec.items };
    }
    const secTitleMatch = getFormulaSectionTitle(sec).toLowerCase().includes(q);

    const matchedItems = sec.items.filter((item) => {
      const nameStr = getFormulaItemName(item).toLowerCase();
      const noteStr = getFormulaItemNote(item).toLowerCase();
      const formulaStr = String(item.formula || '').toLowerCase();
      return secTitleMatch || nameStr.includes(q) || noteStr.includes(q) || formulaStr.includes(q);
    });

    return { ...sec, filteredItems: matchedItems };
  }).filter((sec) => sec.filteredItems.length > 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
          color: 'var(--text-primary)'
        }}
        className="w-full sm:max-w-3xl max-h-[90dvh] sm:max-h-[88vh] rounded-t-3xl sm:rounded-2xl border shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{ borderColor: 'var(--border-subtle)' }}
          className="px-4 sm:px-5 py-4 border-b flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              style={{
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent-text)'
              }}
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
            >
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-bold truncate">Справочник формул и правил</h2>
              <p style={{ color: 'var(--text-muted)' }} className="text-xs truncate">
                Быстрый поиск по формулам и правилам или выбор раздела
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Закрыть справочник"
            style={{
              backgroundColor: 'var(--bg-control)',
              borderColor: 'var(--border-subtle)'
            }}
            className="p-2.5 rounded-xl border hover:opacity-80 transition cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-control)'
          }}
          className="px-4 py-2.5 border-b flex items-center gap-2.5"
        >
          <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск: дискриминант, Виет, прогрессия, корень, дробь..."
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)'
            }}
            className="w-full px-3 py-2 rounded-xl border text-xs sm:text-sm focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              style={{ color: 'var(--text-muted)' }}
              className="p-1.5 rounded-lg hover:opacity-80 cursor-pointer shrink-0"
              aria-label="Очистить поиск"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-control)'
          }}
          className="px-3 sm:px-4 py-2.5 border-b flex gap-2 overflow-x-auto"
        >
          <button
            onClick={() => setActiveTab('all')}
            style={
              activeTab === 'all'
                ? {
                    backgroundColor: 'var(--accent)',
                    color: accentTextColor,
                    borderColor: 'var(--accent)'
                  }
                : {
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--text-secondary)',
                    borderColor: 'var(--border-subtle)'
                  }
            }
            className="px-3.5 py-2 rounded-xl border text-xs font-semibold whitespace-nowrap transition cursor-pointer"
          >
            Все разделы
          </button>

          {FORMULA_SECTIONS.map((sec) => {
            const active = sec.id === activeTab;
            return (
              <button
                key={sec.id}
                onClick={() => setActiveTab(sec.id)}
                style={
                  active
                    ? {
                        backgroundColor: 'var(--accent)',
                        color: accentTextColor,
                        borderColor: 'var(--accent)'
                      }
                    : {
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--text-secondary)',
                        borderColor: 'var(--border-subtle)'
                      }
                }
                className="px-3.5 py-2 rounded-xl border text-xs font-semibold whitespace-nowrap transition cursor-pointer"
              >
                <MathText text={getFormulaSectionTitle(sec)} />
              </button>
            );
          })}
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {visibleSections.length === 0 ? (
            <div
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-muted)'
              }}
              className="p-8 rounded-2xl border text-center text-sm space-y-2"
            >
              <div className="font-semibold">Ничего не найдено по запросу</div>
              <button
                onClick={() => {
                  setQuery('');
                  setActiveTab('all');
                }}
                style={{ color: 'var(--accent-text)' }}
                className="text-xs font-semibold underline cursor-pointer"
              >
                Сбросить поиск и фильтр
              </button>
            </div>
          ) : (
            visibleSections.map((sec) => (
              <div key={sec.id} className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-bold">
                    <MathText text={getFormulaSectionTitle(sec)} />
                  </h3>
                  <span
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent-text)'
                    }}
                    className="text-xs font-semibold px-2.5 py-1 rounded-lg shrink-0"
                  >
                    {getFormulaSectionBadge(sec)}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {sec.filteredItems.map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        backgroundColor: 'var(--bg-control)',
                        borderColor: 'var(--border-subtle)'
                      }}
                      className="p-4 rounded-xl border space-y-2"
                    >
                      <div
                        className="text-xs font-semibold uppercase tracking-wide"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <MathText text={getFormulaItemName(item)} />
                      </div>
                      <div className="text-base sm:text-lg font-semibold">
                        <MathText text={item.formula} />
                      </div>
                      <p style={{ color: 'var(--text-secondary)' }} className="text-xs sm:text-sm">
                        <MathText text={getFormulaItemNote(item)} />
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function SyncTransferModal({ open, onClose, progress, onImportProgress, accentTextColor }) {
  const [importText, setImportText] = useState('');
  const [copied, setCopied] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);
  const fileInputRef = useRef(null);

  const exportCode = useMemo(() => {
    if (!open) return '';
    try {
      return encodeTransferCode(progress);
    } catch {
      return '';
    }
  }, [open, progress]);

  if (!open) return null;

  const handleCopyCode = async () => {
    if (!exportCode) return;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(exportCode);
      } else {
        const temp = document.createElement('textarea');
        temp.value = exportCode;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopied(true);
      setStatusMsg({
        type: 'ok',
        text: 'Код прогресса скопирован в буфер обмена.'
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatusMsg({
        type: 'err',
        text: 'Не удалось скопировать автоматически — выдели код вручную.'
      });
    }
  };

  const handleDownloadJson = () => {
    try {
      const payload = JSON.stringify(
        {
          app: 'algebra-8-9',
          version: 1,
          exportedAt: new Date().toISOString(),
          data: progress
        },
        null,
        2
      );
      const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `algebra-progress-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setStatusMsg({
        type: 'ok',
        text: 'Файл резервной копии сохранён.'
      });
    } catch {
      setStatusMsg({
        type: 'err',
        text: 'Не удалось скачать файл.'
      });
    }
  };

  const handleApplyImport = (rawValue) => {
    try {
      const imported = decodeTransferCode(rawValue);
      onImportProgress(imported);
      setImportText('');
      setStatusMsg({
        type: 'ok',
        text: 'Прогресс успешно загружен и объединён!'
      });
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Ошибка чтения кода прогресса.'
      });
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      handleApplyImport(String(reader.result || ''));
    };
    reader.onerror = () => {
      setStatusMsg({
        type: 'err',
        text: 'Не удалось прочитать файл.'
      });
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
          color: 'var(--text-primary)'
        }}
        className="w-full sm:max-w-2xl max-h-[90dvh] sm:max-h-[88vh] rounded-t-3xl sm:rounded-2xl border shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{ borderColor: 'var(--border-subtle)' }}
          className="px-4 sm:px-5 py-4 border-b flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              style={{
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent-text)'
              }}
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
            >
              <Share2 className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-bold truncate">
                Перенос прогресса между устройствами
              </h2>
              <p style={{ color: 'var(--text-muted)' }} className="text-xs truncate">
                ПК ↔ телефон ↔ другой браузер без регистрации
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Закрыть окно переноса"
            style={{
              backgroundColor: 'var(--bg-control)',
              borderColor: 'var(--border-subtle)'
            }}
            className="p-2.5 rounded-xl border hover:opacity-80 transition cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
          <div className="space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-text)' }}>
              1. Выгрузить прогресс с этого устройства
            </div>
            <p style={{ color: 'var(--text-muted)' }} className="text-xs sm:text-sm">
              Скопируй код или скачай файл — отправь его себе в мессенджер и вставь на другом устройстве.
            </p>
            <textarea
              readOnly
              value={exportCode}
              rows={3}
              onClick={(e) => e.currentTarget.select()}
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)'
              }}
              className="w-full p-3 rounded-xl border text-xs font-mono resize-none focus:outline-none"
            />
            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={handleCopyCode}
                style={{
                  backgroundColor: 'var(--accent)',
                  color: accentTextColor
                }}
                className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Скопировано' : 'Скопировать код'}
              </button>
              <button
                onClick={handleDownloadJson}
                style={{
                  backgroundColor: 'var(--bg-control)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)'
                }}
                className="px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Скачать файл (.json)
              </button>
            </div>
          </div>

          <div style={{ borderColor: 'var(--border-subtle)' }} className="border-t pt-5 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-text)' }}>
              2. Загрузить прогресс на этом устройстве
            </div>
            <textarea
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="Вставь сюда код прогресса с другого устройства или содержимое .json..."
              rows={3}
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)'
              }}
              className="w-full p-3 rounded-xl border text-xs sm:text-sm focus:outline-none"
            />
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => handleApplyImport(importText)}
                style={{
                  backgroundColor: 'var(--bg-surface-elevated)',
                  borderColor: 'var(--accent-border)',
                  color: 'var(--text-primary)'
                }}
                className="px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                Применить код
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                style={{
                  backgroundColor: 'var(--bg-control)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)'
                }}
                className="px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                Выбрать файл
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,.txt,application/json,text/plain"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
          </div>

          {statusMsg && (
            <div
              style={{
                backgroundColor:
                  statusMsg.type === 'ok' ? 'rgba(16, 185, 129, 0.14)' : 'rgba(244, 63, 94, 0.14)',
                borderColor:
                  statusMsg.type === 'ok' ? 'rgba(16, 185, 129, 0.35)' : 'rgba(244, 63, 94, 0.35)',
                color: statusMsg.type === 'ok' ? '#6ee7b7' : '#fda4af'
              }}
              className="p-3.5 rounded-xl border text-xs sm:text-sm font-semibold"
            >
              {statusMsg.text}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 9. ГЛАВНЫЙ ЭКРАН: СВОДКА, СЛАБЫЕ МЕСТА, ПОИСК, ТЕМЫ И РАЗДЕЛЫ
// ============================================================================
function DashboardView({
  progress,
  accentTextColor,
  onSelectTheme,
  onStartLesson,
  onStartDiagnostic,
  onStartMix,
  onStartMistakes,
  onOpenFormulas,
  onOpenTransfer,
  onResetProgress
}) {
  const [gradeFilter, setGradeFilter] = useState('all');
  const [topicSearch, setTopicSearch] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const stats = useMemo(() => computeCourseStats(progress), [progress]);
  const weakTopics = useMemo(() => computeWeakTopics(progress), [progress]);

  const filteredModules = useMemo(() => {
    const q = topicSearch.trim().toLowerCase();
    return CURRICULUM.map((mod) => {
      if (gradeFilter !== 'all' && !mod.grade.includes(gradeFilter)) {
        return { ...mod, filteredSublevels: [] };
      }
      if (!q) {
        return { ...mod, filteredSublevels: mod.sublevels };
      }
      const modMatch =
        getModuleTitle(mod).toLowerCase().includes(q) ||
        getModuleDescription(mod).toLowerCase().includes(q);

      const matchedSubs = mod.sublevels.filter((sub) => {
        const subText = `${getSublevelTitle(sub)} ${getSublevelTheory(sub)}`.toLowerCase();
        return modMatch || subText.includes(q);
      });

      return { ...mod, filteredSublevels: matchedSubs };
    }).filter((mod) => mod.filteredSublevels.length > 0);
  }, [gradeFilter, topicSearch]);

  const resumeMeta = useMemo(() => {
    if (!progress.lastSession?.sublevelId) return null;
    const found = findLessonMeta(progress.lastSession.moduleId, progress.lastSession.sublevelId);
    const taskIdx = Math.min(
      Math.max(0, Number(progress.lastSession.taskIndex || 0)),
      Math.max(0, found.sublevel.count - 1)
    );
    const savedCorrect = Math.min(
      found.sublevel.count,
      Math.max(0, Number(progress.lastSession.sessionCorrectCount || 0))
    );
    return {
      moduleId: found.module.id,
      sublevelId: found.sublevel.id,
      sublevelTitle: getSublevelTitle(found.sublevel),
      taskIndex: taskIdx,
      savedCorrect,
      totalCount: found.sublevel.count
    };
  }, [progress.lastSession]);

  const activeErrorCount = useMemo(() => {
    const counts = progress.mistakeCounts || {};
    return Object.values(counts).reduce((acc, v) => acc + (Number(v) > 0 ? 1 : 0), 0);
  }, [progress.mistakeCounts]);

  return (
    <div className="space-y-6">
      <div
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)'
        }}
        className="rounded-2xl border p-4 sm:p-5 space-y-4"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-text)' }}>
              Твой прогресс
            </div>
            <h1 className="text-lg sm:text-xl font-bold">
              Освоено {stats.coursePct}% материала ({stats.masteredCount} из {stats.totalSublevels} тем)
            </h1>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            <div
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-subtle)'
              }}
              className="px-3 py-2.5 rounded-xl border text-center"
            >
              <div style={{ color: 'var(--text-muted)' }} className="text-[11px] sm:text-xs">
                Решено задач
              </div>
              <div className="text-base sm:text-lg font-bold mt-0.5">{progress.totalSolved}</div>
            </div>

            <div
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-subtle)'
              }}
              className="px-3 py-2.5 rounded-xl border text-center"
            >
              <div
                style={{ color: 'var(--text-muted)' }}
                className="text-[11px] sm:text-xs inline-flex items-center justify-center gap-1"
              >
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                Серия
              </div>
              <div className="text-base sm:text-lg font-bold mt-0.5">{progress.streak}</div>
            </div>

            <div
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-subtle)'
              }}
              className="px-3 py-2.5 rounded-xl border text-center"
            >
              <div style={{ color: 'var(--text-muted)' }} className="text-[11px] sm:text-xs">
                Освоение
              </div>
              <div className="text-base sm:text-lg font-bold mt-0.5" style={{ color: 'var(--accent-text)' }}>
                {stats.coursePct}%
              </div>
            </div>
          </div>
        </div>

        <div className="w-full h-2.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-surface-elevated)' }}>
          <div
            className="h-full transition-all duration-300"
            style={{ width: `${stats.coursePct}%`, backgroundColor: 'var(--accent)' }}
          />
        </div>

        {resumeMeta && (
          <div
            style={{
              backgroundColor: 'var(--bg-control)',
              borderColor: 'var(--accent-border)'
            }}
            className="p-3.5 sm:p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="space-y-0.5 min-w-0">
              <div className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                Последняя сессия • задача {resumeMeta.taskIndex + 1} из {resumeMeta.totalCount} • решено: {resumeMeta.savedCorrect}
              </div>
              <div className="text-sm font-bold truncate">
                <MathText text={resumeMeta.sublevelTitle} />
              </div>
            </div>
            <button
              onClick={() =>
                onStartLesson(resumeMeta.moduleId, resumeMeta.sublevelId, resumeMeta.taskIndex)
              }
              style={{
                backgroundColor: 'var(--accent)',
                color: accentTextColor
              }}
              className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 shrink-0 hover:opacity-95 cursor-pointer"
            >
              <Play className="w-4 h-4" />
              Продолжить
            </button>
          </div>
        )}
      </div>

      {weakTopics.length > 0 && (
        <div
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'rgba(245, 158, 11, 0.35)'
          }}
          className="rounded-2xl border p-4 sm:p-5 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
                <AlertTriangle className="w-4 h-4" />
                Темы с ошибками
              </div>
              <h2 className="text-base sm:text-lg font-bold">
                Темы, в которых допущены ошибки
              </h2>
            </div>

            {activeErrorCount > 0 && (
              <button
                onClick={onStartMistakes}
                style={{
                  backgroundColor: 'var(--accent)',
                  color: accentTextColor
                }}
                className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 hover:opacity-95 cursor-pointer shrink-0"
              >
                <RotateCcw className="w-4 h-4" />
                Работа над ошибками ({activeErrorCount})
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {weakTopics.map((item) => (
              <div
                key={item.sublevelId}
                style={{
                  backgroundColor: 'var(--bg-control)',
                  borderColor: 'var(--border-subtle)'
                }}
                className="p-3.5 rounded-xl border flex flex-col justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span style={{ color: 'var(--text-muted)' }} className="truncate">
                      <MathText text={item.moduleTitle} />
                    </span>
                    <span className="font-bold text-amber-400 shrink-0">
                      {item.errCount > 0 ? `ошибок: ${item.errCount}` : `${item.pct}%`}
                    </span>
                  </div>
                  <div className="text-sm font-bold leading-snug">
                    <MathText text={item.sublevelTitle} />
                  </div>
                </div>

                <button
                  onClick={() => onStartLesson(item.moduleId, item.sublevelId, 0)}
                  style={{
                    backgroundColor: 'var(--bg-surface-elevated)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)'
                  }}
                  className="w-full py-2 px-3 rounded-lg border text-xs font-semibold hover:opacity-90 cursor-pointer"
                >
                  Подтянуть тему →
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)'
          }}
          className="rounded-2xl border p-5 flex flex-col justify-between gap-4"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent-text)'
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg"
              >
                <ClipboardCheck className="w-3.5 h-3.5" />
                Тест уровня
              </span>
              {progress.diagnosticResults && (
                <span style={{ color: 'var(--text-muted)' }} className="text-xs">
                  Пройден ранее
                </span>
              )}
            </div>
            <h2 className="text-lg font-bold">
              Диагностика знаний (8–9 класс)
            </h2>
            <p style={{ color: 'var(--text-muted)' }} className="text-sm">
              Быстро покажет сильные и слабые разделы и подскажет, с какой темы лучше начать практику.
            </p>
          </div>
          <button
            onClick={onStartDiagnostic}
            style={{
              backgroundColor: 'var(--accent)',
              color: accentTextColor
            }}
            className="w-full py-3 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-95 transition cursor-pointer"
          >
            <Target className="w-4 h-4" />
            Пройти диагностику
          </button>
        </div>

        <div
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)'
          }}
          className="rounded-2xl border p-5 flex flex-col justify-between gap-4"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent-text)'
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg"
              >
                <Shuffle className="w-3.5 h-3.5" />
                Память в долгую
              </span>
              <span style={{ color: 'var(--text-muted)' }} className="text-xs">
                5 задач вперемешку
              </span>
            </div>
            <h2 className="text-lg font-bold">
              Микс-повторение и работа над ошибками
            </h2>
            <p style={{ color: 'var(--text-muted)' }} className="text-sm">
              Перемешивай задачи из разных тем или запускай целевую работу над ошибками.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={onStartMix}
              style={{
                backgroundColor: 'var(--bg-surface-elevated)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)'
              }}
              className="flex-1 min-w-[125px] py-3 px-3.5 rounded-xl border font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 hover:opacity-90 transition cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              Микс
            </button>
            <button
              onClick={onStartMistakes}
              style={{
                backgroundColor: 'var(--bg-surface-elevated)',
                borderColor: 'var(--accent-border)',
                color: 'var(--accent-text)'
              }}
              className="flex-1 min-w-[145px] py-3 px-3.5 rounded-xl border font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 hover:opacity-90 transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              {activeErrorCount > 0 ? `Ошибки (${activeErrorCount})` : 'Ошибки'}
            </button>
            <button
              onClick={onOpenFormulas}
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)'
              }}
              className="py-3 px-3.5 rounded-xl border font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 hover:opacity-90 transition cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              Формулы
            </button>
          </div>
        </div>
      </div>

      <div
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)'
        }}
        className="rounded-2xl border p-4 sm:p-5 space-y-4"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{ color: 'var(--text-muted)' }}
              className="text-xs font-semibold inline-flex items-center gap-1.5 mr-1"
            >
              <Filter className="w-3.5 h-3.5" />
              Класс:
            </span>
            {[
              { id: 'all', labelRu: 'Все (8–9)' },
              { id: '8', labelRu: '8 класс' },
              { id: '9', labelRu: '9 класс' }
            ].map((item) => {
              const active = gradeFilter === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setGradeFilter(item.id)}
                  style={
                    active
                      ? {
                          backgroundColor: 'var(--accent)',
                          color: accentTextColor,
                          borderColor: 'var(--accent)'
                        }
                      : {
                          backgroundColor: 'var(--bg-control)',
                          color: 'var(--text-secondary)',
                          borderColor: 'var(--border-subtle)'
                        }
                  }
                  className="px-3.5 py-2 rounded-xl border text-xs font-semibold transition cursor-pointer"
                >
                  {item.labelRu}
                </button>
              );
            })}
          </div>

          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              value={topicSearch}
              onChange={(e) => setTopicSearch(e.target.value)}
              placeholder="Найти тему: парабола, корни, Виет, прогрессии..."
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)'
              }}
              className="w-full pl-9 pr-8 py-2 rounded-xl border text-xs sm:text-sm focus:outline-none"
            />
            {topicSearch && (
              <button
                onClick={() => setTopicSearch('')}
                style={{ color: 'var(--text-muted)' }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 cursor-pointer"
                aria-label="Очистить поиск"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <div
          style={{ borderColor: 'var(--border-subtle)' }}
          className="pt-3 border-t flex flex-wrap items-center gap-2"
        >
          <span
            style={{ color: 'var(--text-muted)' }}
            className="text-xs font-semibold inline-flex items-center gap-1.5 mr-1"
          >
            <Palette className="w-3.5 h-3.5" />
            Тема:
          </span>
          {Object.values(COLOR_THEMES).map((theme) => {
            const active = progress.themeId === theme.id;
            return (
              <button
                key={theme.id}
                onClick={() => onSelectTheme(theme.id)}
                style={
                  active
                    ? {
                        backgroundColor: 'var(--accent-soft)',
                        borderColor: 'var(--accent-border)',
                        color: 'var(--text-primary)'
                      }
                    : {
                        backgroundColor: 'var(--bg-control)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-secondary)'
                      }
                }
                className="px-2.5 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: theme.swatch }}
                />
                {getThemeLabel(theme)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-lg sm:text-xl font-bold flex items-center gap-2">
            <Layers className="w-5 h-5" style={{ color: 'var(--accent-text)' }} />
            Разделы и уровни (по 12 задач в теме)
          </h2>
          <span style={{ color: 'var(--text-muted)' }} className="text-xs sm:text-sm">
            {filteredModules.length} разделов
          </span>
        </div>

        {filteredModules.length === 0 ? (
          <div
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-muted)'
            }}
            className="p-8 rounded-2xl border text-center text-sm space-y-2"
          >
            <div>По вашему запросу разделы не найдены.</div>
            <button
              onClick={() => {
                setGradeFilter('all');
                setTopicSearch('');
              }}
              style={{ color: 'var(--accent-text)' }}
              className="text-xs font-semibold underline cursor-pointer"
            >
              Показать все разделы
            </button>
          </div>
        ) : (
          filteredModules.map((mod, mIdx) => {
            const diagScore = progress.diagnosticResults?.[mod.id];
            return (
              <div
                key={mod.id}
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)'
                }}
                className="rounded-2xl border overflow-hidden"
              >
                <div
                  style={{ borderColor: 'var(--border-subtle)' }}
                  className="p-4 sm:p-5 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-block w-2.5 h-2.5 rounded-full bg-gradient-to-r ${mod.color}`}
                      />
                      <span
                        style={{ color: 'var(--text-muted)' }}
                        className="text-xs font-semibold uppercase tracking-wider"
                      >
                        Раздел {mIdx + 1}
                      </span>
                      <span
                        style={{
                          backgroundColor: 'var(--bg-control)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-secondary)'
                        }}
                        className="text-[11px] font-semibold px-2 py-0.5 rounded-md border"
                      >
                        {getModuleGrade(mod)}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold">
                      <MathText text={getModuleTitle(mod)} />
                    </h3>
                    <p style={{ color: 'var(--text-muted)' }} className="text-xs sm:text-sm">
                      <MathText text={getModuleDescription(mod)} />
                    </p>
                  </div>

                  {typeof diagScore === 'number' && (
                    <div
                      style={{
                        backgroundColor: 'var(--bg-control)',
                        borderColor: 'var(--border-subtle)'
                      }}
                      className="px-3 py-1.5 rounded-xl border text-xs shrink-0 self-start sm:self-center"
                    >
                      <span style={{ color: 'var(--text-muted)' }}>Диагностика: </span>
                      <span
                        className={`font-bold ${
                          diagScore >= 60 ? 'text-emerald-400' : 'text-amber-400'
                        }`}
                      >
                        {diagScore}%
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-3 sm:p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {mod.filteredSublevels.map((sub, sIdx) => {
                    const stat = progress.sublevelStats[sub.id] || {
                      bestCorrect: 0,
                      lastCorrect: 0,
                      attempts: 0
                    };
                    const isMastered = stat.bestCorrect >= Math.max(1, sub.count - 1);
                    const pct = Math.min(100, Math.round((stat.bestCorrect / sub.count) * 100));
                    const errCnt = Number(progress.mistakeCounts?.[sub.generatorKey] || 0);
                    const isSavedLesson =
                      progress.lastSession?.sublevelId === sub.id &&
                      typeof progress.lastSession?.taskIndex === 'number' &&
                      progress.lastSession.taskIndex > 0;

                    return (
                      <div
                        key={sub.id}
                        style={{
                          backgroundColor: 'var(--bg-control)',
                          borderColor: isMastered ? 'rgba(16, 185, 129, 0.35)' : 'var(--border-subtle)'
                        }}
                        className="rounded-xl border p-4 flex flex-col justify-between gap-3 transition"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span style={{ color: 'var(--text-muted)' }}>Тема {sIdx + 1}</span>
                            {isMastered ? (
                              <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Освоено
                              </span>
                            ) : errCnt > 0 ? (
                              <span className="text-amber-400 font-semibold">ошибок: {errCnt}</span>
                            ) : stat.attempts > 0 ? (
                              <span style={{ color: 'var(--accent-text)' }} className="font-semibold">
                                {stat.bestCorrect}/{sub.count}
                              </span>
                            ) : (
                              <span style={{ color: 'var(--text-muted)' }}>{sub.count} задач</span>
                            )}
                          </div>

                          <div className="font-semibold text-sm leading-snug">
                            <MathText text={getSublevelTitle(sub)} />
                          </div>

                          <div
                            className="w-full h-1.5 rounded-full overflow-hidden"
                            style={{ backgroundColor: 'var(--bg-surface-elevated)' }}
                          >
                            <div
                              className="h-full transition-all duration-300"
                              style={{
                                width: `${pct}%`,
                                backgroundColor: isMastered ? '#10b981' : 'var(--accent)'
                              }}
                            />
                          </div>
                        </div>

                        <div className="flex items-center gap-2 pt-1">
                          <button
                            onClick={() => onStartLesson(mod.id, sub.id, 0)}
                            style={{
                              backgroundColor: 'var(--bg-surface-elevated)',
                              borderColor: 'var(--border-strong)',
                              color: 'var(--text-primary)'
                            }}
                            className="flex-1 py-2.5 px-3 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 hover:opacity-90 transition cursor-pointer"
                          >
                            <Play className="w-3.5 h-3.5" />
                            {stat.attempts > 0 ? 'Заново' : 'Начать'}
                          </button>

                          {isSavedLesson && (
                            <button
                              onClick={() =>
                                onStartLesson(mod.id, sub.id, progress.lastSession.taskIndex)
                              }
                              style={{
                                backgroundColor: 'var(--accent)',
                                color: accentTextColor
                              }}
                              className="py-2.5 px-3 rounded-lg text-xs font-semibold shrink-0 hover:opacity-95 cursor-pointer"
                            >
                              #{progress.lastSession.taskIndex + 1}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </div>

      <div
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)'
        }}
        className="rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="space-y-1">
          <div className="text-sm font-bold">Управление прогрессом и перенос</div>
          <p style={{ color: 'var(--text-muted)' }} className="text-xs sm:text-sm">
            Перенеси прогресс на другое устройство через код или файл, либо начни статистику с нуля.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={onOpenTransfer}
            style={{
              backgroundColor: 'var(--bg-control)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)'
            }}
            className="px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center gap-2 hover:opacity-90 cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            Перенести прогресс
          </button>

          {!confirmReset ? (
            <button
              onClick={() => setConfirmReset(true)}
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'rgba(244, 63, 94, 0.35)',
                color: '#fda4af'
              }}
              className="px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center gap-2 hover:opacity-90 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              Сбросить
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-3.5 py-2.5 rounded-xl bg-rose-600 text-white text-xs sm:text-sm font-semibold cursor-pointer"
              >
                Точно сбросить
              </button>
              <button
                onClick={() => setConfirmReset(false)}
                style={{
                  backgroundColor: 'var(--bg-control)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)'
                }}
                className="px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold cursor-pointer"
              >
                Отмена
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 10. ЭКРАН ДИАГНОСТИКИ (8–9 КЛАСС, 10 ЗАДАЧ, ЭКСПОРТ РЕЗУЛЬТАТОВ)
// ============================================================================
function DiagnosticView({ accentTextColor, onComplete, onCancel }) {
  const diagnosticTasks = useMemo(() => {
    const plan = [
      { moduleId: 'mod1', key: 'm1_s1' },
      { moduleId: 'mod1', key: 'm1_s3' },
      { moduleId: 'mod2', key: 'm2_s2' },
      { moduleId: 'mod3', key: 'm3_s1' },
      { moduleId: 'mod3', key: 'm3_s3' },
      { moduleId: 'mod4', key: 'm4_s1' },
      { moduleId: 'mod4', key: 'm4_s2' },
      { moduleId: 'mod5', key: 'm5_s1' },
      { moduleId: 'mod6', key: 'm6_s1' },
      { moduleId: 'mod7', key: 'm7_s1' }
    ];
    return plan.map((item, idx) => ({
      moduleId: item.moduleId,
      task: generateTaskByKey(item.key, idx % 3)
    }));
  }, []);

  const [step, setStep] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [finishedResults, setFinishedResults] = useState(null);

  const currentItem = diagnosticTasks[step];
  const progressPct = Math.round(((step + 1) / diagnosticTasks.length) * 100);

  const handleNext = () => {
    if (selectedIdx === null) return;
    const isCorrect = selectedIdx === currentItem.task.correctIndex;
    const updated = [...answers, { moduleId: currentItem.moduleId, isCorrect }];
    setAnswers(updated);
    setSelectedIdx(null);

    if (step + 1 < diagnosticTasks.length) {
      setStep(step + 1);
    } else {
      const moduleScores = {};
      CURRICULUM.forEach((mod) => {
        const modAnswers = updated.filter((a) => a.moduleId === mod.id);
        const correctCnt = modAnswers.filter((a) => a.isCorrect).length;
        moduleScores[mod.id] =
          modAnswers.length > 0 ? Math.round((correctCnt / modAnswers.length) * 100) : 0;
      });
      setFinishedResults(moduleScores);
      onComplete(moduleScores);
    }
  };

  if (finishedResults) {
    const recommendedMod =
      CURRICULUM.find((m) => (finishedResults[m.id] ?? 0) < 60) || CURRICULUM[0];
    const exportLines = CURRICULUM.map((mod) => {
      const score = finishedResults[mod.id] ?? 0;
      return `- ${getModuleTitle(mod)}: ${score}%`;
    });

    return (
      <div
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)'
        }}
        className="max-w-2xl mx-auto rounded-2xl border p-5 sm:p-8 space-y-6"
      >
        <div className="flex items-center gap-3">
          <div
            style={{
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent-text)'
            }}
            className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
          >
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold">Диагностика завершена!</h2>
            <p style={{ color: 'var(--text-muted)' }} className="text-xs sm:text-sm">
              Карта знаний по разделам 8–9 класса
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {CURRICULUM.map((mod) => {
            const score = finishedResults[mod.id] ?? 0;
            return (
              <div
                key={mod.id}
                style={{
                  backgroundColor: 'var(--bg-control)',
                  borderColor: 'var(--border-subtle)'
                }}
                className="p-3.5 sm:p-4 rounded-xl border space-y-2"
              >
                <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-semibold">
                  <span className="truncate">
                    <MathText text={getModuleTitle(mod)} />
                  </span>
                  <span className={`shrink-0 ${score >= 60 ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {score}%
                  </span>
                </div>
                <div
                  className="w-full h-2 rounded-full overflow-hidden"
                  style={{ backgroundColor: 'var(--bg-surface-elevated)' }}
                >
                  <div
                    className={`h-full ${score >= 60 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                    style={{ width: `${score}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <ExportSummaryBar
          titleText="Отчёт по диагностике алгебры"
          lines={exportLines}
          filenamePrefix="algebra-diagnostic"
        />

        <div
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--accent-border)'
          }}
          className="p-4 rounded-xl border text-xs sm:text-sm"
        >
          <span style={{ color: 'var(--accent-text)' }} className="font-semibold">
            Рекомендуемый старт:{' '}
          </span>
          <MathText text={getModuleTitle(recommendedMod)} /> (
          <MathText text={getSublevelTitle(recommendedMod.sublevels[0])} />)
        </div>

        <button
          onClick={onCancel}
          style={{
            backgroundColor: 'var(--accent)',
            color: accentTextColor
          }}
          className="w-full py-3.5 px-5 rounded-xl font-semibold text-sm hover:opacity-95 transition cursor-pointer"
        >
          Вернуться к разделам
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <button
          onClick={onCancel}
          style={{ color: 'var(--text-muted)' }}
          className="text-sm font-medium hover:opacity-80 transition cursor-pointer py-1.5"
        >
          ← Выйти из диагностики
        </button>
        <span style={{ color: 'var(--text-muted)' }} className="text-xs sm:text-sm font-medium">
          Задача {step + 1} из {diagnosticTasks.length}
        </span>
      </div>

      <div
        className="w-full h-2 rounded-full overflow-hidden"
        style={{ backgroundColor: 'var(--bg-surface-elevated)' }}
      >
        <div
          className="h-full transition-all duration-300"
          style={{ width: `${progressPct}%`, backgroundColor: 'var(--accent)' }}
        />
      </div>

      <div
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)'
        }}
        className="rounded-2xl border p-5 sm:p-7 space-y-5"
      >
        <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-text)' }}>
          Диагностический срез
        </div>

        <div className="text-lg sm:text-xl font-semibold">
          <MathText text={currentItem.task.prompt} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {currentItem.task.options.map((opt, idx) => {
            const isSelected = selectedIdx === idx;
            return (
              <button
                key={idx}
                onClick={() => setSelectedIdx(idx)}
                style={
                  isSelected
                    ? {
                        backgroundColor: 'var(--accent-soft)',
                        borderColor: 'var(--accent)',
                        color: 'var(--text-primary)'
                      }
                    : {
                        backgroundColor: 'var(--bg-control)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-secondary)'
                      }
                }
                className="p-4 rounded-xl border text-left transition flex items-center gap-3 cursor-pointer min-h-[54px]"
              >
                <span
                  style={{
                    backgroundColor: isSelected ? 'var(--accent)' : 'var(--bg-surface-elevated)',
                    color: isSelected ? accentTextColor : 'var(--text-muted)'
                  }}
                  className="w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0"
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="text-sm sm:text-base font-medium">
                  <MathText text={opt} />
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={handleNext}
            disabled={selectedIdx === null}
            style={
              selectedIdx !== null
                ? {
                    backgroundColor: 'var(--accent)',
                    color: accentTextColor
                  }
                : {
                    backgroundColor: 'var(--bg-surface-elevated)',
                    color: 'var(--text-muted)'
                  }
            }
            className="w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-sm transition cursor-pointer disabled:cursor-not-allowed"
          >
            {step + 1 < diagnosticTasks.length ? 'Следующая задача →' : 'Завершить диагностику'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 11. ЭКРАН ТРЕНИРОВКИ (УРОК ИЗ 12 ЗАДАЧ, МИКС, РАБОТА НАД ОШИБКАМИ)
// ============================================================================
function PracticeView({
  mode,
  moduleId,
  sublevelId,
  initialTaskIndex,
  savedSessionCorrectCount,
  mistakeCounts,
  accentTextColor,
  onRecordAnswer,
  onSaveSessionPosition,
  onCompleteLesson,
  onOpenFormulas,
  onBack
}) {
  const sublevelMeta = useMemo(
    () => findLessonMeta(moduleId, sublevelId),
    [moduleId, sublevelId]
  );

  const initialMistakeSnapshot = useRef(mistakeCounts);

  const taskPool = useMemo(() => {
    if (mode === 'mix') {
      const keys = Object.keys(TASK_GENERATORS);
      const shuffledKeys = [...keys];
      for (let i = shuffledKeys.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledKeys[i], shuffledKeys[j]] = [shuffledKeys[j], shuffledKeys[i]];
      }
      return Array.from({ length: 5 }, (_, idx) => {
        const key = shuffledKeys[idx % shuffledKeys.length];
        const t = generateTaskByKey(key, idx % 3);
        return {
          ...t,
          difficultyTier: `Микс ${idx + 1}/5`,
          isComplexEnding: false
        };
      });
    }

    if (mode === 'mistakes') {
      const counts = initialMistakeSnapshot.current || {};
      const activeErrorKeys = Object.entries(counts)
        .filter(([, v]) => Number(v) > 0)
        .sort((a, b) => Number(b[1]) - Number(a[1]))
        .map(([k]) => k);

      if (activeErrorKeys.length === 0) {
        return [];
      }

      const poolSize = Math.min(8, Math.max(4, activeErrorKeys.length * 2));
      return Array.from({ length: poolSize }, (_, idx) => {
        const key = activeErrorKeys[idx % activeErrorKeys.length];
        const t = generateTaskByKey(key, idx % 3);
        return {
          ...t,
          difficultyTier: `Работа над ошибками ${idx + 1}/${poolSize}`,
          isComplexEnding: false
        };
      });
    }

    return buildLessonTaskPool(sublevelMeta.sublevel);
  }, [mode, sublevelMeta]);

  const safeStartIndex =
    mode === 'lesson' && taskPool.length > 0
      ? Math.min(Math.max(0, Number(initialTaskIndex || 0)), taskPool.length - 1)
      : 0;

  const [taskIdx, setTaskIdx] = useState(safeStartIndex);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [hintStep, setHintStep] = useState(0);
  const [showTheory, setShowTheory] = useState(false);
  const [correctCount, setCorrectCount] = useState(
    mode === 'lesson' && safeStartIndex > 0 ? Math.max(0, Number(savedSessionCorrectCount || 0)) : 0
  );
  const [finished, setFinished] = useState(false);

  const currentTask = taskPool[taskIdx];
  const progressPct =
    taskPool.length > 0 ? Math.round(((taskIdx + 1) / taskPool.length) * 100) : 0;

  const handleCheck = () => {
    if (selectedIdx === null || isSubmitted || !currentTask) return;
    const isCorrect = selectedIdx === currentTask.correctIndex;
    setIsSubmitted(true);
    const nextCorrect = isCorrect ? correctCount + 1 : correctCount;
    if (isCorrect) {
      setCorrectCount(nextCorrect);
    }
    onRecordAnswer(currentTask.patternId, isCorrect);
    if (mode === 'lesson') {
      onSaveSessionPosition(sublevelMeta.module.id, sublevelMeta.sublevel.id, taskIdx, nextCorrect);
    }
  };

  const handleNextTask = () => {
    if (taskIdx + 1 < taskPool.length) {
      const nextIdx = taskIdx + 1;
      setTaskIdx(nextIdx);
      setSelectedIdx(null);
      setIsSubmitted(false);
      setHintStep(0);
      if (mode === 'lesson') {
        onSaveSessionPosition(
          sublevelMeta.module.id,
          sublevelMeta.sublevel.id,
          nextIdx,
          correctCount
        );
      }
    } else {
      setFinished(true);
      if (mode === 'lesson') {
        onCompleteLesson(sublevelMeta.sublevel.id, correctCount, taskPool.length);
      }
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (finished || !currentTask) return;
      if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;

      const keyUpper = e.key.toUpperCase();
      if (!isSubmitted && ['1', '2', '3', '4', 'A', 'B', 'C', 'D'].includes(keyUpper)) {
        const idxMap = { '1': 0, A: 0, '2': 1, B: 1, '3': 2, C: 2, '4': 3, D: 3 };
        const chosen = idxMap[keyUpper];
        if (chosen < currentTask.options.length) {
          setSelectedIdx(chosen);
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (!isSubmitted && selectedIdx !== null) {
          handleCheck();
        } else if (isSubmitted) {
          handleNextTask();
        }
      } else if (keyUpper === 'H' && !isSubmitted && hintStep < currentTask.hints.length) {
        setHintStep((h) => h + 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (mode === 'mistakes' && taskPool.length === 0) {
    return (
      <div
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)'
        }}
        className="max-w-xl mx-auto rounded-2xl border p-6 sm:p-8 text-center space-y-5"
      >
        <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <div className="space-y-1.5">
          <h2 className="text-xl font-bold">Незакрытых ошибок нет!</h2>
          <p style={{ color: 'var(--text-muted)' }} className="text-sm">
            Сейчас нет тем с нерешёнными ошибками. Выбери любую тему на главном экране или запусти Микс.
          </p>
        </div>
        <button
          onClick={onBack}
          style={{
            backgroundColor: 'var(--accent)',
            color: accentTextColor
          }}
          className="px-6 py-3 rounded-xl font-semibold text-sm hover:opacity-95 cursor-pointer"
        >
          К разделам
        </button>
      </div>
    );
  }

  if (finished) {
    const accuracy = taskPool.length > 0 ? Math.round((correctCount / taskPool.length) * 100) : 0;
    const isMastered = accuracy >= 80;
    const sessionTitle =
      mode === 'mix'
        ? 'Сессия микс-повторения'
        : mode === 'mistakes'
          ? 'Сессия работы над ошибками'
          : `${getModuleTitle(sublevelMeta.module)} — ${getSublevelTitle(sublevelMeta.sublevel)}`;

    const summaryLines = [
      `Тема / Режим: ${sessionTitle.replace(/\$/g, '')}`,
      `Решено верно: ${correctCount} / ${taskPool.length} (${accuracy}%)`,
      `Статус: ${isMastered ? 'Тема освоена' : 'Рекомендуется повторить'}`
    ];

    return (
      <div
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)'
        }}
        className="max-w-xl mx-auto rounded-2xl border p-6 sm:p-8 text-center space-y-6"
      >
        <div
          style={{
            backgroundColor: isMastered ? 'rgba(16, 185, 129, 0.14)' : 'var(--accent-soft)',
            borderColor: isMastered ? 'rgba(16, 185, 129, 0.35)' : 'var(--accent-border)',
            color: isMastered ? '#34d399' : 'var(--accent-text)'
          }}
          className="w-16 h-16 rounded-2xl border flex items-center justify-center mx-auto"
        >
          <Trophy className="w-8 h-8" />
        </div>

        <div className="space-y-1.5">
          <h2 className="text-xl sm:text-2xl font-bold">
            {isMastered ? 'Отличный результат!' : 'Тренировка завершена!'}
          </h2>
          <p style={{ color: 'var(--text-muted)' }} className="text-xs sm:text-sm">
            <MathText text={sessionTitle} />
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-left">
          <div
            style={{
              backgroundColor: 'var(--bg-control)',
              borderColor: 'var(--border-subtle)'
            }}
            className="p-4 rounded-xl border"
          >
            <div style={{ color: 'var(--text-muted)' }} className="text-xs">
              Решено верно
            </div>
            <div className="text-xl sm:text-2xl font-bold mt-1">
              {correctCount} / {taskPool.length}
            </div>
          </div>
          <div
            style={{
              backgroundColor: 'var(--bg-control)',
              borderColor: 'var(--border-subtle)'
            }}
            className="p-4 rounded-xl border"
          >
            <div style={{ color: 'var(--text-muted)' }} className="text-xs">
              Точность
            </div>
            <div
              className={`text-xl sm:text-2xl font-bold mt-1 ${
                isMastered ? 'text-emerald-400' : 'text-amber-400'
              }`}
            >
              {accuracy}%
            </div>
          </div>
        </div>

        <ExportSummaryBar
          titleText="Отчёт о тренировке по алгебре"
          lines={summaryLines}
          filenamePrefix="algebra-session"
        />

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => {
              setTaskIdx(0);
              setSelectedIdx(null);
              setIsSubmitted(false);
              setHintStep(0);
              setCorrectCount(0);
              setFinished(false);
            }}
            style={{
              backgroundColor: 'var(--bg-surface-elevated)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)'
            }}
            className="flex-1 py-3 px-4 rounded-xl border font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Решить ещё раз
          </button>
          <button
            onClick={onBack}
            style={{
              backgroundColor: 'var(--accent)',
              color: accentTextColor
            }}
            className="flex-1 py-3 px-4 rounded-xl font-semibold text-sm hover:opacity-95 transition cursor-pointer"
          >
            К списку тем
          </button>
        </div>
      </div>
    );
  }

  const lessonTaskMeta = currentTask ? findLessonMetaByGeneratorKey(currentTask.patternId) : sublevelMeta;

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={onBack}
          style={{ color: 'var(--text-muted)' }}
          className="text-sm font-medium hover:opacity-80 transition cursor-pointer py-1.5"
        >
          ← К темам
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowTheory((s) => !s)}
            style={
              showTheory
                ? {
                    backgroundColor: 'var(--accent)',
                    color: accentTextColor,
                    borderColor: 'var(--accent)'
                  }
                : {
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--text-secondary)',
                    borderColor: 'var(--border-subtle)'
                  }
            }
            className="px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            Теория
          </button>
          <button
            onClick={onOpenFormulas}
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)'
            }}
            className="px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 hover:opacity-90 transition cursor-pointer"
          >
            <Calculator className="w-3.5 h-3.5" />
            Формулы
          </button>
        </div>
      </div>

      <div
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)'
        }}
        className="rounded-2xl border p-4 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            <div style={{ color: 'var(--text-muted)' }} className="text-xs truncate">
              {mode === 'mix'
                ? 'Повторение вперемешку'
                : mode === 'mistakes'
                  ? 'Работа над ошибками'
                  : getModuleTitle(sublevelMeta.module)}
            </div>
            <div className="text-sm sm:text-base font-bold truncate">
              {mode === 'mix' ? (
                'Микс-тренировка'
              ) : mode === 'mistakes' ? (
                'Работа над ошибками'
              ) : (
                <MathText text={getSublevelTitle(sublevelMeta.sublevel)} />
              )}
            </div>
          </div>

          <div className="text-right shrink-0">
            <div className="text-xs sm:text-sm font-bold">
              Задача {taskIdx + 1} из {taskPool.length}
            </div>
            <div className="text-xs text-emerald-400">Верно: {correctCount}</div>
          </div>
        </div>

        <div
          className="w-full h-2 rounded-full overflow-hidden"
          style={{ backgroundColor: 'var(--bg-surface-elevated)' }}
        >
          <div
            className="h-full transition-all duration-300"
            style={{ width: `${progressPct}%`, backgroundColor: 'var(--accent)' }}
          />
        </div>
      </div>

      {showTheory && (
        <div
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--accent-border)'
          }}
          className="rounded-2xl border p-4 sm:p-5 text-xs sm:text-sm space-y-1.5"
        >
          <div className="font-bold flex items-center gap-1.5" style={{ color: 'var(--accent-text)' }}>
            <BookOpen className="w-4 h-4" />
            Краткая теория по теме:
          </div>
          <div>
            <MathText text={getSublevelTheory(lessonTaskMeta.sublevel)} />
          </div>
        </div>
      )}

      {currentTask && (
        <div
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)'
          }}
          className="rounded-2xl border p-5 sm:p-8 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span style={{ color: 'var(--text-muted)' }}>
                Задание {taskIdx + 1}/{taskPool.length}
              </span>
              {currentTask.difficultyTier && (
                <span
                  style={
                    currentTask.isComplexEnding
                      ? {
                          backgroundColor: 'rgba(245, 158, 11, 0.14)',
                          borderColor: 'rgba(245, 158, 11, 0.35)',
                          color: '#fbbf24'
                        }
                      : {
                          backgroundColor: 'var(--bg-control)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-secondary)'
                        }
                  }
                  className="px-2.5 py-0.5 rounded-full border text-[11px] font-semibold"
                >
                  {currentTask.difficultyTier}
                </span>
              )}
            </div>
            <span style={{ color: 'var(--text-muted)' }} className="hidden sm:inline">
              Клавиши: 1–4 ответ, H подсказка, Enter проверить/далее
            </span>
          </div>

          <div className="text-lg sm:text-2xl font-semibold leading-relaxed">
            <MathText text={currentTask.prompt} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentTask.options.map((opt, idx) => {
              const isSelected = selectedIdx === idx;
              const isCorrectOption = idx === currentTask.correctIndex;

              let styleObj = {
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)'
              };

              if (isSubmitted) {
                if (isCorrectOption) {
                  styleObj = {
                    backgroundColor: 'rgba(16, 185, 129, 0.15)',
                    borderColor: '#10b981',
                    color: '#a7f3d0'
                  };
                } else if (isSelected) {
                  styleObj = {
                    backgroundColor: 'rgba(244, 63, 94, 0.15)',
                    borderColor: '#f43f5e',
                    color: '#fecdd3'
                  };
                }
              } else if (isSelected) {
                styleObj = {
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'var(--accent)',
                  color: 'var(--text-primary)'
                };
              }

              return (
                <button
                  key={`${taskIdx}-${idx}`}
                  onClick={() => !isSubmitted && setSelectedIdx(idx)}
                  disabled={isSubmitted}
                  style={styleObj}
                  className="p-4 rounded-xl border text-left transition flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default min-h-[56px]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      style={{
                        backgroundColor:
                          isSelected && !isSubmitted ? 'var(--accent)' : 'var(--bg-surface-elevated)',
                        color:
                          isSelected && !isSubmitted ? accentTextColor : 'var(--text-muted)'
                      }}
                      className="w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0"
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-sm sm:text-base font-medium">
                      <MathText text={opt} />
                    </span>
                  </div>

                  {isSubmitted && isCorrectOption && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  )}
                  {isSubmitted && isSelected && !isCorrectOption && (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {hintStep > 0 && (
            <div className="space-y-2">
              {currentTask.hints.slice(0, hintStep).map((hintText, hIdx) => (
                <div
                  key={hIdx}
                  className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs sm:text-sm text-amber-200 flex items-start gap-2.5"
                >
                  <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-amber-300">Шаг {hIdx + 1}: </span>
                    <MathText text={hintText} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {isSubmitted && (
            <div
              className={`p-4 rounded-xl border text-xs sm:text-sm space-y-1.5 ${
                selectedIdx === currentTask.correctIndex
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-200'
              }`}
            >
              <div className="font-bold flex items-center gap-2">
                {selectedIdx === currentTask.correctIndex ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Верно! Отличная работа.</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-400" />
                    <span>Ошибка — разбор решения:</span>
                  </>
                )}
              </div>
              <div>
                <MathText text={currentTask.explanation} />
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {!isSubmitted ? (
              <button
                onClick={() => setHintStep((h) => Math.min(currentTask.hints.length, h + 1))}
                disabled={hintStep >= currentTask.hints.length}
                style={{
                  backgroundColor: 'var(--bg-control)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)'
                }}
                className="px-4 py-3 rounded-xl border text-xs sm:text-sm font-medium flex items-center gap-2 hover:opacity-90 disabled:opacity-40 transition cursor-pointer"
              >
                <Lightbulb className="w-4 h-4 text-amber-400" />
                {hintStep === 0
                  ? `Показать подсказку (0/${currentTask.hints.length})`
                  : `Ещё подсказка (${hintStep}/${currentTask.hints.length})`}
              </button>
            ) : (
              <div />
            )}

            {!isSubmitted ? (
              <button
                onClick={handleCheck}
                disabled={selectedIdx === null}
                style={
                  selectedIdx !== null
                    ? {
                        backgroundColor: 'var(--accent)',
                        color: accentTextColor
                      }
                    : {
                        backgroundColor: 'var(--bg-surface-elevated)',
                        color: 'var(--text-muted)'
                      }
                }
                className="w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-sm transition cursor-pointer disabled:cursor-not-allowed"
              >
                Проверить ответ
              </button>
            ) : (
              <button
                onClick={handleNextTask}
                style={{
                  backgroundColor: 'var(--accent)',
                  color: accentTextColor
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-1.5 hover:opacity-95 transition cursor-pointer"
              >
                {taskIdx + 1 < taskPool.length ? 'Следующая задача' : 'Завершить тему'}
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 12. КОРНЕВОЙ КОМПОНЕНТ ПРИЛОЖЕНИЯ
// ============================================================================
export function App() {
  const [progress, setProgress] = useState(() => loadProgress());
  const [view, setView] = useState('dashboard');
  const [activeLesson, setActiveLesson] = useState({
    mode: 'lesson',
    moduleId: 'mod1',
    sublevelId: 'm1_s1',
    initialTaskIndex: 0
  });
  const [formulasOpen, setFormulasOpen] = useState(false);
  const [transferOpen, setTransferOpen] = useState(false);

  const activeTheme = COLOR_THEMES[progress.themeId] || COLOR_THEMES.beigeDark;
  const accentTextColor = getAccentButtonTextColor(activeTheme);

  const updateProgress = (updater) => {
    setProgress((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      writeProgressToStorage(next);
      return next;
    });
  };

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.body.style.backgroundColor = activeTheme.vars['--bg-app'];
      document.body.style.color = activeTheme.vars['--text-primary'];
    }
  }, [activeTheme]);

  const handleSelectTheme = (themeId) => {
    if (!COLOR_THEMES[themeId]) return;
    updateProgress((prev) => ({
      ...prev,
      themeId
    }));
  };

  const handleRecordAnswer = (patternId, isCorrect) => {
    updateProgress((prev) => {
      const nextCounts = { ...(prev.mistakeCounts || {}) };
      if (isCorrect) {
        if (nextCounts[patternId]) {
          const nextVal = Number(nextCounts[patternId]) - 1;
          if (nextVal > 0) nextCounts[patternId] = nextVal;
          else delete nextCounts[patternId];
        }
      } else {
        nextCounts[patternId] = (Number(nextCounts[patternId]) || 0) + 1;
      }

      const nextWeak = Object.keys(nextCounts).slice(0, 20);

      return {
        ...prev,
        streak: isCorrect ? prev.streak + 1 : 0,
        totalSolved: isCorrect ? prev.totalSolved + 1 : prev.totalSolved,
        mistakeCounts: nextCounts,
        weakPatterns: nextWeak
      };
    });
  };

  const handleSaveSessionPosition = (
    moduleId,
    sublevelId,
    taskIndex,
    sessionCorrectCount = 0
  ) => {
    updateProgress((prev) => ({
      ...prev,
      lastSession: {
        moduleId,
        sublevelId,
        taskIndex,
        sessionCorrectCount,
        sessionAnsweredCount: taskIndex
      }
    }));
  };

  const handleCompleteLesson = (sublevelId, correctCount, totalCount) => {
    updateProgress((prev) => {
      const existing = prev.sublevelStats[sublevelId] || {
        bestCorrect: 0,
        lastCorrect: 0,
        attempts: 0
      };
      return {
        ...prev,
        lastSession: null,
        sublevelStats: {
          ...prev.sublevelStats,
          [sublevelId]: {
            bestCorrect: Math.max(existing.bestCorrect, correctCount),
            lastCorrect: correctCount,
            attempts: existing.attempts + 1
          }
        }
      };
    });
  };

  const handleCompleteDiagnostic = (moduleScores) => {
    updateProgress((prev) => ({
      ...prev,
      diagnosticResults: moduleScores
    }));
  };

  const handleImportProgress = (incomingProgress) => {
    updateProgress((prev) => mergeProgressData(prev, incomingProgress));
  };

  const handleResetProgress = () => {
    const fresh = {
      ...DEFAULT_PROGRESS,
      themeId: progress.themeId || 'beigeDark'
    };
    writeProgressToStorage(fresh);
    setProgress(fresh);
    setView('dashboard');
  };

  const startLesson = (moduleId, sublevelId, initialTaskIndex = 0) => {
    const found = findLessonMeta(moduleId, sublevelId);
    const safeIdx = Math.min(
      Math.max(0, Number(initialTaskIndex || 0)),
      Math.max(0, found.sublevel.count - 1)
    );
    const savedCorrect =
      progress.lastSession?.sublevelId === found.sublevel.id &&
      progress.lastSession?.taskIndex === safeIdx
        ? Number(progress.lastSession.sessionCorrectCount || 0)
        : 0;

    setActiveLesson({
      mode: 'lesson',
      moduleId: found.module.id,
      sublevelId: found.sublevel.id,
      initialTaskIndex: safeIdx,
      savedSessionCorrectCount: savedCorrect
    });
    setView('practice');
  };

  const startMix = () => {
    setActiveLesson({
      mode: 'mix',
      moduleId: 'mod1',
      sublevelId: 'm1_s1',
      initialTaskIndex: 0,
      savedSessionCorrectCount: 0
    });
    setView('practice');
  };

  const startMistakes = () => {
    setActiveLesson({
      mode: 'mistakes',
      moduleId: 'mod1',
      sublevelId: 'm1_s1',
      initialTaskIndex: 0,
      savedSessionCorrectCount: 0
    });
    setView('practice');
  };

  return (
    <div
      style={{
        ...activeTheme.vars,
        backgroundColor: 'var(--bg-app)',
        color: 'var(--text-primary)'
      }}
      className="min-h-screen flex flex-col transition-colors duration-200"
    >
      <header
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)'
        }}
        className="sticky top-0 z-30 border-b backdrop-blur-md"
      >
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
          <button
            onClick={() => setView('dashboard')}
            className="flex items-center gap-2.5 text-left hover:opacity-90 transition cursor-pointer min-w-0"
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shadow-sm shrink-0"
              style={{
                backgroundColor: 'var(--accent)',
                color: accentTextColor
              }}
            >
              <Calculator className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="font-bold text-sm sm:text-base leading-tight truncate">
                Алгебра 8–9
              </div>
              <div style={{ color: 'var(--text-muted)' }} className="text-[11px] hidden sm:block truncate">
                Тренажёр и подготовка к экзаменам
              </div>
            </div>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => setFormulasOpen(true)}
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)'
              }}
              className="px-2.5 sm:px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 hover:opacity-90 transition cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" style={{ color: 'var(--accent-text)' }} />
              <span>Формулы</span>
            </button>

            <button
              onClick={() => setTransferOpen(true)}
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)'
              }}
              className="px-2.5 sm:px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 hover:opacity-90 transition cursor-pointer"
              title="Перенос прогресса между устройствами"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Перенос</span>
            </button>

            <div
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-subtle)'
              }}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-semibold"
              title="Текущая серия верных ответов"
            >
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>{progress.streak}</span>
            </div>

            <div
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)'
              }}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-semibold"
              title="Всего решённых задач"
            >
              <Trophy className="w-3.5 h-3.5" style={{ color: 'var(--accent-text)' }} />
              <span>{progress.totalSolved}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-8">
        {view === 'dashboard' && (
          <DashboardView
            progress={progress}
            accentTextColor={accentTextColor}
            onSelectTheme={handleSelectTheme}
            onStartLesson={startLesson}
            onStartDiagnostic={() => setView('diagnostic')}
            onStartMix={startMix}
            onStartMistakes={startMistakes}
            onOpenFormulas={() => setFormulasOpen(true)}
            onOpenTransfer={() => setTransferOpen(true)}
            onResetProgress={handleResetProgress}
          />
        )}

        {view === 'diagnostic' && (
          <DiagnosticView
            accentTextColor={accentTextColor}
            onComplete={handleCompleteDiagnostic}
            onCancel={() => setView('dashboard')}
          />
        )}

        {view === 'practice' && (
          <PracticeView
            key={`${activeLesson.mode}-${activeLesson.sublevelId}-${activeLesson.initialTaskIndex}`}
            mode={activeLesson.mode}
            moduleId={activeLesson.moduleId}
            sublevelId={activeLesson.sublevelId}
            initialTaskIndex={activeLesson.initialTaskIndex}
            savedSessionCorrectCount={activeLesson.savedSessionCorrectCount || 0}
            mistakeCounts={progress.mistakeCounts || {}}
            accentTextColor={accentTextColor}
            onRecordAnswer={handleRecordAnswer}
            onSaveSessionPosition={handleSaveSessionPosition}
            onCompleteLesson={handleCompleteLesson}
            onOpenFormulas={() => setFormulasOpen(true)}
            onBack={() => setView('dashboard')}
          />
        )}
      </main>

      <FormulaModal
        open={formulasOpen}
        onClose={() => setFormulasOpen(false)}
        accentTextColor={accentTextColor}
      />

      <SyncTransferModal
        open={transferOpen}
        onClose={() => setTransferOpen(false)}
        progress={progress}
        onImportProgress={handleImportProgress}
        accentTextColor={accentTextColor}
      />
    </div>
  );
}

export default App;