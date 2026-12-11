/**
 * Compendium of Heritage — Central Library Manifest
 * Structure: Years -> Semesters -> Subjects -> Modules (with built-in QB) & Notes (Handwritten + Faculty)
 */
window.COH_LIBRARY = [
  {
    id: '1st-year',
    label: '1st Year',
    roman: 'I',
    subtitle: 'Foundation Engineering & Sciences',
    semesters: [
      {
        id: 'sem-1',
        label: 'Semester 1',
        status: 'active',
        subjects: [
          {
            id: 'physics',
            name: 'Physics',
            shortName: 'Physics',
            path: '1st-year/sem-1/physics/index.html',
            category: 'theory',
            tag: 'Theory',
            icon: 'fa-atom',
            accent: 'blue',
            subtitle: 'Engineering Physics — Quantum Mechanics, Wave Optics & Core Concepts',
            modules: [
              {
                title: 'Quantum Mechanics Notes — Part 1',
                href: 'quantum/index.html',
                icon: 'fa-atom',
                badge: 'Part 1 · Notes + Quiz',
                description: 'Schrödinger differential equation for matter waves, classical vs. quantum mechanics aims, physical significance & properties of wavefunction ψ(x,t), solved Problems 1–4, and interactive self-test quiz.',
                tags: ['Schrödinger Eqn', 'Wavefunction ψ(x,t)', 'Solved Problems 1–4', 'Built-in Quiz']
              }
            ],
            notes: {
              handwritten: [],
              faculty: []
            }
          },
          {
            id: 'ece',
            name: 'ECE',
            shortName: 'ECE',
            path: '1st-year/sem-1/ece/index.html',
            category: 'theory',
            tag: 'Theory',
            icon: 'fa-microchip',
            accent: 'crimson',
            subtitle: 'Basic Electronics & Communication Engineering',
            modules: [],
            notes: {
              handwritten: [],
              faculty: []
            }
          },
          {
            id: 'humanities',
            name: 'Humanities',
            shortName: 'Humanities',
            path: '1st-year/sem-1/humanities/index.html',
            category: 'theory',
            tag: 'Theory · HUM 1002 / UHV',
            icon: 'fa-scale-balanced',
            accent: 'emerald',
            subtitle: 'Universal Human Values, Ethics & Holistic Understanding',
            modules: [
              {
                title: 'HUM Mod 1 · UHV Part 1 — Introduction to Human Values',
                href: 'mod-1-uhv-p1/index.html',
                icon: 'fa-hands-holding-circle',
                badge: 'Module 1 · 100 MCQs + 25 Broad Qs',
                description: 'Complete Module 1 master study hub featuring verbatim handwritten notes, structured visual short notes, one-shot revision summary, a 100-question MCQ bank, and 25 broad questions with model answers.',
                tags: ['Verbatim Notes', 'One-Shot Summary', '100 MCQs', '25 Broad Qs']
              },
              {
                title: 'HUM Mod 1 · UHV Part 2 — Basic Human Aspirations & Strategies',
                href: 'mod-1-uhv-p2/index.html',
                icon: 'fa-compass',
                badge: 'Module 1 · Study Guide',
                description: 'Focused guide covering Continuous Happiness (Sukh) & Prosperity (Samriddhi), prosperity vs. wealth accumulation, the 3 basic requirements in priority order, human consciousness, and a 1-minute exam cheat sheet.',
                tags: ['Sukh & Samriddhi', '3 Requirements', 'Cheat Sheet', 'Self-Check']
              },
              {
                title: 'HUM Mod 4 · Harmony in Nature, Existence & Sustainable Development',
                href: 'mod-4-nature/index.html',
                icon: 'fa-seedling',
                badge: 'Module 4 · 100 MCQs + 25 Broad Qs',
                description: 'Master study hub covering verbatim sources & handwritten notes, visual short notes & diagrams, one-shot exam cheat sheet, a 100-question Module 4 MCQ bank, and 25 broad questions with model answers.',
                tags: ['Harmony in Nature', 'Visual Diagrams', '100 MCQs', '25 Broad Qs']
              }
            ],
            notes: {
              handwritten: [],
              faculty: []
            }
          },
          {
            id: 'math',
            name: 'Math',
            shortName: 'Math',
            path: '1st-year/sem-1/math/index.html',
            category: 'theory',
            tag: 'Theory',
            icon: 'fa-square-root-variable',
            accent: 'violet',
            subtitle: 'Engineering Mathematics I — Calculus, Matrices & Differential Equations',
            modules: [],
            notes: {
              handwritten: [],
              faculty: []
            }
          },
          {
            id: 'physics-practical',
            name: 'Physics Practical',
            shortName: 'Physics Practical',
            path: '1st-year/sem-1/physics-practical/index.html',
            category: 'practical',
            tag: 'Practical / Lab',
            icon: 'fa-flask-vial',
            accent: 'cyan',
            subtitle: 'Physics Laboratory Experiments, Observation Logs & Viva Guides',
            modules: [],
            notes: {
              handwritten: [],
              faculty: []
            }
          },
          {
            id: 'ece-practical',
            name: 'ECE Practical',
            shortName: 'ECE Practical',
            path: '1st-year/sem-1/ece-practical/index.html',
            category: 'practical',
            tag: 'Practical / Lab',
            icon: 'fa-wave-square',
            accent: 'teal',
            subtitle: 'Electronics Lab Circuits, Characteristics & Viva Preparation',
            modules: [],
            notes: {
              handwritten: [],
              faculty: []
            }
          },
          {
            id: 'mech-workshop',
            name: 'Mech Workshop',
            shortName: 'Mech Workshop',
            path: '1st-year/sem-1/mech-workshop/index.html',
            category: 'practical',
            tag: 'Workshop · 8 / 8 Modules',
            icon: 'fa-gears',
            accent: 'amber',
            totalPlannedModules: 8,
            handbookHref: 'workshop-handbook.html',
            handbookLabel: 'v1 ui',
            subtitle: 'Mechanical Workshop Practice — Manufacturing Shops, Tools & Question Banks',
            modules: [
              {
                title: 'Vol. I · Fitting Shop',
                href: 'fitting/index.html',
                icon: 'fa-wrench',
                badge: 'Vol. 01 · 132-Q Quiz',
                description: 'Essential hand tools and manual assembly operations—measuring & marking, tapping & dieing, drilling, and screw threads with tutorial notes and a 132-question quiz.',
                tags: ['Measuring & Marking', 'Tapping & Dieing', 'Drilling', '132-Q Quiz']
              },
              {
                title: 'Vol. II · Carpentry',
                href: 'carpentry/index.html',
                icon: 'fa-hammer',
                badge: 'Vol. 02 · 84-Q Quiz',
                description: 'Timber market forms, hardwood vs. softwood classification, kiln & air seasoning methods, and visual schematics for 9 classic woodworking joints with an 84-question quiz.',
                tags: ['Timber Forms', 'Seasoning', '9 Classic Joints', '84-Q Quiz']
              },
              {
                title: 'Vol. III · Foundry Shop',
                href: 'foundry/index.html',
                icon: 'fa-fire-flame-curved',
                badge: 'Vol. 03 · Interactive Quiz',
                description: 'Metal casting fundamentals covering pattern allowances, moulding sand properties, muffle furnace operations, and casting defect analysis with built-in quiz.',
                tags: ['Pattern Allowances', 'Moulding Sand', 'Furnaces', 'Defect Analysis']
              },
              {
                title: 'Vol. IV · Welding',
                href: 'welding/index.html',
                icon: 'fa-fire-burner',
                badge: 'Vol. 04 · Interactive Quiz',
                description: 'Permanent metal joining processes—MMAW / SMAW principles, AWS electrode classifications, Double V Butt joint preparation, and NDT inspections with quiz.',
                tags: ['MMAW / SMAW', 'AWS Codes', 'Double V Butt', 'NDT Inspection']
              },
              {
                title: 'Vol. V · Lathe & Thread Cutting',
                href: 'lathe/index.html',
                icon: 'fa-arrows-rotate',
                badge: 'Vol. 05 · 300-Q Quiz',
                description: 'Basics of machining, kinematics & material removal rate (MRR), engine lathe components, specifications, and precision thread cutting with a 300-question quiz.',
                tags: ['Kinematics & MRR', 'Engine Lathe', 'Thread Cutting', '300-Q Quiz']
              },
              {
                title: 'Vol. VI · Sheet Metal',
                href: 'sheet-metal/index.html',
                icon: 'fa-layer-group',
                badge: 'Vol. 06 · 150-Q Quiz',
                description: 'Sheet metal practice covering Indian Standards, gauge specification, sheet metal types, tools, operations, and terminology with a 150-question quiz.',
                tags: ['Indian Standards', 'Sheet Operations', 'Terminology', '150-Q Quiz']
              },
              {
                title: 'Vol. VII · Shaping Machine',
                href: 'shaping/index.html',
                icon: 'fa-arrows-left-right-to-line',
                badge: 'Vol. 07 · 85-Q Quiz',
                description: 'Reciprocating shaper machine components, power & quick-return motion transmission, ratchet-and-pawl feed mechanism, and stroke control with an 85-question quiz.',
                tags: ['Shaper Components', 'Quick-Return', 'Feed Mechanism', '85-Q Quiz']
              },
              {
                title: 'Vol. VIII · Milling Machine',
                href: 'milling/index.html',
                icon: 'fa-fan',
                badge: 'Vol. 08 · 100-Q Quiz',
                description: 'Complete sessional notes covering 16 milling components, kinematics, all 14 milling operations, Up vs. Down (Climb) milling, machine types, and worked numericals with a 100-question quiz.',
                tags: ['14 Operations', 'Up vs Climb Milling', 'Kinematics', '100-Q Quiz']
              }
            ],
            notes: {
              handwritten: [],
              faculty: []
            }
          },
          {
            id: 'ed',
            name: 'ED (Engineering Drawing)',
            shortName: 'ED',
            path: '1st-year/sem-1/ed/index.html',
            category: 'practical',
            tag: 'Practical / Graphics',
            icon: 'fa-compass-drafting',
            accent: 'indigo',
            subtitle: 'Engineering Graphics — Projection Concepts & Interactive Visualization',
            modules: [
              {
                title: 'First Angle Orthographic Projection Studio',
                href: 'orthographic-projection/index.html',
                icon: 'fa-cubes',
                badge: 'Interactive 3D + 2D Studio',
                description: 'Interactive Three.js conceptual lab featuring synchronized 3D Principal Planes (VP • HP • PP) and a live 2D orthographic drafting sheet to understand projection principles visually.',
                tags: ['First Angle Projection', '3D VP / HP / PP', '2D Drafting Sheet', 'Concept Lab']
              }
            ],
            notes: {
              handwritten: [],
              faculty: []
            }
          }
        ]
      },
      {
        id: 'sem-2',
        label: 'Semester 2',
        status: 'upcoming',
        subjects: []
      }
    ]
  },
  {
    id: '2nd-year',
    label: '2nd Year',
    roman: 'II',
    subtitle: 'Core Departmental Curriculum',
    semesters: [
      { id: 'sem-3', label: 'Semester 3', status: 'upcoming', subjects: [] },
      { id: 'sem-4', label: 'Semester 4', status: 'upcoming', subjects: [] }
    ]
  },
  {
    id: '3rd-year',
    label: '3rd Year',
    roman: 'III',
    subtitle: 'Advanced Systems & Electives',
    semesters: [
      { id: 'sem-5', label: 'Semester 5', status: 'upcoming', subjects: [] },
      { id: 'sem-6', label: 'Semester 6', status: 'upcoming', subjects: [] }
    ]
  },
  {
    id: '4th-year',
    label: '4th Year',
    roman: 'IV',
    subtitle: 'Specialization & Capstone',
    semesters: [
      { id: 'sem-7', label: 'Semester 7', status: 'upcoming', subjects: [] },
      { id: 'sem-8', label: 'Semester 8', status: 'upcoming', subjects: [] }
    ]
  }
];

/**
 * Rich leather-bound book-spine & jewel icon palettes per subject
 */
window.COH_ACCENTS = {
  blue:    {
    spine: 'bg-gradient-to-b from-blue-700 via-blue-800 to-indigo-950',
    iconBg: 'bg-gradient-to-br from-blue-500 to-indigo-700 shadow-blue-600/30',
    tintBg: 'from-blue-500/10 to-transparent',
    pill: 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/70 dark:text-blue-300 dark:border-blue-800',
    soft: 'bg-blue-600/10 text-blue-700 dark:text-blue-300 border-blue-600/20',
    hoverBorder: 'hover:border-blue-500/70 dark:hover:border-blue-400/70',
    titleHover: 'group-hover:text-blue-800 dark:group-hover:text-blue-300'
  },
  crimson: {
    spine: 'bg-gradient-to-b from-rose-700 via-red-800 to-rose-950',
    iconBg: 'bg-gradient-to-br from-rose-500 to-red-700 shadow-rose-600/30',
    tintBg: 'from-rose-500/10 to-transparent',
    pill: 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-800',
    soft: 'bg-rose-600/10 text-rose-700 dark:text-rose-300 border-rose-600/20',
    hoverBorder: 'hover:border-rose-500/70 dark:hover:border-rose-400/70',
    titleHover: 'group-hover:text-rose-800 dark:group-hover:text-rose-300'
  },
  emerald: {
    spine: 'bg-gradient-to-b from-emerald-600 via-emerald-800 to-teal-950',
    iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-700 shadow-emerald-600/30',
    tintBg: 'from-emerald-500/10 to-transparent',
    pill: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800',
    soft: 'bg-emerald-600/10 text-emerald-700 dark:text-emerald-300 border-emerald-600/20',
    hoverBorder: 'hover:border-emerald-500/70 dark:hover:border-emerald-400/70',
    titleHover: 'group-hover:text-emerald-800 dark:group-hover:text-emerald-300'
  },
  violet:  {
    spine: 'bg-gradient-to-b from-violet-600 via-purple-800 to-indigo-950',
    iconBg: 'bg-gradient-to-br from-violet-500 to-purple-700 shadow-violet-600/30',
    tintBg: 'from-violet-500/10 to-transparent',
    pill: 'bg-violet-50 text-violet-800 border-violet-200 dark:bg-violet-950/70 dark:text-violet-300 dark:border-violet-800',
    soft: 'bg-violet-600/10 text-violet-700 dark:text-violet-300 border-violet-600/20',
    hoverBorder: 'hover:border-violet-500/70 dark:hover:border-violet-400/70',
    titleHover: 'group-hover:text-violet-800 dark:group-hover:text-violet-300'
  },
  cyan:    {
    spine: 'bg-gradient-to-b from-sky-600 via-cyan-800 to-slate-900',
    iconBg: 'bg-gradient-to-br from-sky-500 to-cyan-700 shadow-cyan-600/30',
    tintBg: 'from-cyan-500/10 to-transparent',
    pill: 'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/70 dark:text-sky-300 dark:border-sky-800',
    soft: 'bg-cyan-600/10 text-cyan-700 dark:text-cyan-300 border-cyan-600/20',
    hoverBorder: 'hover:border-cyan-500/70 dark:hover:border-cyan-400/70',
    titleHover: 'group-hover:text-cyan-800 dark:group-hover:text-cyan-300'
  },
  teal:    {
    spine: 'bg-gradient-to-b from-teal-600 via-teal-800 to-emerald-950',
    iconBg: 'bg-gradient-to-br from-teal-500 to-emerald-700 shadow-teal-600/30',
    tintBg: 'from-teal-500/10 to-transparent',
    pill: 'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/70 dark:text-teal-300 dark:border-teal-800',
    soft: 'bg-teal-600/10 text-teal-700 dark:text-teal-300 border-teal-600/20',
    hoverBorder: 'hover:border-teal-500/70 dark:hover:border-teal-400/70',
    titleHover: 'group-hover:text-teal-800 dark:group-hover:text-teal-300'
  },
  amber:   {
    spine: 'bg-gradient-to-b from-amber-600 via-orange-700 to-amber-950',
    iconBg: 'bg-gradient-to-br from-amber-500 to-orange-700 shadow-amber-600/30',
    tintBg: 'from-amber-500/10 to-transparent',
    pill: 'bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800',
    soft: 'bg-amber-600/10 text-amber-800 dark:text-amber-300 border-amber-600/20',
    hoverBorder: 'hover:border-amber-500/70 dark:hover:border-amber-400/70',
    titleHover: 'group-hover:text-amber-800 dark:group-hover:text-amber-300'
  },
  indigo:  {
    spine: 'bg-gradient-to-b from-indigo-600 via-indigo-800 to-slate-950',
    iconBg: 'bg-gradient-to-br from-indigo-500 to-slate-800 shadow-indigo-600/30',
    tintBg: 'from-indigo-500/10 to-transparent',
    pill: 'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/70 dark:text-indigo-300 dark:border-indigo-800',
    soft: 'bg-indigo-600/10 text-indigo-700 dark:text-indigo-300 border-indigo-600/20',
    hoverBorder: 'hover:border-indigo-500/70 dark:hover:border-indigo-400/70',
    titleHover: 'group-hover:text-indigo-800 dark:group-hover:text-indigo-300'
  }
};

/**
 * Crisp 3D-shaded Classical Roman Ionic/Doric Column SVG
 */
window.COH_PILLAR_SVG = function (side = 'left') {
  const uid = side === 'right' ? 'r' : 'l';
  return `
    <svg viewBox="0 0 90 320" fill="none" xmlns="http://www.w3.org/2000/svg"
      class="h-full w-auto select-none pointer-events-none ${side === 'right' ? 'scale-x-[-1]' : ''}" aria-hidden="true">
      <defs>
        <linearGradient id="shaft-${uid}" x1="18" y1="0" x2="72" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#F6E6C2" stop-opacity="0.34"/>
          <stop offset="35%" stop-color="#FFF7E2" stop-opacity="0.5"/>
          <stop offset="75%" stop-color="#D4AF63" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#9A7228" stop-opacity="0.18"/>
        </linearGradient>
        <linearGradient id="cap-${uid}" x1="6" y1="0" x2="84" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#E5C57D" stop-opacity="0.48"/>
          <stop offset="50%" stop-color="#FFF2CC" stop-opacity="0.62"/>
          <stop offset="100%" stop-color="#B08434" stop-opacity="0.32"/>
        </linearGradient>
      </defs>
      <!-- Abacus & Ionic Capital -->
      <rect x="8" y="8" width="74" height="9" rx="2" fill="url(#cap-${uid})"/>
      <circle cx="14" cy="23" r="6.5" stroke="#E5C57D" stroke-opacity="0.55" stroke-width="2.2" fill="url(#cap-${uid})"/>
      <circle cx="76" cy="23" r="6.5" stroke="#E5C57D" stroke-opacity="0.55" stroke-width="2.2" fill="url(#cap-${uid})"/>
      <rect x="18" y="17" width="54" height="12" rx="2" fill="url(#cap-${uid})"/>
      <rect x="20" y="30" width="50" height="5" rx="1.5" fill="#E5C57D" fill-opacity="0.4"/>
      <!-- Fluted Column Shaft -->
      <rect x="23" y="36" width="44" height="244" fill="url(#shaft-${uid})"/>
      <line x1="29" y1="38" x2="29" y2="278" stroke="#FFF4D6" stroke-opacity="0.4" stroke-width="1.8"/>
      <line x1="36" y1="38" x2="36" y2="278" stroke="#FFF4D6" stroke-opacity="0.48" stroke-width="2"/>
      <line x1="45" y1="38" x2="45" y2="278" stroke="#FFF4D6" stroke-opacity="0.48" stroke-width="2"/>
      <line x1="54" y1="38" x2="54" y2="278" stroke="#D4AF63" stroke-opacity="0.38" stroke-width="2"/>
      <line x1="61" y1="38" x2="61" y2="278" stroke="#9A7228" stroke-opacity="0.32" stroke-width="1.8"/>
      <!-- Torus & Stepped Plinth Base -->
      <rect x="18" y="280" width="54" height="7" rx="2" fill="url(#cap-${uid})"/>
      <rect x="11" y="288" width="68" height="9" rx="2" fill="url(#cap-${uid})"/>
      <rect x="5" y="298" width="80" height="12" rx="2" fill="url(#cap-${uid})"/>
    </svg>
  `;
};

/**
 * Curator Profile & Contact Info (edit `href` values to activate links)
 */
window.COH_CURATOR = {
  monogram: 'AZ',
  name: 'Subhrajyoti Sarkar',
  aliases: 'aka Nil/azureblu',
  role: '1st Yr IT Student at HITK',
  institution: 'Heritage Institute of Technology, Kolkata',
  bio: 'Building Compendium of Heritage to organize HITK study modules, built-in question banks, and handwritten & faculty notes into one clean, accessible student library.',
  contacts: [
    { label: 'GitHub', value: 'Profile link coming soon', icon: 'fa-brands fa-github', href: '' },
    { label: 'Instagram', value: 'Handle coming soon', icon: 'fa-brands fa-instagram', href: '' },
    { label: 'Email', value: 'Contact email coming soon', icon: 'fa-solid fa-envelope', href: '' }
  ]
};

window.COH_INIT_CURATOR_MODAL = function (triggerId = 'curatorBtn') {
  const trigger = document.getElementById(triggerId);
  const c = window.COH_CURATOR;
  if (!trigger || !c) return;

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const existing = document.getElementById('cohCuratorModal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'cohCuratorModal';
  modal.className = 'fixed inset-0 z-[100] hidden items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'curatorModalTitle');

  modal.innerHTML = `
    <div id="cohCuratorCard" class="relative w-full max-w-md overflow-hidden rounded-3xl bg-[#FFFDF8] dark:bg-slate-900 border border-stone-300 dark:border-slate-700 shadow-2xl text-stone-900 dark:text-stone-100">
      <div class="h-2 w-full bg-gradient-to-r from-amber-700 via-amber-400 to-amber-700"></div>

      <button id="closeCuratorModal" type="button" aria-label="Close curator profile"
        class="absolute top-4 right-4 w-8 h-8 rounded-xl bg-stone-100 dark:bg-slate-800 hover:bg-stone-200 dark:hover:bg-slate-700 text-stone-600 dark:text-slate-300 flex items-center justify-center transition-colors">
        <i class="fa-solid fa-xmark text-sm"></i>
      </button>

      <div class="p-6 sm:p-7 space-y-5">
        <div class="flex items-center gap-4 pr-8">
          <div class="shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0F1E36] to-[#1E3557] text-amber-300 flex items-center justify-center font-display text-lg font-bold shadow-md ring-1 ring-amber-400/40">
            ${esc(c.monogram)}
          </div>
          <div class="min-w-0">
            <span class="inline-block px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/70 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-300 text-[10px] font-mono font-semibold uppercase tracking-wider">
              Library Curator
            </span>
            <h2 id="curatorModalTitle" class="font-display text-lg sm:text-xl font-bold text-stone-900 dark:text-white mt-1 leading-tight">
              ${esc(c.name)}
            </h2>
            <p class="text-xs font-semibold text-amber-800 dark:text-amber-400">
              ${esc(c.aliases)} · ${esc(c.role)}
            </p>
          </div>
        </div>

        <p class="font-serif text-xs sm:text-sm text-stone-600 dark:text-slate-300 leading-relaxed">
          ${esc(c.bio)}
        </p>

        <div class="space-y-2.5 pt-2 border-t border-stone-200 dark:border-slate-800">
          <div class="text-[11px] font-mono uppercase tracking-wider font-semibold text-stone-500 dark:text-slate-400">
            How to Contact
          </div>
          <div class="space-y-2">
            ${c.contacts.map(item => item.href ? `
              <a href="${esc(item.href)}" target="_blank" rel="noopener noreferrer"
                class="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#F8F5EE] dark:bg-slate-950 border border-stone-300/80 dark:border-slate-800 hover:border-amber-600 dark:hover:border-amber-500 transition-colors">
                <div class="flex items-center gap-3 min-w-0">
                  <i class="${esc(item.icon)} text-amber-800 dark:text-amber-400 text-sm w-4 text-center"></i>
                  <div class="min-w-0">
                    <div class="text-xs font-bold text-stone-900 dark:text-white">${esc(item.label)}</div>
                    <div class="text-[11px] text-stone-500 dark:text-slate-400 truncate">${esc(item.value)}</div>
                  </div>
                </div>
                <i class="fa-solid fa-arrow-up-right-from-square text-[11px] text-amber-700 dark:text-amber-400"></i>
              </a>
            ` : `
              <div class="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#F8F5EE]/70 dark:bg-slate-950/60 border border-dashed border-stone-300 dark:border-slate-800 text-stone-500 dark:text-slate-400">
                <div class="flex items-center gap-3 min-w-0">
                  <i class="${esc(item.icon)} text-stone-400 text-sm w-4 text-center"></i>
                  <div class="min-w-0">
                    <div class="text-xs font-semibold text-stone-700 dark:text-slate-300">${esc(item.label)}</div>
                    <div class="text-[11px] truncate">${esc(item.value)}</div>
                  </div>
                </div>
                <span class="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-stone-200/70 dark:bg-slate-800 text-stone-600 dark:text-slate-400">Soon</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  function openModal() {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
  function closeModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  trigger.addEventListener('click', openModal);
  document.getElementById('closeCuratorModal').addEventListener('click', closeModal);
  modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
  });
};
