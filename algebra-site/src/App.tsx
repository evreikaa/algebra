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
    '$\\frac{1}{2}$',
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

const TASK_GENERATORS = {
  m1_s1: (lang = 'ru') => {
    const isEn = lang === 'en';
    const mode = randInt(0, 2);
    if (mode === 0) {
      const a = randInt(2, 7);
      const b = randInt(2, 5);
      const correct = `$\\frac{x - ${a}}{${b}}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$\\frac{x + ${a}}{${b}}$`, `$\\frac{x - ${a}}{x + ${a}}$`, `$${b}(x - ${a})$`],
        lang
      );
      return {
        patternId: 'm1_s1',
        prompt: isEn
          ? `Simplify the rational expression: $$\\frac{x^2 - ${a * a}}{${b}x + ${b * a}}$$`
          : `Сократите рациональную дробь: $$\\frac{x^2 - ${a * a}}{${b}x + ${b * a}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Step 1: Factor the numerator $x^2 - ${a * a}$ using difference of squares: $(x - ${a})(x + ${a})$.`,
              `Step 2: Factor out $${b}$ in the denominator: $${b}(x + ${a})$.`,
              `Step 3: Cancel the common factor $(x + ${a})$ from top and bottom.`
            ]
          : [
              `Шаг 1: Разложи числитель $x^2 - ${a * a}$ по формуле разности квадратов: $(x - ${a})(x + ${a})$.`,
              `Шаг 2: В знаменателе вынеси общий множитель $${b}$ за скобку: $${b}(x + ${a})$.`,
              `Шаг 3: Сократи общую скобку $(x + ${a})$ сверху и снизу.`
            ],
        explanation: `$\\frac{x^2 - ${a * a}}{${b}x + ${b * a}} = \\frac{(x - ${a})(x + ${a})}{${b}(x + ${a})} = \\frac{x - ${a}}{${b}}$.`
      };
    }
    if (mode === 1) {
      const a = randInt(2, 6);
      const correct = `$\\frac{x - ${a}}{x + ${a}}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$\\frac{x + ${a}}{x - ${a}}$`, `$\\frac{1}{x + ${a}}$`, `$x - ${a}$`],
        lang
      );
      return {
        patternId: 'm1_s1',
        prompt: isEn
          ? `Simplify the rational expression: $$\\frac{x^2 - ${2 * a}x + ${a * a}}{x^2 - ${a * a}}$$`
          : `Сократите рациональную дробь: $$\\frac{x^2 - ${2 * a}x + ${a * a}}{x^2 - ${a * a}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Step 1: The numerator $x^2 - ${2 * a}x + ${a * a}$ is a squared difference $(x - ${a})^2$.`,
              `Step 2: The denominator $x^2 - ${a * a}$ is a difference of squares $(x - ${a})(x + ${a})$.`,
              `Step 3: Cancel one factor of $(x - ${a})$ from numerator and denominator.`
            ]
          : [
              `Шаг 1: Числитель $x^2 - ${2 * a}x + ${a * a}$ — это квадрат разности $(x - ${a})^2$.`,
              `Шаг 2: Знаменатель $x^2 - ${a * a}$ — разность квадратов $(x - ${a})(x + ${a})$.`,
              `Шаг 3: Сократи одну скобку $(x - ${a})$ сверху и снизу.`
            ],
        explanation: `$\\frac{(x - ${a})^2}{(x - ${a})(x + ${a})} = \\frac{x - ${a}}{x + ${a}}$.`
      };
    }
    const k = randInt(2, 5);
    const a = randInt(2, 6);
    const correct = `$\\frac{1}{${k}}$`;
    const { options, correctIndex } = buildOptions(
      correct,
      [`$${k}$`, `$\\frac{x - ${a}}{${k}}$`, `$\\frac{1}{x - ${a}}$`],
      lang
    );
    return {
      patternId: 'm1_s1',
      prompt: isEn
        ? `Simplify the fraction: $$\\frac{${k}x - ${k * a}}{${k * k}x - ${k * k * a}}$$`
        : `Сократите дробь: $$\\frac{${k}x - ${k * a}}{${k * k}x - ${k * k * a}}$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: Factor out $${k}$ in the numerator: $${k}(x - ${a})$.`,
            `Step 2: Factor out $${k * k}$ in the denominator: $${k * k}(x - ${a})$.`,
            `Step 3: Cancel $(x - ${a})$ and simplify $\\frac{${k}}{${k * k}}$.`
          ]
        : [
            `Шаг 1: Вынеси общий множитель $${k}$ в числителе: $${k}(x - ${a})$.`,
            `Шаг 2: Вынеси общий множитель $${k * k}$ в знаменателе: $${k * k}(x - ${a})$.`,
            `Шаг 3: Сократи скобку $(x - ${a})$ и дробь $\\frac{${k}}{${k * k}}$.`
          ],
      explanation: `$\\frac{${k}(x - ${a})}{${k * k}(x - ${a})} = \\frac{1}{${k}}$.`
    };
  },
  m1_s2: (lang = 'ru') => {
    const isEn = lang === 'en';
    const mode = randInt(0, 1);
    if (mode === 0) {
      const n1 = randInt(4, 7);
      const n2 = randInt(3, 6);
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
        prompt: isEn
          ? `Simplify the exponent expression: $$\\frac{a^{${n1}} \\cdot a^{${n2}}}{a^{${n3}}}$$`
          : `Упростите выражение со степенями: $$\\frac{a^{${n1}} \\cdot a^{${n2}}}{a^{${n3}}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Step 1: When multiplying powers with the same base, add exponents: $a^{${n1}} \\cdot a^{${n2}} = a^{${n1 + n2}}$.`,
              `Step 2: When dividing powers with the same base, subtract exponents.`,
              `Step 3: Compute the final exponent: $${n1} + ${n2} - ${n3}$.`
            ]
          : [
              `Шаг 1: При умножении степеней с одинаковым основанием показатели складываются: $a^{${n1}} \\cdot a^{${n2}} = a^{${n1 + n2}}$.`,
              `Шаг 2: При делении степеней с одинаковым основанием показатели вычитаются.`,
              `Шаг 3: Посчитай итоговый показатель: $${n1} + ${n2} - ${n3}$.`
            ],
        explanation: `$\\frac{a^{${n1 + n2}}}{a^{${n3}}} = a^{${n1 + n2} - ${n3}} = a^{${ansPow}}$.`
      };
    }
    const inner = randInt(2, 4);
    const outer = randInt(2, 3);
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
      prompt: isEn
        ? `Simplify the expression: $$\\frac{(x^{${inner}})^{${outer}}}{x^{${divPow}}}$$`
        : `Упростите выражение: $$\\frac{(x^{${inner}})^{${outer}}}{x^{${divPow}}}$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: Raising a power to a power multiplies exponents: $(x^{${inner}})^{${outer}} = x^{${inner * outer}}$.`,
            `Step 2: Divide by $x^{${divPow}}$ by subtracting the exponents.`,
            `Step 3: The final exponent is $${inner * outer} - ${divPow}$.`
          ]
        : [
            `Шаг 1: При возведении степени в степень показатели перемножаются: $(x^{${inner}})^{${outer}} = x^{${inner * outer}}$.`,
            `Шаг 2: Раздели полученную степень на $x^{${divPow}}$, вычтя показатели.`,
            `Шаг 3: Итоговый показатель равен $${inner * outer} - ${divPow}$.`
          ],
      explanation: `$\\frac{(x^{${inner}})^{${outer}}}{x^{${divPow}}} = \\frac{x^{${inner * outer}}}{x^{${divPow}}} = x^{${ansPow}}$.`
    };
  },
  m1_s3: (lang = 'ru') => {
    const isEn = lang === 'en';
    const mode = randInt(0, 1);
    if (mode === 0) {
      const base = pick([2, 3, 5]);
      const negPow = randInt(2, 3);
      const denom = Math.pow(base, negPow);
      const correct = `$\\frac{1}{${denom}}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$-${denom}$`, `$-\\frac{1}{${denom}}$`, `$${denom}$`],
        lang
      );
      return {
        patternId: 'm1_s3',
        prompt: isEn
          ? `Evaluate the negative exponent: $$${base}^{-${negPow}}$$`
          : `Вычислите значение степени с отрицательным показателем: $$${base}^{-${negPow}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Step 1: Recall the negative exponent rule: $a^{-n} = \\frac{1}{a^n}$.`,
              `Step 2: A negative exponent takes the reciprocal — it does not make the value negative.`,
              `Step 3: Compute $${base}^{${negPow}}$ in the denominator.`
            ]
          : [
              `Шаг 1: Вспомни определение отрицательной степени: $a^{-n} = \\frac{1}{a^n}$.`,
              `Шаг 2: Отрицательный показатель не делает число отрицательным — он переворачивает его в дробь.`,
              `Шаг 3: Возведи $${base}$ в степень $${negPow}$ в знаменателе.`
            ],
        explanation: `$${base}^{-${negPow}} = \\frac{1}{${base}^{${negPow}}} = \\frac{1}{${denom}}$.`
      };
    }
    const base = pick([2, 3]);
    const p1 = -2;
    const p2 = 3;
    const ans = Math.pow(base, p1 + p2);
    const correct = `$${ans}$`;
    const { options, correctIndex } = buildOptions(
      correct,
      [`$\\frac{1}{${ans}}$`, `$-${ans}$`, `$${Math.pow(base, p2)}$`],
      lang
    );
    return {
      patternId: 'm1_s3',
      prompt: isEn
        ? `Find the value of the product: $$${base}^{-2} \\cdot ${base}^{3}$$`
        : `Найдите значение произведения: $$${base}^{-2} \\cdot ${base}^{3}$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: The bases are equal ($${base}$), so add the exponents: $-2 + 3 = 1$.`,
            `Step 2: You get $${base}^{1}$.`,
            `Step 3: Any number to the power of $1$ equals itself.`
          ]
        : [
            `Шаг 1: Основания одинаковые ($${base}$), поэтому при умножении показатели складываются: $-2 + 3 = 1$.`,
            `Шаг 2: Получаем $${base}^{1}$.`,
            `Шаг 3: Любое число в первой степени равно самому числу.`
          ],
      explanation: `$${base}^{-2} \\cdot ${base}^{3} = ${base}^{-2 + 3} = ${base}^{1} = ${ans}$.`
    };
  },
  m1_s4: (lang = 'ru') => {
    const isEn = lang === 'en';
    const mode = randInt(0, 1);
    if (mode === 0) {
      const a = randInt(2, 6);
      const b = randInt(2, 5);
      const c = randInt(1, 4);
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
        prompt: isEn
          ? `Add the rational fractions: $$\\frac{${a}x}{${b}} + \\frac{${c}x}{${d}}$$`
          : `Сложите алгебраические дроби с разными знаменателями: $$\\frac{${a}x}{${b}} + \\frac{${c}x}{${d}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Step 1: Rewrite both fractions with a common denominator $${denVal}$.`,
              `Step 2: Adjust numerators and add them: $${a * d}x + ${b * c}x = ${numCoeff}x$.`,
              `Step 3: Reduce the resulting fraction if possible.`
            ]
          : [
              `Шаг 1: Приведи дроби к общему знаменателю $${denVal}$ (или НОК знаменателей $${b}$ и $${d}$).`,
              `Шаг 2: Домножь числители на дополнительные множители и сложи их: $${a * d}x + ${b * c}x = ${numCoeff}x$.`,
              `Шаг 3: Если возможно, сократи полученную дробь.`
            ],
        explanation: isEn
          ? `Common denominator: $\\frac{${a * d}x + ${b * c}x}{${denVal}} = \\frac{${numCoeff}x}{${denVal}}$, simplified to ${correct}.`
          : `Приводим к общему знаменателю: $\\frac{${a * d}x + ${b * c}x}{${denVal}} = \\frac{${numCoeff}x}{${denVal}}$, после сокращения получаем ${correct}.`
      };
    }
    const k = randInt(2, 5);
    const m = randInt(2, 5);
    const correct = `$\\frac{${k + m}}{x}$`;
    const { options, correctIndex } = buildOptions(
      correct,
      [`$\\frac{${k + m}}{2x}$`, `$\\frac{${k * m}}{x^2}$`, `$\\frac{${Math.abs(k - m)}}{x}$`],
      lang
    );
    return {
      patternId: 'm1_s4',
      prompt: isEn
        ? `Add the fractions: $$\\frac{${k}}{x} + \\frac{${m}}{x}$$`
        : `Выполните сложение дробей: $$\\frac{${k}}{x} + \\frac{${m}}{x}$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: Both fractions already share the denominator $x$ ($x \\neq 0$).`,
            `Step 2: Keep $x$ in the denominator and add the numerators: $${k} + ${m}$.`,
            `Step 3: Write the simplified fraction over $x$.`
          ]
        : [
            `Шаг 1: Знаменатели уже одинаковые и равны $x$ ($x \\neq 0$).`,
            `Шаг 2: Знаменатель $x$ оставляем прежним, а числители складываем: $${k} + ${m}$.`,
            `Шаг 3: Запиши результат в виде дроби со знаменателем $x$.`
          ],
      explanation: `$\\frac{${k}}{x} + \\frac{${m}}{x} = \\frac{${k} + ${m}}{x} = \\frac{${k + m}}{x}$.`
    };
  },
  m1_s5: (lang = 'ru') => {
    const isEn = lang === 'en';
    const r = randInt(2, 8);
    const correct = isEn ? `$${r}$ and $-${r}$` : `$${r}$ и $-${r}$`;
    const { options, correctIndex } = buildOptions(
      correct,
      [`$${r}$`, isEn ? 'no real roots' : 'корней нет', `$0$ and $${r}$`],
      lang
    );
    return {
      patternId: 'm1_s5',
      prompt: isEn
        ? `Solve the absolute value equation: $$|x| = ${r}$$`
        : `Решите уравнение с модулем: $$|x| = ${r}$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: Absolute value represents distance from $0$ on the number line.`,
            `Step 2: Two numbers are at distance $${r}$ from $0$: $${r}$ and $-${r}$.`,
            `Step 3: List both solutions.`
          ]
        : [
            `Шаг 1: Модуль числа — это его расстояние от нуля на координатной прямой.`,
            `Шаг 2: На расстоянии $${r}$ от нуля находятся два числа: положительное $${r}$ и отрицательное $-${r}$.`,
            `Шаг 3: Запиши оба корня.`
          ],
      explanation: isEn
        ? `The equation $|x| = ${r}$ (for $${r} \\ge 0$) has two solutions: $x_1 = ${r}$ and $x_2 = -${r}$.`
        : `Уравнение $|x| = ${r}$ (при $${r} \\ge 0$) имеет два корня: $x_1 = ${r}$ и $x_2 = -${r}$.`
    };
  },
  m2_s1: (lang = 'ru') => {
    const isEn = lang === 'en';
    const mode = randInt(0, 1);
    if (mode === 0) {
      const a = pick([2, 3, 5]);
      const b = pick([2, 3, 5]);
      const k = randInt(2, 4);
      const ans = k * a * b;
      const correct = `$${ans}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${ans * 2}$`, `$${k * (a + b)}$`, `$${Math.round(ans / 2)}$`],
        lang
      );
      return {
        patternId: 'm2_s1',
        prompt: isEn
          ? `Find the value of: $$\\sqrt{${k * k}} \\cdot \\sqrt{${a * a}} \\cdot \\sqrt{${b * b}}$$`
          : `Найдите значение выражения: $$\\sqrt{${k * k}} \\cdot \\sqrt{${a * a}} \\cdot \\sqrt{${b * b}}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Step 1: Evaluate each square root: $\\sqrt{${k * k}} = ${k}$, $\\sqrt{${a * a}} = ${a}$, $\\sqrt{${b * b}} = ${b}$.`,
              `Step 2: Multiply the resulting numbers: $${k} \\cdot ${a} \\cdot ${b}$.`,
              `Step 3: Check the multiplication.`
            ]
          : [
              `Шаг 1: Извлеки каждый квадратный корень отдельно: $\\sqrt{${k * k}} = ${k}$, $\\sqrt{${a * a}} = ${a}$, $\\sqrt{${b * b}} = ${b}$.`,
              `Шаг 2: Перемножь полученные числа: $${k} \\cdot ${a} \\cdot ${b}$.`,
              `Шаг 3: Проверь умножение.`
            ],
        explanation: `$\\sqrt{${k * k}} \\cdot \\sqrt{${a * a}} \\cdot \\sqrt{${b * b}} = ${k} \\cdot ${a} \\cdot ${b} = ${ans}$.`
      };
    }
    const base = pick([2, 3, 5, 7]);
    const square = base * base;
    const correct = `$${base}$`;
    const { options, correctIndex } = buildOptions(
      correct,
      [`$-${base}$`, `$${square}$`, `$\\sqrt{${base}}$`],
      lang
    );
    return {
      patternId: 'm2_s1',
      prompt: isEn ? `Evaluate: $$\\sqrt{(-${base})^2}$$` : `Вычислите: $$\\sqrt{(-${base})^2}$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: Square $-${base}$ first: $(- ${base})^2 = ${square}$.`,
            `Step 2: Principal square roots are always non-negative: $\\sqrt{a^2} = |a|$.`,
            `Step 3: Find $|- ${base}|$.`
          ]
        : [
            `Шаг 1: Сначала возведи $-${base}$ в квадрат: $(- ${base})^2 = ${square}$.`,
            `Шаг 2: Арифметический квадратный корень всегда неотрицателен: $\\sqrt{a^2} = |a|$.`,
            `Шаг 3: Найди $|- ${base}|$.`
          ],
      explanation: `$\\sqrt{(-${base})^2} = |- ${base}| = ${base}$.`
    };
  },
  m2_s2: (lang = 'ru') => {
    const isEn = lang === 'en';
    const inside = pick([2, 3, 5, 6, 7]);
    const outer = randInt(2, 5);
    const totalInside = outer * outer * inside;
    const correct = `$${outer}\\sqrt{${inside}}$`;
    const { options, correctIndex } = buildOptions(
      correct,
      [`$${outer * inside}\\sqrt{${inside}}$`, `$${inside}\\sqrt{${outer}}$`, `$${outer * outer}\\sqrt{${inside}}$`],
      lang
    );
    return {
      patternId: 'm2_s2',
      prompt: isEn
        ? `Simplify the radical: $$\\sqrt{${totalInside}}$$`
        : `Вынесите множитель из-под знака корня: $$\\sqrt{${totalInside}}$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: Split $${totalInside}$ into a square factor and another factor: $${outer * outer} \\cdot ${inside}$.`,
            `Step 2: Take the square root of the square factor: $\\sqrt{${outer * outer}} = ${outer}$.`,
            `Step 3: Leave $${inside}$ inside the radical.`
          ]
        : [
            `Шаг 1: Представь $${totalInside}$ как произведение квадрата числа и другого множителя: $${outer * outer} \\cdot ${inside}$.`,
            `Шаг 2: Вынеси корень из полного квадрата: $\\sqrt{${outer * outer}} = ${outer}$.`,
            `Шаг 3: Под корнем останется $${inside}$.`
          ],
      explanation: `$\\sqrt{${totalInside}} = \\sqrt{${outer * outer} \\cdot ${inside}} = ${outer}\\sqrt{${inside}}$.`
    };
  },
  m2_s3: (lang = 'ru') => {
    const isEn = lang === 'en';
    const inside = pick([2, 3, 5]);
    const m1 = randInt(2, 4);
    const m2 = randInt(2, 4);
    const m3 = randInt(1, m1 + m2 - 1);
    const coeff = m1 + m2 - m3;
    const correct = `$${coeff}\\sqrt{${inside}}$`;
    const { options, correctIndex } = buildOptions(
      correct,
      [`$${coeff}\\sqrt{${inside * 3}}$`, `$${m1 + m2 + m3}\\sqrt{${inside}}$`, `$${Math.max(1, coeff - 1)}\\sqrt{${inside}}$`],
      lang
    );
    return {
      patternId: 'm2_s3',
      prompt: isEn
        ? `Combine like radicals: $$${m1}\\sqrt{${inside}} + ${m2}\\sqrt{${inside}} - ${m3}\\sqrt{${inside}}$$`
        : `Упростите выражение с подобными радикалами: $$${m1}\\sqrt{${inside}} + ${m2}\\sqrt{${inside}} - ${m3}\\sqrt{${inside}}$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: All terms share the same radical $\\sqrt{${inside}}$, so combine their coefficients like like terms.`,
            `Step 2: Calculate the coefficient: $${m1} + ${m2} - ${m3}$.`,
            `Step 3: Keep $\\sqrt{${inside}}$ unchanged.`
          ]
        : [
            `Шаг 1: Все слагаемые содержат одинаковый корень $\\sqrt{${inside}}$ — их можно складывать и вычитать как подобные слагаемые.`,
            `Шаг 2: Вычисли коэффициент перед корнем: $${m1} + ${m2} - ${m3}$.`,
            `Шаг 3: Само подкоренное выражение $${inside}$ при сложении подобных корней не меняется.`
          ],
      explanation: `$(${m1} + ${m2} - ${m3})\\sqrt{${inside}} = ${coeff}\\sqrt{${inside}}$.`
    };
  },
  m3_s1: (lang = 'ru') => {
    const isEn = lang === 'en';
    const mode = randInt(0, 2);
    if (mode === 0) {
      const k = randInt(2, 7);
      const b = randInt(1, 6);
      const c = b + k * k;
      const correct = isEn ? `$${k}$ and $-${k}$` : `$${k}$ и $-${k}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${k}$`, isEn ? 'no real roots' : 'корней нет', `$0$ and $${k}$`],
        lang
      );
      return {
        patternId: 'm3_s1',
        prompt: isEn
          ? `Solve the quadratic equation: $$x^2 - ${b} = ${c - b}$$`
          : `Решите неполное квадратное уравнение: $$x^2 - ${b} = ${c - b}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Step 1: Move $-${b}$ to the right side: $x^2 = ${c - b} + ${b}$.`,
              `Step 2: That gives $x^2 = ${k * k}$.`,
              `Step 3: Take both the positive and negative square roots.`
            ]
          : [
              `Шаг 1: Перенеси $-${b}$ в правую часть с противоположным знаком: $x^2 = ${c - b} + ${b}$.`,
              `Шаг 2: Получаешь $x^2 = ${k * k}$.`,
              `Шаг 3: Не забудь про оба корня — положительный и отрицательный.`
            ],
        explanation: `$x^2 = ${k * k} \\Rightarrow x_1 = ${k},\\; x_2 = -${k}$.`
      };
    }
    if (mode === 1) {
      const neg = randInt(2, 9);
      const correct = isEn ? 'no real roots' : 'корней нет';
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${neg}$ and $-${neg}$`, `$0$`, `$${neg}$`],
        lang
      );
      return {
        patternId: 'm3_s1',
        prompt: isEn
          ? `How many real solutions does this equation have: $$x^2 + ${neg} = 0$$`
          : `Сколько действительных корней имеет уравнение: $$x^2 + ${neg} = 0$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Step 1: Move $${neg}$ to the right side: $x^2 = -${neg}$.`,
              `Step 2: The square of any real number cannot be negative.`,
              `Step 3: Therefore there are no real solutions.`
            ]
          : [
              `Шаг 1: Перенеси $${neg}$ в правую часть: $x^2 = -${neg}$.`,
              `Шаг 2: Квадрат любого действительного числа не может быть отрицательным.`,
              `Шаг 3: Значит, действительных корней нет.`
            ],
        explanation: isEn
          ? `$x^2 = -${neg} < 0$ — no real solutions.`
          : `$x^2 = -${neg} < 0$ — действительных корней нет.`
      };
    }
    const a = randInt(2, 6);
    const correct = isEn ? `$0$ and $${a}$` : `$0$ и $${a}$`;
    const { options, correctIndex } = buildOptions(
      correct,
      [`$${a}$`, `$0$ and $-${a}$`, isEn ? 'no real roots' : 'корней нет'],
      lang
    );
    return {
      patternId: 'm3_s1',
      prompt: isEn
        ? `Solve the quadratic equation: $$x^2 - ${a}x = 0$$`
        : `Решите неполное квадратное уравнение: $$x^2 - ${a}x = 0$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: Factor out $x$: $x(x - ${a}) = 0$.`,
            `Step 2: By the zero-product property, at least one factor must be $0$.`,
            `Step 3: Set $x = 0$ and $x - ${a} = 0$.`
          ]
        : [
            `Шаг 1: Здесь нет свободного члена — вынеси общий множитель $x$ за скобку: $x(x - ${a}) = 0$.`,
            `Шаг 2: Произведение равно нулю, когда хотя бы один множитель равен нулю.`,
            `Шаг 3: Приравняй к нулю $x$ и $(x - ${a})$ по отдельности.`
          ],
      explanation: `$x(x - ${a}) = 0 \\Rightarrow x_1 = 0,\\; x_2 = ${a}$.`
    };
  },
  m3_s2: (lang = 'ru') => {
    const isEn = lang === 'en';
    const mode = randInt(0, 1);
    if (mode === 0) {
      const a = randInt(2, 5);
      const r = randInt(2, 4);
      const rhs = r * r + a * a;
      const correct = isEn ? `$${r}$ and $-${r}$` : `$${r}$ и $-${r}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${a}$ and $-${a}$`, `$${r}$`, isEn ? 'no real roots' : 'корней нет'],
        lang
      );
      return {
        patternId: 'm3_s2',
        prompt: isEn
          ? `Solve using $(x - ${a})(x + ${a}) = x^2 - ${a * a}$: $$(x - ${a})(x + ${a}) + x^2 = ${rhs - a * a} + x^2 - ${a * a}$$`
          : `Решите уравнение с разностью квадратов $(x - ${a})(x + ${a}) = x^2 - ${a * a}$: $$(x - ${a})(x + ${a}) + x^2 = ${rhs - a * a} + x^2 - ${a * a}$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Step 1: Expand $(x - ${a})(x + ${a}) = x^2 - ${a * a}$.`,
              `Step 2: Cancel $x^2$ on both sides of the equation.`,
              `Step 3: Simplify to $x^2 = ${r * r}$, so $x = \\pm ${r}$.`
            ]
          : [
              `Шаг 1: Раскрой произведение $(x - ${a})(x + ${a}) = x^2 - ${a * a}$.`,
              `Шаг 2: Взаимно уничтожь $x^2$ в обеих частях уравнения.`,
              `Шаг 3: Перенеси числа и найди $x^2 = ${r * r}$, откуда $x = \\pm ${r}$.`
            ],
        explanation: isEn
          ? `After expanding and combining like terms, $x^2 = ${r * r} \\Rightarrow x = \\pm ${r}$.`
          : `После раскрытия и приведения подобных получаем $x^2 = ${r * r} \\Rightarrow x = \\pm ${r}$.`
      };
    }
    const k = randInt(2, 5);
    const r = randInt(2, 5);
    const correct = isEn ? `$${r}$ and $-${r}$` : `$${r}$ и $-${r}$`;
    const { options, correctIndex } = buildOptions(
      correct,
      [`$${k}$ and $-${k}$`, `$${r}$`, `$0$ and $${r}$`],
      lang
    );
    return {
      patternId: 'm3_s2',
      prompt: isEn
        ? `Solve using $(a - b)^2 = a^2 - 2ab + b^2$: $$(x - ${k})^2 + ${2 * k}x = ${r * r + k * k}$$`
        : `Решите уравнение с квадратом разности $(a - b)^2 = a^2 - 2ab + b^2$: $$(x - ${k})^2 + ${2 * k}x = ${r * r + k * k}$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: Expand $(x - ${k})^2 = x^2 - ${2 * k}x + ${k * k}$.`,
            `Step 2: $-${2 * k}x + ${2 * k}x$ cancels out, leaving $x^2 + ${k * k} = ${r * r + k * k}$.`,
            `Step 3: Subtract $${k * k}$ from both sides: $x^2 = ${r * r} \\Rightarrow x = \\pm ${r}$.`
          ]
        : [
            `Шаг 1: Раскрой скобку $(x - ${k})^2 = x^2 - ${2 * k}x + ${k * k}$.`,
            `Шаг 2: Сложи $-${2 * k}x + ${2 * k}x = 0$, остаётся $x^2 + ${k * k} = ${r * r + k * k}$.`,
            `Шаг 3: Вычти $${k * k}$ из обеих частей: $x^2 = ${r * r}$, откуда $x = \\pm ${r}$.`
          ],
      explanation: `$(x - ${k})^2 + ${2 * k}x = x^2 + ${k * k} = ${r * r + k * k} \\Rightarrow x^2 = ${r * r} \\Rightarrow x = \\pm ${r}$.`
    };
  },
  m3_s3: (lang = 'ru') => {
    const isEn = lang === 'en';
    const mode = randInt(0, 1);
    if (mode === 0) {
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
        prompt: isEn
          ? `Find the roots using the discriminant: $$x^2${fmtSigned(b, 'x')}${fmtSigned(c)} = 0$$`
          : `Найдите корни квадратного уравнения через дискриминант: $$x^2${fmtSigned(b, 'x')}${fmtSigned(c)} = 0$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Step 1: Identify coefficients: $a = 1$, $b = ${b}$, $c = ${c}$.`,
              `Step 2: Compute $D = b^2 - 4ac = (${b})^2 - 4 \\cdot 1 \\cdot (${c}) = ${disc}$.`,
              `Step 3: Apply $x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a}$ to find both roots.`
            ]
          : [
              `Шаг 1: Выпиши коэффициенты: $a = 1$, $b = ${b}$, $c = ${c}$.`,
              `Шаг 2: Посчитай дискриминант $D = b^2 - 4ac = (${b})^2 - 4 \\cdot 1 \\cdot (${c}) = ${disc}$.`,
              `Шаг 3: Подставь в формулу $x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a}$ и найди оба корня.`
            ],
        explanation: isEn
          ? `$D = ${disc}$, $\\sqrt{D} = ${Math.round(Math.sqrt(disc))}$. The roots are $x_1 = ${x1}$ and $x_2 = ${x2}$.`
          : `$D = ${disc}$, $\\sqrt{D} = ${Math.round(Math.sqrt(disc))}$. Корни уравнения: $x_1 = ${x1}$ и $x_2 = ${x2}$.`
      };
    }
    const r1 = randInt(2, 6);
    const r2 = randInt(2, 6);
    const sumR = r1 + r2;
    const prodR = r1 * r2;
    const correct = isEn
      ? `Sum $${sumR}$, product $${prodR}$`
      : `Сумма $${sumR}$, произведение $${prodR}$`;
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
      prompt: isEn
        ? `By Vieta’s formulas, find the sum and product of the roots of: $$x^2 - ${sumR}x + ${prodR} = 0$$`
        : `По теореме Виета найдите сумму и произведение корней уравнения: $$x^2 - ${sumR}x + ${prodR} = 0$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: For $x^2 + px + q = 0$, Vieta’s formulas give $x_1 + x_2 = -p$ and $x_1 \\cdot x_2 = q$.`,
            `Step 2: Here $p = -${sumR}$, so the sum of the roots is $-(-${sumR}) = ${sumR}$.`,
            `Step 3: The constant term $q = ${prodR}$ equals the product of the roots.`
          ]
        : [
            `Шаг 1: В приведённом квадратном уравнении $x^2 + px + q = 0$ по теореме Виета $x_1 + x_2 = -p$ и $x_1 \\cdot x_2 = q$.`,
            `Шаг 2: Здесь $p = -${sumR}$, значит сумма корней равна $-(-${sumR}) = ${sumR}$.`,
            `Шаг 3: Свободный член $q = ${prodR}$ равен произведению корней.`
          ],
      explanation: isEn
        ? `By Vieta’s formulas: $x_1 + x_2 = ${sumR}$, $x_1 \\cdot x_2 = ${prodR}$.`
        : `По теореме Виета: $x_1 + x_2 = ${sumR}$, $x_1 \\cdot x_2 = ${prodR}$.`
    };
  },
  m3_s4: (lang = 'ru') => {
    const isEn = lang === 'en';
    const mode = randInt(0, 1);
    if (mode === 0) {
      const n = randInt(4, 9);
      const prod = n * (n + 1);
      const correct = isEn ? `$${n}$ and $${n + 1}$` : `$${n}$ и $${n + 1}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$${n - 1}$ and $${n}$`, `$${n + 1}$ and $${n + 2}$`, `$${n - 2}$ and $${n + 2}$`],
        lang
      );
      return {
        patternId: 'm3_s4',
        prompt: isEn
          ? `Word problem: The product of two consecutive positive integers is $${prod}$. Find the two numbers.`
          : `Текстовая задача: Произведение двух последовательных натуральных чисел равно $${prod}$. Найдите эти числа.`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Step 1: Let the smaller integer be $x$; the next consecutive integer is $x + 1$.`,
              `Step 2: Set up the equation: $x(x + 1) = ${prod} \\Rightarrow x^2 + x - ${prod} = 0$.`,
              `Step 3: Pick the positive root $x = ${n}$ and find the next integer.`
            ]
          : [
              `Шаг 1: Пусть меньшее число равно $x$, тогда следующее за ним натуральное число равно $x + 1$.`,
              `Шаг 2: Запиши уравнение: $x(x + 1) = ${prod} \\Rightarrow x^2 + x - ${prod} = 0$.`,
              `Шаг 3: Выбери натуральный корень $x = ${n}$ и найди следующее число.`
            ],
        explanation: isEn
          ? `$x(x + 1) = ${prod}$. The positive root is $x = ${n}$, and the next integer is ${n + 1}.`
          : `$x(x + 1) = ${prod}$. Натуральный корень $x = ${n}$, следующее число — ${n + 1}.`
      };
    }
    const v = randInt(40, 70);
    const t = randInt(2, 4);
    const s = v * t;
    const correct = isEn ? `$${v}$ km/h` : `$${v}$ км/ч`;
    const { options, correctIndex } = buildOptions(
      correct,
      [
        isEn ? `$${v + 10}$ km/h` : `$${v + 10}$ км/ч`,
        isEn ? `$${v - 10}$ km/h` : `$${v - 10}$ км/ч`,
        isEn ? `$${Math.round(s / (t + 1))}$ km/h` : `$${Math.round(s / (t + 1))}$ км/ч`
      ],
      lang
    );
    return {
      patternId: 'm3_s4',
      prompt: isEn
        ? `Word problem: A car travels $${s}$ km in $${t}$ hours at a constant speed. Find the car’s speed.`
        : `Текстовая задача: Автомобиль проехал $${s}$ км за $${t}$ ч с постоянной скоростью. Найдите скорость автомобиля.`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: Use distance = speed × time, so $v = \\frac{S}{t}$.`,
            `Step 2: Substitute $S = ${s}$ km and $t = ${t}$ h.`,
            `Step 3: Divide $${s}$ by $${t}$.`
          ]
        : [
            `Шаг 1: Вспомни формулу пути: $S = v \\cdot t$, откуда скорость $v = \\frac{S}{t}$.`,
            `Шаг 2: Подставь расстояние $S = ${s}$ км и время $t = ${t}$ ч.`,
            `Шаг 3: Раздели $${s}$ на $${t}$.`
          ],
      explanation: isEn ? `$v = \\frac{S}{t} = \\frac{${s}}{${t}} = ${v}$ km/h.` : `$v = \\frac{S}{t} = \\frac{${s}}{${t}} = ${v}$ км/ч.`
    };
  },
  m3_s5: (lang = 'ru') => {
    const isEn = lang === 'en';
    const mode = randInt(0, 1);
    if (mode === 0) {
      const root = randInt(2, 6);
      const wrongRoot = randInt(1, 5);
      const bCoef = -(root + wrongRoot);
      const cCoef = root * wrongRoot;
      const correct = `$${root}$`;
      const { options, correctIndex } = buildOptions(
        correct,
        [`$-${wrongRoot}$`, `$${wrongRoot}$`, isEn ? 'no real roots' : 'корней нет'],
        lang
      );
      return {
        patternId: 'm3_s5',
        prompt: isEn
          ? `Solve the rational equation (domain restriction $x \\neq -${wrongRoot}$): $$\\frac{x^2${fmtSigned(bCoef, 'x')}${fmtSigned(cCoef)}}{x + ${wrongRoot}} = 0$$`
          : `Решите дробно-рациональное уравнение (с учётом $\\text{ОДЗ}$: $x \\neq -${wrongRoot}$): $$\\frac{x^2${fmtSigned(bCoef, 'x')}${fmtSigned(cCoef)}}{x + ${wrongRoot}} = 0$$`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Step 1: A fraction equals zero when its numerator equals zero and its denominator is non-zero ($x \\neq -${wrongRoot}$).`,
              `Step 2: Factor the numerator as $(x - ${root})(x + ${wrongRoot}) = 0$, giving $x = ${root}$ and $x = -${wrongRoot}$.`,
              `Step 3: Reject $x = -${wrongRoot}$ because it makes the denominator zero.`
            ]
          : [
              `Шаг 1: Дробь равна нулю, когда числитель равен нулю, а знаменатель не равен нулю ($x \\neq -${wrongRoot}$).`,
              `Шаг 2: Числитель раскладывается как $(x - ${root})(x + ${wrongRoot}) = 0$, откуда кандидаты в корни: $x = ${root}$ и $x = -${wrongRoot}$.`,
              `Шаг 3: Исключи корень $x = -${wrongRoot}$, так как он обращает знаменатель в ноль.`
            ],
        explanation: isEn
          ? `Domain restriction: $x \\neq -${wrongRoot}$. Numerator roots are $x = ${root}$ and $x = -${wrongRoot}$, but $-${wrongRoot}$ is excluded. Answer: $${root}$.`
          : `По ОДЗ $x \\neq -${wrongRoot}$. Числитель равен нулю при $x = ${root}$ и $x = -${wrongRoot}$, но $-${wrongRoot}$ не подходит по ОДЗ. Ответ: $${root}$.`
      };
    }
    const a = randInt(2, 5);
    const k = randInt(2, 6);
    const ans = a * k;
    const correct = `$${ans}$`;
    const { options, correctIndex } = buildOptions(
      correct,
      [`$${k}$`, `$-${ans}$`, `$\\frac{${k}}{${a}}$`],
      lang
    );
    return {
      patternId: 'm3_s5',
      prompt: isEn
        ? `Solve the rational equation ($x \\neq 0$): $$\\frac{x}{${a}} = ${k}$$`
        : `Решите дробное уравнение ($x \\neq 0$): $$\\frac{x}{${a}} = ${k}$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: Check that the denominator $${a} \\neq 0$.`,
            `Step 2: Multiply both sides by $${a}$ to clear the fraction.`,
            `Step 3: Compute $x = ${k} \\cdot ${a}$.`
          ]
        : [
            `Шаг 1: Убедись, что знаменатель $${a} \\neq 0$.`,
            `Шаг 2: Умножь обе части уравнения на $${a}$, чтобы избавиться от дроби.`,
            `Шаг 3: Вычисли $x = ${k} \\cdot ${a}$.`
          ],
      explanation: `$\\frac{x}{${a}} = ${k} \\Rightarrow x = ${k} \\cdot ${a} = ${ans}$.`
    };
  },
  m4_s1: (lang = 'ru') => {
    const isEn = lang === 'en';
    const a = randInt(2, 5);
    const bound = randInt(2, 6);
    const rhs = -a * bound;
    const correct = `$x < ${bound}$`;
    const { options, correctIndex } = buildOptions(
      correct,
      [`$x > ${bound}$`, `$x < -${bound}$`, `$x > -${bound}$`],
      lang
    );
    return {
      patternId: 'm4_s1',
      prompt: isEn
        ? `Solve the linear inequality: $$-${a}x > ${rhs}$$`
        : `Решите линейное неравенство: $$-${a}x > ${rhs}$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: Divide both sides by $-${a}$ to isolate $x$.`,
            `Step 2: Dividing by a negative number reverses the inequality sign ($>$ becomes $<$).`,
            `Step 3: Simplify $\\frac{${rhs}}{-${a}}$.`
          ]
        : [
            `Шаг 1: Чтобы выразить $x$, раздели обе части неравенства на $-${a}$.`,
            `Шаг 2: При делении на отрицательное число знак неравенства меняется на противоположный ($>$ на $<$).`,
            `Шаг 3: Посчитай правую часть: $\\frac{${rhs}}{-${a}}$.`
          ],
      explanation: isEn
        ? `Divide by $-${a}$ and flip the sign: $x < \\frac{${rhs}}{-${a}} \\Rightarrow x < ${bound}$.`
        : `Делим на $-${a}$ и меняем знак: $x < \\frac{${rhs}}{-${a}} \\Rightarrow x < ${bound}$.`
    };
  },
  m4_s2: (lang = 'ru') => {
    const isEn = lang === 'en';
    const r = randInt(2, 6);
    const correct = `$(-\\infty; -${r}) \\cup (${r}; +\\infty)$`;
    const { options, correctIndex } = buildOptions(
      correct,
      [`$(-${r}; ${r})$`, `$(${r}; +\\infty)$`, `$(-\\infty; ${r})$`],
      lang
    );
    return {
      patternId: 'm4_s2',
      prompt: isEn
        ? `Solve the quadratic inequality: $$x^2 - ${r * r} > 0$$`
        : `Решите квадратное неравенство: $$x^2 - ${r * r} > 0$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: Factor the left side: $(x - ${r})(x + ${r}) > 0$.`,
            `Step 2: The boundary points are $-${r}$ and $${r}$, and the parabola opens upward.`,
            `Step 3: We want values strictly greater than $0$, which are the outer intervals.`
          ]
        : [
            `Шаг 1: Разложи левую часть: $(x - ${r})(x + ${r}) > 0$.`,
            `Шаг 2: Корни выражения — точки $-${r}$ и $${r}$. Ветви параболы направлены вверх.`,
            `Шаг 3: Нам нужно, чтобы значение было строго больше нуля — это крайние интервалы.`
          ],
      explanation: isEn
        ? `$(x - ${r})(x + ${r}) > 0$ holds when $x < -${r}$ or $x > ${r}$, i.e., $(-\\infty; -${r}) \\cup (${r}; +\\infty)$.`
        : `$(x - ${r})(x + ${r}) > 0$ выполняется при $x < -${r}$ или $x > ${r}$, то есть на $(-\\infty; -${r}) \\cup (${r}; +\\infty)$.`
    };
  },
  m4_s3: (lang = 'ru') => {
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
      prompt: isEn
        ? `Find the solution set of the system of inequalities: $$\\begin{cases} x > ${low} \\\\ x > ${high} \\end{cases}$$`
        : `Найдите решение системы неравенств: $$\\begin{cases} x > ${low} \\\\ x > ${high} \\end{cases}$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: Both inequalities in a system must be satisfied simultaneously.`,
            `Step 2: If $x > ${high}$, it is automatically greater than $${low}$ as well.`,
            `Step 3: The intersection of $(${low}; +\\infty)$ and $(${high}; +\\infty)$ is $(${high}; +\\infty)$.`
          ]
        : [
            `Шаг 1: В системе оба неравенства должны выполняться одновременно.`,
            `Шаг 2: Если число больше $${high}$, то оно автоматически больше и меньшего числа $${low}$.`,
            `Шаг 3: Пересечение лучей $(${low}; +\\infty)$ и $(${high}; +\\infty)$ — это $(${high}; +\\infty)$.`
          ],
      explanation: isEn
        ? `Both $x > ${low}$ and $x > ${high}$ hold when $x > ${high}$, i.e., $(${high}; +\\infty)$.`
        : `Одновременно $x > ${low}$ и $x > ${high}$ выполняется при $x > ${high}$, то есть на $(${high}; +\\infty)$.`
    };
  },
  m5_s1: (lang = 'ru') => {
    const isEn = lang === 'en';
    const up = randInt(0, 1) === 1;
    const a = up ? randInt(1, 4) : -randInt(1, 4);
    const c = randInt(-6, 6);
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
        isEn ? `Straight line with slope $${a}$` : `Прямая линия с углом наклона $${a}$`
      ],
      lang
    );
    const aStr = a === 1 ? '' : a === -1 ? '-' : `${a}`;
    return {
      patternId: 'm5_s1',
      prompt: isEn
        ? `Determine the opening direction and $y$-intercept of the parabola: $$y = ${aStr}x^2 + 3x${fmtSigned(c)}$$`
        : `Определите направление ветвей и точку пересечения с осью $Oy$ для параболы: $$y = ${aStr}x^2 + 3x${fmtSigned(c)}$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: The sign of the leading coefficient $a = ${a}$ determines whether the parabola opens up or down.`,
            `Step 2: Substitute $x = 0$ to find the $y$-intercept.`,
            `Step 3: At $x = 0$, $y = ${c}$.`
          ]
        : [
            `Шаг 1: Посмотри на знак старшего коэффициента $a = ${a}$ при $x^2$: он задаёт направление ветвей параболы.`,
            `Шаг 2: Чтобы найти пересечение с осью $Oy$, подставь $x = 0$.`,
            `Шаг 3: При $x = 0$ остаётся свободный член $y = ${c}$.`
          ],
      explanation: isEn
        ? `Since $a = ${a}$, the parabola ${up ? 'opens up' : 'opens down'}, and at $x = 0$ we get $(0; ${c})$.`
        : `Так как $a = ${a}$, ветви направлены ${up ? 'вверх' : 'вниз'}, а при $x = 0$ получаем $y = ${c}$ — точка $(0; ${c})$.`
    };
  },
  m5_s2: (lang = 'ru') => {
    const isEn = lang === 'en';
    const mode = randInt(0, 1);
    if (mode === 0) {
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
        prompt: isEn
          ? `The graph of $y = kx - ${k}$ passes through $A(${xVal}; ${yPoint})$. Find $k$.`
          : `График функции $y = kx - ${k}$ проходит через точку $A(${xVal}; ${yPoint})$. Найдите коэффициент $k$.`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Step 1: The coordinates are $x = ${xVal}$ and $y = ${yPoint}$.`,
              `Step 2: Substitute into the equation: $${yPoint} = k \\cdot ${xVal} - ${k}$.`,
              `Step 3: Solve the linear equation for $k$.`
            ]
          : [
              `Шаг 1: Первая координата точки — это $x = ${xVal}$, вторая — $y = ${yPoint}$.`,
              `Шаг 2: Подставь эти числа в уравнение прямой: $${yPoint} = k \\cdot ${xVal} - ${k}$.`,
              `Шаг 3: Реши полученное линейное уравнение относительно $k$.`
            ],
        explanation: `Подставляем $x = ${xVal}, y = ${yPoint}$: $${yPoint} = ${xVal}k - ${k} \\Rightarrow ${xVal}k = ${k * xVal} \\Rightarrow k = ${k}$.`
      };
    }
    const x0 = randInt(-3, 3);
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
      prompt: isEn
        ? `Find the axis of symmetry of the parabola: $$y = ${aStr}x^2${fmtSigned(b, 'x')}${fmtSigned(c)}$$`
        : `Найдите ось симметрии параболы: $$y = ${aStr}x^2${fmtSigned(b, 'x')}${fmtSigned(c)}$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: The axis of symmetry passes vertically through the vertex: $x = x_0$.`,
            `Step 2: Compute $x_0 = -\\frac{b}{2a}$ for $a = ${a}$ and $b = ${b}$.`,
            `Step 3: Write the line equation $x = ${x0}$.`
          ]
        : [
            `Шаг 1: Ось симметрии параболы проходит вертикально через её вершину: её уравнение имеет вид $x = x_0$.`,
            `Шаг 2: Вычисли $x_0 = -\\frac{b}{2a}$ для $a = ${a}$ и $b = ${b}$.`,
            `Шаг 3: Запиши уравнение прямой $x = ${x0}$.`
          ],
      explanation: isEn
        ? `$x_0 = -\\frac{${b}}{2 \\cdot (${a})} = ${x0}$. The axis of symmetry is $x = ${x0}$.`
        : `$x_0 = -\\frac{${b}}{2 \\cdot (${a})} = ${x0}$. Ось симметрии параболы — прямая $x = ${x0}$.`
    };
  },
  m5_s3: (lang = 'ru') => {
    const isEn = lang === 'en';
    const mode = randInt(0, 1);
    if (mode === 0) {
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
        prompt: isEn
          ? `A hyperbola is given by $y = \\frac{${k}}{x}$. Find $y$ when $x = ${xVal}$.`
          : `Гипербола задана формулой $y = \\frac{${k}}{x}$. Найдите значение функции $y$ при $x = ${xVal}$.`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Step 1: Substitute $x = ${xVal}$ into $y = \\frac{${k}}{x}$.`,
              `Step 2: Check that $x \\neq 0$; here $${xVal} \\neq 0$.`,
              `Step 3: Simplify the fraction.`
            ]
          : [
              `Шаг 1: Подставь значение $x = ${xVal}$ в формулу гиперболы $y = \\frac{${k}}{x}$.`,
              `Шаг 2: Убедись, что $x \\neq 0$ — здесь $${xVal} \\neq 0$, точка лежит на графике.`,
              `Шаг 3: Вычисли значение дроби и при необходимости сократи её.`
            ],
        explanation: `Подставляем $x = ${xVal}$: $y = \\frac{${k}}{${xVal}} = ${ansText}$.`
      };
    }
    const k = randInt(2, 7);
    const correct = isEn ? 'Quadrants I and III' : 'I и III четвертях';
    const { options, correctIndex } = buildOptions(
      correct,
      [
        isEn ? 'Quadrants II and IV' : 'II и IV четвертях',
        isEn ? 'Quadrants I and II' : 'I и II четвертях',
        isEn ? 'Quadrants III and IV' : 'III и IV четвертях'
      ],
      lang
    );
    return {
      patternId: 'm5_s3',
      prompt: isEn
        ? `In which quadrants do the branches of $y = \\frac{${k}}{x}$ lie?`
        : `В каких координатных четвертях расположены ветви гиперболы $y = \\frac{${k}}{x}$?`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: Check the sign of $k = ${k}$ in the numerator.`,
            `Step 2: Since $k > 0$, $x$ and $y$ have the same sign.`,
            `Step 3: Recall which quadrants have matching signs for $x$ and $y$.`
          ]
        : [
            `Шаг 1: Обрати внимание на знак коэффициента $k = ${k}$ в числителе.`,
            `Шаг 2: Коэффициент положительный ($k > 0$), значит при $x > 0$ будет $y > 0$, а при $x < 0$ будет $y < 0$.`,
            `Шаг 3: Вспомни номера четвертей, где знаки $x$ и $y$ совпадают.`
          ],
      explanation: isEn
        ? `Since $k = ${k} > 0$, the branches lie in Quadrants I ($x>0, y>0$) and III ($x<0, y<0$).`
        : `При $k = ${k} > 0$ ветви гиперболы лежат в I ($x>0, y>0$) и III ($x<0, y<0$) четвертях.`
    };
  },
  m6_s1: (lang = 'ru') => {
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
      prompt: isEn
        ? `In an arithmetic progression, $a_1 = ${a1}$ and common difference $d = ${d}$. Find $a_{${n}}$.`
        : `В арифметической прогрессии $a_1 = ${a1}$, разность $d = ${d}$. Найдите $a_{${n}}$.`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: Use $a_n = a_1 + d(n - 1)$.`,
            `Step 2: Substitute: $a_{${n}} = ${a1} + ${d} \\cdot (${n} - 1)$.`,
            `Step 3: Multiply $${d} \\cdot ${n - 1}$ first, then add $${a1}$.`
          ]
        : [
            `Шаг 1: Формула $n$-го члена арифметической прогрессии: $a_n = a_1 + d(n - 1)$.`,
            `Шаг 2: Подставь числа: $a_{${n}} = ${a1} + ${d} \\cdot (${n} - 1)$.`,
            `Шаг 3: Сначала выполни умножение $${d} \\cdot ${n - 1}$, затем прибавь $${a1}$.`
          ],
      explanation: `$a_{${n}} = ${a1} + ${d} \\cdot ${n - 1} = ${a1} + ${d * (n - 1)} = ${ans}$.`
    };
  },
  m6_s2: (lang = 'ru') => {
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
      prompt: isEn
        ? `In a geometric progression, $b_1 = ${b1}$ and common ratio $q = ${q}$. Find $b_{${n}}$.`
        : `В геометрической прогрессии $b_1 = ${b1}$, знаменатель $q = ${q}$. Найдите $b_{${n}}$.`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: Use $b_n = b_1 \\cdot q^{n - 1}$.`,
            `Step 2: Compute $q^{${n - 1}} = ${q}^{${n - 1}} = ${Math.pow(q, n - 1)}$.`,
            `Step 3: Multiply by $b_1 = ${b1}$.`
          ]
        : [
            `Шаг 1: Формула $n$-го члена геометрической прогрессии: $b_n = b_1 \\cdot q^{n - 1}$.`,
            `Шаг 2: Найди степень знаменателя: $q^{${n - 1}} = ${q}^{${n - 1}} = ${Math.pow(q, n - 1)}$.`,
            `Шаг 3: Умножь на $b_1 = ${b1}$.`
          ],
      explanation: `$b_{${n}} = ${b1} \\cdot ${q}^{${n - 1}} = ${b1} \\cdot ${Math.pow(q, n - 1)} = ${ans}$.`
    };
  },
  m6_s3: (lang = 'ru') => {
    const isEn = lang === 'en';
    const mode = randInt(0, 1);
    if (mode === 0) {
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
        prompt: isEn
          ? `Find the sum of the first $${n}$ terms of an arithmetic progression with $a_1 = ${a1}$ and $d = ${d}$.`
          : `Найдите сумму первых $${n}$ членов арифметической прогрессии, если $a_1 = ${a1}$ и $d = ${d}$.`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Step 1: Find the 5th term: $a_5 = a_1 + 4d = ${a1} + ${4 * d} = ${an}$.`,
              `Step 2: Use $S_n = \\frac{a_1 + a_n}{2} \\cdot n$.`,
              `Step 3: Substitute: $\\frac{${a1} + ${an}}{2} \\cdot ${n}$.`
            ]
          : [
              `Шаг 1: Сначала найди пятый член прогрессии: $a_5 = a_1 + 4d = ${a1} + ${4 * d} = ${an}$.`,
              `Шаг 2: Используй формулу суммы $S_n = \\frac{a_1 + a_n}{2} \\cdot n$.`,
              `Шаг 3: Подставь числа: $\\frac{${a1} + ${an}}{2} \\cdot ${n}$.`
            ],
        explanation: `$a_5 = ${an}$. Тогда $S_5 = \\frac{${a1} + ${an}}{2} \\cdot 5 = ${(a1 + an) / 2} \\cdot 5 = ${sum}$.`
      };
    }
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
      prompt: isEn
        ? `Find the sum of the first $${n}$ terms of a geometric progression with $b_1 = ${b1}$ and $q = ${q}$.`
        : `Найдите сумму первых $${n}$ членов геометрической прогрессии, если $b_1 = ${b1}$ и $q = ${q}$.`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: Write the first $${n}$ terms: $${b1}$, $${b1 * 2}$, $${b1 * 4}$, $${b1 * 8}$.`,
            `Step 2: Add those terms together.`,
            `Step 3: Check your addition.`
          ]
        : [
            `Шаг 1: Выпиши первые $${n}$ членов прогрессии: $${b1}$, $${b1 * 2}$, $${b1 * 4}$, $${b1 * 8}$ (или используй формулу $S_n = \\frac{b_1(q^n - 1)}{q - 1}$).`,
            `Шаг 2: Сложи полученные члены прогрессии.`,
            `Шаг 3: Проверь расчёт.`
          ],
      explanation: isEn
        ? `First 4 terms: $${b1}, ${b1 * 2}, ${b1 * 4}, ${b1 * 8}$. Their sum is $${sumGeom}$.`
        : `Первые 4 члена: $${b1}, ${b1 * 2}, ${b1 * 4}, ${b1 * 8}$. Их сумма равна $${sumGeom}$.`
    };
  },
  m7_s1: (lang = 'ru') => {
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
      prompt: isEn
        ? `Solve the system of equations by elimination: $$\\begin{cases} x + y = ${sum} \\\\ x - y = ${diff} \\end{cases}$$`
        : `Решите систему уравнений методом сложения: $$\\begin{cases} x + y = ${sum} \\\\ x - y = ${diff} \\end{cases}$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: Add the two equations: $(x + y) + (x - y) = ${sum} + (${diff})$.`,
            `Step 2: $y$ cancels out, leaving $2x = ${sum + diff}$, so $x = ${x}$.`,
            `Step 3: Substitute $x = ${x}$ into the first equation to find $y$.`
          ]
        : [
            `Шаг 1: Сложи левые и правые части уравнений: $(x + y) + (x - y) = ${sum} + (${diff})$.`,
            `Шаг 2: Переменная $y$ взаимно уничтожается, остаётся $2x = ${sum + diff}$, откуда $x = ${x}$.`,
            `Шаг 3: Подставь $x = ${x}$ в первое уравнение и найди $y$.`
          ],
      explanation: isEn
        ? `Adding the equations gives $2x = ${sum + diff} \\Rightarrow x = ${x}$. Then $y = ${sum} - ${x} = ${y}$. Answer: $(${x}; ${y})$.`
        : `Складывая уравнения, получаем $2x = ${sum + diff} \\Rightarrow x = ${x}$. Тогда $y = ${sum} - ${x} = ${y}$. Ответ: $(${x}; ${y})$.`
    };
  },
  m7_s2: (lang = 'ru') => {
    const isEn = lang === 'en';
    const mode = randInt(0, 1);
    if (mode === 0) {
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
        prompt: isEn
          ? `Word problem: 2 notebooks and 1 pen cost $${total1}$, and 1 notebook and 2 pens cost $${total2}$. Find the price of one notebook and one pen.`
          : `Текстовая задача: За 2 тетради и 1 ручку заплатили $${total1}$ руб., а за 1 тетрадь и 2 ручки — $${total2}$ руб. Сколько стоят тетрадь и ручка по отдельности?`,
        options,
        correctIndex,
        hints: isEn
          ? [
              `Step 1: Let $x$ be the price of a notebook and $y$ be the price of a pen.`,
              `Step 2: Write the system: $2x + y = ${total1}$ and $x + 2y = ${total2}$.`,
              `Step 3: Add both equations to get $3x + 3y = ${total1 + total2}$, divide by 3, and solve.`
            ]
          : [
              `Шаг 1: Обозначь цену тетради за $x$, а цену ручки за $y$.`,
              `Шаг 2: Составь систему: $2x + y = ${total1}$ и $x + 2y = ${total2}$.`,
              `Шаг 3: Сложи оба уравнения, чтобы получить $3x + 3y = ${total1 + total2}$, раздели на 3 ($x + y = ${(total1 + total2) / 3}$) и вычти из первого уравнения.`
            ],
        explanation: isEn
          ? `From $2x + y = ${total1}$ and $x + 2y = ${total2}$, we get: notebook $${p1}$ and pen $${p2}$.`
          : `Из системы $2x + y = ${total1}$ и $x + 2y = ${total2}$ получаем: тетрадь $x = ${p1}$ руб., ручка $y = ${p2}$ руб.`
      };
    }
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
      prompt: isEn
        ? `Solve the system of equations: $$\\begin{cases} x + y = ${sumLin} \\\\ x^2 + y^2 = ${sumSq} \\end{cases}$$`
        : `Решите систему уравнений: $$\\begin{cases} x + y = ${sumLin} \\\\ x^2 + y^2 = ${sumSq} \\end{cases}$$`,
      options,
      correctIndex,
      hints: isEn
        ? [
            `Step 1: Express $y = ${sumLin} - x$ from the first equation and substitute into the second.`,
            `Step 2: Expand and simplify to get a quadratic equation with roots $${x}$ and $${y}$.`,
            `Step 3: Find both solution pairs $(x; y)$.`
          ]
        : [
            `Шаг 1: Вырази $y = ${sumLin} - x$ из первого уравнения и подставь во второе.`,
            `Шаг 2: Раскрой скобки и приведи подобные: получится квадратное уравнение с корнями $${x}$ и $${y}$.`,
            `Шаг 3: Для каждого $x$ найди соответствующее $y$ (их будет две пары).`
          ],
      explanation: isEn
        ? `Substituting $y = ${sumLin} - x$ gives the solution pairs: $(${x}; ${y})$ and $(${y}; ${x})$.`
        : `Подставляя $y = ${sumLin} - x$, получаем пары решений: $(${x}; ${y})$ и $(${y}; ${x})$.`
    };
  }
};

function generateVariedTask(key, slotIdx, lang = 'ru') {
  const isEn = lang === 'en';
  const base = generateTaskByKey(key, lang);
  const trapNotes = isEn
    ? [
        'Watch out for signs, brackets, and fraction reduction before picking an answer.',
        'Check denominator / domain restrictions and sign flips carefully.',
        'Verify both signs and intermediate arithmetic steps.'
      ]
    : [
        'Обрати внимание на знаки перед скобками, сокращение и порядок действий.',
        'Проверь ограничения на знаменатель/ОДЗ и смену знака, если она нужна.',
        'Перепроверь знаки корней и промежуточные вычисления на черновике.'
      ];
  const note = trapNotes[slotIdx % trapNotes.length];

  return {
    ...base,
    hints: [
      ...(Array.isArray(base.hints) ? base.hints : []),
      note
    ],
    explanation: `${base.explanation}\n\n${note}`
  };
}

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
          'To simplify a rational expression, factor the numerator and denominator first (factor out common terms or use special products like $a^2 - b^2 = (a - b)(a + b)$), then cancel common factors.'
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
          'For matching base $a \\neq 0$: $a^m \\cdot a^n = a^{m+n}$, $\\frac{a^m}{a^n} = a^{m-n}$, and $(a^m)^n = a^{mn}$. Simplify products/powers first, then divide.'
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
          'A negative exponent means taking the reciprocal: $a^{-n} = \\frac{1}{a^n}$ ($a \\neq 0$). It flips the base into the denominator and does not make the number negative.'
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
          'If denominators match, add or subtract numerators and keep the denominator. If denominators differ, find a common denominator first and simplify at the end.'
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
          'Absolute value $|x|$ is the distance from $0$ to $x$. For $a > 0$, $|x| = a$ has two solutions: $x = a$ and $x = -a$; for $a < 0$, there are no real solutions.'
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
          'The principal square root is always non-negative: $\\sqrt{a^2} = |a|$. You can evaluate each root or combine under a single radical: $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$.'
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
          'Factor out a square number from under the radical: $\\sqrt{k^2 \\cdot m} = k\\sqrt{m}$ for $k \\ge 0, m \\ge 0$.'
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
          'For $x^2 - c = 0$ ($c > 0$), $x = \\pm\\sqrt{c}$; for $x^2 + c = 0$ ($c > 0$), there are no real roots. For $x^2 - ax = 0$, factor out $x$: $x(x - a) = 0$.'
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
          'Expand special products first: $(a - b)(a + b) = a^2 - b^2$ and $(a - b)^2 = a^2 - 2ab + b^2$, then combine like terms and solve.'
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
          'For $ax^2 + bx + c = 0$, $D = b^2 - 4ac$ and $x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a}$. For $x^2 + px + q = 0$, Vieta’s formulas give $x_1 + x_2 = -p$ and $x_1 x_2 = q$.'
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
          'Define a variable $x$, write an equation from the problem statement (such as consecutive numbers or $d = r \\cdot t$), solve it, and keep valid solutions.'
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
          'A fraction equals zero when its numerator is zero and its denominator is not zero. Always check excluded values from the denominator.'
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
          'Solve linear inequalities like equations, but flip the inequality sign whenever you multiply or divide both sides by a negative number.'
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
          'Find the roots of the quadratic expression, mark them on a number line, and determine the sign on each interval.'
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
          'The solution to a system of inequalities is the intersection of all individual solution sets.'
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
          'For $y = ax^2 + bx + c$, the sign of $a$ sets whether the parabola opens up ($a > 0$) or down ($a < 0$), and $(0; c)$ is the $y$-intercept.'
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
          'Substitute a point’s coordinates $(x; y)$ into the function to find an unknown parameter; the axis of symmetry of a parabola is $x = -\\frac{b}{2a}$.'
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
          'For $y = \\frac{k}{x}$ ($x \\neq 0$), branches lie in Quadrants I & III when $k > 0$, and Quadrants II & IV when $k < 0$.'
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
          'In an arithmetic progression, each term adds a constant difference $d$: $a_n = a_1 + d(n - 1)$.'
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
          'In a geometric progression, each term multiplies by a constant ratio $q$: $b_n = b_1 \\cdot q^{n - 1}$.'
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
          'Elimination adds or subtracts equations to cancel one variable, then substitutes back to find $(x; y)$.'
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
          'Express one variable from a linear equation and substitute into the second equation (or build a system from a word problem) to find all pairs.'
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

function generateTaskByKey(key, lang = 'ru') {
  const gen = TASK_GENERATORS[key] || TASK_GENERATORS.m3_s3;
  return gen(lang);
}

// Структура 12 задач на микротему:
// 0..3 (4 шт.) — базовые; 4..8 (5 шт.) — разнообразные/с ловушками; 9..11 (3 шт.) — большие/составные.
function generateGraduatedTask(key, index, totalCount, lang = 'ru') {
  const isEn = lang === 'en';
  const baseCount = 4;
  const variedEnd = 9;
  const isComplexEnding = index >= variedEnd;

  if (index < baseCount) {
    const baseTask = generateTaskByKey(key, lang);
    return {
      ...baseTask,
      difficultyTier: isEn ? `Core ${index + 1}/${baseCount}` : `Базовая ${index + 1}/${baseCount}`,
      isComplexEnding: false
    };
  }

  if (!isComplexEnding) {
    const variedIdx = index - baseCount;
    const variedTask = generateVariedTask(key, variedIdx, lang);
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
  const allKeys = Object.keys(TASK_GENERATORS);
  const currentIdx = Math.max(0, allKeys.indexOf(key));
  const prevKey = allKeys[(currentIdx - 1 - complexIdx + allKeys.length * 2) % allKeys.length];

  const primaryTask = generateVariedTask(key, complexIdx, lang);
  const secondaryTask = generateTaskByKey(prevKey, lang);

  const combinedPrompt = isEn
    ? `Multi-step problem (${complexIdx + 1}/${complexCount}): Solve on the current topic — ${primaryTask.prompt}\n\nCheck with a prior topic: ${secondaryTask.explanation}`
    : `Большая задача (${complexIdx + 1}/${complexCount}): Реши по текущей теме — ${primaryTask.prompt}\n\nСвязка с прошлой темой: ${secondaryTask.explanation}`;

  const combinedHints = [
    ...(Array.isArray(primaryTask.hints) ? primaryTask.hints : []),
    isEn
      ? `Cross-check step: compare with ${secondaryTask.options[secondaryTask.correctIndex]}.`
      : `Шаг проверки: сверься с результатом прошлой темы (${secondaryTask.options[secondaryTask.correctIndex]}).`
  ];

  const combinedExplanation = isEn
    ? `Current topic: ${primaryTask.explanation}\n\nPrior topic link: ${secondaryTask.explanation}`
    : `Текущая тема: ${primaryTask.explanation}\n\nСвязка с прошлой темой: ${secondaryTask.explanation}`;

  return {
    patternId: primaryTask.patternId,
    prompt: combinedPrompt,
    options: primaryTask.options,
    correctIndex: primaryTask.correctIndex,
    hints: combinedHints,
    explanation: combinedExplanation,
    difficultyTier: isEn
      ? `Complex ${complexIdx + 1}/${complexCount}`
      : `Большая ${complexIdx + 1}/${complexCount}`,
    isComplexEnding: true
  };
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

  // Если счётчик ошибок пуст, но пройден тест диагностики с провалом (< 60%), подсказываем проваленные разделы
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
// 5. ХРАНИЛИЩЕ ПРОГРЕССА, ПЕРЕНОС МЕЖДУ УСТРОЙСТВАМИ И ТЕМЫ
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
// 6. КОМПОНЕНТ ЭКСПОРТА ИТОГОВ СЕССИИ / ДИАГНОСТИКИ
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
// 7. МОДАЛЬНЫЕ ОКНА: СПРАВОЧНИК ФОРМУЛ (С ПОИСКОМ) И ПЕРЕНОС ПРОГРЕССА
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
// 8. ГЛАВНЫЙ ЭКРАН: СВОДКА, СЛАБЫЕ МЕСТА, ПОИСК, ЯЗЫК, ТЕМЫ И РАЗДЕЛЫ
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
                {lang === 'en'
                  ? 'Where mistakes happened'
                  : 'Темы, в которых допущены ошибки'}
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
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{ color: 'var(--text-muted)' }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold mr-1"
            >
              <Globe className="w-4 h-4" />
              {lang === 'en' ? 'Language:' : 'Язык:'}
            </span>
            {[
              { id: 'ru', label: 'Русский (RU)' },
              { id: 'en', label: 'English (EN)' }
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
              className="inline-flex items-center gap-1 text-xs font-semibold mr-1"
            >
              <Filter className="w-3.5 h-3.5" />
              {lang === 'en' ? 'Grade:' : 'Класс:'}
            </span>
            {[
              { id: 'all', label: lang === 'en' ? 'All topics' : 'Все темы' },
              { id: '8', label: lang === 'en' ? 'Grade 8' : '8 класс' },
              { id: '9', label: lang === 'en' ? 'Grade 9' : '9 класс' }
            ].map((tab) => {
              const active = gradeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setGradeFilter(tab.id)}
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
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="flex flex-wrap items-center gap-2 pt-1 border-t"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <span
            style={{ color: 'var(--text-muted)' }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold mr-1 pt-2"
          >
            <Palette className="w-4 h-4" />
            {lang === 'en' ? 'Color theme:' : 'Тема оформления:'}
          </span>
          <div className="flex flex-wrap gap-2 pt-2">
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
                          borderColor: 'var(--accent)',
                          color: 'var(--text-primary)'
                        }
                      : {
                          backgroundColor: 'var(--bg-control)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-secondary)'
                        }
                  }
                  className="px-3 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-2 transition cursor-pointer"
                >
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-lg sm:text-xl font-bold flex items-center gap-2">
            <Layers className="w-5 h-5" style={{ color: 'var(--accent-text)' }} />
            {lang === 'en' ? 'Algebra Topics (Grades 8–9)' : 'Темы курса алгебры (8–9 класс)'}
          </h2>

          <div className="relative w-full sm:w-72">
            <Search
              className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              value={topicSearch}
              onChange={(e) => setTopicSearch(e.target.value)}
              placeholder={
                lang === 'en' ? 'Search topics or rules...' : 'Поиск по темам и правилам...'
              }
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)'
              }}
              className="w-full pl-9 pr-8 py-2 rounded-xl border text-xs sm:text-sm focus:outline-none"
            />
            {topicSearch && (
              <button
                onClick={() => setTopicSearch('')}
                style={{ color: 'var(--text-muted)' }}
                className="p-1 rounded-lg hover:opacity-80 cursor-pointer absolute right-1.5 top-1/2 -translate-y-1/2"
                aria-label={lang === 'en' ? 'Clear topic search' : 'Очистить поиск тем'}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {filteredModules.length === 0 ? (
          <div
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-muted)'
            }}
            className="rounded-2xl border p-8 text-center text-sm space-y-2"
          >
            <div className="font-semibold">
              {lang === 'en' ? 'No topics match your search' : 'Подходящих тем не найдено'}
            </div>
            <button
              onClick={() => {
                setTopicSearch('');
                setGradeFilter('all');
              }}
              style={{ color: 'var(--accent-text)' }}
              className="text-xs font-semibold underline cursor-pointer"
            >
              {lang === 'en' ? 'Show all topics' : 'Показать все темы'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filteredModules.map((mod) => {
              const originalIdx = CURRICULUM.findIndex((m) => m.id === mod.id);
              const diagScore = progress.diagnosticResults?.[mod.id];
              const completedSublevels = mod.sublevels.filter(
                (s) => (progress.sublevelStats?.[s.id]?.bestCorrect || 0) >= Math.max(1, s.count - 1)
              ).length;

              return (
                <div
                  key={mod.id}
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)'
                  }}
                  className="rounded-2xl border p-4 sm:p-5 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-xs font-bold px-2.5 py-0.5 rounded-lg text-white bg-gradient-to-r ${mod.color}`}
                        >
                          {lang === 'en' ? `Section ${originalIdx + 1}` : `Раздел ${originalIdx + 1}`} •{' '}
                          {getModuleGrade(mod, lang)}
                        </span>
                        <span style={{ color: 'var(--text-muted)' }} className="text-xs font-medium">
                          {lang === 'en'
                            ? `Completed: ${completedSublevels} of ${mod.sublevels.length}`
                            : `Освоено тем: ${completedSublevels} из ${mod.sublevels.length}`}
                        </span>
                        {typeof diagScore === 'number' && (
                          <span
                            style={{
                              backgroundColor: 'var(--accent-soft)',
                              color: 'var(--accent-text)'
                            }}
                            className="text-xs font-semibold px-2 py-0.5 rounded-lg"
                          >
                            {lang === 'en' ? `Test: ${diagScore}%` : `Тест: ${diagScore}%`}
                          </span>
                        )}
                      </div>
                      <h3 className="text-base sm:text-lg font-bold">
                        <MathText text={getModuleTitle(mod, lang)} />
                      </h3>
                      <p style={{ color: 'var(--text-muted)' }} className="text-xs sm:text-sm">
                        <MathText text={getModuleDescription(mod, lang)} />
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {mod.filteredSublevels.map((sub) => {
                      const sIdx = mod.sublevels.findIndex((item) => item.id === sub.id);
                      const st = progress.sublevelStats?.[sub.id] || { bestCorrect: 0, attempts: 0 };
                      const isMastered = st.bestCorrect >= Math.max(1, sub.count - 1);
                      const subPct =
                        sub.count > 0 ? Math.min(100, Math.round((st.bestCorrect / sub.count) * 100)) : 0;
                      const isSavedHere =
                        progress.lastSession?.sublevelId === sub.id &&
                        (progress.lastSession?.taskIndex || 0) > 0;
                      const resumeTaskIdx = isSavedHere
                        ? Math.min(sub.count - 1, Math.max(0, Number(progress.lastSession.taskIndex || 0)))
                        : 0;

                      return (
                        <button
                          key={sub.id}
                          onClick={() => onStartLesson(mod.id, sub.id, resumeTaskIdx)}
                          style={{
                            backgroundColor: 'var(--bg-control)',
                            borderColor: isMastered ? 'var(--accent-border)' : 'var(--border-subtle)'
                          }}
                          className="p-3.5 sm:p-4 rounded-xl border text-left flex flex-col justify-between gap-3 hover:opacity-95 transition cursor-pointer group"
                        >
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2">
                              <span style={{ color: 'var(--text-muted)' }} className="text-xs font-semibold">
                                {lang === 'en'
                                  ? `Lesson ${originalIdx + 1}.${sIdx + 1}`
                                  : `Урок ${originalIdx + 1}.${sIdx + 1}`}
                              </span>
                              {isMastered ? (
                                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  {lang === 'en' ? 'Done' : 'Пройдено'}
                                </span>
                              ) : isSavedHere ? (
                                <span style={{ color: 'var(--accent-text)' }} className="text-xs font-semibold">
                                  {lang === 'en'
                                    ? `#${resumeTaskIdx + 1}/${sub.count}`
                                    : `№${resumeTaskIdx + 1}/${sub.count}`}
                                </span>
                              ) : (
                                <span style={{ color: 'var(--text-muted)' }} className="text-xs">
                                  {lang === 'en' ? `${sub.count} problems` : `${sub.count} задач`}
                                </span>
                              )}
                            </div>
                            <div className="text-sm font-semibold leading-snug">
                              <MathText text={getSublevelTitle(sub, lang)} />
                            </div>
                          </div>

                          <div className="space-y-1.5 pt-1">
                            <div
                              className="w-full h-1.5 rounded-full overflow-hidden"
                              style={{ backgroundColor: 'var(--bg-surface-elevated)' }}
                            >
                              <div
                                className="h-full transition-all"
                                style={{
                                  width: `${subPct}%`,
                                  backgroundColor: isMastered ? '#10b981' : 'var(--accent)'
                                }}
                              />
                            </div>
                            <div className="flex items-center justify-between">
                              <span style={{ color: 'var(--text-muted)' }} className="text-xs">
                                {lang === 'en'
                                  ? `Best: ${st.bestCorrect}/${sub.count} (${subPct}%)`
                                  : `Рекорд: ${st.bestCorrect}/${sub.count} (${subPct}%)`}
                              </span>
                              <span
                                style={{ color: 'var(--accent-text)' }}
                                className="inline-flex items-center gap-1 text-xs font-semibold group-hover:translate-x-0.5 transition-transform"
                              >
                                {isSavedHere
                                  ? lang === 'en'
                                    ? 'Continue'
                                    : 'Продолжить'
                                  : lang === 'en'
                                    ? 'Open'
                                    : 'Открыть'}
                                <ChevronRight className="w-3.5 h-3.5" />
                              </span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)'
        }}
        className="rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
          {lang === 'en'
            ? 'Progress is saved in your browser. Use Transfer to move it to another device.'
            : 'Прогресс хранится в браузере. Чтобы перенести на другое устройство — используй «Перенос».'}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onOpenTransfer}
            style={{
              backgroundColor: 'var(--bg-control)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)'
            }}
            className="px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90 cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            {lang === 'en' ? 'Transfer' : 'Перенос'}
          </button>

          {!confirmReset ? (
            <button
              onClick={() => setConfirmReset(true)}
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)'
              }}
              className="px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {lang === 'en' ? 'Reset progress' : 'Сбросить прогресс'}
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-3.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold hover:bg-rose-500 cursor-pointer"
              >
                {lang === 'en' ? 'Confirm reset' : 'Подтвердить сброс'}
              </button>
              <button
                onClick={() => setConfirmReset(false)}
                style={{
                  backgroundColor: 'var(--bg-control)',
                  borderColor: 'var(--border-subtle)'
                }}
                className="px-3.5 py-2 rounded-xl border text-xs font-semibold cursor-pointer"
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
// 9. ТРЕНАЖЁР УРОКА, МИКСА И РАБОТЫ НАД ОШИБКАМИ
// ============================================================================
function PracticeSessionView({
  mode,
  moduleId,
  sublevelId,
  initialTaskIndex,
  initialCorrectCount = 0,
  initialAnsweredCount = 0,
  weakPatterns,
  mistakeCounts = {},
  lang,
  accentTextColor,
  onBack,
  onOpenFormulas,
  onRecordResult,
  onUpdateCheckpoint,
  onSelectLesson
}) {
  const lessonMeta = useMemo(() => findLessonMeta(moduleId, sublevelId), [moduleId, sublevelId]);

  const errorKeysSorted = useMemo(() => {
    const entries = Object.entries(mistakeCounts || {})
      .filter(([k, cnt]) => Boolean(TASK_GENERATORS[k]) && Number(cnt) > 0)
      .sort((a, b) => Number(b[1]) - Number(a[1]));
    if (entries.length > 0) {
      return entries.map(([k]) => k);
    }
    return (weakPatterns || []).filter((k) => Boolean(TASK_GENERATORS[k]));
  }, [mistakeCounts, weakPatterns]);

  const totalTasks =
    mode === 'lesson'
      ? lessonMeta.sublevel.count
      : mode === 'mistakes'
        ? Math.max(1, errorKeysSorted.length)
        : 5;

  const buildInitialQueue = useMemo(() => {
    return () => {
      const allKeys = Object.keys(TASK_GENERATORS);

      if (mode === 'mistakes') {
        if (errorKeysSorted.length === 0) {
          return [];
        }
        return errorKeysSorted.map((key) => generateTaskByKey(key, lang));
      }

      if (mode === 'mix') {
        const queue = [];
        for (let i = 0; i < totalTasks; i++) {
          const useWeak = errorKeysSorted.length > 0 && i % 2 === 0;
          const key = useWeak
            ? errorKeysSorted[i % errorKeysSorted.length]
            : allKeys[Math.floor(Math.random() * allKeys.length)];
          queue.push(generateTaskByKey(key, lang));
        }
        return queue;
      }

      const queue = [];
      for (let i = 0; i < totalTasks; i++) {
        queue.push(generateGraduatedTask(lessonMeta.sublevel.generatorKey, i, totalTasks, lang));
      }
      return queue;
    };
  }, [mode, errorKeysSorted, totalTasks, lessonMeta.sublevel.generatorKey, lang]);

  const [tasks, setTasks] = useState(buildInitialQueue);
  const safeStartIdx =
    typeof initialTaskIndex === 'number' && initialTaskIndex >= 0 && initialTaskIndex < Math.max(1, totalTasks)
      ? initialTaskIndex
      : 0;
  const safeInitCorrect =
    mode === 'lesson' ? Math.min(totalTasks, Math.max(0, Number(initialCorrectCount || 0))) : 0;
  const safeInitAnswered =
    mode === 'lesson' ? Math.min(totalTasks, Math.max(0, Number(initialAnsweredCount || 0))) : 0;

  const [currentIndex, setCurrentIndex] = useState(safeStartIdx);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [hintsShown, setHintsShown] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(safeInitCorrect);
  const [sessionAnswered, setSessionAnswered] = useState(safeInitAnswered);
  const [fixedInMistakes, setFixedInMistakes] = useState([]);
  const [mistakeTopicsHit, setMistakeTopicsHit] = useState([]);
  const [isCompleted, setIsCompleted] = useState(false);

  const currentTask = tasks[currentIndex] || tasks[0];
  const lastSavedCheckpointRef = useRef('');

  useEffect(() => {
    if (mode !== 'lesson') return;
    if (isCompleted) {
      const doneKey = `${lessonMeta.module.id}:${lessonMeta.sublevel.id}:completed`;
      if (lastSavedCheckpointRef.current !== doneKey) {
        lastSavedCheckpointRef.current = doneKey;
        onUpdateCheckpoint({
          moduleId: lessonMeta.module.id,
          sublevelId: lessonMeta.sublevel.id,
          taskIndex: 0,
          sessionCorrectCount: 0,
          sessionAnsweredCount: 0
        });
      }
      return;
    }

    const checkpointKey = `${lessonMeta.module.id}:${lessonMeta.sublevel.id}:${currentIndex}:${sessionCorrect}:${sessionAnswered}`;
    if (lastSavedCheckpointRef.current !== checkpointKey) {
      lastSavedCheckpointRef.current = checkpointKey;
      onUpdateCheckpoint({
        moduleId: lessonMeta.module.id,
        sublevelId: lessonMeta.sublevel.id,
        taskIndex: currentIndex,
        sessionCorrectCount: sessionCorrect,
        sessionAnsweredCount: sessionAnswered
      });
    }
  }, [
    mode,
    isCompleted,
    lessonMeta.module.id,
    lessonMeta.sublevel.id,
    currentIndex,
    sessionCorrect,
    sessionAnswered,
    onUpdateCheckpoint
  ]);

  const handleChooseOption = (idx) => {
    if (isSubmitted || isCompleted || !currentTask) return;
    setSelectedOption(idx);
    setIsSubmitted(true);

    const isRight = idx === currentTask.correctIndex;
    const nextCorrectCount = isRight ? sessionCorrect + 1 : sessionCorrect;
    const nextAnsweredCount = sessionAnswered + 1;
    setSessionAnswered(nextAnsweredCount);
    if (isRight) {
      setSessionCorrect(nextCorrectCount);
      if (mode === 'mistakes' && currentTask.patternId) {
        setFixedInMistakes((prev) =>
          prev.includes(currentTask.patternId) ? prev : [...prev, currentTask.patternId]
        );
      }
    } else {
      const meta = findLessonMetaByGeneratorKey(currentTask.patternId);
      const label = getSublevelTitle(meta.sublevel, lang).replace(/\$/g, '');
      setMistakeTopicsHit((prev) => (prev.includes(label) ? prev : [...prev, label]));
    }

    onRecordResult({
      mode,
      moduleId: lessonMeta.module.id,
      sublevelId: lessonMeta.sublevel.id,
      patternId: currentTask.patternId,
      isRight,
      sessionCorrectCount: nextCorrectCount
    });
  };

  const handleRevealHint = () => {
    if (!currentTask?.hints) return;
    setHintsShown((prev) => Math.min(currentTask.hints.length, prev + 1));
  };

  const handleSimilarExample = () => {
    if (!currentTask) return;
    const similarTask = currentTask.isComplexEnding
      ? generateGraduatedTask(currentTask.patternId, currentIndex, totalTasks, lang)
      : generateTaskByKey(currentTask.patternId, lang);
    setTasks((prev) => {
      const next = [...prev];
      next[currentIndex] = similarTask;
      return next;
    });
    setSelectedOption(null);
    setIsSubmitted(false);
    setHintsShown(0);
  };

  const handleNextTask = () => {
    if (currentIndex + 1 >= totalTasks) {
      setIsCompleted(true);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
    setIsSubmitted(false);
    setHintsShown(0);
  };

  const handleRestartSameTopic = () => {
    setTasks(buildInitialQueue());
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setHintsShown(0);
    setSessionCorrect(0);
    setSessionAnswered(0);
    setFixedInMistakes([]);
    setMistakeTopicsHit([]);
    setIsCompleted(false);
    if (mode === 'lesson') {
      onUpdateCheckpoint({
        moduleId: lessonMeta.module.id,
        sublevelId: lessonMeta.sublevel.id,
        taskIndex: 0,
        sessionCorrectCount: 0,
        sessionAnsweredCount: 0
      });
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (isCompleted || !currentTask) return;
      if (!isSubmitted && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < currentTask.options.length) {
          e.preventDefault();
          handleChooseOption(idx);
        }
      } else if (isSubmitted && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        handleNextTask();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (mode === 'mistakes' && tasks.length === 0 && !isCompleted) {
    return (
      <div className="max-w-2xl mx-auto">
        <div
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)'
          }}
          className="rounded-2xl border p-6 sm:p-8 text-center space-y-4"
        >
          <div className="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center bg-emerald-500/15 text-emerald-400">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold">
            {lang === 'en' ? 'No recorded mistakes left' : 'Зафиксированных ошибок нет'}
          </h2>
          <p style={{ color: 'var(--text-muted)' }} className="text-sm">
            {lang === 'en'
              ? 'Topics with mistakes will appear here automatically when a mistake happens in lessons or mixed review.'
              : 'Темы с ошибками появятся здесь автоматически, если ты ошибёшься в уроке или миксе.'}
          </p>
          <div className="pt-2">
            <button
              onClick={onBack}
              style={{
                backgroundColor: 'var(--accent)',
                color: accentTextColor
              }}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
            >
              {lang === 'en' ? 'Back to topics' : 'К списку тем'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isCompleted) {
    const denom = Math.max(1, sessionAnswered);
    const accuracy = sessionAnswered > 0 ? Math.min(100, Math.round((sessionCorrect / denom) * 100)) : 0;
    const sessionTitle =
      mode === 'mistakes'
        ? lang === 'en'
          ? 'Error Review Session'
          : 'Работа над ошибками'
        : mode === 'mix'
          ? lang === 'en'
            ? 'Mixed Review Session'
            : 'Микс-повторение'
          : getSublevelTitle(lessonMeta.sublevel, lang).replace(/\$/g, '');

    const summaryLines = [
      lang === 'en' ? `Mode/Topic: ${sessionTitle}` : `Режим/Тема: ${sessionTitle}`,
      lang === 'en'
        ? `Correct: ${sessionCorrect} of ${totalTasks} (${accuracy}%)`
        : `Верно: ${sessionCorrect} из ${totalTasks} (${accuracy}%)`,
      mistakeTopicsHit.length > 0
        ? lang === 'en'
          ? `Topics with errors: ${mistakeTopicsHit.join(', ')}`
          : `Темы с ошибками: ${mistakeTopicsHit.join(', ')}`
        : lang === 'en'
          ? 'Topics with errors: none'
          : 'Темы с ошибками: нет'
    ];

    const nextSublevel =
      mode === 'lesson'
        ? (() => {
            const idx = lessonMeta.module.sublevels.findIndex((s) => s.id === lessonMeta.sublevel.id);
            if (idx >= 0 && idx + 1 < lessonMeta.module.sublevels.length) {
              return {
                moduleId: lessonMeta.module.id,
                sublevel: lessonMeta.module.sublevels[idx + 1]
              };
            }
            const mIdx = CURRICULUM.findIndex((m) => m.id === lessonMeta.module.id);
            if (mIdx >= 0 && mIdx + 1 < CURRICULUM.length) {
              const nextM = CURRICULUM[mIdx + 1];
              return {
                moduleId: nextM.id,
                sublevel: nextM.sublevels[0]
              };
            }
            return null;
          })()
        : null;

    return (
      <div className="max-w-2xl mx-auto space-y-5">
        <div
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--accent-border)'
          }}
          className="rounded-2xl border p-5 sm:p-8 text-center space-y-5"
        >
          <div
            style={{
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent-text)'
            }}
            className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center"
          >
            <Trophy className="w-7 h-7" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-bold">
              {mode === 'mistakes'
                ? lang === 'en'
                  ? 'Error review complete'
                  : 'Работа над ошибками завершена'
                : mode === 'mix'
                  ? lang === 'en'
                    ? 'Mixed review complete'
                    : 'Микс-повторение завершено'
                  : lang === 'en'
                    ? 'Lesson complete'
                    : 'Урок завершён'}
            </h2>
            <p style={{ color: 'var(--text-muted)' }} className="text-sm">
              {mode === 'lesson' ? (
                <MathText text={getSublevelTitle(lessonMeta.sublevel, lang)} />
              ) : lang === 'en' ? (
                'Great practice for long-term recall and eliminating recurring mistakes.'
              ) : (
                'Отличная тренировка памяти и закрепление сложных примеров.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
            <div
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-subtle)'
              }}
              className="p-3.5 rounded-xl border"
            >
              <div style={{ color: 'var(--text-muted)' }} className="text-xs">
                {lang === 'en' ? 'Correct' : 'Верно решено'}
              </div>
              <div className="text-xl font-bold mt-0.5">
                {sessionCorrect} / {totalTasks}
              </div>
            </div>
            <div
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-subtle)'
              }}
              className="p-3.5 rounded-xl border"
            >
              <div style={{ color: 'var(--text-muted)' }} className="text-xs">
                {lang === 'en' ? 'Accuracy' : 'Точность'}
              </div>
              <div className="text-xl font-bold mt-0.5">{accuracy}%</div>
            </div>
          </div>

          {mode === 'mistakes' && fixedInMistakes.length > 0 && (
            <div
              style={{
                backgroundColor: 'rgba(16, 185, 129, 0.12)',
                borderColor: 'rgba(16, 185, 129, 0.35)',
                color: '#6ee7b7'
              }}
              className="p-3.5 rounded-xl border text-xs sm:text-sm font-semibold text-left space-y-1"
            >
              <div>
                {lang === 'en'
                  ? `Practiced & improved (${fixedInMistakes.length}):`
                  : `Проработано и улучшено (${fixedInMistakes.length}):`}
              </div>
              <div className="text-xs opacity-90">
                {fixedInMistakes
                  .map((k) => getSublevelTitle(findLessonMetaByGeneratorKey(k).sublevel, lang).replace(/\$/g, ''))
                  .join(' • ')}
              </div>
            </div>
          )}

          <ExportSummaryBar
            titleText={
              lang === 'en'
                ? `Algebra 8–9 Session Summary (${accuracy}%)`
                : `Итоги сессии по алгебре 8–9 (${accuracy}%)`
            }
            lines={summaryLines}
            filenamePrefix={`algebra-${mode}`}
            lang={lang}
          />

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              onClick={onBack}
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-strong)'
              }}
              className="px-4 py-2.5 rounded-xl border text-sm font-semibold cursor-pointer"
            >
              {lang === 'en' ? 'Back to topics' : 'К списку тем'}
            </button>
            <button
              onClick={handleRestartSameTopic}
              style={{
                backgroundColor: 'var(--bg-surface-elevated)',
                borderColor: 'var(--border-strong)'
              }}
              className="px-4 py-2.5 rounded-xl border text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              {lang === 'en' ? 'Practice again with new numbers' : 'Ещё раз с новыми числами'}
            </button>
            {nextSublevel && (
              <button
                onClick={() => onSelectLesson(nextSublevel.moduleId, nextSublevel.sublevel.id, 0)}
                style={{
                  backgroundColor: 'var(--accent)',
                  color: accentTextColor
                }}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                {lang === 'en' ? 'Next lesson' : 'Следующий урок'}
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const isCorrectChoice = isSubmitted && selectedOption === currentTask.correctIndex;
  const progressPct = Math.round(((currentIndex + (isSubmitted ? 1 : 0)) / totalTasks) * 100);
  const theoryText = getSublevelTheory(lessonMeta.sublevel, lang);
  const taskTopicMeta = findLessonMetaByGeneratorKey(currentTask.patternId);
  const currentPatternErrCount = Number(mistakeCounts?.[currentTask.patternId] || 0);

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={onBack}
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)'
          }}
          className="px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold hover:opacity-90 cursor-pointer"
        >
          {lang === 'en' ? '← All topics' : '← Все темы'}
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <span
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)'
            }}
            className="px-3 py-2 rounded-xl border text-xs font-semibold"
          >
            {lang === 'en'
              ? `Problem ${currentIndex + 1} of ${totalTasks} • solved: ${sessionCorrect}`
              : `Задача ${currentIndex + 1} из ${totalTasks} • верно: ${sessionCorrect}`}
          </span>
          <button
            onClick={onOpenFormulas}
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--accent-text)'
            }}
            className="px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 hover:opacity-90 cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            {lang === 'en' ? 'Formulas' : 'Формулы'}
          </button>
        </div>
      </div>

      <div className="w-full h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-surface-elevated)' }}>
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
        className="rounded-2xl border p-4 sm:p-7 space-y-6"
      >
        {mode === 'lesson' && theoryText && (
          <div
            style={{
              backgroundColor: 'var(--bg-control)',
              borderColor: 'var(--accent-border)'
            }}
            className="p-4 rounded-xl border space-y-1.5"
          >
            <div
              style={{ color: 'var(--accent-text)' }}
              className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5" />
              {lang === 'en' ? 'Topic summary' : 'Краткая теория к микротеме'}
            </div>
            <p style={{ color: 'var(--text-secondary)' }} className="text-xs sm:text-sm leading-relaxed">
              <MathText text={theoryText} />
            </p>
          </div>
        )}

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div style={{ color: 'var(--accent-text)' }} className="text-xs font-bold uppercase tracking-wider">
              {mode === 'mistakes' ? (
                <>
                  {lang === 'en' ? 'Error review' : 'Работа над ошибками'} •{' '}
                  <MathText text={getSublevelTitle(taskTopicMeta.sublevel, lang)} />
                  {currentPatternErrCount > 0 && (
                    <span className="ml-2 text-amber-400">
                      ({lang === 'en' ? `${currentPatternErrCount} mistakes` : `ошибок: ${currentPatternErrCount}`})
                    </span>
                  )}
                </>
              ) : mode === 'mix' ? (
                lang === 'en' ? 'Mixed review' : 'Микс-повторение'
              ) : (
                <>
                  <MathText text={getModuleTitle(lessonMeta.module, lang)} /> •{' '}
                  <MathText text={getSublevelTitle(lessonMeta.sublevel, lang)} />
                </>
              )}
            </div>
            {currentTask.difficultyTier && (
              <span
                style={{
                  backgroundColor: currentTask.isComplexEnding ? 'var(--accent)' : 'var(--accent-soft)',
                  color: currentTask.isComplexEnding ? accentTextColor : 'var(--accent-text)'
                }}
                className="text-xs font-semibold px-2.5 py-1 rounded-lg"
              >
                {currentTask.difficultyTier}
              </span>
            )}
          </div>
          <div className="text-lg sm:text-2xl font-bold leading-snug">
            <MathText text={currentTask.prompt} block />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {currentTask.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isRightOption = idx === currentTask.correctIndex;

            let borderColor = 'var(--border-strong)';
            let bgColor = 'var(--bg-control)';
            let badgeBg = 'var(--bg-surface-elevated)';
            let badgeText = 'var(--text-secondary)';

            if (isSubmitted) {
              if (isRightOption) {
                borderColor = '#10b981';
                bgColor = 'rgba(16, 185, 129, 0.14)';
                badgeBg = '#10b981';
                badgeText = '#ffffff';
              } else if (isSelected) {
                borderColor = '#f43f5e';
                bgColor = 'rgba(244, 63, 94, 0.14)';
                badgeBg = '#f43f5e';
                badgeText = '#ffffff';
              }
            } else if (isSelected) {
              borderColor = 'var(--accent)';
              bgColor = 'var(--accent-soft)';
            }

            return (
              <button
                key={idx}
                disabled={isSubmitted}
                onClick={() => handleChooseOption(idx)}
                style={{
                  backgroundColor: bgColor,
                  borderColor
                }}
                className="p-4 rounded-xl border text-left flex items-center gap-3.5 transition hover:opacity-95 disabled:cursor-default cursor-pointer min-h-[58px] overflow-hidden touch-manipulation"
              >
                <span
                  style={{
                    backgroundColor: badgeBg,
                    color: badgeText
                  }}
                  className="w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0"
                >
                  {idx + 1}
                </span>
                <span className="text-sm sm:text-base font-semibold flex-1 overflow-hidden">
                  <MathText text={opt} />
                </span>
                {isSubmitted && isRightOption && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                )}
                {isSubmitted && isSelected && !isRightOption && (
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {!isSubmitted && Array.isArray(currentTask.hints) && currentTask.hints.length > 0 && (
          <div className="space-y-3 pt-1">
            <button
              onClick={handleRevealHint}
              disabled={hintsShown >= currentTask.hints.length}
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-subtle)',
                color: hintsShown >= currentTask.hints.length ? 'var(--text-muted)' : 'var(--accent-text)'
              }}
              className="px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center gap-2 hover:opacity-90 disabled:opacity-60 cursor-pointer"
            >
              <Lightbulb className="w-4 h-4" />
              {hintsShown < currentTask.hints.length
                ? lang === 'en'
                  ? `Step hint (${hintsShown}/${currentTask.hints.length})`
                  : `Пошаговая подсказка (${hintsShown}/${currentTask.hints.length})`
                : lang === 'en'
                  ? 'All hints shown'
                  : 'Все подсказки открыты'}
            </button>

            {hintsShown > 0 && (
              <div className="space-y-2">
                {currentTask.hints.slice(0, hintsShown).map((hint, hIdx) => (
                  <div
                    key={hIdx}
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      borderColor: 'var(--accent-border)',
                      color: 'var(--text-primary)'
                    }}
                    className="p-3.5 rounded-xl border text-xs sm:text-sm"
                  >
                    <MathText text={hint} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {isSubmitted && (
          <div
            style={{
              backgroundColor: isCorrectChoice ? 'rgba(16, 185, 129, 0.10)' : 'rgba(244, 63, 94, 0.10)',
              borderColor: isCorrectChoice
                ? 'rgba(16, 185, 129, 0.35)'
                : 'rgba(244, 63, 94, 0.35)'
            }}
            className="p-4 sm:p-5 rounded-xl border space-y-4"
          >
            <div className="flex items-start gap-2.5">
              {isCorrectChoice ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              )}
              <div className="space-y-1 text-sm">
                <div className="font-bold">
                  {isCorrectChoice
                    ? lang === 'en'
                      ? 'Correct!'
                      : 'Верно!'
                    : lang === 'en'
                      ? 'Not quite — step-by-step breakdown:'
                      : 'Есть ошибка — разберём шаг за шагом:'}
                </div>
                <div style={{ color: 'var(--text-secondary)' }}>
                  <MathText text={currentTask.explanation} />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
              {!isCorrectChoice ? (
                <button
                  onClick={handleSimilarExample}
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)'
                  }}
                  className="px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center gap-2 hover:opacity-95 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  {lang === 'en' ? 'Try a similar problem' : 'Решить похожий пример'}
                </button>
              ) : (
                <div />
              )}

              <button
                onClick={handleNextTask}
                style={{
                  backgroundColor: 'var(--accent)',
                  color: accentTextColor
                }}
                className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 hover:opacity-95 cursor-pointer"
              >
                {currentIndex + 1 >= totalTasks
                  ? lang === 'en'
                    ? 'Finish session'
                    : 'Завершить сессию'
                  : lang === 'en'
                    ? 'Next problem'
                    : 'Следующая задача'}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 10. ДИАГНОСТИЧЕСКИЙ ТЕСТ ПО ВСЕМ МОДУЛЯМ 8–9 КЛАССА
// ============================================================================
function DiagnosticView({ onBack, onJumpToTopic, onSaveDiagnostic, lang, accentTextColor }) {
  const questions = useMemo(() => {
    const list = [];
    CURRICULUM.forEach((mod) => {
      const sampleKeys = mod.sublevels.slice(0, 2).map((s) => s.generatorKey);
      sampleKeys.forEach((key) => {
        const task = generateTaskByKey(key, lang);
        list.push({
          ...task,
          moduleId: mod.id,
          moduleTitle: getModuleTitle(mod, lang)
        });
      });
    });
    return list;
  }, [lang]);

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [finished, setFinished] = useState(false);

  const currentQ = questions[step];

  const handleAnswer = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    const isRight = idx === currentQ.correctIndex;
    const nextAnswers = [...answers, { moduleId: currentQ.moduleId, isRight }];
    setAnswers(nextAnswers);

    setTimeout(() => {
      if (step + 1 < questions.length) {
        setStep((prev) => prev + 1);
        setSelected(null);
      } else {
        const scores = {};
        CURRICULUM.forEach((m) => {
          const modAns = nextAnswers.filter((a) => a.moduleId === m.id);
          const rightCount = modAns.filter((a) => a.isRight).length;
          scores[m.id] = modAns.length > 0 ? Math.round((rightCount / modAns.length) * 100) : 0;
        });
        onSaveDiagnostic(scores);
        setFinished(true);
      }
    }, 320);
  };

  if (finished) {
    const scores = {};
    CURRICULUM.forEach((m) => {
      const modAns = answers.filter((a) => a.moduleId === m.id);
      const rightCount = modAns.filter((a) => a.isRight).length;
      scores[m.id] = modAns.length > 0 ? Math.round((rightCount / modAns.length) * 100) : 0;
    });

    const totalRight = answers.filter((a) => a.isRight).length;
    const overallPct = questions.length > 0 ? Math.round((totalRight / questions.length) * 100) : 0;
    const priorityModule = CURRICULUM.find((m) => scores[m.id] < 100) || CURRICULUM[0];

    const diagLines = [
      lang === 'en'
        ? `Overall score: ${totalRight}/${questions.length} (${overallPct}%)`
        : `Общий результат: ${totalRight}/${questions.length} (${overallPct}%)`,
      ...CURRICULUM.map((m, i) => {
        const title = getModuleTitle(m, lang).replace(/\$/g, '');
        return `${i + 1}. ${title}: ${scores[m.id] ?? 0}%`;
      })
    ];

    return (
      <div className="max-w-3xl mx-auto space-y-5">
        <div
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)'
          }}
          className="rounded-2xl border p-5 sm:p-8 space-y-6"
        >
          <div className="space-y-1">
            <div style={{ color: 'var(--accent-text)' }} className="text-xs font-bold uppercase tracking-wider">
              {lang === 'en' ? 'Diagnostic Results' : 'Итоги диагностики'}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold">
              {lang === 'en'
                ? `Grades 8–9 Topic Map (${overallPct}%)`
                : `Карта тем 8–9 классов (${overallPct}%)`}
            </h2>
            <p style={{ color: 'var(--text-muted)' }} className="text-sm">
              {lang === 'en'
                ? 'Select any topic to jump straight into practice.'
                : 'Нажми на любую тему, чтобы сразу перейти к практике.'}
            </p>
          </div>

          <div className="space-y-3">
            {CURRICULUM.map((m, idx) => {
              const pct = scores[m.id] ?? 0;
              return (
                <div
                  key={m.id}
                  style={{
                    backgroundColor: 'var(--bg-control)',
                    borderColor: 'var(--border-subtle)'
                  }}
                  className="p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="text-sm font-bold">
                      {idx + 1}. <MathText text={getModuleTitle(m, lang)} />
                    </div>
                    <div className="text-xs font-semibold" style={{ color: 'var(--accent-text)' }}>
                      {lang === 'en' ? `Score: ${pct}%` : `Результат: ${pct}%`}
                    </div>
                  </div>
                  <button
                    onClick={() => onJumpToTopic(m.id, m.sublevels[0].id)}
                    style={{
                      backgroundColor: 'var(--bg-surface-elevated)',
                      borderColor: 'var(--border-strong)'
                    }}
                    className="px-3.5 py-2 rounded-xl border text-xs font-semibold hover:opacity-90 cursor-pointer shrink-0"
                  >
                    {lang === 'en' ? 'Practice topic' : 'К практике темы'}
                  </button>
                </div>
              );
            })}
          </div>

          <ExportSummaryBar
            titleText={
              lang === 'en'
                ? `Algebra 8–9 Diagnostic (${overallPct}%)`
                : `Диагностика по алгебре 8–9 (${overallPct}%)`
            }
            lines={diagLines}
            filenamePrefix="algebra-diagnostic"
            lang={lang}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              onClick={onBack}
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-strong)'
              }}
              className="px-4 py-2.5 rounded-xl border text-sm font-semibold cursor-pointer"
            >
              {lang === 'en' ? 'Back to topics' : 'К списку тем'}
            </button>
            <button
              onClick={() => onJumpToTopic(priorityModule.id, priorityModule.sublevels[0].id)}
              style={{
                backgroundColor: 'var(--accent)',
                color: accentTextColor
              }}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
            >
              {lang === 'en' ? 'Start recommended topic' : 'Начать рекомендованную тему'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="flex items-center justify-between gap-2">
        <button
          onClick={onBack}
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)'
          }}
          className="px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold hover:opacity-90 cursor-pointer"
        >
          {lang === 'en' ? '← All topics' : '← Все темы'}
        </button>
        <span style={{ color: 'var(--text-muted)' }} className="text-xs sm:text-sm font-semibold">
          {lang === 'en'
            ? `Diagnostic • ${step + 1} of ${questions.length}`
            : `Диагностика • ${step + 1} из ${questions.length}`}
        </span>
      </div>

      <div
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)'
        }}
        className="rounded-2xl border p-4 sm:p-7 space-y-6"
      >
        <div className="space-y-1.5">
          <div style={{ color: 'var(--accent-text)' }} className="text-xs font-bold uppercase tracking-wider">
            <MathText text={currentQ.moduleTitle} />
          </div>
          <div className="text-lg sm:text-2xl font-bold leading-snug">
            <MathText text={currentQ.prompt} block />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {currentQ.options.map((opt, idx) => {
            const isPicked = selected === idx;
            return (
              <button
                key={idx}
                disabled={selected !== null}
                onClick={() => handleAnswer(idx)}
                style={{
                  backgroundColor: isPicked ? 'var(--accent-soft)' : 'var(--bg-control)',
                  borderColor: isPicked ? 'var(--accent)' : 'var(--border-strong)'
                }}
                className="p-4 rounded-xl border text-left flex items-center gap-3.5 transition hover:opacity-95 cursor-pointer min-h-[58px] overflow-hidden touch-manipulation"
              >
                <span
                  style={{
                    backgroundColor: 'var(--bg-surface-elevated)',
                    color: 'var(--text-secondary)'
                  }}
                  className="w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0"
                >
                  {idx + 1}
                </span>
                <span className="text-sm sm:text-base font-semibold flex-1 overflow-hidden">
                  <MathText text={opt} />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 11. КОРНЕВОЙ КОМПОНЕНТ ПРИЛОЖЕНИЯ
// ============================================================================
export default function App() {
  const [progress, setProgress] = useState(loadProgress);
  const [view, setView] = useState('dashboard');
  const [sessionConfig, setSessionConfig] = useState({
    mode: 'lesson',
    moduleId: 'mod1',
    sublevelId: 'm1_s1',
    taskIndex: 0,
    sessionCorrectCount: 0,
    sessionAnsweredCount: 0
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

  const handleSelectLang = (nextLang) => {
    const normalized = nextLang === 'en' ? 'en' : 'ru';
    updateProgress((prev) => ({
      ...prev,
      lang: normalized
    }));
  };

  const handleSelectTheme = (themeId) => {
    if (!COLOR_THEMES[themeId]) return;
    updateProgress((prev) => ({
      ...prev,
      themeId
    }));
  };

  const handleStartLesson = (moduleId, sublevelId, startTaskIndex = 0) => {
    const found = findLessonMeta(moduleId, sublevelId);
    const hasSavedHere =
      progress.lastSession?.sublevelId === found.sublevel.id &&
      Number(progress.lastSession?.taskIndex || 0) === Number(startTaskIndex || 0);

    setSessionConfig({
      mode: 'lesson',
      moduleId: found.module.id,
      sublevelId: found.sublevel.id,
      taskIndex: Number(startTaskIndex || 0),
      sessionCorrectCount: hasSavedHere ? Number(progress.lastSession?.sessionCorrectCount || 0) : 0,
      sessionAnsweredCount: hasSavedHere ? Number(progress.lastSession?.sessionAnsweredCount || 0) : 0
    });
    setView('session');
  };

  const handleStartDiagnostic = () => {
    setView('diagnostic');
  };

  const handleStartMix = () => {
    setSessionConfig({
      mode: 'mix',
      moduleId: 'mod1',
      sublevelId: 'm1_s1',
      taskIndex: 0,
      sessionCorrectCount: 0,
      sessionAnsweredCount: 0
    });
    setView('session');
  };

  const handleStartMistakes = () => {
    setSessionConfig({
      mode: 'mistakes',
      moduleId: 'mod1',
      sublevelId: 'm1_s1',
      taskIndex: 0,
      sessionCorrectCount: 0,
      sessionAnsweredCount: 0
    });
    setView('session');
  };

  const handleUpdateCheckpoint = ({
    moduleId,
    sublevelId,
    taskIndex,
    sessionCorrectCount,
    sessionAnsweredCount
  }) => {
    updateProgress((prev) => {
      const isResetCheckpoint =
        Number(taskIndex || 0) === 0 &&
        Number(sessionCorrectCount || 0) === 0 &&
        Number(sessionAnsweredCount || 0) === 0;

      if (isResetCheckpoint) {
        if (!prev.lastSession || prev.lastSession.sublevelId !== sublevelId) {
          return prev;
        }
        return {
          ...prev,
          lastSession: null
        };
      }

      const prevSession = prev.lastSession;
      if (
        prevSession &&
        prevSession.sublevelId === sublevelId &&
        Number(prevSession.taskIndex || 0) === Number(taskIndex || 0) &&
        Number(prevSession.sessionCorrectCount || 0) === Number(sessionCorrectCount || 0) &&
        Number(prevSession.sessionAnsweredCount || 0) === Number(sessionAnsweredCount || 0)
      ) {
        return prev;
      }

      return {
        ...prev,
        lastSession: {
          moduleId,
          sublevelId,
          taskIndex: Number(taskIndex || 0),
          sessionCorrectCount: Number(sessionCorrectCount || 0),
          sessionAnsweredCount: Number(sessionAnsweredCount || 0)
        }
      };
    });
  };

  const handleRecordResult = ({
    mode,
    sublevelId,
    patternId,
    isRight,
    sessionCorrectCount
  }) => {
    updateProgress((prev) => {
      const nextStreak = isRight ? prev.streak + 1 : 0;
      const nextTotalSolved = isRight ? prev.totalSolved + 1 : prev.totalSolved;
      const nextCounts = { ...(prev.mistakeCounts || {}) };

      if (!isRight && patternId) {
        nextCounts[patternId] = (nextCounts[patternId] || 0) + 1;
      } else if (isRight && mode === 'mistakes' && patternId && nextCounts[patternId]) {
        nextCounts[patternId] = Math.max(0, nextCounts[patternId] - 1);
        if (nextCounts[patternId] === 0) {
          delete nextCounts[patternId];
        }
      }

      const nextWeak = Object.keys(nextCounts).slice(0, 20);
      const nextSubstats = { ...prev.sublevelStats };

      if (mode === 'lesson' && sublevelId) {
        const currentStat = nextSubstats[sublevelId] || { bestCorrect: 0, lastCorrect: 0, attempts: 0 };
        const reportedCorrect =
          typeof sessionCorrectCount === 'number'
            ? sessionCorrectCount
            : currentStat.lastCorrect + (isRight ? 1 : 0);

        nextSubstats[sublevelId] = {
          bestCorrect: Math.max(currentStat.bestCorrect, reportedCorrect),
          lastCorrect: reportedCorrect,
          attempts: currentStat.attempts + (isRight ? 1 : 0)
        };
      }

      return {
        ...prev,
        streak: nextStreak,
        totalSolved: nextTotalSolved,
        sublevelStats: nextSubstats,
        weakPatterns: nextWeak,
        mistakeCounts: nextCounts
      };
    });
  };

  const handleSaveDiagnostic = (scores) => {
    updateProgress((prev) => ({
      ...prev,
      diagnosticResults: scores
    }));
  };

  const handleImportProgress = (importedData) => {
    updateProgress((prev) => mergeProgressData(prev, importedData));
  };

  const handleResetProgress = () => {
    updateProgress((prev) => ({
      ...DEFAULT_PROGRESS,
      lang: prev.lang,
      themeId: prev.themeId
    }));
    setView('dashboard');
  };

  const activeErrorPatternsCount = useMemo(() => {
    const counts = progress.mistakeCounts || {};
    return Object.values(counts).reduce((acc, v) => acc + (Number(v) > 0 ? 1 : 0), 0);
  }, [progress.mistakeCounts]);

  return (
    <div
      style={{
        ...activeTheme.vars,
        backgroundColor: 'var(--bg-app)',
        color: 'var(--text-primary)'
      }}
      className="min-h-screen flex flex-col transition-colors duration-200 overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)'
        }}
        className="sticky top-0 z-30 border-b backdrop-blur-md"
      >
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-3">
          <button
            onClick={() => setView('dashboard')}
            className="flex items-center gap-2.5 text-left cursor-pointer group min-w-0"
          >
            <div
              style={{
                backgroundColor: 'var(--accent)',
                color: accentTextColor
              }}
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-xs"
            >
              <Calculator className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-sm sm:text-base font-bold tracking-tight truncate">
                {lang === 'en' ? 'Algebra 8–9' : 'Алгебра 8–9'}
              </div>
              <div style={{ color: 'var(--text-muted)' }} className="text-[11px] hidden sm:block truncate">
                {lang === 'en'
                  ? 'Practice, diagnostics & formulas'
                  : 'Практика, диагностика и справочник формул'}
              </div>
            </div>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={handleStartMistakes}
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: activeErrorPatternsCount > 0 ? 'rgba(245, 158, 11, 0.5)' : 'var(--border-subtle)',
                color: activeErrorPatternsCount > 0 ? '#fbbf24' : 'var(--text-secondary)'
              }}
              className="px-2.5 sm:px-3 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90 cursor-pointer"
              title={lang === 'en' ? 'Error review' : 'Работа над ошибками'}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">
                {lang === 'en' ? 'Mistakes' : 'Ошибки'}
              </span>
              {activeErrorPatternsCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-md bg-amber-500/20 text-amber-300 text-[11px] font-bold">
                  {activeErrorPatternsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setFormulasOpen(true)}
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)'
              }}
              className="px-2.5 sm:px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 hover:opacity-90 cursor-pointer"
            >
              <BookOpen className="w-4 h-4" style={{ color: 'var(--accent-text)' }} />
              <span className="hidden sm:inline">{lang === 'en' ? 'Formulas' : 'Формулы'}</span>
            </button>

            <button
              onClick={() => setTransferOpen(true)}
              style={{
                backgroundColor: 'var(--bg-control)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)'
              }}
              className="px-2.5 sm:px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 hover:opacity-90 cursor-pointer"
              title={lang === 'en' ? 'Transfer progress' : 'Перенести прогресс'}
            >
              <Share2 className="w-4 h-4" />
              <span className="hidden lg:inline">{lang === 'en' ? 'Transfer' : 'Перенос'}</span>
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
            onStartDiagnostic={handleStartDiagnostic}
            onStartMix={handleStartMix}
            onStartMistakes={handleStartMistakes}
            onOpenFormulas={() => setFormulasOpen(true)}
            onOpenTransfer={() => setTransferOpen(true)}
            onResetProgress={handleResetProgress}
          />
        )}

        {view === 'session' && (
          <PracticeSessionView
            key={`${sessionConfig.mode}-${sessionConfig.moduleId}-${sessionConfig.sublevelId}-${sessionConfig.taskIndex}-${lang}`}
            mode={sessionConfig.mode}
            moduleId={sessionConfig.moduleId}
            sublevelId={sessionConfig.sublevelId}
            initialTaskIndex={sessionConfig.taskIndex}
            initialCorrectCount={sessionConfig.sessionCorrectCount}
            initialAnsweredCount={sessionConfig.sessionAnsweredCount}
            weakPatterns={progress.weakPatterns}
            mistakeCounts={progress.mistakeCounts}
            lang={lang}
            accentTextColor={accentTextColor}
            onBack={() => setView('dashboard')}
            onOpenFormulas={() => setFormulasOpen(true)}
            onRecordResult={handleRecordResult}
            onUpdateCheckpoint={handleUpdateCheckpoint}
            onSelectLesson={(modId, subId, tIdx = 0) => handleStartLesson(modId, subId, tIdx)}
          />
        )}

        {view === 'diagnostic' && (
          <DiagnosticView
            key={`diag-${lang}`}
            onBack={() => setView('dashboard')}
            onJumpToTopic={(modId, subId) => handleStartLesson(modId, subId, 0)}
            onSaveDiagnostic={handleSaveDiagnostic}
            lang={lang}
            accentTextColor={accentTextColor}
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