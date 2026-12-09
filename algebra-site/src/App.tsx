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
  Globe,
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
    nameEn: 'Charcoal & Beige',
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
    nameEn: 'Graphite',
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
    nameEn: 'Emerald',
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
    nameEn: 'Plum',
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
    nameEn: 'Ocean',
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
    nameEn: 'Sunset',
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
    nameEn: 'Notebook',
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

function getThemeLabel(theme, lang) {
  return lang === 'en' ? theme.nameEn : theme.nameRu;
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
// 3. СПРАВОЧНИК ФОРМУЛ И ТЕОРИИ (8–9 КЛАСС, RU / EN)
// ============================================================================
const FORMULA_SECTIONS = [
  {
    id: 'fsu',
    title: 'Формулы сокращённого умножения (ФСУ)',
    titleEn: 'Special Product Identities',
    badge: 'База 7–9 класс',
    badgeEn: 'Grades 7–9 Core',
    items: [
      {
        name: 'Квадрат суммы',
        nameEn: 'Square of a Sum',
        formula: '$(a + b)^2 = a^2 + 2ab + b^2$',
        note: 'Не забывай удвоенное произведение $2ab$ в середине!',
        noteEn: 'Do not forget the middle term $2ab$!'
      },
      {
        name: 'Квадрат разности',
        nameEn: 'Square of a Difference',
        formula: '$(a - b)^2 = a^2 - 2ab + b^2$',
        note: 'Знак перед $2ab$ минус, а у $b^2$ всегда плюс.',
        noteEn: 'The sign before $2ab$ is minus, while $b^2$ is always positive.'
      },
      {
        name: 'Разность квадратов',
        nameEn: 'Difference of Squares',
        formula: '$a^2 - b^2 = (a - b)(a + b)$',
        note: 'Сумма квадратов $a^2 + b^2$ на множители по этой формуле не раскладывается.',
        noteEn: 'A sum of squares $a^2 + b^2$ does not factor over real numbers using this rule.'
      }
    ]
  },
  {
    id: 'quad',
    title: 'Квадратные уравнения, Виет и трёхчлен',
    titleEn: 'Quadratics, Vieta & Trinomials',
    badge: '8–9 класс',
    badgeEn: 'Grades 8–9',
    items: [
      {
        name: 'Общий вид',
        nameEn: 'Standard Form',
        formula: '$ax^2 + bx + c = 0, \\quad a \\neq 0$',
        note: 'Сначала перенеси всё в одну часть и приведи подобные слагаемые.',
        noteEn: 'Move all terms to one side first and combine like terms.'
      },
      {
        name: 'Дискриминант',
        nameEn: 'Discriminant',
        formula: '$D = b^2 - 4ac$',
        note: 'Если $D > 0$ — два корня; $D = 0$ — один корень; $D < 0$ — нет действительных корней.',
        noteEn: 'If $D > 0$: two real roots; $D = 0$: one root; $D < 0$: no real roots.'
      },
      {
        name: 'Корни уравнения',
        nameEn: 'Quadratic Formula',
        formula: '$x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a}$',
        note: 'При $D = 0$ корень один: $x = -\\frac{b}{2a}$.',
        noteEn: 'When $D = 0$, there is a single root: $x = -\\frac{b}{2a}$.'
      },
      {
        name: 'Теорема Виета ($a = 1$)',
        nameEn: 'Vieta’s Formulas ($a = 1$)',
        formula: '$x_1 + x_2 = -p, \\quad x_1 \\cdot x_2 = q$',
        note: 'Удобно для быстрой проверки корней приведённого уравнения $x^2 + px + q = 0$.',
        noteEn: 'Helpful for quick root checks on monic quadratics $x^2 + px + q = 0$.'
      },
      {
        name: 'Разложение квадратного трёхчлена',
        nameEn: 'Factored Quadratic Trinomial',
        formula: '$ax^2 + bx + c = a(x - x_1)(x - x_2)$',
        note: 'Применяется при сокращении дробей и решении неравенств методом интервалов.',
        noteEn: 'Used when simplifying rational expressions and solving inequalities.'
      }
    ]
  },
  {
    id: 'roots_pow',
    title: 'Степени и квадратные корни',
    titleEn: 'Exponents & Square Roots',
    badge: '8 класс',
    badgeEn: 'Grade 8',
    items: [
      {
        name: 'Свойства степеней',
        nameEn: 'Exponent Rules',
        formula: '$a^m \\cdot a^n = a^{m+n}, \\quad \\frac{a^m}{a^n} = a^{m-n}, \\quad (a^m)^n = a^{mn}$',
        note: 'Основания при перемножении и делении должны быть одинаковыми.',
        noteEn: 'Bases must match when multiplying or dividing powers.'
      },
      {
        name: 'Отрицательный показатель',
        nameEn: 'Negative Exponent',
        formula: '$a^{-n} = \\frac{1}{a^n} \\quad (a \\neq 0)$',
        note: 'Минус в показателе степени переворачивает число в дробь, а не делает его отрицательным.',
        noteEn: 'A negative exponent takes the reciprocal — it does not make the result negative.'
      },
      {
        name: 'Произведение и частное корней',
        nameEn: 'Product & Quotient of Roots',
        formula: '$\\sqrt{ab} = \\sqrt{a}\\sqrt{b}, \\quad \\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}$',
        note: 'Подкоренные выражения должны быть неотрицательными (знаменатель не равен $0$).',
        noteEn: 'Radicands must be non-negative (with denominator non-zero).'
      },
      {
        name: 'Корень из квадрата',
        nameEn: 'Square Root of a Square',
        formula: '$\\sqrt{a^2} = |a|$',
        note: 'Всегда неотрицательное число! Например, $\\sqrt{(-5)^2} = 5$.',
        noteEn: 'Always non-negative! For example, $\\sqrt{(-5)^2} = 5$.'
      }
    ]
  },
  {
    id: 'frac_eq',
    title: 'Дроби, модули и дробно-рациональные уравнения',
    titleEn: 'Fractions, Absolute Value & Rational Equations',
    badge: '8–9 класс',
    badgeEn: 'Grades 8–9',
    items: [
      {
        name: 'Сложение дробей с разными знаменателями',
        nameEn: 'Adding Fractions with Different Denominators',
        formula: '$\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{ad \\pm bc}{bd}$',
        note: 'Сначала приводим к общему знаменателю, затем складываем или вычитаем числители.',
        noteEn: 'Find a common denominator first, then add or subtract numerators.'
      },
      {
        name: 'Дробное уравнение ($\\text{ОДЗ}$)',
        nameEn: 'Rational Equation (Domain)',
        formula: '$\\frac{A(x)}{B(x)} = 0 \\Leftrightarrow A(x) = 0, \\quad B(x) \\neq 0$',
        note: 'Обязательно проверяй, чтобы знаменатель не обратился в ноль!',
        noteEn: 'Always exclude values that make the denominator zero!'
      },
      {
        name: 'Модуль числа и уравнение $|x| = a$',
        nameEn: 'Absolute Value Equation $|x| = a$',
        formula: '$|x| = a \\Leftrightarrow x = a \\text{ или } x = -a \\quad (a \\ge 0)$',
        note: 'Расстояние от начала отсчёта не может быть отрицательным.',
        noteEn: 'Distance from zero cannot be negative.'
      }
    ]
  },
  {
    id: 'ineq_sys',
    title: 'Неравенства, системы неравенств и уравнений',
    titleEn: 'Inequalities & Systems',
    badge: '8–9 класс',
    badgeEn: 'Grades 8–9',
    items: [
      {
        name: 'Деление на отрицательное число',
        nameEn: 'Dividing by a Negative Number',
        formula: '$-2x > 6 \\Rightarrow x < -3$',
        note: 'При умножении или делении обеих частей неравенства на отрицательное число знак разворачивается!',
        noteEn: 'Flip the inequality sign when multiplying or dividing both sides by a negative number!'
      },
      {
        name: 'Метод интервалов',
        nameEn: 'Sign Chart / Intervals',
        formula: '$(x - x_1)(x - x_2) > 0$',
        note: 'Отмечаем корни на числовой прямой и чередуем знаки интервалов справа налево.',
        noteEn: 'Plot roots on a number line and check signs across each interval.'
      },
      {
        name: 'Системы неравенств',
        nameEn: 'Systems of Inequalities',
        formula: '$\\begin{cases} x > a \\\\ x > b \\end{cases}$',
        note: 'Решение системы — пересечение промежутков (где выполнены оба условия сразу).',
        noteEn: 'The solution is the intersection where all conditions hold at once.'
      },
      {
        name: 'Метод сложения в системах',
        nameEn: 'Elimination Method',
        formula: '$\\begin{cases} x + y = S \\\\ x - y = D \\end{cases} \\Rightarrow 2x = S + D$',
        note: 'Складываем или вычитаем уравнения, чтобы избавиться от одной переменной.',
        noteEn: 'Add or subtract equations to eliminate one variable.'
      }
    ]
  },
  {
    id: 'functions_graphs',
    title: 'Функции и графики (Парабола, гипербола)',
    titleEn: 'Functions & Graphs (Parabola, Hyperbola)',
    badge: '8–9 класс',
    badgeEn: 'Grades 8–9',
    items: [
      {
        name: 'Уравнение параболы и вершина',
        nameEn: 'Parabola & Vertex $x$-Coordinate',
        formula: '$y = ax^2 + bx + c, \\quad x_0 = -\\frac{b}{2a}$',
        note: 'Если $a > 0$ — ветви вверх; если $a < 0$ — ветви вниз.',
        noteEn: 'If $a > 0$, it opens up; if $a < 0$, it opens down.'
      },
      {
        name: 'Пересечение с осью $Oy$',
        nameEn: '$y$-Intercept',
        formula: '$(0; c)$',
        note: 'Свободный член $c$ показывает высоту пересечения с осью $Oy$.',
        noteEn: 'The constant term $c$ gives the intersection with the $y$-axis.'
      },
      {
        name: 'Гипербола и обратная пропорциональность',
        nameEn: 'Hyperbola & Inverse Variation',
        formula: '$y = \\frac{k}{x} \\quad (x \\neq 0)$',
        note: 'При $k > 0$ ветви в I и III четвертях; при $k < 0$ — во II и IV. Значение $x = 0$ исключено.',
        noteEn: 'For $k > 0$, branches lie in Quadrants I & III; for $k < 0$, in II & IV. $x = 0$ is excluded.'
      }
    ]
  },
  {
    id: 'progressions',
    title: 'Арифметическая и геометрическая прогрессии',
    titleEn: 'Arithmetic & Geometric Progressions',
    badge: '9 класс',
    badgeEn: 'Grade 9',
    items: [
      {
        name: 'n-й член арифм. прогрессии',
        nameEn: '$n$-th Term of Arithmetic Progression',
        formula: '$a_n = a_1 + d(n - 1)$',
        note: '$d = a_{n+1} - a_n$ — разность прогрессии.',
        noteEn: '$d = a_{n+1} - a_n$ is the common difference.'
      },
      {
        name: 'Сумма $n$ членов арифм. прогрессии',
        nameEn: 'Sum of First $n$ Arithmetic Terms',
        formula: '$S_n = \\frac{a_1 + a_n}{2} \\cdot n$',
        note: 'Удобно, когда известны первый и последний складываемые члены.',
        noteEn: 'Useful when you know the first and $n$-th terms.'
      },
      {
        name: 'n-й член геом. прогрессии',
        nameEn: '$n$-th Term of Geometric Progression',
        formula: '$b_n = b_1 \\cdot q^{n-1}$',
        note: '$q = \\frac{b_{n+1}}{b_n}$ — знаменатель прогрессии.',
        noteEn: '$q = \\frac{b_{n+1}}{b_n}$ is the common ratio.'
      },
      {
        name: 'Сумма $n$ членов геом. прогрессии',
        nameEn: 'Sum of First $n$ Geometric Terms',
        formula: '$S_n = \\frac{b_1(q^n - 1)}{q - 1} \\quad (q \\neq 1)$',
        note: 'Используй, когда нужно сложить несколько первых членов.',
        noteEn: 'Use this formula to sum the first $n$ terms.'
      }
    ]
  }
];

function getFormulaSectionTitle(sec, lang) {
  return lang === 'en' && sec.titleEn ? sec.titleEn : sec.title;
}

function getFormulaSectionBadge(sec, lang) {
  return lang === 'en' && sec.badgeEn ? sec.badgeEn : sec.badge;
}

function getFormulaItemName(item, lang) {
  return lang === 'en' && item.nameEn ? item.nameEn : item.name;
}

function getFormulaItemNote(item, lang) {
  return lang === 'en' && item.noteEn ? item.noteEn : item.note;
}

// ============================================================================
// 4. ГЕНЕРАТОР ЗАДАЧ (RU / EN) И УЧЕБНАЯ ПРОГРАММА (8–9 КЛАСС, 12 ЗАДАЧ/ТЕМА)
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

function buildOptions(correct, distractors, lang = 'ru') {
  const noRootsLabel = lang === 'en' ? 'no real roots' : 'корней нет';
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
  return (lang = 'ru', variantIndex = null) => {
    const idx =
      typeof variantIndex === 'number' && variantIndex >= 0
        ? variantIndex % variants.length
        : randInt(0, variants.length - 1);
    return variants[idx](lang);
  };
}

const TASK_GENERATORS = {
  m1_s1: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
      const a = randInt(2, 8);
      const b = randInt(2, 6);
      const correct = `$\\frac{x - ${a}}{${b}}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$\\frac{x + ${a}}{${b}}$`, `$\\frac{x - ${a}}{x + ${a}}$`, `$${b}(x - ${a})$`],
        lang
      );
      return {
        patternId: 'm1_s1',
        variantTag: 'diff-sq-num',
        prompt: isEn
          ? `Simplify the rational fraction: $$\\frac{x^2 - ${a * a}}{${b}x + ${b * a}}$$`
          : `Сократите рациональную дробь: $$\\frac{x^2 - ${a * a}}{${b}x + ${b * a}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Factor numerator: $x^2 - ${a * a} = (x - ${a})(x + ${a})$.`,
              `Factor denominator: $${b}x + ${b * a} = ${b}(x + ${a})$.`,
              `Cancel $(x + ${a})$.`
            ]
          : [
              `Разложи числитель по разности квадратов: $x^2 - ${a * a} = (x - ${a})(x + ${a})$.`,
              `В знаменателе вынеси $${b}$ за скобку: $${b}(x + ${a})$.`,
              `Сократи общую скобку $(x + ${a})$.`
            ],
        explanation: `$\\frac{(x - ${a})(x + ${a})}{${b}(x + ${a})} = \\frac{x - ${a}}{${b}}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const a = randInt(2, 7);
      const correct = `$\\frac{x - ${a}}{x + ${a}}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$\\frac{x + ${a}}{x - ${a}}$`, `$\\frac{1}{x + ${a}}$`, `$\\frac{x - ${a}}{1}$`],
        lang
      );
      return {
        patternId: 'm1_s1',
        variantTag: 'sq-diff-over-diff-sq',
        prompt: isEn
          ? `Reduce the fraction: $$\\frac{x^2 - ${2 * a}x + ${a * a}}{x^2 - ${a * a}}$$`
          : `Сократите дробь: $$\\frac{x^2 - ${2 * a}x + ${a * a}}{x^2 - ${a * a}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Numerator is $(x - ${a})^2$.`,
              `Denominator is $(x - ${a})(x + ${a})$.`,
              `Cancel one $(x - ${a})$ factor.`
            ]
          : [
              `Числитель сворачивается в квадрат разности: $(x - ${a})^2$.`,
              `Знаменатель раскладывается на $(x - ${a})(x + ${a})$.`,
              `Сократи одну скобку $(x - ${a})$.`
            ],
        explanation: `$\\frac{(x - ${a})^2}{(x - ${a})(x + ${a})} = \\frac{x - ${a}}{x + ${a}}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const a = randInt(2, 6);
      const b = randInt(2, 5);
      const correct = `$\\frac{x + ${a}}{${b}}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$\\frac{x - ${a}}{${b}}$`, `$\\frac{1}{${b}(x - ${a})}$`, `$${b}(x + ${a})$`],
        lang
      );
      return {
        patternId: 'm1_s1',
        variantTag: 'sq-sum-over-factor',
        prompt: isEn
          ? `Simplify: $$\\frac{x^2 + ${2 * a}x + ${a * a}}{${b}x + ${b * a}}$$`
          : `Упростите и сократите дробь: $$\\frac{x^2 + ${2 * a}x + ${a * a}}{${b}x + ${b * a}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Numerator equals $(x + ${a})^2$.`,
              `Denominator factors as $${b}(x + ${a})$.`,
              `Cancel $(x + ${a})$ once.`
            ]
          : [
              `Числитель — квадрат суммы $(x + ${a})^2$.`,
              `В знаменателе общий множитель $${b}$: $${b}(x + ${a})$.`,
              `Сократи одну скобку $(x + ${a})$.`
            ],
        explanation: `$\\frac{(x + ${a})^2}{${b}(x + ${a})} = \\frac{x + ${a}}{${b}}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const k = randInt(2, 5);
      const a = randInt(2, 7);
      const correct = `$\\frac{${k}}{x + ${a}}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$\\frac{${k}}{x - ${a}}$`, `$\\frac{x - ${a}}{${k}}$`, `$\\frac{1}{${k}(x + ${a})}$`],
        lang
      );
      return {
        patternId: 'm1_s1',
        variantTag: 'common-factor-diff-sq',
        prompt: isEn
          ? `Simplify the rational fraction: $$\\frac{${k}x - ${k * a}}{x^2 - ${a * a}}$$`
          : `Сократите дробь: $$\\frac{${k}x - ${k * a}}{x^2 - ${a * a}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Factor out $${k}$ in the numerator: $${k}(x - ${a})$.`,
              `Factor denominator as $(x - ${a})(x + ${a})$.`,
              `Cancel $(x - ${a})$.`
            ]
          : [
              `В числителе вынеси $${k}$ за скобку: $${k}(x - ${a})$.`,
              `Знаменатель разложи по разности квадратов: $(x - ${a})(x + ${a})$.`,
              `Сократи скобку $(x - ${a})$.`
            ],
        explanation: `$\\frac{${k}(x - ${a})}{(x - ${a})(x + ${a})} = \\frac{${k}}{x + ${a}}$.`
      };
    }
  ]),

  m1_s2: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
      const n1 = randInt(4, 8);
      const n2 = randInt(3, 7);
      const n3 = randInt(2, n1 + n2 - 1);
      const ansPow = n1 + n2 - n3;
      const correct = `$a^{${ansPow}}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$a^{${n1 * n2 - n3}}$`, `$a^{${n1 + n2 + n3}}$`, `$a^{${ansPow + 2}}$`],
        lang
      );
      return {
        patternId: 'm1_s2',
        variantTag: 'prod-over-pow',
        prompt: isEn
          ? `Simplify: $$\\frac{a^{${n1}} \\cdot a^{${n2}}}{a^{${n3}}}$$`
          : `Упростите выражение: $$\\frac{a^{${n1}} \\cdot a^{${n2}}}{a^{${n3}}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Multiply in numerator: add exponents $${n1} + ${n2} = ${n1 + n2}$.`,
              `Divide by $a^{${n3}}$: subtract exponents.`,
              `Final power is $${ansPow}$.`
            ]
          : [
              `В числителе при умножении показатели складываются: $${n1} + ${n2} = ${n1 + n2}$.`,
              `При делении на $a^{${n3}}$ показатели вычитаются.`,
              `Итоговый показатель равен $${ansPow}$.`
            ],
        explanation: `$\\frac{a^{${n1 + n2}}}{a^{${n3}}} = a^{${n1 + n2} - ${n3}} = a^{${ansPow}}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const inner = randInt(2, 4);
      const outer = randInt(2, 4);
      const divPow = randInt(1, inner * outer - 1);
      const ansPow = inner * outer - divPow;
      const correct = `$x^{${ansPow}}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$x^{${inner + outer - divPow}}$`, `$x^{${inner * outer + divPow}}$`, `$x^{${ansPow + 1}}$`],
        lang
      );
      return {
        patternId: 'm1_s2',
        variantTag: 'pow-of-pow-div',
        prompt: isEn
          ? `Simplify the power expression: $$\\frac{(x^{${inner}})^{${outer}}}{x^{${divPow}}}$$`
          : `Упростите выражение: $$\\frac{(x^{${inner}})^{${outer}}}{x^{${divPow}}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Power of a power: $(x^{${inner}})^{${outer}} = x^{${inner * outer}}$.`,
              `Subtract the bottom exponent $${divPow}$.`,
              `Resulting exponent is $${ansPow}$.`
            ]
          : [
              `При возведении степени в степень показатели умножаются: $(x^{${inner}})^{${outer}} = x^{${inner * outer}}$.`,
              `Вычти показатель знаменателя $${divPow}$.`,
              `Получаем степень $${ansPow}$.`
            ],
        explanation: `$\\frac{x^{${inner * outer}}}{x^{${divPow}}} = x^{${inner * outer} - ${divPow}} = x^{${ansPow}}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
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
      const { options, correctIndex } = buildOptions(
        correct,
        [`$b^{${ansPow + 2}}$`, `$b^{${topPow + botPow}}$`, `$b^{${Math.max(1, p1 + p2 - p3 - p4)}}$`],
        lang
      );
      return {
        patternId: 'm1_s2',
        variantTag: 'two-nested-pows',
        prompt: isEn
          ? `Simplify: $$\\frac{(b^{${p1}})^{${p2}}}{(b^{${p3}})^{${p4}}}$$`
          : `Вычислите/упростите: $$\\frac{(b^{${p1}})^{${p2}}}{(b^{${p3}})^{${p4}}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Top exponent: $${p1} \\cdot ${p2} = ${topPow}$.`,
              `Bottom exponent: $${p3} \\cdot ${p4} = ${botPow}$.`,
              `Subtract: $${topPow} - ${botPow} = ${ansPow}$.`
            ]
          : [
              `Показатель числителя: $${p1} \\cdot ${p2} = ${topPow}$.`,
              `Показатель знаменателя: $${p3} \\cdot ${p4} = ${botPow}$.`,
              `Вычти показатели: $${topPow} - ${botPow} = ${ansPow}$.`
            ],
        explanation: `$\\frac{b^{${topPow}}}{b^{${botPow}}} = b^{${topPow} - ${botPow}} = b^{${ansPow}}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const k = randInt(2, 4);
      const p1 = randInt(3, 6);
      const p2 = randInt(2, 5);
      const p3 = randInt(1, p1 + p2 - 1);
      const ansPow = p1 + p2 - p3;
      const kSquared = k * k;
      const correct = `$${kSquared}y^{${ansPow}}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${k}y^{${ansPow}}$`, `$${kSquared}y^{${p1 + p2 + p3}}$`, `$${kSquared * 2}y^{${ansPow}}$`],
        lang
      );
      return {
        patternId: 'm1_s2',
        variantTag: 'coeff-with-powers',
        prompt: isEn
          ? `Simplify the expression: $$\\frac{(${k}y^{${p1}}) \\cdot (${k}y^{${p2}})}{y^{${p3}}}$$`
          : `Упростите выражение: $$\\frac{(${k}y^{${p1}}) \\cdot (${k}y^{${p2}})}{y^{${p3}}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Multiply numbers first: $${k} \\cdot ${k} = ${kSquared}$.`,
              `Add powers of $y$ in numerator: $${p1} + ${p2}$.`,
              `Subtract $${p3}$ for division.`
            ]
          : [
              `Сначала перемножь числовые коэффициенты: $${k} \\cdot ${k} = ${kSquared}$.`,
              `Сложи степени $y$ в числителе: $${p1} + ${p2}$.`,
              `При делении на $y^{${p3}}$ вычти $${p3}$ из показателя.`
            ],
        explanation: `$\\frac{${kSquared}y^{${p1 + p2}}}{y^{${p3}}} = ${kSquared}y^{${ansPow}}$.`
      };
    }
  ]),

  m1_s3: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
      const base = pick([2, 3, 5]);
      const negPow = randInt(2, 4);
      const denom = Math.pow(base, negPow);
      const correct = `$\\frac{1}{${denom}}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$-${denom}$`, `$-\\frac{1}{${denom}}$`, `$${denom}$`],
        lang
      );
      return {
        patternId: 'm1_s3',
        variantTag: 'single-neg-pow',
        prompt: isEn ? `Evaluate: $$${base}^{-${negPow}}$$` : `Вычислите: $$${base}^{-${negPow}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Use $a^{-n} = \\frac{1}{a^n}$.`,
              `Compute $${base}^{${negPow}} = ${denom}$.`,
              `Write as a unit fraction.`
            ]
          : [
              `Примени правило $a^{-n} = \\frac{1}{a^n}$.`,
              `Вычисли $${base}^{${negPow}} = ${denom}$.`,
              `Запиши дробь с числителем $1$.`
            ],
        explanation: `$${base}^{-${negPow}} = \\frac{1}{${base}^{${negPow}}} = \\frac{1}{${denom}}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const base = pick([2, 3, 5]);
      const p1 = -randInt(2, 3);
      const p2 = Math.abs(p1) + randInt(1, 2);
      const ans = Math.pow(base, p1 + p2);
      const correct = `$${ans}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$\\frac{1}{${ans}}$`, `$-${ans}$`, `$${Math.pow(base, p2)}$`],
        lang
      );
      return {
        patternId: 'm1_s3',
        variantTag: 'mul-neg-and-pos',
        prompt: isEn
          ? `Find the value: $$${base}^{${p1}} \\cdot ${base}^{${p2}}$$`
          : `Найдите значение выражения: $$${base}^{${p1}} \\cdot ${base}^{${p2}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Same base $${base}$: add exponents $${p1} + ${p2}$.`,
              `Sum of exponents is ${p1 + p2}.`,
              `Evaluate $${base}^{${p1 + p2}}$.`
            ]
          : [
              `Основание одинаковое ($${base}$), сложи показатели: $${p1} + ${p2}$.`,
              `Сумма показателей равна ${p1 + p2}.`,
              `Возведи $${base}$ в полученную степень.`
            ],
        explanation: `$${base}^{${p1}} \\cdot ${base}^{${p2}} = ${base}^{${p1 + p2}} = ${ans}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const base = pick([2, 3]);
      const topP = -randInt(1, 2);
      const botP = -randInt(3, 4);
      const ansPow = topP - botP;
      const ans = Math.pow(base, ansPow);
      const correct = `$${ans}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$\\frac{1}{${ans}}$`, `$-${ans}$`, `$${Math.pow(base, Math.abs(topP + botP))}$`],
        lang
      );
      return {
        patternId: 'm1_s3',
        variantTag: 'div-two-neg-pows',
        prompt: isEn
          ? `Evaluate the quotient: $$\\frac{${base}^{${topP}}}{${base}^{${botP}}}$$`
          : `Вычислите частное степеней: $$\\frac{${base}^{${topP}}}{${base}^{${botP}}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Subtract exponents: $(${topP}) - (${botP})$.`,
              `Minus a negative adds: $${topP} + ${Math.abs(botP)} = ${ansPow}$.`,
              `Compute $${base}^{${ansPow}}$.`
            ]
          : [
              `При делении вычти из верхнего показателя нижний: $(${topP}) - (${botP})$.`,
              `Вычитание отрицательного числа даёт плюс: $${topP} + ${Math.abs(botP)} = ${ansPow}$.`,
              `Вычисли $${base}^{${ansPow}}$.`
            ],
        explanation: `$\\frac{${base}^{${topP}}}{${base}^{${botP}}} = ${base}^{${topP} - (${botP})} = ${base}^{${ansPow}} = ${ans}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const base = pick([2, 3, 5]);
      const p1 = -2;
      const p2 = -1;
      const p3 = -4;
      const ansPow = p1 + p2 - p3;
      const ans = Math.pow(base, ansPow);
      const correct = `$${ans}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$\\frac{1}{${ans}}$`, `$-${ans}$`, `$${base}$`],
        lang
      );
      return {
        patternId: 'm1_s3',
        variantTag: 'compound-neg-exp',
        prompt: isEn
          ? `Simplify and evaluate: $$\\frac{${base}^{-2} \\cdot ${base}^{-1}}{${base}^{-4}}$$`
          : `Упростите и вычислите: $$\\frac{${base}^{-2} \\cdot ${base}^{-1}}{${base}^{-4}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Numerator exponent: $-2 + (-1) = -3$.`,
              `Subtract bottom exponent $-4$: $-3 - (-4) = 1$.`,
              `Evaluate $${base}^{1}$.`
            ]
          : [
              `В числителе сложи показатели: $-2 + (-1) = -3$.`,
              `При делении на $${base}^{-4}$ вычти $-4$: $-3 - (-4) = 1$.`,
              `Вычисли $${base}^{1}$.`
            ],
        explanation: `$\\frac{${base}^{-3}}{${base}^{-4}} = ${base}^{-3 - (-4)} = ${base}^{1} = ${ans}$.`
      };
    }
  ]),

  m1_s4: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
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
      const { options, correctIndex } = buildOptions(
        correct,
        [`$\\frac{${a + c}x}{${b + d}}$`, `$\\frac{${Math.abs(a * d - b * c)}x}{${denVal}}$`, `$\\frac{${numCoeff}x}{${b + d}}$`],
        lang
      );
      return {
        patternId: 'm1_s4',
        variantTag: 'add-diff-den',
        prompt: isEn
          ? `Add the fractions: $$\\frac{${a}x}{${b}} + \\frac{${c}x}{${d}}$$`
          : `Сложите дроби: $$\\frac{${a}x}{${b}} + \\frac{${c}x}{${d}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Common denominator is $${denVal}$.`,
              `Add numerators: $${a * d}x + ${b * c}x = ${numCoeff}x$.`,
              `Reduce if possible.`
            ]
          : [
              `Приведи дроби к общему знаменателю $${denVal}$.`,
              `Сложи числители: $${a * d}x + ${b * c}x = ${numCoeff}x$.`,
              `При необходимости сократи дробь.`
            ],
        explanation: `$\\frac{${a * d}x + ${b * c}x}{${denVal}} = \\frac{${numCoeff}x}{${denVal}} = ${correct.replace(/\$/g, '')}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const k = randInt(3, 8);
      const m = randInt(1, k - 1);
      const ans = k - m;
      const correct = `$\\frac{${ans}}{x}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$\\frac{${k + m}}{x}$`, `$\\frac{${ans}}{2x}$`, `$\\frac{${k * m}}{x}$`],
        lang
      );
      return {
        patternId: 'm1_s4',
        variantTag: 'sub-same-den',
        prompt: isEn
          ? `Subtract the fractions ($x \\neq 0$): $$\\frac{${k}}{x} - \\frac{${m}}{x}$$`
          : `Выполните вычитание дробей ($x \\neq 0$): $$\\frac{${k}}{x} - \\frac{${m}}{x}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Denominators are already equal to $x$.`,
              `Subtract numerators: $${k} - ${m}$.`,
              `Put over $x$.`
            ]
          : [
              `Знаменатели одинаковые ($x$).`,
              `Вычти числители: $${k} - ${m}$.`,
              `Оставь знаменатель $x$.`
            ],
        explanation: `$\\frac{${k} - ${m}}{x} = \\frac{${ans}}{x}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const a = randInt(4, 9);
      const ans = a - 1;
      const correct = `$\\frac{${ans}}{x - ${a}}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$\\frac{${a + 1}}{x - ${a}}$`, `$\\frac{${a}}{x - ${a}}$`, `$1$`],
        lang
      );
      return {
        patternId: 'm1_s4',
        variantTag: 'poly-num-sub',
        prompt: isEn
          ? `Simplify ($x \\neq ${a}$): $$\\frac{${a}}{x - ${a}} - \\frac{1}{x - ${a}}$$`
          : `Упростите разность дробей ($x \\neq ${a}$): $$\\frac{${a}}{x - ${a}} - \\frac{1}{x - ${a}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Same denominator $(x - ${a})$.`,
              `Subtract numerators: $${a} - 1 = ${ans}$.`,
              `Keep the common denominator $(x - ${a})$.`
            ]
          : [
              `Знаменатели одинаковые: $(x - ${a})$.`,
              `Вычти числители: $${a} - 1 = ${ans}$.`,
              `Оставь общий знаменатель $(x - ${a})$.`
            ],
        explanation: `$\\frac{${a}}{x - ${a}} - \\frac{1}{x - ${a}} = \\frac{${a} - 1}{x - ${a}} = \\frac{${ans}}{x - ${a}}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const a = randInt(2, 6);
      const correct = `$1$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$0$`, `$\\frac{2x}{x - ${a}}$`, `$\\frac{x + ${a}}{x - ${a}}$`],
        lang
      );
      return {
        patternId: 'm1_s4',
        variantTag: 'cancel-to-one',
        prompt: isEn
          ? `Simplify ($x \\neq ${a}$): $$\\frac{x}{x - ${a}} - \\frac{${a}}{x - ${a}}$$`
          : `Упростите выражение ($x \\neq ${a}$): $$\\frac{x}{x - ${a}} - \\frac{${a}}{x - ${a}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Combine over $(x - ${a})$: $(x - ${a})/(x - ${a})$.`,
              `Numerator and denominator are identical (and non-zero).`,
              `Any non-zero expression divided by itself is $1$.`
            ]
          : [
              `Объедини дроби под общим знаменателем: $\\frac{x - ${a}}{x - ${a}}$.`,
              `Числитель и знаменатель совпадают (и не равны $0$ по условию).`,
              `Одинаковые ненулевые выражения при делении дают $1$.`
            ],
        explanation: `$\\frac{x - ${a}}{x - ${a}} = 1$.`
      };
    }
  ]),

  m1_s5: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
      const r = randInt(2, 9);
      const correct = isEn ? `$${r}$ and $-${r}$` : `$${r}$ и $-${r}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${r}$`, isEn ? 'no real roots' : 'корней нет', `$0$ and $${r}$`],
        lang
      );
      return {
        patternId: 'm1_s5',
        variantTag: 'abs-simple',
        prompt: isEn ? `Solve: $$|x| = ${r}$$` : `Решите уравнение: $$|x| = ${r}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Distance from $0$ is $${r}$.`, `Both $${r}$ and $-${r}$ satisfy it.`, `Write both roots.`]
          : [`Модуль равен расстоянию от $0$ до числа.`, `На расстоянии $${r}$ лежат два числа: $${r}$ и $-${r}$.`, `Запиши оба корня.`],
        explanation: `$|x| = ${r} \\Rightarrow x_1 = ${r},\\; x_2 = -${r}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const neg = randInt(2, 9);
      const correct = isEn ? 'no real roots' : 'корней нет';
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${neg}$ and $-${neg}$`, `$${neg}$`, `$-${neg}$`],
        lang
      );
      return {
        patternId: 'm1_s5',
        variantTag: 'abs-negative-rhs',
        prompt: isEn ? `Solve: $$|x| = -${neg}$$` : `Решите уравнение: $$|x| = -${neg}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Absolute value is never negative.`, `Right side is $-${neg} < 0$.`, `No real solutions exist.`]
          : [`Модуль числа не может быть отрицательным.`, `Справа стоит отрицательное число $-${neg}$.`, `Решений нет.`],
        explanation: `Так как $|x| \\ge 0$ для любого $x$, уравнение $|x| = -${neg}$ корней не имеет.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const shift = randInt(1, 6);
      const dist = randInt(2, 7);
      const r1 = shift + dist;
      const r2 = shift - dist;
      const correct = isEn ? `$${r1}$ and $${r2}$` : `$${r1}$ и $${r2}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${r1}$ and $${-r2}$`, `$${dist}$ and $-${dist}$`, `$${shift}$`],
        lang
      );
      return {
        patternId: 'm1_s5',
        variantTag: 'abs-shifted',
        prompt: isEn
          ? `Solve the equation: $$|x - ${shift}| = ${dist}$$`
          : `Решите уравнение: $$|x - ${shift}| = ${dist}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Split into two cases: $x - ${shift} = ${dist}$ or $x - ${shift} = -${dist}$.`, `First case gives $x = ${r1}$.`, `Second case gives $x = ${r2}$.`]
          : [`Разбей на два случая: $x - ${shift} = ${dist}$ или $x - ${shift} = -${dist}$.`, `Из первого получаем $x = ${r1}$.`, `Из второго получаем $x = ${r2}$.`],
        explanation: `$x - ${shift} = ${dist} \\Rightarrow x = ${r1}$; $x - ${shift} = -${dist} \\Rightarrow x = ${r2}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const k = randInt(2, 4);
      const val = randInt(2, 6);
      const rhs = k * val;
      const correct = isEn ? `$${val}$ and $-${val}$` : `$${val}$ и $-${val}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${rhs}$ and $-${rhs}$`, `$${val}$`, `$-${val}$`],
        lang
      );
      return {
        patternId: 'm1_s5',
        variantTag: 'abs-scaled',
        prompt: isEn
          ? `Solve: $$${k}|x| = ${rhs}$$`
          : `Решите уравнение: $$${k}|x| = ${rhs}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Divide both sides by $${k}$.`, `You get $|x| = ${val}$.`, `Find both values of $x$.`]
          : [`Раздели обе части уравнения на $${k}$.`, `Получишь $|x| = ${val}$.`, `Запиши оба корня.`],
        explanation: `$${k}|x| = ${rhs} \\Rightarrow |x| = ${val} \\Rightarrow x = \\pm ${val}$.`
      };
    }
  ]),

  m2_s1: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
      const a = pick([2, 3, 5]);
      const b = pick([2, 3, 5].filter((v) => v !== a));
      const k = randInt(2, 4);
      const ans = k * a * b;
      const correct = `$${ans}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${ans * 2}$`, `$${k * (a + b)}$`, `$${Math.max(1, Math.round(ans / 2))}$`],
        lang
      );
      return {
        patternId: 'm2_s1',
        variantTag: 'prod-of-roots',
        prompt: isEn
          ? `Evaluate: $$\\sqrt{${k * k}} \\cdot \\sqrt{${a * a}} \\cdot \\sqrt{${b * b}}$$`
          : `Вычислите: $$\\sqrt{${k * k}} \\cdot \\sqrt{${a * a}} \\cdot \\sqrt{${b * b}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Roots are $${k}$, $${a}$, and $${b}$.`, `Multiply: $${k} \\cdot ${a} \\cdot ${b}$.`, `Check arithmetic.`]
          : [`Корни равны $${k}$, $${a}$ и $${b}$.`, `Перемножь их: $${k} \\cdot ${a} \\cdot ${b}$.`, `Проверь вычисление.`],
        explanation: `$${k} \\cdot ${a} \\cdot ${b} = ${ans}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const base = pick([3, 4, 6, 8, 9]);
      const correct = `$${base}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$-${base}$`, `$${base * base}$`, `$\\sqrt{${base}}$`],
        lang
      );
      return {
        patternId: 'm2_s1',
        variantTag: 'sqrt-neg-sq',
        prompt: isEn ? `Evaluate: $$\\sqrt{(-${base})^2}$$` : `Вычислите: $$\\sqrt{(-${base})^2}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`$\\sqrt{a^2} = |a|$.`, `Here $a = -${base}$.`, `Result is non-negative.`]
          : [`По свойству корня $\\sqrt{a^2} = |a|$.`, `Здесь $a = -${base}$.`, `Значение корня всегда неотрицательно.`],
        explanation: `$\\sqrt{(-${base})^2} = |- ${base}| = ${base}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const a = pick([2, 3, 5, 7]);
      const b = pick([2, 3, 5, 7].filter((v) => v !== a));
      const correct = `$${a * b}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$\\sqrt{${a + b}}$`, `$${a + b}$`, `$${a * a * b}$`],
        lang
      );
      return {
        patternId: 'm2_s1',
        variantTag: 'sqrt-same-mul',
        prompt: isEn
          ? `Find the value: $$\\sqrt{${a}} \\cdot \\sqrt{${a}} \\cdot \\sqrt{${b * b}}$$`
          : `Найдите значение произведения: $$\\sqrt{${a}} \\cdot \\sqrt{${a}} \\cdot \\sqrt{${b * b}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`$\\sqrt{${a}} \\cdot \\sqrt{${a}} = ${a}$.`, `$\\sqrt{${b * b}} = ${b}$.`, `Multiply $${a} \\cdot ${b}$.`]
          : [`Произведение одинаковых корней $\\sqrt{${a}} \\cdot \\sqrt{${a}} = ${a}$.`, `$\\sqrt{${b * b}} = ${b}$.`, `Умножь $${a}$ на $${b}$.`],
        explanation: `$\\sqrt{${a}} \\cdot \\sqrt{${a}} \\cdot \\sqrt{${b * b}} = ${a} \\cdot ${b} = ${a * b}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const x = pick([2, 3, 5]);
      const y = pick([2, 3, 5]);
      const ans = x + y;
      const correct = `$${ans}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$\\sqrt{${x * x + y * y}}$`, `$${x * y}$`, `$${Math.abs(x - y) + 1}$`],
        lang
      );
      return {
        patternId: 'm2_s1',
        variantTag: 'sum-of-sq-roots',
        prompt: isEn
          ? `Evaluate: $$\\sqrt{${x * x}} + \\sqrt{(-${y})^2}$$`
          : `Вычислите: $$\\sqrt{${x * x}} + \\sqrt{(-${y})^2}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`First term is $${x}$.`, `Second term is |- ${y}| = ${y}$.`, `Add $${x} + ${y}$.`]
          : [`Первый корень равен $${x}$.`, `Второй равен $|- ${y}| = ${y}$.`, `Сложи $${x} + ${y}$.`],
        explanation: `$\\sqrt{${x * x}} + \\sqrt{(-${y})^2} = ${x} + ${y} = ${ans}$.`
      };
    }
  ]),

  m2_s2: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
      const inside = pick([2, 3, 5, 6, 7]);
      const outer = randInt(2, 6);
      const total = outer * outer * inside;
      const correct = `$${outer}\\sqrt{${inside}}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${outer * inside}\\sqrt{${inside}}$`, `$${inside}\\sqrt{${outer}}$`, `$${outer * outer}\\sqrt{${inside}}$`],
        lang
      );
      return {
        patternId: 'm2_s2',
        variantTag: 'extract-square',
        prompt: isEn ? `Simplify: $$\\sqrt{${total}}$$` : `Вынесите множитель из-под корня: $$\\sqrt{${total}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Split $${total} = ${outer * outer} \\cdot ${inside}$.`, `Take root of $${outer * outer}$.`, `Keep ${inside} inside.`]
          : [`Разложи $${total} = ${outer * outer} \\cdot ${inside}$.`, `Извлеки корень из $${outer * outer}$.`, `Под корнем оставь ${inside}.`],
        explanation: `$\\sqrt{${outer * outer} \\cdot ${inside}} = ${outer}\\sqrt{${inside}}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const inside = pick([2, 3, 5]);
      const k = randInt(2, 4);
      const outer = randInt(2, 4);
      const total = outer * outer * inside;
      const coeff = k * outer;
      const correct = `$${coeff}\\sqrt{${inside}}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${k + outer}\\sqrt{${inside}}$`, `$${k * total}\\sqrt{${inside}}$`, `$${coeff}\\sqrt{${total}}$`],
        lang
      );
      return {
        patternId: 'm2_s2',
        variantTag: 'coeff-times-root',
        prompt: isEn
          ? `Simplify: $$${k}\\sqrt{${total}}$$`
          : `Упростите выражение: $$${k}\\sqrt{${total}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`$\\sqrt{${total}} = ${outer}\\sqrt{${inside}}$.`, `Multiply $${k} \\cdot ${outer}$.`, `Write as ${coeff}\\sqrt{${inside}}.`]
          : [`Сначала упрости корень: $\\sqrt{${total}} = ${outer}\\sqrt{${inside}}$.`, `Перемножь числа перед корнем: $${k} \\cdot ${outer}$.`, `Запиши ответ.`],
        explanation: `$${k}\\sqrt{${outer * outer} \\cdot ${inside}} = ${k} \\cdot ${outer}\\sqrt{${inside}} = ${coeff}\\sqrt{${inside}}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const inside = pick([2, 3, 5]);
      const outer = randInt(2, 5);
      const total = outer * outer * inside;
      const correct = `$${outer * inside}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${outer}\\sqrt{${inside}}$`, `$${total}$`, `$${outer * inside * inside}$`],
        lang
      );
      return {
        patternId: 'm2_s2',
        variantTag: 'root-times-same-inside',
        prompt: isEn
          ? `Simplify the product: $$\\sqrt{${total}} \\cdot \\sqrt{${inside}}$$`
          : `Упростите произведение: $$\\sqrt{${total}} \\cdot \\sqrt{${inside}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`$\\sqrt{${total}} = ${outer}\\sqrt{${inside}}$.`, `Then ${outer}\\sqrt{${inside}} \\cdot \\sqrt{${inside}}$.`, `$\\sqrt{${inside}}^2 = ${inside}$.`]
          : [`Вынеси множитель: $\\sqrt{${total}} = ${outer}\\sqrt{${inside}}$.`, `Умножь на $\\sqrt{${inside}}$.`, `$\\sqrt{${inside}} \\cdot \\sqrt{${inside}} = ${inside}$, затем умножь на $${outer}$.`],
        explanation: `${outer}\\sqrt{${inside}} \\cdot \\sqrt{${inside}} = ${outer} \\cdot ${inside} = ${outer * inside}$.`
      };
    }
  ]),

  m2_s3: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
      const inside = pick([2, 3, 5]);
      const m1 = randInt(2, 5);
      const m2 = randInt(2, 5);
      const m3 = randInt(1, m1 + m2 - 1);
      const coeff = m1 + m2 - m3;
      const correct = `$${coeff}\\sqrt{${inside}}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${coeff}\\sqrt{${inside * 2}}$`, `$${m1 + m2 + m3}\\sqrt{${inside}}$`, `$${coeff + 1}\\sqrt{${inside}}$`],
        lang
      );
      return {
        patternId: 'm2_s3',
        variantTag: 'add-sub-like',
        prompt: isEn
          ? `Simplify: $$${m1}\\sqrt{${inside}} + ${m2}\\sqrt{${inside}} - ${m3}\\sqrt{${inside}}$$`
          : `Упростите выражение: $$${m1}\\sqrt{${inside}} + ${m2}\\sqrt{${inside}} - ${m3}\\sqrt{${inside}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Combine coefficients: $${m1} + ${m2} - ${m3}$.`, `Coefficient is ${coeff}.`, `Keep $\\sqrt{${inside}}$.`]
          : [`Сложи и вычти коэффициенты перед корнем: $${m1} + ${m2} - ${m3}$.`, `Получаем ${coeff}.`, `Корень $\\sqrt{${inside}}$ остаётся без изменений.`],
        explanation: `$(${m1} + ${m2} - ${m3})\\sqrt{${inside}} = ${coeff}\\sqrt{${inside}}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const inside = pick([2, 3, 5]);
      const k1 = randInt(2, 4);
      const k2 = randInt(2, 4);
      const bigRoot = k1 * k1 * inside;
      const ansCoeff = k1 + k2;
      const correct = `$${ansCoeff}\\sqrt{${inside}}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${k1 + k2}\\sqrt{${bigRoot}}$`, `$${bigRoot + k2}\\sqrt{${inside}}$`, `$${Math.abs(k1 - k2) + 1}\\sqrt{${inside}}$`],
        lang
      );
      return {
        patternId: 'm2_s3',
        variantTag: 'extract-then-add',
        prompt: isEn
          ? `Simplify by factoring out a square first: $$\\sqrt{${bigRoot}} + ${k2}\\sqrt{${inside}}$$`
          : `Упростите выражение, вынеся множитель из первого корня: $$\\sqrt{${bigRoot}} + ${k2}\\sqrt{${inside}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`$\\sqrt{${bigRoot}} = ${k1}\\sqrt{${inside}}$.`, `Now add ${k1}\\sqrt{${inside}} + ${k2}\\sqrt{${inside}}$.`, `Sum of coefficients is ${ansCoeff}.`]
          : [`Вынеси множитель из $\\sqrt{${bigRoot}}$: получится ${k1}\\sqrt{${inside}}$.`, `Теперь сложи ${k1}\\sqrt{${inside}} + ${k2}\\sqrt{${inside}}$.`, `Сумма коэффициентов равна ${ansCoeff}.`],
        explanation: `${k1}\\sqrt{${inside}} + ${k2}\\sqrt{${inside}} = ${ansCoeff}\\sqrt{${inside}}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const inside = pick([2, 3, 6]);
      const k1 = randInt(3, 5);
      const k2 = randInt(1, k1 - 1);
      const bigRoot = k1 * k1 * inside;
      const ansCoeff = k1 - k2;
      const correct = `$${ansCoeff}\\sqrt{${inside}}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${k1 + k2}\\sqrt{${inside}}$`, `$${ansCoeff}\\sqrt{${bigRoot}}$`, `$${bigRoot - k2}\\sqrt{${inside}}$`],
        lang
      );
      return {
        patternId: 'm2_s3',
        variantTag: 'extract-then-sub',
        prompt: isEn
          ? `Simplify: $$\\sqrt{${bigRoot}} - ${k2}\\sqrt{${inside}}$$`
          : `Упростите выражение: $$\\sqrt{${bigRoot}} - ${k2}\\sqrt{${inside}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`$\\sqrt{${bigRoot}} = ${k1}\\sqrt{${inside}}$.`, `Subtract ${k2}\\sqrt{${inside}}$.`, `Coefficient is ${ansCoeff}.`]
          : [`Упрости $\\sqrt{${bigRoot}} = ${k1}\\sqrt{${inside}}$.`, `Вычти ${k2}\\sqrt{${inside}}$.`, `Коэффициент равен ${ansCoeff}.`],
        explanation: `${k1}\\sqrt{${inside}} - ${k2}\\sqrt{${inside}} = ${ansCoeff}\\sqrt{${inside}}$.`
      };
    }
  ]),

  m3_s1: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
      const k = randInt(2, 8);
      const b = randInt(1, 7);
      const c = b + k * k;
      const correct = isEn ? `$${k}$ and $-${k}$` : `$${k}$ и $-${k}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${k}$`, isEn ? 'no real roots' : 'корней нет', `$0$ and $${k}$`],
        lang
      );
      return {
        patternId: 'm3_s1',
        variantTag: 'pure-sq',
        prompt: isEn ? `Solve: $$x^2 - ${b} = ${c - b}$$` : `Решите уравнение: $$x^2 - ${b} = ${c - b}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Move $-${b}$ right: $x^2 = ${k * k}$.`, `Take square roots with $\\pm$.`, `Roots are $${k}$ and $-${k}$.`]
          : [`Перенеси $-${b}$ направо: $x^2 = ${k * k}$.`, `Извлеки квадратный корень с двумя знаками.`, `Ответ: $${k}$ и $-${k}$.`],
        explanation: `$x^2 = ${k * k} \\Rightarrow x = \\pm ${k}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const neg = randInt(2, 12);
      const correct = isEn ? 'no real roots' : 'корней нет';
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${neg}$ and $-${neg}$`, `$0$`, `$${neg}$`],
        lang
      );
      return {
        patternId: 'm3_s1',
        variantTag: 'no-real-roots',
        prompt: isEn ? `Solve: $$x^2 + ${neg} = 0$$` : `Решите уравнение: $$x^2 + ${neg} = 0$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`$x^2 = -${neg}$.`, `Squares of real numbers are $\\ge 0$.`, `No real roots.`]
          : [`Получаем $x^2 = -${neg}$.`, `Квадрат действительного числа не бывает отрицательным.`, `Действительных корней нет.`],
        explanation: `$x^2 = -${neg}$ не имеет действительных корней.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const a = randInt(2, 8);
      const correct = isEn ? `$0$ and $${a}$` : `$0$ и $${a}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${a}$`, `$0$ and $-${a}$`, isEn ? 'no real roots' : 'корней нет'],
        lang
      );
      return {
        patternId: 'm3_s1',
        variantTag: 'factor-x',
        prompt: isEn ? `Solve: $$x^2 - ${a}x = 0$$` : `Решите уравнение: $$x^2 - ${a}x = 0$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Factor out $x$: $x(x - ${a}) = 0$.`, `Set $x = 0$.`, `Set $x - ${a} = 0$.`]
          : [`Вынеси $x$ за скобку: $x(x - ${a}) = 0$.`, `Первый корень: $x = 0$.`, `Второй корень: $x = ${a}$.`],
        explanation: `$x(x - ${a}) = 0 \\Rightarrow x_1 = 0,\\; x_2 = ${a}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const k = randInt(2, 5);
      const r = randInt(2, 5);
      const rhs = k * r * r;
      const correct = isEn ? `$${r}$ and $-${r}$` : `$${r}$ и $-${r}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${rhs}$ and $-${rhs}$`, `$${r}$`, `$0$ and $${r}$`],
        lang
      );
      return {
        patternId: 'm3_s1',
        variantTag: 'lead-coeff-incomplete',
        prompt: isEn ? `Solve: $$${k}x^2 - ${rhs} = 0$$` : `Решите уравнение: $$${k}x^2 - ${rhs} = 0$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Add $${rhs}$ to both sides: $${k}x^2 = ${rhs}$.`, `Divide by $${k}$: $x^2 = ${r * r}$.`, `Take square roots.`]
          : [`Перенеси $${rhs}$ вправо: $${k}x^2 = ${rhs}$.`, `Раздели на $${k}$: $x^2 = ${r * r}$.`, `Найди оба корня.`],
        explanation: `$x^2 = ${r * r} \\Rightarrow x = \\pm ${r}$.`
      };
    }
  ]),

  m3_s2: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
      const a = randInt(2, 6);
      const r = randInt(2, 5);
      const rhs = r * r;
      const correct = isEn ? `$${r}$ and $-${r}$` : `$${r}$ и $-${r}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${a}$ and $-${a}$`, `$${r}$`, isEn ? 'no real roots' : 'корней нет'],
        lang
      );
      return {
        patternId: 'm3_s2',
        variantTag: 'expand-diff-sq',
        prompt: isEn
          ? `Solve: $$(x - ${a})(x + ${a}) + ${a * a} = ${rhs}$$`
          : `Решите уравнение: $$(x - ${a})(x + ${a}) + ${a * a} = ${rhs}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`$(x - ${a})(x + ${a}) = x^2 - ${a * a}$.`, `$-${a * a} + ${a * a} = 0$.`, `So $x^2 = ${rhs}$.`]
          : [`Раскрой разность квадратов: $(x - ${a})(x + ${a}) = x^2 - ${a * a}$.`, `Свободные члены $-${a * a}$ и $+${a * a}$ взаимно уничтожаются.`, `Получаешь $x^2 = ${rhs}$.`],
        explanation: `$x^2 - ${a * a} + ${a * a} = ${rhs} \\Rightarrow x^2 = ${rhs} \\Rightarrow x = \\pm ${r}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const k = randInt(2, 5);
      const r = randInt(2, 5);
      const rhs = r * r + k * k;
      const correct = isEn ? `$${r}$ and $-${r}$` : `$${r}$ и $-${r}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${k}$ and $-${k}$`, `$${r}$`, `$0$ and $${r}$`],
        lang
      );
      return {
        patternId: 'm3_s2',
        variantTag: 'expand-sq-diff',
        prompt: isEn
          ? `Solve: $$(x - ${k})^2 + ${2 * k}x = ${rhs}$$`
          : `Решите уравнение: $$(x - ${k})^2 + ${2 * k}x = ${rhs}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Expand $(x - ${k})^2 = x^2 - ${2 * k}x + ${k * k}$.`, `Cancel $-${2 * k}x + ${2 * k}x$.`, `Subtract $${k * k}$ from $${rhs}$.`]
          : [`Раскрой квадрат разности: $x^2 - ${2 * k}x + ${k * k}$.`, `Слагаемые $-${2 * k}x$ и $+${2 * k}x$ уходят.`, `Перенеси $${k * k}$ и получи $x^2 = ${r * r}$.`],
        explanation: `$x^2 + ${k * k} = ${rhs} \\Rightarrow x^2 = ${r * r} \\Rightarrow x = \\pm ${r}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const k = randInt(2, 5);
      const r = randInt(2, 4);
      const rhs = r * r + k * k;
      const correct = isEn ? `$${r}$ and $-${r}$` : `$${r}$ и $-${r}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${k}$ and $-${k}$`, `$${r}$`, `$-${r}$`],
        lang
      );
      return {
        patternId: 'm3_s2',
        variantTag: 'expand-sq-sum',
        prompt: isEn
          ? `Solve: $$(x + ${k})^2 - ${2 * k}x = ${rhs}$$`
          : `Решите уравнение: $$(x + ${k})^2 - ${2 * k}x = ${rhs}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Expand $(x + ${k})^2 = x^2 + ${2 * k}x + ${k * k}$.`, `Subtract $${2 * k}x$.`, `Get $x^2 = ${r * r}$.`]
          : [`Раскрой квадрат суммы: $x^2 + ${2 * k}x + ${k * k}$.`, `Вычти $${2 * k}x$, останется $x^2 + ${k * k}$.`, `Найди $x^2 = ${r * r}$.`],
        explanation: `$x^2 + ${k * k} = ${rhs} \\Rightarrow x^2 = ${r * r} \\Rightarrow x = \\pm ${r}$.`
      };
    }
  ]),

  m3_s3: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
      const x1 = randInt(1, 5);
      const x2 = randInt(x1 + 1, 8);
      const b = -(x1 + x2);
      const c = x1 * x2;
      const disc = b * b - 4 * c;
      const correct = isEn ? `$${x1}$ and $${x2}$` : `$${x1}$ и $${x2}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$-${x1}$ and $-${x2}$`, `$-${x1}$ and $${x2}$`, `$${x1}$ and $-${x2}$`],
        lang
      );
      return {
        patternId: 'm3_s3',
        variantTag: 'discriminant-pos',
        prompt: isEn
          ? `Solve using discriminant: $$x^2${fmtSigned(b, 'x')}${fmtSigned(c)} = 0$$`
          : `Решите квадратное уравнение через дискриминант: $$x^2${fmtSigned(b, 'x')}${fmtSigned(c)} = 0$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`$a = 1$, $b = ${b}$, $c = ${c}$.`, `$D = (${b})^2 - 4(1)(${c}) = ${disc}$.`, `$x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2}$.`]
          : [`Коэффициенты: $a = 1$, $b = ${b}$, $c = ${c}$.`, `Дискриминант $D = ${disc}$.`, `Подставь в формулу корней.`],
        explanation: `$D = ${disc}$, $\\sqrt{D} = ${Math.round(Math.sqrt(disc))}$. Корни: $${x1}$ и $${x2}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const r1 = randInt(2, 6);
      const r2 = randInt(2, 6);
      const sumR = r1 + r2;
      const prodR = r1 * r2;
      const correct = isEn ? `Sum $${sumR}$, product $${prodR}$` : `Сумма $${sumR}$, произведение $${prodR}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [
          isEn ? `Sum $-${sumR}$, product $${prodR}$` : `Сумма $-${sumR}$, произведение $${prodR}$`,
          isEn ? `Sum $${sumR}$, product $-${prodR}$` : `Сумма $${sumR}$, произведение $-${prodR}$`,
          isEn ? `Sum $${prodR}$, product $${sumR}$` : `Сумма $${prodR}$, произведение $${sumR}$`
        ],
        lang
      );
      return {
        patternId: 'm3_s3',
        variantTag: 'vieta-sum-prod',
        prompt: isEn
          ? `By Vieta’s theorem, find the sum and product of roots of: $$x^2 - ${sumR}x + ${prodR} = 0$$`
          : `По теореме Виета найдите сумму и произведение корней: $$x^2 - ${sumR}x + ${prodR} = 0$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`In $x^2 + px + q = 0$, $x_1 + x_2 = -p$.`, `Here $-p = ${sumR}$.`, `Product equals $q = ${prodR}$.`]
          : [`Для $x^2 + px + q = 0$ сумма корней равна $-p$.`, `Здесь сумма корней равна $${sumR}$.`, `Произведение корней равно свободному члену $${prodR}$.`],
        explanation: `По теореме Виета: $x_1 + x_2 = ${sumR}$, $x_1 \\cdot x_2 = ${prodR}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const r = randInt(2, 6);
      const b = -2 * r;
      const c = r * r;
      const correct = `$${r}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$-${r}$`, isEn ? 'no real roots' : 'корней нет', `$0$`],
        lang
      );
      return {
        patternId: 'm3_s3',
        variantTag: 'discriminant-zero',
        prompt: isEn
          ? `Find the single root ($D = 0$): $$x^2${fmtSigned(b, 'x')}${fmtSigned(c)} = 0$$`
          : `Найдите единственный корень уравнения ($D = 0$): $$x^2${fmtSigned(b, 'x')}${fmtSigned(c)} = 0$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`$D = (${b})^2 - 4(1)(${c}) = 0$.`, `When $D = 0$, $x = \\frac{-b}{2a}$.`, `Compute $\\frac{${2 * r}}{2}$.`]
          : [`Дискриминант равен $0$.`, `При $D = 0$ корень один: $x = \\frac{-b}{2a}$.`, `Вычисли $\\frac{${2 * r}}{2}$.`],
        explanation: `$D = 0 \\Rightarrow x = \\frac{${2 * r}}{2} = ${r}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const b = randInt(2, 4);
      const minC = Math.floor((b * b) / 4) + 1;
      const c = minC + randInt(1, 5);
      const disc = b * b - 4 * c;
      const correct = isEn ? 'no real roots' : 'корней нет';
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${b}$`, `$-${b}$`, `$0$`],
        lang
      );
      return {
        patternId: 'm3_s3',
        variantTag: 'discriminant-neg',
        prompt: isEn
          ? `Check real roots via discriminant: $$x^2 + ${b}x + ${c} = 0$$`
          : `Определите корни через дискриминант: $$x^2 + ${b}x + ${c} = 0$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Compute $D = ${b}^2 - 4(1)(${c})$.`, `$D = ${disc} < 0$.`, `Negative discriminant means no real roots.`]
          : [`Посчитай $D = ${b}^2 - 4(1)(${c})$.`, `Получаем $D = ${disc} < 0$.`, `При отрицательном дискриминанте действительных корней нет.`],
        explanation: `$D = ${disc} < 0$, поэтому действительных корней нет.`
      };
    }
  ]),

  m3_s4: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
      const n = randInt(4, 10);
      const prod = n * (n + 1);
      const correct = isEn ? `$${n}$ and $${n + 1}$` : `$${n}$ и $${n + 1}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${n - 1}$ and $${n}$`, `$${n + 1}$ and $${n + 2}$`, `$${n - 2}$ and $${n + 2}$`],
        lang
      );
      return {
        patternId: 'm3_s4',
        variantTag: 'consecutive-ints',
        prompt: isEn
          ? `The product of two consecutive positive integers is $${prod}$. Find both numbers.`
          : `Произведение двух последовательных натуральных чисел равно $${prod}$. Найдите эти числа.`,
        options,
        correctIndex,
        hints: isEn
          ? [`Let numbers be $x$ and $x + 1$.`, `Equation: $x(x + 1) = ${prod}$.`, `Positive root is $x = ${n}$.`]
          : [`Обозначь числа как $x$ и $x + 1$.`, `Составляй уравнение $x(x + 1) = ${prod}$.`, `Натуральный корень $x = ${n}$, следующее число ${n + 1}.`],
        explanation: `$x(x + 1) = ${prod} \\Rightarrow x = ${n}$ и $x + 1 = ${n + 1}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const v = randInt(40, 80);
      const t = randInt(2, 4);
      const s = v * t;
      const correct = isEn ? `$${v}$ km/h` : `$${v}$ км/ч`;
      const { options, correctIndex } = buildOptions(
        correct,
        [
          isEn ? `$${v + 10}$ km/h` : `$${v + 10}$ км/ч`,
          isEn ? `$${v - 10}$ km/h` : `$${v - 10}$ км/ч`,
          isEn ? `$${Math.max(10, Math.round(s / (t + 1)))}$ km/h` : `$${Math.max(10, Math.round(s / (t + 1)))} км/ч`
        ],
        lang
      );
      return {
        patternId: 'm3_s4',
        variantTag: 'speed-distance',
        prompt: isEn
          ? `A car covers $${s}$ km in $${t}$ hours at constant speed. Find the speed.`
          : `Автомобиль проехал $${s}$ км за $${t}$ ч с постоянной скоростью. Найдите его скорость.`,
        options,
        correctIndex,
        hints: isEn
          ? [`$S = v \\cdot t$.`, `$v = \\frac{${s}}{${t}}$.`, `Divide $${s}$ by $${t}$.`]
          : [`Формула пути: $S = v \\cdot t$.`, `Скорость $v = \\frac{S}{t} = \\frac{${s}}{${t}}$.`, `Вычисли частное.`],
        explanation: `$v = \\frac{${s}}{${t}} = ${v}$ ${isEn ? 'km/h' : 'км/ч'}.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const side = randInt(4, 11);
      const area = side * side;
      const correct = isEn ? `$${side}$` : `$${side}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${area}$`, `$${side * 4}$`, `$${side + 2}$`],
        lang
      );
      return {
        patternId: 'm3_s4',
        variantTag: 'square-area',
        prompt: isEn
          ? `The area of a square is $${area}\\text{ cm}^2$. Find its side length.`
          : `Площадь квадрата равна $${area}\\text{ см}^2$. Найдите длину его стороны.`,
        options,
        correctIndex,
        hints: isEn
          ? [`Area of a square is $x^2$.`, `Set $x^2 = ${area}$.`, `Side length is positive.`]
          : [`Площадь квадрата со стороной $x$ равна $x^2$.`, `Реши уравнение $x^2 = ${area}$.`, `Длина стороны положительна.`],
        explanation: `$x^2 = ${area}$, $x > 0 \\Rightarrow x = ${side}$.`
      };
    }
  ]),

  m3_s5: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
      const root = randInt(2, 7);
      const bad = randInt(1, 6);
      const bCoef = -(root + bad);
      const cCoef = root * bad;
      const correct = `$${root}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$-${bad}$`, `$${bad}$`, isEn ? 'no real roots' : 'корней нет'],
        lang
      );
      return {
        patternId: 'm3_s5',
        variantTag: 'odz-root-excluded',
        prompt: isEn
          ? `Solve ($x \\neq -${bad}$): $$\\frac{x^2${fmtSigned(bCoef, 'x')}${fmtSigned(cCoef)}}{x + ${bad}} = 0$$`
          : `Решите уравнение ($x \\neq -${bad}$): $$\\frac{x^2${fmtSigned(bCoef, 'x')}${fmtSigned(cCoef)}}{x + ${bad}} = 0$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Numerator roots: $${root}$ and $-${bad}$.`, `Denominator is zero at $x = -${bad}$.`, `Exclude $-${bad}$.`]
          : [`Корни числителя: $${root}$ и $-${bad}$.`, `При $x = -${bad}$ знаменатель равен нулю.`, `Отбрось корень $-${bad}$.`],
        explanation: `Числитель равен $0$ при $x = ${root}$ и $x = -${bad}$, но $-${bad}$ исключено. Ответ: $${root}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const a = randInt(2, 6);
      const k = randInt(2, 7);
      const ans = a * k;
      const correct = `$${ans}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${k}$`, `$-${ans}$`, `$\\frac{${k}}{${a}}$`],
        lang
      );
      return {
        patternId: 'm3_s5',
        variantTag: 'simple-frac-eq',
        prompt: isEn ? `Solve: $$\\frac{x}{${a}} = ${k}$$` : `Решите уравнение: $$\\frac{x}{${a}} = ${k}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Multiply both sides by $${a}$.`, `$x = ${k} \\cdot ${a}$.`, `Calculate product.`]
          : [`Умножь обе части на $${a}$.`, `$x = ${k} \\cdot ${a}$.`, `Вычисли произведение.`],
        explanation: `$x = ${k} \\cdot ${a} = ${ans}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const target = randInt(2, 8);
      const correct = `$${target}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$-${target}$`, `$${target * target}$`, `$0$`],
        lang
      );
      return {
        patternId: 'm3_s5',
        variantTag: 'frac-equals-num',
        prompt: isEn
          ? `Solve ($x \\neq -${target}$): $$\\frac{x^2 - ${target * target}}{x + ${target}} = 0$$`
          : `Решите уравнение ($x \\neq -${target}$): $$\\frac{x^2 - ${target * target}}{x + ${target}} = 0$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Factor numerator: $(x - ${target})(x + ${target})$.`, `Cancel $(x + ${target})$ with domain $x \\neq -${target}$.`, `Left with $x - ${target} = 0$.`]
          : [`Разложи числитель: $(x - ${target})(x + ${target})$.`, `При $x \\neq -${target}$ сократи скобку $(x + ${target})$.`, `Остаётся $x - ${target} = 0$.`],
        explanation: `При $x \\neq -${target}$ дробь равна $x - ${target}$, поэтому $x = ${target}$.`
      };
    }
  ]),

  m4_s1: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
      const a = randInt(2, 6);
      const bound = randInt(2, 7);
      const rhs = -a * bound;
      const correct = `$x < ${bound}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$x > ${bound}$`, `$x < -${bound}$`, `$x > -${bound}$`],
        lang
      );
      return {
        patternId: 'm4_s1',
        variantTag: 'div-neg-gt',
        prompt: isEn ? `Solve: $$-${a}x > ${rhs}$$` : `Решите неравенство: $$-${a}x > ${rhs}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Divide by $-${a}$.`, `Flip $>$ to $<$.`, `Simplify $\\frac{${rhs}}{-${a}}$.`]
          : [`Раздели обе части на $-${a}$.`, `Разверни знак $>$ на $<$.`, `Вычисли $\\frac{${rhs}}{-${a}} = ${bound}$.`],
        explanation: `$x < \\frac{${rhs}}{-${a}} \\Rightarrow x < ${bound}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const a = randInt(2, 5);
      const x0 = randInt(2, 6);
      const shift = randInt(1, 8);
      const rhs = a * x0 + shift;
      const correct = `$x > ${x0}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$x < ${x0}$`, `$x > ${rhs}$`, `$x < -${x0}$`],
        lang
      );
      return {
        patternId: 'm4_s1',
        variantTag: 'two-step-lin',
        prompt: isEn
          ? `Solve: $$${a}x + ${shift} > ${rhs}$$`
          : `Решите неравенство: $$${a}x + ${shift} > ${rhs}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Subtract $${shift}$: $${a}x > ${a * x0}$.`, `Divide by positive $${a}$ (sign stays $>$).`, `Get $x > ${x0}$.`]
          : [`Перенеси $${shift}$ вправо: $${a}x > ${a * x0}$.`, `Раздели на положительное $${a}$ (знак не меняется).`, `Получишь $x > ${x0}$.`],
        explanation: `$${a}x > ${a * x0} \\Rightarrow x > ${x0}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const a = randInt(2, 5);
      const x0 = randInt(2, 6);
      const b = randInt(1, 7);
      const rhs = b - a * x0;
      const correct = `$x > ${x0}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$x < ${x0}$`, `$x > -${x0}$`, `$x < ${-x0}$`],
        lang
      );
      return {
        patternId: 'm4_s1',
        variantTag: 'neg-coeff-with-shift',
        prompt: isEn
          ? `Solve: $$${b} - ${a}x < ${rhs}$$`
          : `Решите неравенство: $$${b} - ${a}x < ${rhs}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Subtract $${b}$: $-${a}x < ${-a * x0}$.`, `Divide by $-${a}$ and flip $<$ to $>$.`, `Get $x > ${x0}$.`]
          : [`Перенеси $${b}$: $-${a}x < ${-a * x0}$.`, `Раздели на $-${a}$ и смени знак $<$ на $>$.`, `Получаешь $x > ${x0}$.`],
        explanation: `$-${a}x < ${-a * x0} \\Rightarrow x > ${x0}$.`
      };
    }
  ]),

  m4_s2: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
      const r = randInt(2, 7);
      const correct = `$(-\\infty; -${r}) \\cup (${r}; +\\infty)$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$(-${r}; ${r})$`, `$(${r}; +\\infty)$`, `$(-\\infty; ${r})$`],
        lang
      );
      return {
        patternId: 'm4_s2',
        variantTag: 'quad-gt-sq',
        prompt: isEn ? `Solve: $$x^2 - ${r * r} > 0$$` : `Решите неравенство: $$x^2 - ${r * r} > 0$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Factor as $(x - ${r})(x + ${r}) > 0$.`, `Roots are $-${r}$ and $${r}$.`, `Greater than $0$ on outer intervals.`]
          : [`Разложи на множители: $(x - ${r})(x + ${r}) > 0$.`, `Граничные точки: $-${r}$ и $${r}$.`, `Знак $+$ на крайних интервалах.`],
        explanation: `$(x - ${r})(x + ${r}) > 0 \\Rightarrow (-\\infty; -${r}) \\cup (${r}; +\\infty)$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const r = randInt(2, 7);
      const correct = `$(-${r}; ${r})$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$(-\\infty; -${r}) \\cup (${r}; +\\infty)$`, `$(-\\infty; -${r})$`, `$(${r}; +\\infty)$`],
        lang
      );
      return {
        patternId: 'm4_s2',
        variantTag: 'quad-lt-sq',
        prompt: isEn ? `Solve: $$x^2 - ${r * r} < 0$$` : `Решите неравенство: $$x^2 - ${r * r} < 0$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Factor as $(x - ${r})(x + ${r}) < 0$.`, `Parabola opens upward.`, `Negative values lie between $-${r}$ and $${r}$.`]
          : [`Разложи: $(x - ${r})(x + ${r}) < 0$.`, `Ветви параболы направлены вверх.`, `Отрицательные значения лежат между корнями $-${r}$ и $${r}$.`],
        explanation: `$(x - ${r})(x + ${r}) < 0 \\Rightarrow (-${r}; ${r})$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const x1 = randInt(1, 4);
      const x2 = randInt(x1 + 2, 7);
      const correct = `$(-\\infty; ${x1}) \\cup (${x2}; +\\infty)$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$(${x1}; ${x2})$`, `$(-\\infty; ${x2})$`, `$(${x1}; +\\infty)$`],
        lang
      );
      return {
        patternId: 'm4_s2',
        variantTag: 'factored-prod-gt',
        prompt: isEn
          ? `Solve: $$(x - ${x1})(x - ${x2}) > 0$$`
          : `Решите неравенство: $$(x - ${x1})(x - ${x2}) > 0$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Zeros are $${x1}$ and $${x2}$.`, `Test $x = 0$: $(- ${x1})(- ${x2}) > 0$.`, `Keep intervals where product is positive.`]
          : [`Нули множителей: $${x1}$ и $${x2}$.`, `Проверь знак при $x = 0$: $(- ${x1})(- ${x2}) > 0$.`, `Подходят крайние интервалы.`],
        explanation: `$(x - ${x1})(x - ${x2}) > 0$ на $(-\\infty; ${x1}) \\cup (${x2}; +\\infty)$.`
      };
    }
  ]),

  m4_s3: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
      const low = randInt(1, 4);
      const high = randInt(low + 2, 8);
      const correct = `$(${high}; +\\infty)$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$(${low}; ${high})$`, `$(-\\infty; ${low})$`, `$(${low}; +\\infty)$`],
        lang
      );
      return {
        patternId: 'm4_s3',
        variantTag: 'sys-both-gt',
        prompt: isEn
          ? `Solve the system: $$\\begin{cases} x > ${low} \\\\ x > ${high} \\end{cases}$$`
          : `Решите систему неравенств: $$\\begin{cases} x > ${low} \\\\ x > ${high} \\end{cases}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Both conditions must hold.`, `$x > ${high}$ is stricter than $x > ${low}$.`, `Intersection is $(${high}; +\\infty)$.`]
          : [`Должны выполняться оба условия сразу.`, `Если $x > ${high}$, то тем более $x > ${low}$.`, `Пересечение: $(${high}; +\\infty)$.`],
        explanation: `Пересечение $(${low}; +\\infty)$ и $(${high}; +\\infty)$ — это $(${high}; +\\infty)$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const low = randInt(1, 4);
      const high = randInt(low + 2, 8);
      const correct = `$(${low}; ${high})$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$(-\\infty; ${low})$`, `$(${high}; +\\infty)$`, `$(-\\infty; ${high})$`],
        lang
      );
      return {
        patternId: 'm4_s3',
        variantTag: 'sys-double-ineq',
        prompt: isEn
          ? `Solve the system: $$\\begin{cases} x > ${low} \\\\ x < ${high} \\end{cases}$$`
          : `Решите систему неравенств: $$\\begin{cases} x > ${low} \\\\ x < ${high} \\end{cases}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`$x$ must be greater than $${low}$.`, `$x$ must be less than $${high}$.`, `That is the open interval $(${low}; ${high})$.`]
          : [`Число $x$ больше $${low}$.`, `И одновременно меньше $${high}$.`, `Получается интервал $(${low}; ${high})$.`],
        explanation: `Решение системы — интервал $(${low}; ${high})$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const k = randInt(2, 4);
      const low = randInt(1, 3);
      const high = randInt(low + 2, 6);
      const correct = `$(${low}; ${high})$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$(${k * low}; ${k * high})$`, `$(${high}; +\\infty)$`, `$(-\\infty; ${low})$`],
        lang
      );
      return {
        patternId: 'm4_s3',
        variantTag: 'sys-scaled-lines',
        prompt: isEn
          ? `Solve the system: $$\\begin{cases} ${k}x > ${k * low} \\\\ x < ${high} \\end{cases}$$`
          : `Решите систему неравенств: $$\\begin{cases} ${k}x > ${k * low} \\\\ x < ${high} \\end{cases}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Divide first inequality by $${k}$: $x > ${low}$.`, `Second inequality is $x < ${high}$.`, `Intersect both conditions.`]
          : [`Раздели первое неравенство на $${k}$: $x > ${low}$.`, `Второе условие: $x < ${high}$.`, `Найди пересечение промежутков.`],
        explanation: `Система равносильна $\\begin{cases} x > ${low} \\\\ x < ${high} \\end{cases}$, ответ: $(${low}; ${high})$.`
      };
    }
  ]),

  m5_s1: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
      const up = randInt(0, 1) === 1;
      const a = up ? randInt(1, 4) : -randInt(1, 4);
      const c = pick([-7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7]);
      const aStr = a === 1 ? '' : a === -1 ? '-' : `${a}`;
      const correct = isEn
        ? up
          ? `Opens up, $y$-intercept $(0; ${c})$`
          : `Opens down, $y$-intercept $(0; ${c})$`
        : up
          ? `Ветви вверх, пересекает $Oy$ в $(0; ${c})$`
          : `Ветви вниз, пересекает $Oy$ в $(0; ${c})$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [
          isEn
            ? up
              ? `Opens down, $y$-intercept $(0; ${c})$`
              : `Opens up, $y$-intercept $(0; ${c})$`
            : up
              ? `Ветви вниз, пересекает $Oy$ в $(0; ${c})$`
              : `Ветви вверх, пересекает $Oy$ в $(0; ${c})$`,
          isEn ? `Opens up, $y$-intercept $(0; ${-c})$` : `Ветви вверх, пересекает $Oy$ в $(0; ${-c})$`,
          isEn ? `Opens down, $y$-intercept $(0; ${-c})$` : `Ветви вниз, пересекает $Oy$ в $(0; ${-c})$`
        ],
        lang
      );
      return {
        patternId: 'm5_s1',
        variantTag: 'parabola-dir-yint',
        prompt: isEn
          ? `Find branch direction and $y$-intercept: $$y = ${aStr}x^2 + 3x${fmtSigned(c)}$$`
          : `Определите направление ветвей и точку пересечения с $Oy$: $$y = ${aStr}x^2 + 3x${fmtSigned(c)}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Leading coeff $a = ${a}$.`, `Set $x = 0$ for $y$-intercept.`, `$y(0) = ${c}$.`]
          : [`Коэффициент при $x^2$ равен $a = ${a}$.`, `Подставь $x = 0$, чтобы найти точку на оси $Oy$.`, `Получаешь $(0; ${c})$.`],
        explanation: `При $a = ${a}$ ветви направлены ${up ? 'вверх' : 'вниз'}, точка пересечения с $Oy$ — $(0; ${c})$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const up = randInt(0, 1) === 1;
      const a = up ? randInt(2, 5) : -randInt(2, 5);
      const c = randInt(-6, 6);
      const correct = isEn ? (up ? 'Opens up' : 'Opens down') : up ? 'Ветви вверх' : 'Ветви вниз';
      const { options, correctIndex } = buildOptions(
        correct,
        [
          isEn ? (up ? 'Opens down' : 'Opens up') : up ? 'Ветви вниз' : 'Ветви вверх',
          isEn ? 'Horizontal line' : 'Горизонтальная прямая',
          isEn ? 'Hyperbola' : 'Гипербола'
        ],
        lang
      );
      return {
        patternId: 'm5_s1',
        variantTag: 'parabola-dir-only',
        prompt: isEn
          ? `Determine the opening direction of: $$y = ${a}x^2 - 5x${fmtSigned(c)}$$`
          : `Куда направлены ветви параболы $$y = ${a}x^2 - 5x${fmtSigned(c)}$$?`,
        options,
        correctIndex,
        hints: isEn
          ? [`Look at sign of $a = ${a}$.`, `Positive $a$ opens up.`, `Negative $a$ opens down.`]
          : [`Посмотри на знак числа перед $x^2$: здесь $a = ${a}$.`, `Если $a > 0$ — ветви вверх.`, `Если $a < 0$ — ветви вниз.`],
        explanation: `Так как $a = ${a}$, ветви направлены ${up ? 'вверх' : 'вниз'}.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const c = pick([-8, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8]);
      const a = pick([-2, -1, 1, 2, 3]);
      const correct = `$(0; ${c})$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$(${c}; 0)$`, `$(0; ${-c})$`, `$(${-c}; 0)$`],
        lang
      );
      return {
        patternId: 'm5_s1',
        variantTag: 'y-intercept-only',
        prompt: isEn
          ? `Find the coordinates where $y = ${a}x^2 + 4x${fmtSigned(c)}$ crosses the $y$-axis.`
          : `Найдите координаты точки пересечения графика $y = ${a}x^2 + 4x${fmtSigned(c)}$ с осью $Oy$.`,
        options,
        correctIndex,
        hints: isEn
          ? [`On the $y$-axis, $x = 0$.`, `Substitute $x = 0$ into the formula.`, `Result is $(0; ${c})$.`]
          : [`На оси $Oy$ абсцисса равна $x = 0$.`, `Подставь $x = 0$ в выражение.`, `Координата $y$ равна ${c}.`],
        explanation: `При $x = 0$ значение $y = ${c}$, точка пересечения с $Oy$: $(0; ${c})$.`
      };
    }
  ]),

  m5_s2: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
      const k = randInt(2, 6);
      const xVal = randInt(2, 5);
      const yPoint = k * xVal - k;
      const correct = `$${k}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${yPoint}$`, `$-${k}$`, `$${xVal}$`],
        lang
      );
      return {
        patternId: 'm5_s2',
        variantTag: 'line-through-point',
        prompt: isEn
          ? `The graph of $y = kx - ${k}$ passes through $(${xVal}; ${yPoint})$. Find $k$.`
          : `График $y = kx - ${k}$ проходит через точку $(${xVal}; ${yPoint})$. Найдите $k$.`,
        options,
        correctIndex,
        hints: isEn
          ? [`Substitute $x = ${xVal}$ and $y = ${yPoint}$.`, `$${yPoint} = ${xVal}k - ${k}$.`, `Solve for $k$.`]
          : [`Подставь $x = ${xVal}$ и $y = ${yPoint}$.`, `Получишь $${yPoint} = ${xVal}k - ${k}$.`, `Вырази $k$.`],
        explanation: `$${yPoint} = ${xVal}k - ${k} \\Rightarrow ${xVal}k = ${k * xVal} \\Rightarrow k = ${k}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const x0 = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
      const y0 = randInt(-4, 4);
      const a = pick([1, -1, 2]);
      const b = -2 * a * x0;
      const c = a * x0 * x0 + y0;
      const aStr = a === 1 ? '' : a === -1 ? '-' : `${a}`;
      const correct = `$x = ${x0}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$x = ${y0}$`, `$x = ${-x0}$`, `$y = ${y0}$`],
        lang
      );
      return {
        patternId: 'm5_s2',
        variantTag: 'axis-of-symmetry',
        prompt: isEn
          ? `Find the axis of symmetry of: $$y = ${aStr}x^2${fmtSigned(b, 'x')}${fmtSigned(c)}$$`
          : `Найдите ось симметрии параболы: $$y = ${aStr}x^2${fmtSigned(b, 'x')}${fmtSigned(c)}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Axis of symmetry is $x = x_0$.`, `$x_0 = -\\frac{b}{2a}$.`, `Substitute $a = ${a}$, $b = ${b}$.`]
          : [`Ось симметрии проходит через вершину: $x = x_0$.`, `Формула: $x_0 = -\\frac{b}{2a}$.`, `Подставь $a = ${a}$ и $b = ${b}$.`],
        explanation: `$x_0 = -\\frac{${b}}{2 \\cdot (${a})} = ${x0}$, ось симметрии: $x = ${x0}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const k = randInt(2, 5);
      const b = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
      const xVal = randInt(1, 5);
      const yVal = k * xVal + b;
      const correct = `$${yVal}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${k * xVal}$`, `$${yVal - b}$`, `$${k + b}$`],
        lang
      );
      return {
        patternId: 'm5_s2',
        variantTag: 'eval-linear-fn',
        prompt: isEn
          ? `Find $y(${xVal})$ for the linear function $$y = ${k}x${fmtSigned(b)}$$`
          : `Найдите значение функции $y = ${k}x${fmtSigned(b)}$ при $x = ${xVal}$.`,
        options,
        correctIndex,
        hints: isEn
          ? [`Replace $x$ with $${xVal}$.`, `Compute $${k} \\cdot ${xVal}$.`, `Add ${b}.`]
          : [`Подставь $x = ${xVal}$ в формулу.`, `Умножь $${k} \\cdot ${xVal}$.`, `Прибавь ${b}.`],
        explanation: `При $x = ${xVal}$: $y = ${k} \\cdot ${xVal}${fmtSigned(b)} = ${yVal}$.`
      };
    }
  ]),

  m5_s3: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
      const k = pick([4, 6, 8, 12]);
      const xVal = pick([2, 3, 4]);
      const ansText = formatFractionLatex(k, xVal);
      const negAnsText = ansText.startsWith('-') ? ansText.slice(1) : `-${ansText}`;
      const correct = `$${ansText}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${negAnsText}$`, `$${k * xVal}$`, `$${xVal}$`],
        lang
      );
      return {
        patternId: 'm5_s3',
        variantTag: 'hyperbola-value',
        prompt: isEn
          ? `For $y = \\frac{${k}}{x}$, find $y$ at $x = ${xVal}$.`
          : `Для гиперболы $y = \\frac{${k}}{x}$ найдите значение $y$ при $x = ${xVal}$.`,
        options,
        correctIndex,
        hints: isEn
          ? [`Substitute $x = ${xVal}$.`, `Compute $\\frac{${k}}{${xVal}}$.`, `Simplify if needed.`]
          : [`Подставь $x = ${xVal}$ в формулу.`, `Вычисли $\\frac{${k}}{${xVal}}$.`, `При необходимости сократи.`],
        explanation: `$y = \\frac{${k}}{${xVal}} = ${ansText}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const pos = randInt(0, 1) === 1;
      const k = pos ? randInt(2, 8) : -randInt(2, 8);
      const correct = isEn
        ? pos
          ? 'Quadrants I and III'
          : 'Quadrants II and IV'
        : pos
          ? 'I и III четвертях'
          : 'II и IV четвертях';
      const { options, correctIndex } = buildOptions(
        correct,
        [
          isEn
            ? pos
              ? 'Quadrants II and IV'
              : 'Quadrants I and III'
            : pos
              ? 'II и IV четвертях'
              : 'I и III четвертях',
          isEn ? 'Quadrants I and II' : 'I и II четвертях',
          isEn ? 'Quadrants III and IV' : 'III и IV четвертях'
        ],
        lang
      );
      return {
        patternId: 'm5_s3',
        variantTag: 'hyperbola-quadrants',
        prompt: isEn
          ? `Which quadrants contain the branches of $y = \\frac{${k}}{x}$?`
          : `В каких четвертях лежат ветви гиперболы $y = \\frac{${k}}{x}$?`,
        options,
        correctIndex,
        hints: isEn
          ? [`Coeff $k = ${k}$.`, `Positive $k$ gives I & III.`, `Negative $k$ gives II & IV.`]
          : [`Посмотри на знак $k = ${k}$.`, `При $k > 0$ — I и III четверти.`, `При $k < 0$ — II и IV четверти.`],
        explanation: `При $k = ${k}$ ветви расположены в ${correct.replace(/\$/g, '')}.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const x0 = pick([2, 3, 4, 5]);
      const y0 = randInt(2, 6);
      const k = x0 * y0;
      const correct = `$${k}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${x0 + y0}$`, `$${Math.abs(x0 - y0) + 1}$`, `$-${k}$`],
        lang
      );
      return {
        patternId: 'm5_s3',
        variantTag: 'hyperbola-find-k',
        prompt: isEn
          ? `The hyperbola $y = \\frac{k}{x}$ passes through $(${x0}; ${y0})$. Find $k$.`
          : `Гипербола $y = \\frac{k}{x}$ проходит через точку $(${x0}; ${y0})$. Найдите $k$.`,
        options,
        correctIndex,
        hints: isEn
          ? [`Substitute $x = ${x0}$ and $y = ${y0}$.`, `$${y0} = \\frac{k}{${x0}}$.`, `Multiply: $k = ${x0} \\cdot ${y0}$.`]
          : [`Подставь $x = ${x0}$ и $y = ${y0}$.`, `$${y0} = \\frac{k}{${x0}}$.`, `Умножь: $k = ${x0} \\cdot ${y0}$.`],
        explanation: `$k = x \\cdot y = ${x0} \\cdot ${y0} = ${k}$.`
      };
    }
  ]),

  m6_s1: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
      const a1 = randInt(2, 10);
      const d = randInt(2, 6);
      const n = randInt(5, 8);
      const ans = a1 + d * (n - 1);
      const correct = `$${ans}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${a1 + d * n}$`, `$${a1 * n + d}$`, `$${ans - d}$`],
        lang
      );
      return {
        patternId: 'm6_s1',
        variantTag: 'arith-nth',
        prompt: isEn
          ? `Arithmetic progression: $a_1 = ${a1}$, $d = ${d}$. Find $a_{${n}}$.`
          : `Арифметическая прогрессия: $a_1 = ${a1}$, $d = ${d}$. Найдите $a_{${n}}$.`,
        options,
        correctIndex,
        hints: isEn
          ? [`$a_n = a_1 + d(n - 1)$.`, `$a_{${n}} = ${a1} + ${d} \\cdot ${n - 1}$.`, `Calculate.`]
          : [`Формула: $a_n = a_1 + d(n - 1)$.`, `$a_{${n}} = ${a1} + ${d} \\cdot ${n - 1}$.`, `Вычисли значение.`],
        explanation: `$a_{${n}} = ${a1} + ${d} \\cdot ${n - 1} = ${ans}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const a1 = randInt(3, 12);
      const d = randInt(2, 5);
      const a2 = a1 + d;
      const a3 = a2 + d;
      const correct = `$${d}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${a1}$`, `$-${d}$`, `$${a3 - a1}$`],
        lang
      );
      return {
        patternId: 'm6_s1',
        variantTag: 'arith-diff',
        prompt: isEn
          ? `Find the common difference $d$ of the arithmetic progression: $$${a1};\\; ${a2};\\; ${a3};\\; ...$$`
          : `Найдите разность $d$ арифметической прогрессии: $$${a1};\\; ${a2};\\; ${a3};\\; ...$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`$d = a_2 - a_1$.`, `Subtract $${a2} - ${a1}$.`, `Check with $a_3 - a_2$.`]
          : [`Разность равна следующему члену минус предыдущий: $d = a_2 - a_1$.`, `Вычисли $${a2} - ${a1}$.`, `Проверь по третьей паре.`],
        explanation: `$d = ${a2} - ${a1} = ${d}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const a1 = randInt(2, 9);
      const d = randInt(2, 6);
      const a2 = a1 + d;
      const a3 = a2 + d;
      const a4 = a3 + d;
      const correct = `$${a4}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${a3 + d * 2}$`, `$${a1 + a3}$`, `$${a4 - 1}$`],
        lang
      );
      return {
        patternId: 'm6_s1',
        variantTag: 'arith-next-term',
        prompt: isEn
          ? `Find the next term of the arithmetic progression: $$${a1};\\; ${a2};\\; ${a3};\\; ...$$`
          : `Найдите следующий член арифметической прогрессии: $$${a1};\\; ${a2};\\; ${a3};\\; ...$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Find difference $d = ${a2} - ${a1} = ${d}$.`, `Add $d$ to $${a3}$.`, `Result is $${a4}$.`]
          : [`Найди разность: $d = ${a2} - ${a1} = ${d}$.`, `Прибавь $${d}$ к $${a3}$.`, `Получишь $${a4}$.`],
        explanation: `$d = ${d}$, следующий член: $${a3} + ${d} = ${a4}$.`
      };
    }
  ]),

  m6_s2: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
      const b1 = pick([1, 2, 3]);
      const q = pick([2, 3]);
      const n = randInt(3, 5);
      const ans = b1 * Math.pow(q, n - 1);
      const correct = `$${ans}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${b1 * Math.pow(q, n)}$`, `$${b1 + q * (n - 1)}$`, `$${ans * q}$`],
        lang
      );
      return {
        patternId: 'm6_s2',
        variantTag: 'geom-nth',
        prompt: isEn
          ? `Geometric progression: $b_1 = ${b1}$, $q = ${q}$. Find $b_{${n}}$.`
          : `Геометрическая прогрессия: $b_1 = ${b1}$, $q = ${q}$. Найдите $b_{${n}}$.`,
        options,
        correctIndex,
        hints: isEn
          ? [`$b_n = b_1 \\cdot q^{n - 1}$.`, `Power is $${q}^{${n - 1}} = ${Math.pow(q, n - 1)}$.`, `Multiply by $${b1}$.`]
          : [`Формула: $b_n = b_1 \\cdot q^{n - 1}$.`, `Степень знаменателя: $${q}^{${n - 1}} = ${Math.pow(q, n - 1)}$.`, `Умножь на $b_1 = ${b1}$.`],
        explanation: `$b_{${n}} = ${b1} \\cdot ${q}^{${n - 1}} = ${ans}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const b1 = pick([2, 3, 5]);
      const q = pick([2, 3]);
      const b2 = b1 * q;
      const b3 = b2 * q;
      const correct = `$${q}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${b2 - b1}$`, `$${b3 - b2}$`, `$\\frac{1}{${q}}$`],
        lang
      );
      return {
        patternId: 'm6_s2',
        variantTag: 'geom-ratio',
        prompt: isEn
          ? `Find the common ratio $q$ of the geometric progression: $$${b1};\\; ${b2};\\; ${b3};\\; ...$$`
          : `Найдите знаменатель $q$ геометрической прогрессии: $$${b1};\\; ${b2};\\; ${b3};\\; ...$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`$q = \\frac{b_2}{b_1}$.`, `Divide $${b2}$ by $${b1}$.`, `Ratio is $${q}$.`]
          : [`Знаменатель равен отношению соседних членов: $q = \\frac{b_2}{b_1}$.`, `Раздели $${b2}$ на $${b1}$.`, `Получишь $${q}$.`],
        explanation: `$q = \\frac{${b2}}{${b1}} = ${q}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const b1 = pick([1, 2, 3]);
      const q = pick([2, 3]);
      const b2 = b1 * q;
      const b3 = b2 * q;
      const b4 = b3 * q;
      const correct = `$${b4}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${b3 + q}$`, `$${b3 * b2}$`, `$${b4 + q}$`],
        lang
      );
      return {
        patternId: 'm6_s2',
        variantTag: 'geom-next-term',
        prompt: isEn
          ? `Find the next term of the geometric progression: $$${b1};\\; ${b2};\\; ${b3};\\; ...$$`
          : `Найдите следующий член геометрической прогрессии: $$${b1};\\; ${b2};\\; ${b3};\\; ...$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Ratio $q = ${q}$.`, `Multiply $${b3}$ by $${q}$.`, `Result is $${b4}$.`]
          : [`Знаменатель равен $q = ${q}$.`, `Умножь $${b3}$ на $${q}$.`, `Получишь $${b4}$.`],
        explanation: `$q = ${q}$, следующий член: $${b3} \\cdot ${q} = ${b4}$.`
      };
    }
  ]),

  m6_s3: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
      const a1 = randInt(2, 6);
      const d = randInt(2, 4);
      const n = 5;
      const an = a1 + d * (n - 1);
      const sum = ((a1 + an) * n) / 2;
      const correct = `$${sum}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${an * n}$`, `$${a1 + an}$`, `$${sum - a1}$`],
        lang
      );
      return {
        patternId: 'm6_s3',
        variantTag: 'arith-sum-5',
        prompt: isEn
          ? `Sum of first $${n}$ arithmetic terms with $a_1 = ${a1}$, $d = ${d}$:`
          : `Найдите сумму первых $${n}$ членов арифметической прогрессии, если $a_1 = ${a1}$ и $d = ${d}$.`,
        options,
        correctIndex,
        hints: isEn
          ? [`$a_5 = ${a1} + 4 \\cdot ${d} = ${an}$.`, `$S_5 = \\frac{a_1 + a_5}{2} \\cdot 5$.`, `Calculate.`]
          : [`Найди $a_5 = ${a1} + 4 \\cdot ${d} = ${an}$.`, `Формула: $S_5 = \\frac{a_1 + a_5}{2} \\cdot 5$.`, `Вычисли сумму.`],
        explanation: `$a_5 = ${an}$, $S_5 = \\frac{${a1} + ${an}}{2} \\cdot 5 = ${sum}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const b1 = pick([1, 2, 3]);
      const q = 2;
      const n = 4;
      const sumGeom = (b1 * (Math.pow(q, n) - 1)) / (q - 1);
      const correct = `$${sumGeom}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${b1 * Math.pow(q, n - 1)}$`, `$${b1 * n + q}$`, `$${sumGeom - b1}$`],
        lang
      );
      return {
        patternId: 'm6_s3',
        variantTag: 'geom-sum-4',
        prompt: isEn
          ? `Sum of first $${n}$ geometric terms with $b_1 = ${b1}$, $q = ${q}$:`
          : `Найдите сумму первых $${n}$ членов геометрической прогрессии, если $b_1 = ${b1}$ и $q = ${q}$.`,
        options,
        correctIndex,
        hints: isEn
          ? [`Terms: $${b1}, ${b1 * 2}, ${b1 * 4}, ${b1 * 8}$.`, `Add them together.`, `Check sum.`]
          : [`Члены прогрессии: $${b1}, ${b1 * 2}, ${b1 * 4}, ${b1 * 8}$.`, `Сложи их.`, `Проверь вычисление.`],
        explanation: `Сумма первых 4 членов: $${b1} + ${b1 * 2} + ${b1 * 4} + ${b1 * 8} = ${sumGeom}$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const a1 = randInt(1, 5);
      const d = randInt(2, 4);
      const n = 4;
      const an = a1 + d * (n - 1);
      const sum = ((a1 + an) * n) / 2;
      const correct = `$${sum}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${an * n}$`, `$${sum + d}$`, `$${a1 * n}$`],
        lang
      );
      return {
        patternId: 'm6_s3',
        variantTag: 'arith-sum-4',
        prompt: isEn
          ? `Find $S_4$ for arithmetic progression with $a_1 = ${a1}$, $d = ${d}$.`
          : `Найдите сумму четырёх первых членов арифметической прогрессии ($a_1 = ${a1}$, $d = ${d}$).`,
        options,
        correctIndex,
        hints: isEn
          ? [`$a_4 = ${a1} + 3 \\cdot ${d} = ${an}$.`, `$S_4 = \\frac{${a1} + ${an}}{2} \\cdot 4$.`, `Compute.`]
          : [`Четвёртый член: $a_4 = ${a1} + 3 \\cdot ${d} = ${an}$.`, `$S_4 = \\frac{${a1} + ${an}}{2} \\cdot 4$.`, `Посчитай.`],
        explanation: `$a_4 = ${an}$, $S_4 = \\frac{${a1} + ${an}}{2} \\cdot 4 = ${sum}$.`
      };
    }
  ]),

  m7_s1: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
      const x = randInt(1, 5);
      const y = randInt(1, 5);
      const sum = x + y;
      const diff = x - y;
      const correct = `$(${x}; ${y})$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$(${y}; ${x})$`, `$(${x}; -${y})$`, `$(${-x}; ${y})$`],
        lang
      );
      return {
        patternId: 'm7_s1',
        variantTag: 'sys-add-xy',
        prompt: isEn
          ? `Solve: $$\\begin{cases} x + y = ${sum} \\\\ x - y = ${diff} \\end{cases}$$`
          : `Решите систему уравнений: $$\\begin{cases} x + y = ${sum} \\\\ x - y = ${diff} \\end{cases}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Add equations: $2x = ${sum + diff}$.`, `Find $x = ${x}$.`, `Then $y = ${sum} - ${x} = ${y}$.`]
          : [`Сложи уравнения: $2x = ${sum + diff}$.`, `Найди $x = ${x}$.`, `Подставь и найди $y = ${y}$.`],
        explanation: `$2x = ${sum + diff} \\Rightarrow x = ${x}$, $y = ${y}$. Ответ: $(${x}; ${y})$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const x = randInt(2, 5);
      const y = randInt(1, 4);
      const rhs1 = 2 * x + y;
      const rhs2 = x + y;
      const correct = `$(${x}; ${y})$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$(${y}; ${x})$`, `$(${x + 1}; ${y - 1})$`, `$(${x}; ${y + 1})$`],
        lang
      );
      return {
        patternId: 'm7_s1',
        variantTag: 'sys-sub-eliminate',
        prompt: isEn
          ? `Solve: $$\\begin{cases} 2x + y = ${rhs1} \\\\ x + y = ${rhs2} \\end{cases}$$`
          : `Решите систему уравнений: $$\\begin{cases} 2x + y = ${rhs1} \\\\ x + y = ${rhs2} \\end{cases}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Subtract second equation from first.`, `$y$ cancels: $x = ${rhs1} - ${rhs2} = ${x}$.`, `Find $y = ${rhs2} - ${x}$.`]
          : [`Вычти второе уравнение из первого.`, `Переменная $y$ уходит: $x = ${rhs1} - ${rhs2} = ${x}$.`, `Найди $y = ${rhs2} - ${x} = ${y}$.`],
        explanation: `Вычитая уравнения, получаем $x = ${x}$, затем $y = ${y}$. Ответ: $(${x}; ${y})$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const x = randInt(1, 4);
      const y = randInt(2, 6);
      const rhs1 = x + 2 * y;
      const rhs2 = x - y;
      const correct = `$(${x}; ${y})$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$(${y}; ${x})$`, `$(${x}; -${y})$`, `$(${-x}; ${y})$`],
        lang
      );
      return {
        patternId: 'm7_s1',
        variantTag: 'sys-two-y',
        prompt: isEn
          ? `Solve: $$\\begin{cases} x + 2y = ${rhs1} \\\\ x - y = ${rhs2} \\end{cases}$$`
          : `Решите систему уравнений: $$\\begin{cases} x + 2y = ${rhs1} \\\\ x - y = ${rhs2} \\end{cases}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Subtract second from first: $3y = ${rhs1 - rhs2}$.`, `So $y = ${y}$.`, `Then $x = ${rhs2} + ${y} = ${x}$.`]
          : [`Вычти второе уравнение из первого: $3y = ${rhs1 - rhs2}$.`, `Отсюда $y = ${y}$.`, `Тогда $x = ${rhs2} + ${y} = ${x}$.`],
        explanation: `$3y = ${rhs1 - rhs2} \\Rightarrow y = ${y}$, $x = ${x}$. Ответ: $(${x}; ${y})$.`
      };
    }
  ]),

  m7_s2: makeVariantGenerator([
    (lang) => {
      const isEn = lang === 'en';
      const p1 = randInt(25, 45);
      const p2 = randInt(15, 30);
      const total1 = 2 * p1 + p2;
      const total2 = p1 + 2 * p2;
      const correct = isEn
        ? `Notebook $${p1}, pen $${p2}`
        : `Тетрадь ${p1} руб., ручка ${p2} руб.`;
      const { options, correctIndex } = buildOptions(
        correct,
        [
          isEn ? `Notebook $${p2}, pen $${p1}` : `Тетрадь ${p2} руб., ручка ${p1} руб.`,
          isEn ? `Notebook $${p1 + 5}, pen $${p2 - 5}` : `Тетрадь ${p1 + 5} руб., ручка ${p2 - 5} руб.`,
          isEn ? `Notebook $${p1 - 5}, pen $${p2 + 5}` : `Тетрадь ${p1 - 5} руб., ручка ${p2 + 5} руб.`
        ],
        lang
      );
      return {
        patternId: 'm7_s2',
        variantTag: 'word-shop',
        prompt: isEn
          ? `2 notebooks and 1 pen cost $${total1}$, 1 notebook and 2 pens cost $${total2}$. Find each price.`
          : `За 2 тетради и 1 ручку заплатили $${total1}$ руб., а за 1 тетрадь и 2 ручки — $${total2}$ руб. Сколько стоят тетрадь и ручка?`,
        options,
        correctIndex,
        hints: isEn
          ? [`$2x + y = ${total1}$ and $x + 2y = ${total2}$.`, `Add both: $3(x + y) = ${total1 + total2}$.`, `Find $x$ and $y$.`]
          : [`Составляй систему: $2x + y = ${total1}$ и $x + 2y = ${total2}$.`, `Сложи уравнения: $3(x + y) = ${total1 + total2}$.`, `Найди $x$ и $y$.`],
        explanation: `Тетрадь стоит ${p1} ${isEn ? '' : 'руб.'}, ручка — ${p2} ${isEn ? '' : 'руб.'}.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const x = randInt(2, 5);
      const y = randInt(1, 4);
      const sumSq = x * x + y * y;
      const sumLin = x + y;
      const correct = isEn ? `$(${x}; ${y})$ and $(${y}; ${x})$` : `$(${x}; ${y})$ и $(${y}; ${x})$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$(${x}; ${y})$`, `$(${-x}; ${-y})$`, `$(${sumLin}; ${sumSq})$`],
        lang
      );
      return {
        patternId: 'm7_s2',
        variantTag: 'nonlinear-sum-sq',
        prompt: isEn
          ? `Solve: $$\\begin{cases} x + y = ${sumLin} \\\\ x^2 + y^2 = ${sumSq} \\end{cases}$$`
          : `Решите систему уравнений: $$\\begin{cases} x + y = ${sumLin} \\\\ x^2 + y^2 = ${sumSq} \\end{cases}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`Express $y = ${sumLin} - x$.`, `Substitute into $x^2 + y^2 = ${sumSq}$.`, `Roots are $${x}$ and $${y}$.`]
          : [`Вырази $y = ${sumLin} - x$.`, `Подставь во второе уравнение: $x^2 + (${sumLin} - x)^2 = ${sumSq}$.`, `Получишь пары $(${x}; ${y})$ и $(${y}; ${x})$.`],
        explanation: `Решения системы: пары $(${x}; ${y})$ и $(${y}; ${x})$.`
      };
    },
    (lang) => {
      const isEn = lang === 'en';
      const x = randInt(2, 6);
      const y = randInt(1, 4);
      const prod = x * y;
      const diff = x - y;
      const correct = `$(${x}; ${y})$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$(${y}; ${x})$`, `$(${-x}; -${y})$`, `$(${prod}; ${diff})$`],
        lang
      );
      return {
        patternId: 'm7_s2',
        variantTag: 'nonlinear-prod-diff',
        prompt: isEn
          ? `Find positive pair $(x; y)$ with $x > y$: $$\\begin{cases} x - y = ${diff} \\\\ x \\cdot y = ${prod} \\end{cases}$$`
          : `Найдите пару положительных чисел $(x; y)$ при $x > y$: $$\\begin{cases} x - y = ${diff} \\\\ x \\cdot y = ${prod} \\end{cases}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [`$x = y + ${diff}$.`, `Substitute: $(y + ${diff})y = ${prod}$.`, `Pick positive $y = ${y}$ and $x = ${x}$.`]
          : [`Вырази $x = y + ${diff}$.`, `Подставь во второе уравнение: $y(y + ${diff}) = ${prod}$.`, `Подходят положительные $y = ${y}$ и $x = ${x}$.`],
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
    gradeEn: 'Grade 8',
    title: 'Рациональные дроби, степени и модули',
    titleEn: 'Rational Fractions, Powers & Absolute Value',
    description:
      'Сокращение дробей, свойства степеней, отрицательные показатели, сложение дробей и уравнения с модулем.',
    descriptionEn:
      'Simplifying fractions, exponent rules, negative exponents, adding fractions, and absolute value equations.',
    color: 'from-sky-500 to-blue-600',
    sublevels: [
      {
        id: 'm1_s1',
        title: 'Сокращение рациональных дробей',
        titleEn: 'Simplifying Rational Fractions',
        generatorKey: 'm1_s1',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Чтобы сократить дробь с многочленами, сначала разложи числитель и знаменатель на множители (вынеси общий множитель или примени ФСУ: $a^2 - b^2 = (a - b)(a + b)$, $(a - b)^2 = a^2 - 2ab + b^2$), а затем сократи одинаковые множители.',
        theoryEn:
          'To simplify a rational expression, factor the numerator and denominator first, then cancel common factors.'
      },
      {
        id: 'm1_s2',
        title: 'Свойства степеней с целым показателем',
        titleEn: 'Integer Exponent Rules',
        generatorKey: 'm1_s2',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'При одинаковом основании $a \\neq 0$: $a^m \\cdot a^n = a^{m+n}$, $\\frac{a^m}{a^n} = a^{m-n}$ и $(a^m)^n = a^{mn}$. Сначала выполни действие в числителе или возведение в степень, а затем подели.',
        theoryEn:
          'For matching base $a \\neq 0$: $a^m \\cdot a^n = a^{m+n}$, $\\frac{a^m}{a^n} = a^{m-n}$, and $(a^m)^n = a^{mn}$.'
      },
      {
        id: 'm1_s3',
        title: 'Отрицательные степени чисел',
        titleEn: 'Negative Exponents',
        generatorKey: 'm1_s3',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Отрицательный показатель означает переход к обратной дроби: $a^{-n} = \\frac{1}{a^n}$ ($a \\neq 0$). Минус в показателе меняет положение числа (числитель ↔ знаменатель), но сам по себе не делает результат отрицательным.',
        theoryEn:
          'A negative exponent means taking the reciprocal: $a^{-n} = \\frac{1}{a^n}$ ($a \\neq 0$).'
      },
      {
        id: 'm1_s4',
        title: 'Сложение и вычитание дробей',
        titleEn: 'Adding & Subtracting Fractions',
        generatorKey: 'm1_s4',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Если знаменатели одинаковые, числители складывают или вычитают, оставляя знаменатель прежним. Если знаменатели разные, сначала приводят дроби к общему знаменателю ($\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{ad \\pm bc}{bd}$), а в конце сокращают полученную дробь.',
        theoryEn:
          'Combine over a common denominator, add/subtract numerators, and reduce the resulting fraction.'
      },
      {
        id: 'm1_s5',
        title: 'Простейшие уравнения с модулем',
        titleEn: 'Basic Absolute Value Equations',
        generatorKey: 'm1_s5',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Модуль числа $|x|$ равен расстоянию от $0$ до $x$ на координатной прямой. При $a > 0$ уравнение $|x| = a$ имеет два корня: $x = a$ и $x = -a$; при $a < 0$ решений нет.',
        theoryEn:
          'For $a > 0$, $|x| = a$ has two solutions: $x = a$ and $x = -a$; for $a < 0$, there are no real solutions.'
      }
    ]
  },
  {
    id: 'mod2',
    grade: '8 класс',
    gradeEn: 'Grade 8',
    title: 'Квадратные корни',
    titleEn: 'Square Roots & Radicals',
    description: 'Вычисление радикалов, вынесение множителя из-под корня и действия с подобными корнями.',
    descriptionEn: 'Evaluating radicals, simplifying square roots, and combining like radicals.',
    color: 'from-cyan-500 to-teal-600',
    sublevels: [
      {
        id: 'm2_s1',
        title: 'Вычисление корней и $\\sqrt{a^2}$',
        titleEn: 'Evaluating Roots & $\\sqrt{a^2}$',
        generatorKey: 'm2_s1',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Арифметический квадратный корень из числа всегда неотрицателен: $\\sqrt{a^2} = |a|$. При произведении корней можно сначала извлечь каждый корень или перемножить числа под общим корнем: $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$.',
        theoryEn:
          'The principal square root is always non-negative: $\\sqrt{a^2} = |a|$ and $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$.'
      },
      {
        id: 'm2_s2',
        title: 'Вынесение множителя из-под корня',
        titleEn: 'Simplifying Square Roots',
        generatorKey: 'm2_s2',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Разложи подкоренное число так, чтобы выделить полный квадрат: $\\sqrt{k^2 \\cdot m} = k\\sqrt{m}$ при $k \\ge 0, m \\ge 0$. Под корнем остаётся множитель, из которого целый корень уже не извлекается.',
        theoryEn:
          'Factor out a square number from under the radical: $\\sqrt{k^2 \\cdot m} = k\\sqrt{m}$.'
      },
      {
        id: 'm2_s3',
        title: 'Сложение и вычитание радикалов',
        titleEn: 'Combining Like Radicals',
        generatorKey: 'm2_s3',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Складывать и вычитать можно только подобные радикалы — с одинаковым подкоренным выражением: $p\\sqrt{m} + q\\sqrt{m} - r\\sqrt{m} = (p + q - r)\\sqrt{m}$. Само число под корнем при этом не меняется.',
        theoryEn:
          'Only like radicals (with the same radicand) can be combined: $p\\sqrt{m} + q\\sqrt{m} - r\\sqrt{m} = (p + q - r)\\sqrt{m}$.'
      }
    ]
  },
  {
    id: 'mod3',
    grade: '8–9 класс',
    gradeEn: 'Grades 8–9',
    title: 'Квадратные уравнения и ФСУ',
    titleEn: 'Quadratic Equations & Identities',
    description:
      'Неполные уравнения, скобки с ФСУ, дискриминант и теорема Виета, дробно-рациональные уравнения и текстовые задачи.',
    descriptionEn:
      'Incomplete quadratics, special products, discriminant, Vieta formulas, rational equations, and word problems.',
    color: 'from-indigo-500 to-violet-600',
    sublevels: [
      {
        id: 'm3_s1',
        title: 'Неполные квадратные уравнения',
        titleEn: 'Incomplete Quadratic Equations',
        generatorKey: 'm3_s1',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'В уравнении $x^2 - c = 0$ при $c > 0$ получаем два корня $x = \\pm\\sqrt{c}$, а при $x^2 + c = 0$ ($c > 0$) действительных корней нет. В уравнении вида $x^2 - ax = 0$ вынеси $x$ за скобку: $x(x - a) = 0 \\Rightarrow x = 0$ или $x = a$.',
        theoryEn:
          'For $x^2 - c = 0$ ($c > 0$), $x = \\pm\\sqrt{c}$; for $x^2 - ax = 0$, factor out $x$: $x(x - a) = 0$.'
      },
      {
        id: 'm3_s2',
        title: 'Уравнения со скобками и ФСУ',
        titleEn: 'Equations with Special Products',
        generatorKey: 'm3_s2',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Сначала раскрой скобки по ФСУ: $(a - b)(a + b) = a^2 - b^2$ и $(a - b)^2 = a^2 - 2ab + b^2$. Затем перенеси слагаемые, приведи подобные и реши получившееся уравнение.',
        theoryEn:
          'Expand special products first, combine like terms, and solve the resulting equation.'
      },
      {
        id: 'm3_s3',
        title: 'Дискриминант и теорема Виета',
        titleEn: 'Discriminant & Vieta’s Theorem',
        generatorKey: 'm3_s3',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Для $ax^2 + bx + c = 0$ дискриминант $D = b^2 - 4ac$, а корни при $D \\ge 0$ равны $x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a}$. В приведённом уравнении $x^2 + px + q = 0$ по теореме Виета $x_1 + x_2 = -p$ и $x_1 \\cdot x_2 = q$.',
        theoryEn:
          'For $ax^2 + bx + c = 0$, $D = b^2 - 4ac$ and $x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a}$.'
      },
      {
        id: 'm3_s4',
        title: 'Текстовые задачи на уравнения',
        titleEn: 'Equation Word Problems',
        generatorKey: 'm3_s4',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Обозначь неизвестную величину за $x$, составь уравнение по условию (например, $x(x + 1) = S$ для последовательных чисел или $S = v \\cdot t$ для движения), реши его и отбери ответ, имеющий физический/числовой смысл.',
        theoryEn:
          'Define a variable $x$, write an equation from the word problem, solve it, and select valid solutions.'
      },
      {
        id: 'm3_s5',
        title: 'Дробно-рациональные уравнения и ОДЗ',
        titleEn: 'Rational Equations & Domain',
        generatorKey: 'm3_s5',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Дробь равна нулю, когда её числитель равен нулю, а знаменатель не равен нулю ($\\text{ОДЗ}$). Найди корни числителя и обязательно проверь, не обращают ли они знаменатель в ноль.',
        theoryEn:
          'A fraction equals zero when its numerator is zero and its denominator is not zero.'
      }
    ]
  },
  {
    id: 'mod4',
    grade: '8–9 класс',
    gradeEn: 'Grades 8–9',
    title: 'Неравенства и системы неравенств',
    titleEn: 'Inequalities & Systems of Inequalities',
    description:
      'Линейные неравенства со сменой знака, квадратные неравенства методом интервалов и системы неравенств.',
    descriptionEn: 'Linear inequalities, quadratic inequalities, and systems of inequalities.',
    color: 'from-amber-500 to-orange-600',
    sublevels: [
      {
        id: 'm4_s1',
        title: 'Линейные неравенства',
        titleEn: 'Linear Inequalities',
        generatorKey: 'm4_s1',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Линейные неравенства решаются как уравнения, но при умножении или делении обеих частей на отрицательное число знак неравенства разворачивается на противоположный ($>$ на $<$, и наоборот).',
        theoryEn:
          'Flip the inequality sign whenever you multiply or divide both sides by a negative number.'
      },
      {
        id: 'm4_s2',
        title: 'Квадратные неравенства',
        titleEn: 'Quadratic Inequalities',
        generatorKey: 'm4_s2',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Найди корни квадратного трёхчлена, отметь их на числовой прямой и определи знак выражения на каждом интервале. Для $(x - r)(x + r) > 0$ подходят крайние интервалы $(-\\infty; -r) \\cup (r; +\\infty)$.',
        theoryEn:
          'Find roots, mark them on a number line, and pick intervals with the required sign.'
      },
      {
        id: 'm4_s3',
        title: 'Системы неравенств',
        titleEn: 'Systems of Inequalities',
        generatorKey: 'm4_s3',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Решение системы неравенств — это пересечение решений всех входящих в неё неравенств (значения $x$, которые подходят сразу под каждое условие).',
        theoryEn:
          'The solution to a system of inequalities is the intersection of all solution sets.'
      }
    ]
  },
  {
    id: 'mod5',
    grade: '8–9 класс',
    gradeEn: 'Grades 8–9',
    title: 'Функции и графики',
    titleEn: 'Functions & Graphs',
    description: 'Парабола, направление ветвей, ось симметрии, пересечение с осями и гипербола.',
    descriptionEn: 'Parabolas, axis of symmetry, intercepts, and hyperbolas.',
    color: 'from-fuchsia-500 to-pink-600',
    sublevels: [
      {
        id: 'm5_s1',
        title: 'Парабола: ветви и точка на $Oy$',
        titleEn: 'Parabola: Direction & $y$-Intercept',
        generatorKey: 'm5_s1',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'В квадратичной функции $y = ax^2 + bx + c$ знак коэффициента $a$ определяет направление ветвей ($a > 0$ — вверх, $a < 0$ — вниз). Точка пересечения с осью $Oy$ находится при $x = 0$ и имеет координаты $(0; c)$.',
        theoryEn:
          'For $y = ax^2 + bx + c$, $a$ sets branch direction and $(0; c)$ is the $y$-intercept.'
      },
      {
        id: 'm5_s2',
        title: 'Коэффициент прямой и ось параболы',
        titleEn: 'Slope Coefficient & Axis of Symmetry',
        generatorKey: 'm5_s2',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Если график проходит через точку $A(x; y)$, подставь её координаты в формулу функции и найди неизвестный параметр. Ось симметрии параболы задаётся прямой $x = x_0$, где $x_0 = -\\frac{b}{2a}$.',
        theoryEn:
          'Substitute $(x; y)$ to find an unknown parameter; axis of symmetry is $x = -\\frac{b}{2a}$.'
      },
      {
        id: 'm5_s3',
        title: 'Гипербола $y = k/x$ и четверти',
        titleEn: 'Hyperbola $y = k/x$ & Quadrants',
        generatorKey: 'm5_s3',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'График обратной пропорциональности $y = \\frac{k}{x}$ ($x \\neq 0$) — гипербола. При $k > 0$ ветви лежат в I и III четвертях, при $k < 0$ — во II и IV. Значение функции в точке находится прямой подстановкой $x$.',
        theoryEn:
          'For $y = \\frac{k}{x}$ ($x \\neq 0$), branches lie in Quadrants I & III ($k > 0$) or II & IV ($k < 0$).'
      }
    ]
  },
  {
    id: 'mod6',
    grade: '9 класс',
    gradeEn: 'Grade 9',
    title: 'Прогрессии',
    titleEn: 'Sequences & Progressions',
    description: 'Арифметическая и геометрическая прогрессии, $n$-й член и сумма первых членов.',
    descriptionEn: 'Arithmetic and geometric progressions, $n$-th term, and sum formulas.',
    color: 'from-emerald-500 to-green-600',
    sublevels: [
      {
        id: 'm6_s1',
        title: 'Арифметическая прогрессия ($a_n$)',
        titleEn: 'Arithmetic Progression ($a_n$)',
        generatorKey: 'm6_s1',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'В арифметической прогрессии каждый следующий член получается прибавлением постоянной разности $d$: формула $n$-го члена $a_n = a_1 + d(n - 1)$.',
        theoryEn:
          'In an arithmetic progression, $a_n = a_1 + d(n - 1)$.'
      },
      {
        id: 'm6_s2',
        title: 'Геометрическая прогрессия ($b_n$)',
        titleEn: 'Geometric Progression ($b_n$)',
        generatorKey: 'm6_s2',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'В геометрической прогрессии каждый следующий член получается умножением на постоянный знаменатель $q$: формула $n$-го члена $b_n = b_1 \\cdot q^{n - 1}$.',
        theoryEn:
          'In a geometric progression, $b_n = b_1 \\cdot q^{n - 1}$.'
      },
      {
        id: 'm6_s3',
        title: 'Сумма членов прогрессии ($S_n$)',
        titleEn: 'Sum of Progressions ($S_n$)',
        generatorKey: 'm6_s3',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Сумма первых $n$ членов арифметической прогрессии равна $S_n = \\frac{a_1 + a_n}{2} \\cdot n$. Для геометрической прогрессии при $q \\neq 1$ применяется формула $S_n = \\frac{b_1(q^n - 1)}{q - 1}$.',
        theoryEn:
          'Arithmetic sum: $S_n = \\frac{a_1 + a_n}{2} \\cdot n$. Geometric sum ($q \\neq 1$): $S_n = \\frac{b_1(q^n - 1)}{q - 1}$.'
      }
    ]
  },
  {
    id: 'mod7',
    grade: '8–9 класс',
    gradeEn: 'Grades 8–9',
    title: 'Системы уравнений',
    titleEn: 'Systems of Equations',
    description: 'Системы линейных и нелинейных уравнений, метод сложения и текстовые задачи.',
    descriptionEn: 'Linear and nonlinear systems, elimination method, and word problems.',
    color: 'from-rose-500 to-red-600',
    sublevels: [
      {
        id: 'm7_s1',
        title: 'Системы линейных уравнений',
        titleEn: 'Systems of Linear Equations',
        generatorKey: 'm7_s1',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Метод сложения позволяет сложить или вычесть уравнения системы, чтобы исключить одну переменную, найти значение другой и затем подставить его обратно для нахождения пары $(x; y)$.',
        theoryEn:
          'Elimination adds or subtracts equations to cancel one variable, then finds $(x; y)$.'
      },
      {
        id: 'm7_s2',
        title: 'Нелинейные системы и текстовые задачи',
        titleEn: 'Nonlinear Systems & Word Problems',
        generatorKey: 'm7_s2',
        count: TASKS_PER_SUBLEVEL,
        theory:
          'Вырази одну переменную из линейного уравнения и подставь во второе уравнение (или составь систему по условию текстовой задачи), чтобы найти все пары решений.',
        theoryEn:
          'Express one variable and substitute into the second equation to find solution pairs.'
      }
    ]
  }
];

function getModuleTitle(mod, lang) {
  return lang === 'en' && mod.titleEn ? mod.titleEn : mod.title;
}

function getModuleDescription(mod, lang) {
  return lang === 'en' && mod.descriptionEn ? mod.descriptionEn : mod.description;
}

function getModuleGrade(mod, lang) {
  return lang === 'en' && mod.gradeEn ? mod.gradeEn : mod.grade;
}

function getSublevelTitle(sub, lang) {
  return lang === 'en' && sub.titleEn ? sub.titleEn : sub.title;
}

function getSublevelTheory(sub, lang) {
  return lang === 'en' && sub.theoryEn ? sub.theoryEn : sub.theory;
}

function findLessonMetaByGeneratorKey(genKey) {
  for (const mod of CURRICULUM) {
    const sub = mod.sublevels.find((s) => s.generatorKey === genKey || s.id === genKey);
    if (sub) return { module: mod, sublevel: sub };
  }
  return { module: CURRICULUM[0], sublevel: CURRICULUM[0].sublevels[0] };
}

function generateTaskByKey(key, lang = 'ru', variantIndex = null) {
  const gen = TASK_GENERATORS[key] || TASK_GENERATORS.m3_s3;
  return gen(lang, variantIndex);
}

// Большие задачи (индексы 9..11) — только по текущей микротеме, без ссылок на прошлые темы.
function buildBigCurrentTopicTask(key, complexIdx, complexCount, lang = 'ru') {
  const isEn = lang === 'en';
  const tierLabel = isEn
    ? `Extended problem ${complexIdx + 1}/${complexCount}`
    : `Большая задача ${complexIdx + 1}/${complexCount}`;

  if (key === 'm1_s1') {
    const a = randInt(2, 6);
    const b = randInt(2, 5);
    const correct = `$\\frac{x - ${a}}{${b}}$`;
    const { options, correctIndex } = buildOptions(
      correct,
      [`$\\frac{x + ${a}}{${b}}$`, `$\\frac{x - ${a}}{${b * a}}$`, `$\\frac{1}{${b}}$`],
      lang
    );
    return {
      patternId: key,
      variantTag: 'big-m1-s1',
      prompt: isEn
        ? `Factor both numerator and denominator completely and simplify: $$\\frac{(x^2 - ${a * a})(x + ${a})}{${b}(x + ${a})^2}$$`
        : `Разложи числитель и знаменатель на множители и сократи дробь: $$\\frac{(x^2 - ${a * a})(x + ${a})}{${b}(x + ${a})^2}$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Write $x^2 - ${a * a} = (x - ${a})(x + ${a})$.`,
            `Numerator becomes $(x - ${a})(x + ${a})^2$.`,
            `Cancel $(x + ${a})^2$ with the denominator.`
          ]
        : [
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
    const { options, correctIndex } = buildOptions(
      correct,
      [`$a^{${p1 + p2 + p3 - p4}}$`, `$a^{${p1 * p2 + p3 + p4}}$`, `$a^{${ansPow + 2}}$`],
      lang
    );
    return {
      patternId: key,
      variantTag: 'big-m1-s2',
      prompt: isEn
        ? `Simplify in several steps: $$\\frac{(a^{${p1}})^{${p2}} \\cdot a^{${p3}}}{a^{${p4}}}$$`
        : `Выполни преобразования по шагам: $$\\frac{(a^{${p1}})^{${p2}} \\cdot a^{${p3}}}{a^{${p4}}}$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `First $(a^{${p1}})^{${p2}} = a^{${p1 * p2}}$.`,
            `Multiply by $a^{${p3}}$: add exponents to get $${p1 * p2 + p3}$.`,
            `Subtract $${p4}$ for division.`
          ]
        : [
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
    const { options, correctIndex } = buildOptions(
      correct,
      [`$\\frac{1}{${ans}}$`, `$-${ans}$`, `$${Math.pow(base, Math.max(1, ansPow - 1))}$`],
      lang
    );
    return {
      patternId: key,
      variantTag: 'big-m1-s3',
      prompt: isEn
        ? `Simplify and compute the value: $$\\frac{${base}^{-2} \\cdot ${base}^{3}}{${base}^{-1}}$$`
        : `Упростите и найдите числовое значение: $$\\frac{${base}^{-2} \\cdot ${base}^{3}}{${base}^{-1}}$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Numerator: $-2 + 3 = 1$, so $${base}^{1}$.`,
            `Divide by $${base}^{-1}$: $1 - (-1) = 2$.`,
            `Compute $${base}^{2}$.`
          ]
        : [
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
    const { options, correctIndex } = buildOptions(
      correct,
      [`$\\frac{${a + c}x}{${b}}$`, `$\\frac{${numCoeff}x}{2${b}}$`, `$\\frac{${a * c}x}{${b}}$`],
      lang
    );
    return {
      patternId: key,
      variantTag: 'big-m1-s4',
      prompt: isEn
        ? `Combine into a single fraction: $$${a}x + \\frac{${c}x}{${b}}$$`
        : `Приведите к общему знаменателю и сложите: $$${a}x + \\frac{${c}x}{${b}}$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Write $${a}x$ as $\\frac{${a}x}{1}$.`,
            `Multiply numerator and denominator by $${b}$: $\\frac{${a * b}x}{${b}}$.`,
            `Add $${c}x$ in the numerator.`
          ]
        : [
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
    const correct = isEn ? `$${r1}$ and $${r2}$` : `$${r1}$ и $${r2}$`;
    const { options, correctIndex } = buildOptions(
      correct,
      [`$${r1}$ and $${-r2}$`, `$${dist}$ and $-${dist}$`, isEn ? 'no real roots' : 'корней нет'],
      lang
    );
    return {
      patternId: key,
      variantTag: 'big-m1-s5',
      prompt: isEn
        ? `Isolate the absolute value first, then solve: $$|x - ${shift}| + 3 = ${dist + 3}$$`
        : `Сначала вырази модуль, затем реши уравнение: $$|x - ${shift}| + 3 = ${dist + 3}$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Subtract $3$ from both sides: $|x - ${shift}| = ${dist}$.`,
            `Solve $x - ${shift} = ${dist}$ and $x - ${shift} = -${dist}$.`,
            `Write both roots.`
          ]
        : [
            `Вычти $3$ из обеих частей: $|x - ${shift}| = ${dist}$.`,
            `Рассмотри два случая: $x - ${shift} = ${dist}$ и $x - ${shift} = -${dist}$.`,
            `Запиши оба корня.`
          ],
      explanation: `$|x - ${shift}| = ${dist} \\Rightarrow x_1 = ${r1},\\; x_2 = ${r2}$.`,
      difficultyTier: tierLabel,
      isComplexEnding: true
    };
  }

  const vTask = generateTaskByKey(key, lang, (complexIdx + 1) % 3);
  return {
    ...vTask,
    prompt: isEn
      ? `Multi-step problem: ${vTask.prompt}`
      : `Составное задание по теме: ${vTask.prompt}`,
    hints: [
      ...(Array.isArray(vTask.hints) ? vTask.hints : []),
      isEn
        ? 'Double-check signs and arithmetic at each step before choosing.'
        : 'На каждом шаге проверь знаки и арифметику перед выбором ответа.'
    ],
    difficultyTier: tierLabel,
    isComplexEnding: true
  };
}

function generateGraduatedTask(key, index, totalCount, lang = 'ru') {
  const isEn = lang === 'en';
  const baseCount = 4;
  const variedEnd = 9;
  const isComplexEnding = index >= variedEnd;

  if (index < baseCount) {
    const baseTask = generateTaskByKey(key, lang, index % 3);
    return {
      ...baseTask,
      difficultyTier: isEn ? `Core ${index + 1}/${baseCount}` : `Базовая ${index + 1}/${baseCount}`,
      isComplexEnding: false
    };
  }

  if (!isComplexEnding) {
    const variedIdx = index - baseCount;
    const variedTask = generateTaskByKey(key, lang, variedIdx);
    return {
      ...variedTask,
      difficultyTier: isEn
        ? `Varied ${variedIdx + 1}/${variedEnd - baseCount}`
        : `Разнообразная ${variedIdx + 1}/${variedEnd - baseCount}`,
      isComplexEnding: false
    };
  }

  const complexCount = Math.max(1, totalCount - variedEnd);
  const complexIdx = index - variedEnd;
  return buildBigCurrentTopicTask(key, complexIdx, complexCount, lang);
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
    const best = Math.min(sub.count, Math.max(0, Number(progress.sublevelStats?.[sub.id]?.bestCorrect || 0)));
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

function computeWeakTopics(progress, lang = 'ru') {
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
          moduleTitle: getModuleTitle(mod, lang),
          sublevelId: sub.id,
          sublevelTitle: getSublevelTitle(sub, lang),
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
          moduleTitle: getModuleTitle(mod, lang),
          sublevelId: sub.id,
          sublevelTitle: getSublevelTitle(sub, lang),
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
  lang: 'ru',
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
          bestCorrect: typeof v.bestCorrect === 'number' && v.bestCorrect >= 0 ? Math.floor(v.bestCorrect) : 0,
          lastCorrect: typeof v.lastCorrect === 'number' && v.lastCorrect >= 0 ? Math.floor(v.lastCorrect) : 0,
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
    lang: rawObj.lang === 'en' ? 'en' : 'ru',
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
    lang: incoming.lang || current.lang || 'ru',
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
function ExportSummaryBar({ titleText, lines, filenamePrefix, lang }) {
  const [copied, setCopied] = useState(false);

  const reportText = useMemo(() => {
    const dateStr = new Date().toLocaleDateString(lang === 'en' ? 'en-US' : 'ru-RU');
    return [`=== ${titleText} (${dateStr}) ===`, ...lines].join('\n');
  }, [titleText, lines, lang]);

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
        <span>{lang === 'en' ? 'Export session summary:' : 'Экспорт итогов:'}</span>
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
          {copied
            ? lang === 'en'
              ? 'Copied'
              : 'Скопировано'
            : lang === 'en'
              ? 'Copy summary'
              : 'Скопировать отчёт'}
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
          {lang === 'en' ? 'Save .txt' : 'Скачать .txt'}
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// 8. МОДАЛЬНЫЕ ОКНА: СПРАВОЧНИК ФОРМУЛ (С ПОИСКОМ) И ПЕРЕНОС ПРОГРЕССА
// ============================================================================
function FormulaModal({ open, onClose, lang, accentTextColor }) {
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
    const secTitleMatch =
      getFormulaSectionTitle(sec, lang).toLowerCase().includes(q) ||
      sec.title.toLowerCase().includes(q) ||
      (sec.titleEn && sec.titleEn.toLowerCase().includes(q));

    const matchedItems = sec.items.filter((item) => {
      const nameStr = `${item.name} ${item.nameEn || ''} ${getFormulaItemName(item, lang)}`.toLowerCase();
      const noteStr = `${item.note} ${item.noteEn || ''} ${getFormulaItemNote(item, lang)}`.toLowerCase();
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
              <h2 className="text-base sm:text-lg font-bold truncate">
                {lang === 'en' ? 'Formulas & Rules Reference' : 'Справочник формул и правил'}
              </h2>
              <p style={{ color: 'var(--text-muted)' }} className="text-xs truncate">
                {lang === 'en'
                  ? 'Search formulas, rules, or pick a section'
                  : 'Быстрый поиск по формулам и правилам или выбор раздела'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label={lang === 'en' ? 'Close reference' : 'Закрыть справочник'}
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
            placeholder={
              lang === 'en'
                ? 'Search discriminant, Vieta, progression, root, fraction...'
                : 'Поиск: дискриминант, Виет, прогрессия, корень, дробь...'
            }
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
              aria-label={lang === 'en' ? 'Clear search' : 'Очистить поиск'}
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
            {lang === 'en' ? 'All sections' : 'Все разделы'}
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
                <MathText text={getFormulaSectionTitle(sec, lang)} />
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
              <div className="font-semibold">
                {lang === 'en' ? 'No matching formulas found' : 'Ничего не найдено по запросу'}
              </div>
              <button
                onClick={() => {
                  setQuery('');
                  setActiveTab('all');
                }}
                style={{ color: 'var(--accent-text)' }}
                className="text-xs font-semibold underline cursor-pointer"
              >
                {lang === 'en' ? 'Reset filters' : 'Сбросить поиск и фильтр'}
              </button>
            </div>
          ) : (
            visibleSections.map((sec) => (
              <div key={sec.id} className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-bold">
                    <MathText text={getFormulaSectionTitle(sec, lang)} />
                  </h3>
                  <span
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent-text)'
                    }}
                    className="text-xs font-semibold px-2.5 py-1 rounded-lg shrink-0"
                  >
                    {getFormulaSectionBadge(sec, lang)}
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
                        <MathText text={getFormulaItemName(item, lang)} />
                      </div>
                      <div className="text-base sm:text-lg font-semibold">
                        <MathText text={item.formula} />
                      </div>
                      <p style={{ color: 'var(--text-secondary)' }} className="text-xs sm:text-sm">
                        <MathText text={getFormulaItemNote(item, lang)} />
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

function SyncTransferModal({ open, onClose, progress, onImportProgress, lang, accentTextColor }) {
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
        text: lang === 'en' ? 'Progress code copied to clipboard.' : 'Код прогресса скопирован в буфер обмена.'
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatusMsg({
        type: 'err',
        text:
          lang === 'en'
            ? 'Could not copy automatically — select the code manually.'
            : 'Не удалось скопировать автоматически — выдели код вручную.'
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
        text: lang === 'en' ? 'Backup file downloaded.' : 'Файл резервной копии сохранён.'
      });
    } catch {
      setStatusMsg({
        type: 'err',
        text: lang === 'en' ? 'Could not download file.' : 'Не удалось скачать файл.'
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
        text: lang === 'en' ? 'Progress imported and merged!' : 'Прогресс успешно загружен и объединён!'
      });
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text:
          err instanceof Error
            ? err.message
            : lang === 'en'
              ? 'Invalid progress code.'
              : 'Ошибка чтения кода прогресса.'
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
        text: lang === 'en' ? 'Could not read file.' : 'Не удалось прочитать файл.'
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
                {lang === 'en' ? 'Transfer Progress Across Devices' : 'Перенос прогресса между устройствами'}
              </h2>
              <p style={{ color: 'var(--text-muted)' }} className="text-xs truncate">
                {lang === 'en'
                  ? 'Desktop ↔ phone ↔ another browser, no account required'
                  : 'ПК ↔ телефон ↔ другой браузер без регистрации'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label={lang === 'en' ? 'Close transfer modal' : 'Закрыть окно переноса'}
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
              {lang === 'en' ? '1. Export from this device' : '1. Выгрузить прогресс с этого устройства'}
            </div>
            <p style={{ color: 'var(--text-muted)' }} className="text-xs sm:text-sm">
              {lang === 'en'
                ? 'Copy the code or download a backup file, send it to yourself, and paste it on another device.'
                : 'Скопируй код или скачай файл — отправь его себе в мессенджер и вставь на другом устройстве.'}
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
                {copied
                  ? lang === 'en'
                    ? 'Copied'
                    : 'Скопировано'
                  : lang === 'en'
                    ? 'Copy code'
                    : 'Скопировать код'}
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
                {lang === 'en' ? 'Download (.json)' : 'Скачать файл (.json)'}
              </button>
            </div>
          </div>

          <div style={{ borderColor: 'var(--border-subtle)' }} className="border-t pt-5 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-text)' }}>
              {lang === 'en' ? '2. Import on this device' : '2. Загрузить прогресс на этом устройстве'}
            </div>
            <textarea
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder={
                lang === 'en'
                  ? 'Paste a progress code from another device or JSON content...'
                  : 'Вставь сюда код прогресса с другого устройства или содержимое .json...'
              }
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
                {lang === 'en' ? 'Apply code' : 'Применить код'}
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
                {lang === 'en' ? 'Choose file' : 'Выбрать файл'}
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
// 9. ГЛАВНЫЙ ЭКРАН: СВОДКА, СЛАБЫЕ МЕСТА, ПОИСК, ЯЗЫК, ТЕМЫ И РАЗДЕЛЫ
// ============================================================================
function DashboardView({
  progress,
  lang,
  accentTextColor,
  onSelectLang,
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
  const weakTopics = useMemo(() => computeWeakTopics(progress, lang), [progress, lang]);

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
        getModuleTitle(mod, lang).toLowerCase().includes(q) ||
        getModuleDescription(mod, lang).toLowerCase().includes(q) ||
        mod.title.toLowerCase().includes(q) ||
        (mod.titleEn && mod.titleEn.toLowerCase().includes(q));

      const matchedSubs = mod.sublevels.filter((sub) => {
        const subText =
          `${sub.title} ${sub.titleEn || ''} ${getSublevelTitle(sub, lang)} ${getSublevelTheory(sub, lang)}`.toLowerCase();
        return modMatch || subText.includes(q);
      });

      return { ...mod, filteredSublevels: matchedSubs };
    }).filter((mod) => mod.filteredSublevels.length > 0);
  }, [gradeFilter, topicSearch, lang]);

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
      sublevelTitle: getSublevelTitle(found.sublevel, lang),
      taskIndex: taskIdx,
      savedCorrect,
      totalCount: found.sublevel.count
    };
  }, [progress.lastSession, lang]);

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
              {lang === 'en' ? 'Your Progress' : 'Твой прогресс'}
            </div>
            <h1 className="text-lg sm:text-xl font-bold">
              {lang === 'en'
                ? `${stats.coursePct}% completed (${stats.masteredCount} of ${stats.totalSublevels} topics)`
                : `Освоено ${stats.coursePct}% материала (${stats.masteredCount} из ${stats.totalSublevels} тем)`}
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
                {lang === 'en' ? 'Solved' : 'Решено задач'}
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
                {lang === 'en' ? 'Streak' : 'Серия'}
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
                {lang === 'en' ? 'Mastery' : 'Освоение'}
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
                {lang === 'en'
                  ? `Last session • problem ${resumeMeta.taskIndex + 1} of ${resumeMeta.totalCount} • solved: ${resumeMeta.savedCorrect}`
                  : `Последняя сессия • задача ${resumeMeta.taskIndex + 1} из ${resumeMeta.totalCount} • решено: ${resumeMeta.savedCorrect}`}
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
              {lang === 'en' ? 'Continue' : 'Продолжить'}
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
                {lang === 'en' ? 'Topics With Mistakes' : 'Темы с ошибками'}
              </div>
              <h2 className="text-base sm:text-lg font-bold">
                {lang === 'en' ? 'Where mistakes happened' : 'Темы, в которых допущены ошибки'}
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
                {lang === 'en'
                  ? `Error review (${activeErrorCount})`
                  : `Работа над ошибками (${activeErrorCount})`}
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
                      {item.errCount > 0
                        ? lang === 'en'
                          ? `${item.errCount} mistakes`
                          : `ошибок: ${item.errCount}`
                        : `${item.pct}%`}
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
                  {lang === 'en' ? 'Practice topic →' : 'Подтянуть тему →'}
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
                {lang === 'en' ? 'Level check' : 'Тест уровня'}
              </span>
              {progress.diagnosticResults && (
                <span style={{ color: 'var(--text-muted)' }} className="text-xs">
                  {lang === 'en' ? 'Completed earlier' : 'Пройден ранее'}
                </span>
              )}
            </div>
            <h2 className="text-lg font-bold">
              {lang === 'en' ? 'Algebra Diagnostic (Grades 8–9)' : 'Диагностика знаний (8–9 класс)'}
            </h2>
            <p style={{ color: 'var(--text-muted)' }} className="text-sm">
              {lang === 'en'
                ? 'Highlights strong and weak topics and points to where to start practicing.'
                : 'Быстро покажет сильные и слабые разделы и подскажет, с какой темы лучше начать практику.'}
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
            {lang === 'en' ? 'Start diagnostic' : 'Пройти диагностику'}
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
                {lang === 'en' ? 'Spaced review' : 'Память в долгую'}
              </span>
              <span style={{ color: 'var(--text-muted)' }} className="text-xs">
                {lang === 'en' ? '5 mixed problems' : '5 задач вперемешку'}
              </span>
            </div>
            <h2 className="text-lg font-bold">
              {lang === 'en' ? 'Mixed Review & Error Drills' : 'Микс-повторение и работа над ошибками'}
            </h2>
            <p style={{ color: 'var(--text-muted)' }} className="text-sm">
              {lang === 'en'
                ? 'Shuffle mixed topics or focus specifically on problem types where you made mistakes.'
                : 'Перемешивай задачи из разных тем или запускай целевую работу над ошибками.'}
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
              {lang === 'en' ? 'Mix' : 'Микс'}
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
              {lang === 'en'
                ? activeErrorCount > 0
                  ? `Mistakes (${activeErrorCount})`
                  : 'Mistakes'
                : activeErrorCount > 0
                  ? `Ошибки (${activeErrorCount})`
                  : 'Ошибки'}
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
              {lang === 'en' ? 'Formulas' : 'Формулы'}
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
              {lang === 'en' ? 'Class:' : 'Класс:'}
            </span>
            {[
              { id: 'all', labelRu: 'Все (8–9)', labelEn: 'All (8–9)' },
              { id: '8', labelRu: '8 класс', labelEn: 'Grade 8' },
              { id: '9', labelRu: '9 класс', labelEn: 'Grade 9' }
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
                  {lang === 'en' ? item.labelEn : item.labelRu}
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
              placeholder={
                lang === 'en'
                  ? 'Find topic: parabola, roots, Vieta, progressions...'
                  : 'Найти тему: парабола, корни, Виет, прогрессии...'
              }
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
                aria-label={lang === 'en' ? 'Clear search' : 'Очистить поиск'}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <div
          style={{ borderColor: 'var(--border-subtle)' }}
          className="pt-3 border-t flex flex-col md:flex-row md:items-center justify-between gap-3"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{ color: 'var(--text-muted)' }}
              className="text-xs font-semibold inline-flex items-center gap-1.5 mr-1"
            >
              <Globe className="w-3.5 h-3.5" />
              {lang === 'en' ? 'Language:' : 'Язык:'}
            </span>
            {[
              { id: 'ru', label: 'Русский' },
              { id: 'en', label: 'English' }
            ].map((item) => {
              const active = lang === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectLang(item.id)}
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
                  className="px-3 py-1.5 rounded-xl border text-xs font-semibold transition cursor-pointer"
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{ color: 'var(--text-muted)' }}
              className="text-xs font-semibold inline-flex items-center gap-1.5 mr-1"
            >
              <Palette className="w-3.5 h-3.5" />
              {lang === 'en' ? 'Theme:' : 'Тема:'}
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
                  {getThemeLabel(theme, lang)}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-lg sm:text-xl font-bold flex items-center gap-2">
            <Layers className="w-5 h-5" style={{ color: 'var(--accent-text)' }} />
            {lang === 'en' ? 'Topics & Levels (12 problems per topic)' : 'Разделы и уровни (по 12 задач в теме)'}
          </h2>
          <span style={{ color: 'var(--text-muted)' }} className="text-xs sm:text-sm">
            {filteredModules.length} {lang === 'en' ? 'sections' : 'разделов'}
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
            <div>
              {lang === 'en'
                ? 'No topics found for your filter.'
                : 'По вашему запросу разделы не найдены.'}
            </div>
            <button
              onClick={() => {
                setGradeFilter('all');
                setTopicSearch('');
              }}
              style={{ color: 'var(--accent-text)' }}
              className="text-xs font-semibold underline cursor-pointer"
            >
              {lang === 'en' ? 'Show all topics' : 'Показать все разделы'}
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
                        {lang === 'en' ? `Section ${mIdx + 1}` : `Раздел ${mIdx + 1}`}
                      </span>
                      <span
                        style={{
                          backgroundColor: 'var(--bg-control)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-secondary)'
                        }}
                        className="text-[11px] font-semibold px-2 py-0.5 rounded-md border"
                      >
                        {getModuleGrade(mod, lang)}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold">
                      <MathText text={getModuleTitle(mod, lang)} />
                    </h3>
                    <p style={{ color: 'var(--text-muted)' }} className="text-xs sm:text-sm">
                      <MathText text={getModuleDescription(mod, lang)} />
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
                      <span style={{ color: 'var(--text-muted)' }}>
                        {lang === 'en' ? 'Diagnostic: ' : 'Диагностика: '}
                      </span>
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
                            <span style={{ color: 'var(--text-muted)' }}>
                              {lang === 'en' ? `Topic ${sIdx + 1}` : `Тема ${sIdx + 1}`}
                            </span>
                            {isMastered ? (
                              <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                {lang === 'en' ? 'Mastered' : 'Освоено'}
                              </span>
                            ) : errCnt > 0 ? (
                              <span className="text-amber-400 font-semibold">
                                {lang === 'en' ? `${errCnt} mistakes` : `ошибок: ${errCnt}`}
                              </span>
                            ) : stat.attempts > 0 ? (
                              <span style={{ color: 'var(--accent-text)' }} className="font-semibold">
                                {stat.bestCorrect}/{sub.count}
                              </span>
                            ) : (
                              <span style={{ color: 'var(--text-muted)' }}>
                                {sub.count} {lang === 'en' ? 'problems' : 'задач'}
                              </span>
                            )}
                          </div>

                          <div className="font-semibold text-sm leading-snug">
                            <MathText text={getSublevelTitle(sub, lang)} />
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
                            {stat.attempts > 0
                              ? lang === 'en'
                                ? 'Practice again'
                                : 'Заново'
                              : lang === 'en'
                                ? 'Start'
                                : 'Начать'}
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
          <div className="text-sm font-bold">
            {lang === 'en' ? 'Progress Management & Device Sync' : 'Управление прогрессом и перенос'}
          </div>
          <p style={{ color: 'var(--text-muted)' }} className="text-xs sm:text-sm">
            {lang === 'en'
              ? 'Transfer your progress to another device via code or file, or reset local stats.'
              : 'Перенеси прогресс на другое устройство через код или файл, либо начни статистику с нуля.'}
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
            {lang === 'en' ? 'Transfer progress' : 'Перенести прогресс'}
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
              {lang === 'en' ? 'Reset' : 'Сбросить'}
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
                {lang === 'en' ? 'Confirm reset' : 'Точно сбросить'}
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
                {lang === 'en' ? 'Cancel' : 'Отмена'}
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
function DiagnosticView({ lang, accentTextColor, onComplete, onCancel }) {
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
    return plan.map((item) => ({
      moduleId: item.moduleId,
      task: generateTaskByKey(item.key, lang)
    }));
  }, [lang]);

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
      return `- ${getModuleTitle(mod, lang)}: ${score}%`;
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
            <h2 className="text-xl sm:text-2xl font-bold">
              {lang === 'en' ? 'Diagnostic Complete!' : 'Диагностика завершена!'}
            </h2>
            <p style={{ color: 'var(--text-muted)' }} className="text-xs sm:text-sm">
              {lang === 'en'
                ? 'Section accuracy overview (Grades 8–9)'
                : 'Карта знаний по разделам 8–9 класса'}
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
                    <MathText text={getModuleTitle(mod, lang)} />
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
          titleText={lang === 'en' ? 'Algebra Diagnostic Report' : 'Отчёт по диагностике алгебры'}
          lines={exportLines}
          filenamePrefix="algebra-diagnostic"
          lang={lang}
        />

        <div
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--accent-border)'
          }}
          className="p-4 rounded-xl border text-xs sm:text-sm"
        >
          <span style={{ color: 'var(--accent-text)' }} className="font-semibold">
            {lang === 'en' ? 'Recommended start: ' : 'Рекомендуемый старт: '}
          </span>
          <MathText text={getModuleTitle(recommendedMod, lang)} /> (
          <MathText text={getSublevelTitle(recommendedMod.sublevels[0], lang)} />)
        </div>

        <button
          onClick={onCancel}
          style={{
            backgroundColor: 'var(--accent)',
            color: accentTextColor
          }}
          className="w-full py-3.5 px-5 rounded-xl font-semibold text-sm hover:opacity-95 transition cursor-pointer"
        >
          {lang === 'en' ? 'Back to topics' : 'Вернуться к разделам'}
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
          {lang === 'en' ? '← Exit diagnostic' : '← Выйти из диагностики'}
        </button>
        <span style={{ color: 'var(--text-muted)' }} className="text-xs sm:text-sm font-medium">
          {lang === 'en'
            ? `Problem ${step + 1} of ${diagnosticTasks.length}`
            : `Задача ${step + 1} из ${diagnosticTasks.length}`}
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
          {lang === 'en' ? 'Diagnostic check' : 'Диагностический срез'}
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
            {step + 1 < diagnosticTasks.length
              ? lang === 'en'
                ? 'Next problem →'
                : 'Следующая задача →'
              : lang === 'en'
                ? 'Finish diagnostic'
                : 'Завершить диагностику'}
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
  lang,
  accentTextColor,
  onRecordAnswer,
  onSaveSessionPosition,
  onCompleteLesson,
  onOpenFormulas,
  onBack
}) {
  const isEn = lang === 'en';
  const sublevelMeta = useMemo(
    () => findLessonMeta(moduleId, sublevelId),
    [moduleId, sublevelId]
  );

  const initialMistakeSnapshot = useRef(mistakeCounts);

  const taskPool = useMemo(() => {
    if (mode === 'mix') {
      const keys = Object.keys(TASK_GENERATORS);
      return Array.from({ length: 5 }, (_, idx) => {
        const key = keys[(idx + randInt(0, keys.length - 1)) % keys.length];
        const t = generateTaskByKey(key, lang, idx % 3);
        return {
          ...t,
          difficultyTier: isEn ? `Mix ${idx + 1}/5` : `Микс ${idx + 1}/5`,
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
        const t = generateTaskByKey(key, lang, idx % 3);
        return {
          ...t,
          difficultyTier: isEn
            ? `Error drill ${idx + 1}/${poolSize}`
            : `Работа над ошибками ${idx + 1}/${poolSize}`,
          isComplexEnding: false
        };
      });
    }

    const total = sublevelMeta.sublevel.count;
    return Array.from({ length: total }, (_, idx) =>
      generateGraduatedTask(sublevelMeta.sublevel.generatorKey, idx, total, lang)
    );
  }, [mode, sublevelMeta, lang, isEn]);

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
          <h2 className="text-xl font-bold">
            {isEn ? 'No unresolved mistakes!' : 'Незакрытых ошибок нет!'}
          </h2>
          <p style={{ color: 'var(--text-muted)' }} className="text-sm">
            {isEn
              ? 'You have no topics with active mistakes right now. Pick any topic or try Mixed Review.'
              : 'Сейчас нет тем с нерешёнными ошибками. Выбери любую тему на главном экране или запусти Микс.'}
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
          {isEn ? 'Back to topics' : 'К разделам'}
        </button>
      </div>
    );
  }

  if (finished) {
    const accuracy = taskPool.length > 0 ? Math.round((correctCount / taskPool.length) * 100) : 0;
    const isMastered = accuracy >= 80;
    const sessionTitle =
      mode === 'mix'
        ? isEn
          ? 'Mixed Review Session'
          : 'Сессия микс-повторения'
        : mode === 'mistakes'
          ? isEn
            ? 'Error Review Session'
            : 'Сессия работы над ошибками'
          : `${getModuleTitle(sublevelMeta.module, lang)} — ${getSublevelTitle(sublevelMeta.sublevel, lang)}`;

    const summaryLines = [
      `${isEn ? 'Topic / Mode' : 'Тема / Режим'}: ${sessionTitle.replace(/\$/g, '')}`,
      `${isEn ? 'Solved correctly' : 'Решено верно'}: ${correctCount} / ${taskPool.length} (${accuracy}%)`,
      `${isEn ? 'Status' : 'Статус'}: ${
        isMastered
          ? isEn
            ? 'Mastered'
            : 'Тема освоена'
          : isEn
            ? 'Needs more practice'
            : 'Рекомендуется повторить'
      }`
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
            {isMastered
              ? isEn
                ? 'Topic mastered!'
                : 'Отличный результат!'
              : isEn
                ? 'Practice session complete!'
                : 'Тренировка завершена!'}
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
              {isEn ? 'Solved correctly' : 'Решено верно'}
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
              {isEn ? 'Accuracy' : 'Точность'}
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
          titleText={isEn ? 'Algebra Practice Summary' : 'Отчёт о тренировке по алгебре'}
          lines={summaryLines}
          filenamePrefix="algebra-session"
          lang={lang}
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
            {isEn ? 'Practice again' : 'Решить ещё раз'}
          </button>
          <button
            onClick={onBack}
            style={{
              backgroundColor: 'var(--accent)',
              color: accentTextColor
            }}
            className="flex-1 py-3 px-4 rounded-xl font-semibold text-sm hover:opacity-95 transition cursor-pointer"
          >
            {isEn ? 'Back to topics' : 'К списку тем'}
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
          {isEn ? '← To topics' : '← К темам'}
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
            {isEn ? 'Theory' : 'Теория'}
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
            {isEn ? 'Formulas' : 'Формулы'}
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
                ? isEn
                  ? 'Spaced review'
                  : 'Повторение вперемешку'
                : mode === 'mistakes'
                  ? isEn
                    ? 'Error drill'
                    : 'Работа над ошибками'
                  : getModuleTitle(sublevelMeta.module, lang)}
            </div>
            <div className="text-sm sm:text-base font-bold truncate">
              {mode === 'mix' ? (
                isEn ? (
                  'Mixed Problems'
                ) : (
                  'Микс-тренировка'
                )
              ) : mode === 'mistakes' ? (
                isEn ? (
                  'Mistake Review'
                ) : (
                  'Работа над ошибками'
                )
              ) : (
                <MathText text={getSublevelTitle(sublevelMeta.sublevel, lang)} />
              )}
            </div>
          </div>

          <div className="text-right shrink-0">
            <div className="text-xs sm:text-sm font-bold">
              {isEn
                ? `Problem ${taskIdx + 1} of ${taskPool.length}`
                : `Задача ${taskIdx + 1} из ${taskPool.length}`}
            </div>
            <div className="text-xs text-emerald-400">
              {isEn ? `Correct: ${correctCount}` : `Верно: ${correctCount}`}
            </div>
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
            {isEn ? 'Topic reference:' : 'Краткая теория по теме:'}
          </div>
          <div>
            <MathText text={getSublevelTheory(lessonTaskMeta.sublevel, lang)} />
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
                {isEn ? `Problem ${taskIdx + 1}/${taskPool.length}` : `Задание ${taskIdx + 1}/${taskPool.length}`}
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
              {isEn
                ? 'Keys: 1–4 answer, H hint, Enter check/next'
                : 'Клавиши: 1–4 ответ, H подсказка, Enter проверить/далее'}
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
                    <span className="font-semibold text-amber-300">
                      {isEn ? `Step ${hIdx + 1}: ` : `Шаг ${hIdx + 1}: `}
                    </span>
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
                    <span>{isEn ? 'Correct! Well done.' : 'Верно! Отличная работа.'}</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-400" />
                    <span>{isEn ? 'Mistake — worked solution:' : 'Ошибка — разбор решения:'}</span>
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
                  ? isEn
                    ? `Show hint (0/${currentTask.hints.length})`
                    : `Показать подсказку (0/${currentTask.hints.length})`
                  : isEn
                    ? `Next hint (${hintStep}/${currentTask.hints.length})`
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
                {isEn ? 'Check answer' : 'Проверить ответ'}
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
                {taskIdx + 1 < taskPool.length
                  ? isEn
                    ? 'Next problem'
                    : 'Следующая задача'
                  : isEn
                    ? 'Finish lesson'
                    : 'Завершить тему'}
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

  const lang = progress.lang === 'en' ? 'en' : 'ru';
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
      document.body.style.overflowX = 'hidden';
    }
  }, [activeTheme]);

  const handleSelectLang = (nextLang) => {
    updateProgress((prev) => ({
      ...prev,
      lang: nextLang === 'en' ? 'en' : 'ru'
    }));
  };

  const handleSelectTheme = (themeId) => {
    if (!COLOR_THEMES[themeId]) return;
    updateProgress((prev) => ({
      ...prev,
      themeId
    }));
  };

  const handleStartLesson = (moduleId, sublevelId, startIdx = 0) => {
    setActiveLesson({
      mode: 'lesson',
      moduleId,
      sublevelId,
      initialTaskIndex: startIdx
    });
    setView('practice');
  };

  const handleStartMix = () => {
    setActiveLesson({
      mode: 'mix',
      moduleId: 'mod1',
      sublevelId: 'm1_s1',
      initialTaskIndex: 0
    });
    setView('practice');
  };

  const handleStartMistakes = () => {
    setActiveLesson({
      mode: 'mistakes',
      moduleId: 'mod1',
      sublevelId: 'm1_s1',
      initialTaskIndex: 0
    });
    setView('practice');
  };

  const handleSaveSessionPosition = (moduleId, sublevelId, taskIndex, sessionCorrectCount) => {
    updateProgress((prev) => ({
      ...prev,
      lastSession: {
        moduleId,
        sublevelId,
        taskIndex,
        sessionCorrectCount
      }
    }));
  };

  const handleRecordAnswer = (patternId, isCorrect) => {
    updateProgress((prev) => {
      const counts = { ...(prev.mistakeCounts || {}) };
      if (isCorrect) {
        if (counts[patternId] > 1) {
          counts[patternId] = counts[patternId] - 1;
        } else {
          delete counts[patternId];
        }
      } else {
        counts[patternId] = (counts[patternId] || 0) + 1;
      }

      const nextWeak = Object.keys(counts).slice(0, 20);
      return {
        ...prev,
        totalSolved: prev.totalSolved + 1,
        streak: isCorrect ? prev.streak + 1 : 0,
        weakPatterns: nextWeak,
        mistakeCounts: counts
      };
    });
  };

  const handleCompleteLesson = (sublevelId, correctCount, totalCount) => {
    updateProgress((prev) => {
      const prevStat = prev.sublevelStats[sublevelId] || {
        bestCorrect: 0,
        lastCorrect: 0,
        attempts: 0
      };
      return {
        ...prev,
        sublevelStats: {
          ...prev.sublevelStats,
          [sublevelId]: {
            bestCorrect: Math.max(prevStat.bestCorrect, correctCount),
            lastCorrect: correctCount,
            attempts: prevStat.attempts + 1
          }
        },
        lastSession:
          prev.lastSession?.sublevelId === sublevelId
            ? null
            : prev.lastSession
      };
    });
  };

  const handleCompleteDiagnostic = (results) => {
    updateProgress((prev) => ({
      ...prev,
      diagnosticResults: results
    }));
  };

  const handleImportProgress = (importedData) => {
    updateProgress((prev) => mergeProgressData(prev, importedData));
  };

  const handleResetProgress = () => {
    const clean = {
      ...DEFAULT_PROGRESS,
      lang: progress.lang,
      themeId: progress.themeId
    };
    updateProgress(clean);
  };

  const activeErrorCount = useMemo(() => {
    const counts = progress.mistakeCounts || {};
    return Object.values(counts).reduce((acc, v) => acc + (Number(v) > 0 ? 1 : 0), 0);
  }, [progress.mistakeCounts]);

  const savedSessionCorrectCount =
    progress.lastSession?.sublevelId === activeLesson.sublevelId
      ? progress.lastSession?.sessionCorrectCount || 0
      : 0;

  return (
    <div
      style={{
        ...activeTheme.vars,
        backgroundColor: 'var(--bg-app)',
        color: 'var(--text-primary)'
      }}
      className="min-h-screen flex flex-col selection:bg-amber-500/20 overflow-x-hidden"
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
            className="flex items-center gap-2.5 text-left group cursor-pointer min-w-0"
          >
            <div
              style={{
                backgroundColor: 'var(--accent)',
                color: accentTextColor
              }}
              className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-base shrink-0"
            >
              ∑
            </div>
            <div className="min-w-0">
              <div className="font-bold text-sm sm:text-base tracking-tight truncate">
                {lang === 'en' ? 'Algebra 8–9' : 'Алгебра 8–9'}
              </div>
              <div
                style={{ color: 'var(--text-muted)' }}
                className="text-[11px] hidden sm:block truncate"
              >
                {lang === 'en' ? 'Interactive practice trainer' : 'Пошаговый тренажёр'}
              </div>
            </div>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              onClick={handleStartMix}
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)'
              }}
              className="px-2.5 sm:px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 hover:opacity-90 transition cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" style={{ color: 'var(--accent-text)' }} />
              <span className="hidden md:inline">{lang === 'en' ? 'Mix' : 'Микс'}</span>
            </button>

            <button
              onClick={handleStartMistakes}
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: activeErrorCount > 0 ? 'var(--accent-border)' : 'var(--border-subtle)',
                color: activeErrorCount > 0 ? 'var(--accent-text)' : 'var(--text-secondary)'
              }}
              className="px-2.5 sm:px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 hover:opacity-90 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">
                {lang === 'en'
                  ? activeErrorCount > 0
                    ? `Mistakes (${activeErrorCount})`
                    : 'Mistakes'
                  : activeErrorCount > 0
                    ? `Ошибки (${activeErrorCount})`
                    : 'Ошибки'}
              </span>
            </button>

            <button
              onClick={() => setFormulasOpen(true)}
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)'
              }}
              className="px-2.5 sm:px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 hover:opacity-90 transition cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" style={{ color: 'var(--accent-text)' }} />
              <span className="hidden sm:inline">{lang === 'en' ? 'Formulas' : 'Формулы'}</span>
            </button>

            <button
              onClick={() => setTransferOpen(true)}
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)'
              }}
              className="px-2.5 sm:px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 hover:opacity-90 transition cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" style={{ color: 'var(--accent-text)' }} />
              <span className="hidden sm:inline">{lang === 'en' ? 'Transfer' : 'Перенос'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-8">
        {view === 'dashboard' && (
          <DashboardView
            progress={progress}
            lang={lang}
            accentTextColor={accentTextColor}
            onSelectLang={handleSelectLang}
            onSelectTheme={handleSelectTheme}
            onStartLesson={handleStartLesson}
            onStartDiagnostic={() => setView('diagnostic')}
            onStartMix={handleStartMix}
            onStartMistakes={handleStartMistakes}
            onOpenFormulas={() => setFormulasOpen(true)}
            onOpenTransfer={() => setTransferOpen(true)}
            onResetProgress={handleResetProgress}
          />
        )}

        {view === 'diagnostic' && (
          <DiagnosticView
            lang={lang}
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
            savedSessionCorrectCount={savedSessionCorrectCount}
            mistakeCounts={progress.mistakeCounts}
            lang={lang}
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
        lang={lang}
        accentTextColor={accentTextColor}
      />

      <SyncTransferModal
        open={transferOpen}
        onClose={() => setTransferOpen(false)}
        progress={progress}
        onImportProgress={handleImportProgress}
        lang={lang}
        accentTextColor={accentTextColor}
      />
    </div>
  );
}

export default App;