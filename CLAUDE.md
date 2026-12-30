@AGENTS.md

# Сайт-портфоліо

## Стек

- Next.js (App Router)
- TypeScript
- Tailwind CSS (v4)
- GSAP (анімації)

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт на Vercel, тому перед пушем питай мене.

## Токени

Єдине джерело значень: блок `@theme` у `src/app/globals.css`. Hex, `px` і значення в квадратних дужках у компонентах заборонені. Перегляд: Storybook, сторінка «Foundations/Tokens» (`npm run storybook`).

- Кольори: `canvas`, `surface`, `line`, `accent`, `accent-soft`, `ink`, `ink-muted`, `danger`, `selection`. Межа поля й кнопки без заливки: `ink-muted`, не `line`.
- Радіуси: `rounded-control`, `rounded-card`, `rounded-panel`.
- Текст: `text-caption`, `text-body-sm`, `text-body`, `text-lead`, `text-subtitle` (заголовки розділів кейсу на телефоні), `text-title` (заголовок першого екрана й кейсу на телефоні), `text-heading`, `text-display`. Шрифти: `font-heading` (Geologica), `font-sans` (Manrope), `font-mono` (IBM Plex Mono).
- Пропорції: `aspect-cover`, `aspect-cover-main`, `aspect-portrait`, `aspect-panel`.
- Відступи: тільки 8, 12, 16, 24, 32 px (числа 2, 3, 4, 6, 8). Ширина контенту `max-w-content`, відстань між секціями `py-section`.
- Темна тема: ті самі токени з іншими значеннями в `:root[data-theme="dark"]` поруч з `@theme`. Нові кольори додавай в обидва місця. Компоненти про тему не знають, `dark:` не пиши.

## Мови

- Українська на `/`, англійська на `/en`. Усі тексти в `src/content/*.ts` для обох мов, у компонентах тексту не пиши.

## Компоненти

- `Button` (`src/components/Button.tsx`): кнопка дії або посилання. Варіанти `primary` (на `accent`) і `secondary` (межа `ink-muted`), розміри `md` і `lg`. Вимкнена через `aria-disabled` з поясненням `disabledReason` (`aria-describedby`). Історія й документація: Storybook, Components/Button.
- `WorkCard` (`src/components/WorkCard.tsx`): клікабельна картка роботи: обкладинка (`aspect-cover`, імпорт з `src/assets`), назва, короткий опис. Стани: default, hover, focus. Історія й документація: Storybook, Components/WorkCard.
- `Navigation` (`src/components/Navigation.tsx`): пункти меню сайту. Стани пункту: default, hover, focus, активний (`aria-current`). На вузькому екрані згортається в кнопку «Меню»; відкрите меню лягає поверх контенту й закривається Escape. Історія й документація: Storybook, Components/Navigation.
- `TextField` (`src/components/TextField.tsx`): поле форми з міткою, однорядкове або багаторядкове (`multiline`), з `autoComplete` і власним `id`. Стани: default, focus, помилка (`error`: замість підказки, з прихованим префіксом «Помилка:»). Історія й документація: Storybook, Components/TextField.
- `LanguageSwitch` (`src/components/LanguageSwitch.tsx`): перемикач UA / EN. Історія: Components/LanguageSwitch.
- `ThemeToggle` (`src/components/ThemeToggle.tsx`): світла й темна тема, вибір запам'ятовується. Історія: Components/ThemeToggle.

### Секції сторінки

Не компоненти дизайн-системи, у Storybook їх немає. Складені з токенів і компонентів вище.

- `Header` (`src/sections/Header.tsx`): шапка з `Navigation`, `LanguageSwitch` і `ThemeToggle`.
- `Hero` (`src/sections/Hero.tsx`): перший екран. Бейдж статусу, мітка в рамці виділення (`selection`), заголовок, підзаголовок, дві `Button` і декоративний візуал-«канвас» (`aria-hidden`, `inert`). Рамка виділення й курсор поки локальні в цьому файлі.
- `Process` (`src/sections/Process.tsx`): «Як я працюю», шість конвертів-кроків. Стани: закритий, hover, focus (контур `surface`, бо на `accent` контур `selection` має замалий контраст), відкритий після натискання. Тексти в `src/content/process.ts` (чернетки).
- `Contacts` (`src/sections/Contacts.tsx`) і `ContactForm`: блок контактів із формою заявки. Тексти в `src/content/contact.ts` (чернетки), перевірки в `src/lib/contact.ts`, серверна функція в `src/app/actions/contact.ts`. Надсилає лист (розділ «Форма заявки»).
- Сторінка «Про мене» (`src/sections/AboutPage.tsx`, адреси `/about` і `/en/about`): `AboutIntro`, `Certificates`, `Tools`, `HowIWork`, `Seeking`. Тексти в `src/content/about.ts`, опис: `docs/about.md`.
- Сторінка «Контакти» (`src/sections/ContactPage.tsx`, адреси `/contact` і `/en/contact`): `ContactLinks`, `ContactRequest` з тим самим `ContactForm`. Опис: `docs/contact.md`.
- Збирає сторінку `src/sections/HomePage.tsx`; її показують `src/app/(uk)/page.tsx` і `src/app/(en)/en/page.tsx` зі спільною оболонкою `src/app/RootShell.tsx`.
- Сторінка кейсу (`src/sections/WorkCase.tsx` і `CaseText.tsx`, адреса `/work/[slug]`): дані з Keystatic через `src/lib/work.ts`, опис: `docs/work.md`.
- `SelectedWorks` (`src/sections/SelectedWorks.tsx`): «Вибрані роботи» на головній, картки `WorkCard` з Keystatic.
- Сторінка «Роботи» (`src/sections/WorkIndex.tsx`, адреса `/work`) і превʼю чернеток (`src/app/preview`, `PreviewBanner`): `docs/work.md`.
- `HomeAbout` (`src/sections/HomeAbout.tsx`): коротко про мене на головній.
- Ще немає: блоків «Деталі та компоненти», «Що я шукаю».

## Анімації

- Перед будь-якою роботою з рухом чи станами елементів відкрий скіл `.claude/skills/portfolio-motion` (проєктні правила; `gsap-*` — про саму бібліотеку).
- Після переходу на іншу сторінку й повернення назад усі блоки мають бути видно: анімація не може лишати їх прозорими.
- Для анімацій використовуємо GSAP (`gsap` і `@gsap/react`). Інших бібліотек анімацій не додавай. Скіли: `.claude/skills/gsap-*`.
- Налаштування й реєстрація плагінів: `src/lib/gsap.ts`. `gsap`, `ScrollTrigger`, `useGSAP` імпортуй лише звідти.
- Код анімацій: клієнтські компоненти в `src/components/motion/`. Секції лише обгортають ними свої блоки й лишаються серверними.
- Перший екран сторінки: `Intro` (елементи з `data-intro="label|title|text|actions|media"`, заголовок у `Words`). Порядок і тривалість (до 1,5 с) задані в `Intro.tsx`. Нова сторінка теж його використовує.
- Все нижче першого екрана: `Reveal` (елементи з `data-reveal="title|line|item|media|card"`, рух картинок `data-parallax="move|inner"`, лінія `Line`). Кожен елемент зʼявляється один раз. Текст кейсу (шапка й абзаци) не анімуємо: він видно одразу. Нові секції теж обгортай у `Reveal`; `Reveal` в `Reveal` не вкладай. Картинки кейсів не обрізаємо (`move`).
- Перехід між сторінками: `PageFade` (React `ViewTransition`, без GSAP, crossfade 250 мс) у кожній `page.tsx`; нова сторінка теж. В адмінці його немає. Історії в Storybook не має: показати там нічого.
- Перетягування декору: `DragCanvas` і `DragItem` (GSAP Draggable), зараз у «канвасі» першого екрана. Лише для миші; усередині `DragItem` нема клікабельного.
- Анімуй через `useGSAP` зі `scope`, щоб анімація прибиралася разом із компонентом.
- З увімкненим у системі «зменшити рух» (`prefers-reduced-motion: reduce`) сайт не рухається: жодних зсувів, масштабування, розкриття, паралаксу й малювання ліній. Плавне проявлення (прозорість), переходи кольорів і crossfade між сторінками лишаються.
  - GSAP: `gsap.matchMedia()` з `motionQueries` із `src/lib/gsap.ts`, у стані `calm` анімуй лише `opacity`.
  - Tailwind: `translate-*` і `scale-*` на станах пиши з `motion-safe:`. Новий рух перевіряй в обох налаштуваннях.
- Без JavaScript увесь контент видно. Виняток для стилів наперед: `[data-intro]` і `[data-reveal]` у `globals.css` (щоб не блимало), лише коли є скрипти, із запасним показом через 3 с.

## Форма заявки

- Серверна функція: `sendContact` у `src/app/actions/contact.ts`. Перевіряє поля й пастку для ботів, потім надсилає лист через Resend (текстом, `replyTo`: пошта відвідувача).
- Отримувач і відправник задані константами там само. З `onboarding@resend.dev` листи доходять лише на адресу акаунта Resend.
- Ключ: змінна `RESEND_API_KEY` у `.env.local` і в налаштуваннях проєкту на Vercel. У код ключ не пиши.
- Файли `.env*` не відкриваємо й не читаємо.
- Будь-який збій: форма лишається з введеним, над нею `failure` з `src/content/contact.ts`, причина в `console.error` (термінал і логи Vercel).

## Правила

- Лише токени з `@theme`: без hex/rgb/hsl, стандартних класів Tailwind (`bg-blue-600`, `text-sm`, `text-white`), значень у квадратних дужках (`p-[13px]`). Відступи тільки 8, 12, 16, 24, 32 px (числа 2, 3, 4, 6, 8).
- Tailwind мовчки ігнорує невідомі класи. Після кожної зміни перевіряй, що в коді немає класів, яких немає в `@theme`.
- Кожен компонент: одна історія в Storybook з Controls і docs (опис, параметри, варіанти й стани, токени, коли використовувати, як брати в код). `title` латиницею: `Components/Назва`. Нова історія й docs оновлюються разом із компонентом.
- Стани інтерактивних елементів: default, hover, focus-visible (контур `selection`, контраст не менше 3:1). Вимкнене: `aria-disabled`, а не атрибут `disabled`, з поясненням через `aria-describedby`.
- Контраст тексту не менше 4,5:1. Межа поля й кнопки без заливки: `ink-muted`, не `line`.
- Картинки (зокрема з Figma) клади в `src/assets` і імпортуй у код, не з `public`. Після завантаження перевір справжній формат файлу.
- Змінився `@theme`: онови сторінку «Токени» в Storybook і перезапусти dev-сервер.
- Шапка і футер — лише в `src/app/layout.tsx`, сторінки їх не повторюють.
- Не читай і не виводь файли `.env*`. Не пуш і не деплой у продакшн без мого «так».

## Посилання

- План сайту: `docs/plan-sait-portfolio.md`
- Фрейм першого екрана в Figma: `docs/figma.md`
- Сторінка «Про мене»: `docs/about.md`
- Сторінка «Контакти»: `docs/contact.md`
- Сторінка кейсу: `docs/work.md`
- Спільне для всіх сторінок (шапка, футер): `docs/layout.md`
- Storybook на сайті: `/storybook` (збирається в `public/storybook` командою `npm run build`; у git не потрапляє). Локально: `npm run storybook`.
