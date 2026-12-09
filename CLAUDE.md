@AGENTS.md

# Сайт-портфоліо Ірини ШТ

## Стек

- Next.js (App Router)
- TypeScript
- Tailwind CSS (v4)

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт на Vercel, тому перед пушем питай мене.

## Токени

Єдине джерело значень: блок `@theme` у `src/app/globals.css`. Hex, `px` і значення в квадратних дужках у компонентах заборонені. Перегляд: Storybook, сторінка «Foundations/Tokens» (`npm run storybook`).

- Кольори: `canvas`, `surface`, `line`, `accent`, `accent-soft`, `ink`, `ink-muted`, `danger`, `selection`. Межа поля й кнопки без заливки: `ink-muted`, не `line`.
- Радіуси: `rounded-control`, `rounded-card`, `rounded-panel`.
- Текст: `text-caption`, `text-body-sm`, `text-body`, `text-lead`, `text-heading`, `text-display`. Шрифти: `font-heading` (Geologica), `font-sans` (Manrope), `font-mono` (IBM Plex Mono).
- Пропорції: `aspect-cover`, `aspect-cover-main`, `aspect-portrait`, `aspect-panel`.
- Відступи: тільки 8, 12, 16, 24, 32 px (числа 2, 3, 4, 6, 8). Ширина контенту `max-w-content`, відстань між секціями `py-section`.
- Світла тема лише; темну додамо окремо.

## Компоненти

- `Button` (`src/components/Button.tsx`): кнопка дії або посилання. Варіанти `primary` (на `accent`) і `secondary` (межа `ink-muted`), розміри `md` і `lg`. Вимкнена через `aria-disabled` з поясненням `disabledReason` (`aria-describedby`). Історія й документація: Storybook, Components/Button.
- `WorkCard` (`src/components/WorkCard.tsx`): клікабельна картка роботи: обкладинка (`aspect-cover`, імпорт з `src/assets`), назва, короткий опис. Стани: default, hover, focus. Історія й документація: Storybook, Components/WorkCard.
- `Navigation` (`src/components/Navigation.tsx`): пункти меню сайту. Стани пункту: default, hover, focus, активний (`aria-current`). На вузькому екрані згортається в кнопку «Меню»; відкрите меню лягає поверх контенту й закривається Escape. Історія й документація: Storybook, Components/Navigation.

### Секції сторінки

Не компоненти дизайн-системи, у Storybook їх немає. Складені з токенів і компонентів вище.

- `Header` (`src/sections/Header.tsx`): шапка з `Navigation`.
- `Hero` (`src/sections/Hero.tsx`): перший екран. Бейдж статусу, мітка в рамці виділення (`selection`), заголовок, підзаголовок, дві `Button` і декоративний візуал-«канвас» (`aria-hidden`, `inert`). Рамка виділення й курсор поки локальні в цьому файлі.
- Збирає сторінку `src/app/page.tsx`.
- Ще немає: перемикачів мови й теми (потрібні тексти двома мовами й темна тема в токенах), решти блоків головної.

## Правила

- Лише токени з `@theme`: без hex/rgb/hsl, стандартних класів Tailwind (`bg-blue-600`, `text-sm`, `text-white`), значень у квадратних дужках (`p-[13px]`). Відступи тільки 8, 12, 16, 24, 32 px (числа 2, 3, 4, 6, 8).
- Tailwind мовчки ігнорує невідомі класи. Після кожної зміни перевіряй, що в коді немає класів, яких немає в `@theme`.
- Кожен компонент: одна історія в Storybook з Controls і docs (опис, параметри, варіанти й стани, токени, коли використовувати, як брати в код). `title` латиницею: `Components/Назва`. Нова історія й docs оновлюються разом із компонентом.
- Стани інтерактивних елементів: default, hover, focus-visible (контур `selection`, контраст не менше 3:1). Вимкнене: `aria-disabled`, а не атрибут `disabled`, з поясненням через `aria-describedby`.
- Контраст тексту не менше 4,5:1. Межа поля й кнопки без заливки: `ink-muted`, не `line`.
- Картинки (зокрема з Figma) клади в `src/assets` і імпортуй у код, не з `public`. Після завантаження перевір справжній формат файлу.
- Змінився `@theme`: онови сторінку «Токени» в Storybook і перезапусти dev-сервер.
- Не читай і не виводь файли `.env*`. Не пуш і не деплой у продакшн без мого «так».

## Посилання

- План сайту: `docs/plan-sait-portfolio.md`
- Фрейм першого екрана в Figma: `docs/figma.md`
- Storybook на сайті: `/storybook` (збирається в `public/storybook` командою `npm run build`; у git не потрапляє). Локально: `npm run storybook`.
