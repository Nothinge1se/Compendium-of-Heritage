/**
 * Compendium of Heritage — Shared Subject Page Renderer
 * Crispy Roman Library Hall + Leather-Bound Tome Modules (Light Mode Default)
 */
(function () {
  const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function findSubjectContext(yearId, semId, subjectId) {
    const years = window.COH_LIBRARY || [];
    const year = years.find(y => y.id === yearId) || years[0];
    const sem = year.semesters.find(s => s.id === semId) || year.semesters[0];
    const idx = sem.subjects.findIndex(sub => sub.id === subjectId);
    const subject = sem.subjects[idx];
    const prevSubject = idx > 0 ? sem.subjects[idx - 1] : null;
    const nextSubject = idx >= 0 && idx < sem.subjects.length - 1 ? sem.subjects[idx + 1] : null;
    return { year, sem, subject, prevSubject, nextSubject };
  }

  window.COH_INIT_SUBJECT_PAGE = function (config) {
    const { yearId, semId, subjectId, rootRel = '../../../' } = config;
    const { year, sem, subject, prevSubject, nextSubject } = findSubjectContext(yearId, semId, subjectId);

    if (!subject) {
      document.body.innerHTML = '<div class="p-10 text-center font-sans">Subject not found.</div>';
      return;
    }

    const accent = (window.COH_ACCENTS && window.COH_ACCENTS[subject.accent]) || window.COH_ACCENTS.blue;
    const pillarLeft = window.COH_PILLAR_SVG ? window.COH_PILLAR_SVG('left') : '';
    const pillarRight = window.COH_PILLAR_SVG ? window.COH_PILLAR_SVG('right') : '';

    const notesCount = subject.notes.handwritten.length + subject.notes.faculty.length;
    const hasNotes = notesCount > 0;

    const state = {
      view: 'all',
      search: ''
    };

    document.title = `${subject.name} — Compendium of Heritage`;

    const modCountLabel = subject.totalPlannedModules
      ? `${subject.modules.length} / ${subject.totalPlannedModules}`
      : `${subject.modules.length}`;

    document.body.className =
      'min-h-screen flex flex-col bg-[#F3EDE2] text-stone-900 dark:bg-slate-950 dark:text-stone-100 font-sans selection:bg-amber-200 selection:text-stone-900 transition-colors duration-200';

    document.body.innerHTML = `
      <!-- TOP NAVIGATION (Blends seamlessly into the Atrium) -->
      <header style="background-color: rgba(12, 24, 43, 0.95);" class="sticky top-0 z-50 backdrop-blur-md bg-[#0C182B]/95 border-b border-amber-400/25 text-white shadow-md">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div class="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <a href="${esc(rootRel)}index.html"
              class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-amber-300/30 text-xs font-bold text-amber-100 shadow-sm transition-colors shrink-0">
              <i class="fa-solid fa-arrow-left text-[11px] text-amber-300"></i>
              <span>Back to Library</span>
            </a>

            <nav aria-label="Breadcrumb" class="hidden sm:flex items-center gap-2 text-xs text-slate-300 min-w-0 truncate">
              <a href="${esc(rootRel)}index.html" class="hover:text-white truncate font-display font-bold text-amber-100">Compendium of Heritage</a>
              <i class="fa-solid fa-chevron-right text-[9px] opacity-60"></i>
              <span class="truncate">${esc(year.label)} · ${esc(sem.label)}</span>
              <i class="fa-solid fa-chevron-right text-[9px] opacity-60"></i>
              <span class="font-semibold text-white truncate">${esc(subject.shortName || subject.name)}</span>
            </nav>
          </div>

          <div class="flex items-center gap-2 shrink-0">
            <button id="curatorBtn" type="button"
              class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-amber-300/30 bg-amber-400/15 hover:bg-amber-400/25 text-xs font-semibold text-amber-100 transition-colors shrink-0">
              <i class="fa-solid fa-feather-pointed text-amber-300 text-[11px]"></i>
              <span>Curator</span>
            </button>
            <button id="themeToggle" type="button" aria-label="Toggle dark mode"
              class="w-9 h-9 rounded-xl border border-amber-300/25 bg-white/10 text-amber-200 hover:bg-white/20 flex items-center justify-center transition-colors shrink-0">
              <i id="themeIcon" class="fa-solid fa-moon text-sm"></i>
            </button>
          </div>
        </div>
      </header>

      <!-- FULL-BLEED IMMERSIVE SUBJECT HALL (Fades smoothly into the Marble Canvas) -->
      <section class="relative w-full overflow-hidden bg-gradient-to-b from-[#0C182B] via-[#162946] to-[#1E3557] text-white">
        <div class="h-[2px] w-full bg-gradient-to-r from-transparent via-amber-400/70 to-transparent relative z-10"></div>

        <!-- 3D Fluted Roman Columns -->
        <div class="hidden md:block absolute left-4 xl:left-10 top-3 bottom-16 z-10 pointer-events-none">${pillarLeft}</div>
        <div class="hidden md:block absolute right-4 xl:right-10 top-3 bottom-16 z-10 pointer-events-none">${pillarRight}</div>

        <div class="relative z-20 max-w-6xl mx-auto px-5 sm:px-8 lg:px-24 pt-9 sm:pt-12 pb-24 sm:pb-32 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div class="flex items-start gap-4 sm:gap-5 min-w-0">
            <div class="shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl ${accent.iconBg} text-white flex items-center justify-center text-2xl shadow-xl ring-2 ring-amber-300/40">
              <i class="fa-solid ${subject.icon}"></i>
            </div>
            <div class="min-w-0 space-y-2">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-amber-400/15 text-amber-200 border border-amber-400/35">
                  ${esc(year.label)} · ${esc(sem.label)}
                </span>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-white/10 text-slate-200 border border-white/15">
                  ${esc(subject.tag)}
                </span>
              </div>
              <h1 class="font-display text-2xl sm:text-4xl font-bold tracking-wide text-amber-50 drop-shadow">
                ${esc(subject.name)}
              </h1>
              <p class="font-serif text-sm sm:text-base text-slate-200/90 max-w-2xl leading-relaxed">
                ${esc(subject.subtitle)}
              </p>
            </div>
          </div>

          <div class="grid ${hasNotes ? 'grid-cols-2 lg:w-64' : 'grid-cols-1 lg:w-44'} gap-3 shrink-0">
            <div class="rounded-2xl bg-white/10 backdrop-blur border border-amber-300/25 p-4 text-center">
              <div class="text-xl sm:text-2xl font-bold text-amber-200 font-display">${esc(modCountLabel)}</div>
              <div class="text-[11px] font-mono uppercase tracking-wider text-slate-300 mt-0.5">Volumes Live</div>
            </div>
            ${hasNotes ? `
              <div class="rounded-2xl bg-white/10 backdrop-blur border border-amber-300/25 p-4 text-center">
                <div class="text-xl sm:text-2xl font-bold text-amber-200 font-display">${notesCount}</div>
                <div class="text-[11px] font-mono uppercase tracking-wider text-slate-300 mt-0.5">Notes</div>
              </div>
            ` : ''}
          </div>
        </div>

        <!-- Smooth Top-to-Middle Atmospheric Fade -->
        <div class="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-32 z-10 bg-gradient-to-b from-transparent via-[#F3EDE2]/70 to-[#F3EDE2] dark:via-slate-950/70 dark:to-slate-950"></div>
      </section>

      <main class="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 -mt-12 sm:-mt-16 pb-12 relative z-20 space-y-8">
        <!-- CONTROLS: SEARCH + VIEW TABS -->
        <section class="flex flex-col sm:flex-row gap-3 sm:items-center justify-between bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl border border-stone-300 dark:border-slate-800 p-3.5 sm:p-4 shadow-lg">
          <div class="relative flex-1 max-w-md">
            <i class="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 text-xs"></i>
            <input id="subjectSearch" type="search" placeholder="Search volumes${hasNotes ? ' or notes' : ''} (press /)"
              class="w-full pl-9 pr-14 py-2 rounded-xl bg-[#F8F5EE] dark:bg-slate-950 border border-stone-300/90 dark:border-slate-800 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-600/60">
            <button id="clearSubjectSearch" type="button" class="hidden absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-stone-400 hover:text-stone-700 dark:hover:text-stone-200">
              Clear
            </button>
          </div>

          ${hasNotes ? `
            <div id="viewTabs" class="inline-flex p-1 rounded-xl bg-[#F3EDE2] dark:bg-slate-950 border border-stone-300/80 dark:border-slate-800 self-start sm:self-auto">
              <button type="button" data-view="all" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all">All</button>
              <button type="button" data-view="modules" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all">Modules &amp; QB (${esc(modCountLabel)})</button>
              <button type="button" data-view="notes" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all">Notes (${notesCount})</button>
            </div>
          ` : `
            <div class="flex flex-wrap items-center gap-3 px-2">
              <div class="text-xs font-mono text-stone-600 dark:text-stone-400 flex items-center gap-1.5">
                <i class="fa-solid fa-book-open text-amber-700 dark:text-amber-400"></i>
                <span>Modules &amp; Built-in Question Banks</span>
              </div>
              ${subject.handbookHref ? `
                <a href="${esc(subject.handbookHref)}"
                  class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-300/80 dark:border-amber-800 text-xs font-semibold text-amber-900 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/60 transition-colors">
                  <i class="fa-solid fa-book-bookmark text-[11px]"></i>
                  <span>${esc(subject.handbookLabel || 'Standalone Handbook')}</span>
                </a>
              ` : ''}
            </div>
          `}
        </section>

        <!-- DYNAMIC CONTENT -->
        <div id="subjectContent" class="space-y-8"></div>

        <!-- PREV / NEXT SUBJECT -->
        <nav class="pt-5 border-t border-stone-300/90 dark:border-slate-800 flex items-center justify-between gap-4">
          ${prevSubject ? `
            <a href="../${esc(prevSubject.id)}/index.html"
              class="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-stone-300 dark:border-slate-800 hover:border-amber-600 dark:hover:border-amber-500 transition-colors min-w-0 shadow-sm">
              <i class="fa-solid fa-arrow-left text-xs text-stone-400 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors"></i>
              <div class="min-w-0 text-left">
                <div class="text-[10px] font-mono uppercase tracking-wider text-stone-400">Previous Subject</div>
                <div class="text-xs sm:text-sm font-bold text-stone-800 dark:text-stone-100 truncate">${esc(prevSubject.shortName || prevSubject.name)}</div>
              </div>
            </a>
          ` : '<div></div>'}

          ${nextSubject ? `
            <a href="../${esc(nextSubject.id)}/index.html"
              class="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-stone-300 dark:border-slate-800 hover:border-amber-600 dark:hover:border-amber-500 transition-colors min-w-0 ml-auto shadow-sm">
              <div class="min-w-0 text-right">
                <div class="text-[10px] font-mono uppercase tracking-wider text-stone-400">Next Subject</div>
                <div class="text-xs sm:text-sm font-bold text-stone-800 dark:text-stone-100 truncate">${esc(nextSubject.shortName || nextSubject.name)}</div>
              </div>
              <i class="fa-solid fa-arrow-right text-xs text-stone-400 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors"></i>
            </a>
          ` : '<div></div>'}
        </nav>
      </main>

      <footer class="border-t border-stone-300/90 dark:border-slate-800 bg-white dark:bg-slate-950 py-5 mt-auto">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-600 dark:text-slate-400">
          <span><strong class="font-display text-stone-900 dark:text-slate-200">Compendium of Heritage</strong> · An Unofficial Library for HITK</span>
          <span class="sm:ml-auto text-right">Made by <strong class="text-stone-900 dark:text-slate-200">Subhrajyoti Sarkar</strong> <span class="text-amber-800 dark:text-amber-400 font-semibold">(aka Nil/azureblu)</span> · 1st Yr IT Student at HITK</span>
        </div>
      </footer>
    `;

    function renderNotesGroup(items, label, iconClass) {
      return `
        <div class="space-y-2.5">
          <div class="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-semibold text-stone-600 dark:text-slate-300">
            <i class="fa-solid ${iconClass} text-amber-700 dark:text-amber-400"></i>
            <span>${esc(label)} (${items.length})</span>
          </div>
          <div class="space-y-2.5">
            ${items.map(item => `
              <a href="${esc(item.href)}"
                class="group flex items-start justify-between gap-3 rounded-2xl border border-stone-300 dark:border-slate-800 bg-[#FAF7F2] dark:bg-slate-950 p-4 hover:border-amber-600 dark:hover:border-amber-500 transition-all shadow-sm">
                <div class="space-y-1 min-w-0">
                  <div class="font-semibold text-sm text-stone-900 dark:text-white group-hover:text-amber-800 dark:group-hover:text-amber-400 transition-colors">${esc(item.title)}</div>
                  ${item.description ? `<p class="text-xs text-stone-600 dark:text-slate-400">${esc(item.description)}</p>` : ''}
                </div>
                <i class="fa-solid fa-arrow-up-right-from-square text-xs text-amber-700 dark:text-amber-400 mt-1 shrink-0"></i>
              </a>
            `).join('')}
          </div>
        </div>
      `;
    }

    function renderContent() {
      const q = state.search.trim().toLowerCase();

      if (hasNotes) {
        document.querySelectorAll('#viewTabs button').forEach(btn => {
          const active = btn.dataset.view === state.view;
          btn.className = active
            ? 'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all bg-white dark:bg-slate-800 text-stone-900 dark:text-white shadow-sm'
            : 'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white';
        });
      }

      const filteredModules = subject.modules.filter(m =>
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.tags.some(t => t.toLowerCase().includes(q))
      );

      const filterNotes = arr => arr.filter(n =>
        !q || n.title.toLowerCase().includes(q) || (n.description && n.description.toLowerCase().includes(q))
      );
      const filteredHW = filterNotes(subject.notes.handwritten);
      const filteredFac = filterNotes(subject.notes.faculty);

      const remainingSlots = subject.totalPlannedModules
        ? Math.max(0, subject.totalPlannedModules - subject.modules.length)
        : 0;

      const sections = [];

      if (state.view === 'all' || state.view === 'modules') {
        const modulesBody = filteredModules.length ? `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            ${filteredModules.map((mod, idx) => {
              const modIcon = mod.icon || subject.icon || 'fa-book-open';
              const roman = ROMAN_NUMERALS[idx] || String(idx + 1);
              return `
                <a href="${esc(mod.href)}"
                  class="group relative flex overflow-hidden rounded-2xl border border-stone-300 dark:border-slate-800 bg-white dark:bg-slate-900 ${accent.hoverBorder} shadow-[0_4px_14px_rgba(28,25,23,0.06)] hover:shadow-[6px_8px_0px_rgba(180,131,62,0.22)] hover:-translate-y-0.5 transition-all duration-200">
                  <!-- Leather-Bound Spine -->
                  <div class="w-10 sm:w-11 shrink-0 ${accent.spine} flex flex-col items-center justify-between py-4 text-amber-200/90 border-r border-amber-400/30">
                    <span class="w-5 h-[2px] bg-amber-300/60 rounded-full"></span>
                    <span class="font-display text-xs font-bold tracking-widest">${roman}</span>
                    <span class="w-5 h-[2px] bg-amber-300/60 rounded-full"></span>
                  </div>

                  <!-- Folio Body -->
                  <div class="relative overflow-hidden flex-1 p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-br ${accent.tintBg}">
                    <!-- Faint Embossed Watermark Logo -->
                    <i class="fa-solid ${esc(modIcon)} pointer-events-none select-none absolute -right-2 -bottom-2 text-[86px] text-stone-900 dark:text-white opacity-[0.025] dark:opacity-[0.03] -rotate-6 group-hover:opacity-[0.045] group-hover:scale-105 transition-all duration-300 z-0" aria-hidden="true"></i>

                    <div class="space-y-3.5 relative z-10">
                      <div class="flex items-start justify-between gap-3">
                        <div class="flex items-center gap-3 min-w-0">
                          <div class="shrink-0 w-11 h-11 rounded-xl ${accent.iconBg} text-white flex items-center justify-center text-base shadow-md">
                            <i class="fa-solid ${esc(modIcon)}"></i>
                          </div>
                          <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold border ${accent.pill} truncate">
                            ${esc(mod.badge)}
                          </span>
                        </div>

                        <span class="w-8 h-8 rounded-xl bg-[#F3EDE2] dark:bg-slate-800 border border-stone-300/80 dark:border-slate-700 text-stone-700 dark:text-slate-300 group-hover:bg-amber-700 group-hover:border-amber-700 group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                          <i class="fa-solid fa-arrow-right text-xs"></i>
                        </span>
                      </div>

                      <div>
                        <h3 class="font-serif font-bold text-lg text-stone-900 dark:text-white ${accent.titleHover} transition-colors leading-snug">
                          ${esc(mod.title)}
                        </h3>
                        <p class="mt-2 text-xs sm:text-sm text-stone-600 dark:text-slate-400 leading-relaxed">
                          ${esc(mod.description)}
                        </p>
                      </div>
                    </div>

                    <div class="relative z-10 mt-5 pt-3.5 border-t border-stone-200/80 dark:border-slate-800 flex flex-wrap gap-1.5">
                      ${mod.tags.map(tag => `
                        <span class="px-2.5 py-0.5 rounded-md bg-[#FAF7F2] dark:bg-slate-950 border border-stone-200 dark:border-slate-800 text-[11px] font-medium text-stone-700 dark:text-slate-300">
                          ${esc(tag)}
                        </span>
                      `).join('')}
                    </div>
                  </div>
                </a>
              `;
            }).join('')}

            ${remainingSlots > 0 && !q ? `
              <div class="rounded-2xl border-2 border-dashed border-stone-300 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 p-6 flex flex-col justify-center gap-2 text-stone-500 dark:text-slate-400">
                <span class="inline-flex w-fit items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-stone-200/80 dark:bg-slate-800 text-stone-700 dark:text-slate-300">
                  <i class="fa-solid fa-hourglass-half text-[10px]"></i>
                  <span>Vol. VII &amp; Vol. VIII · ${remainingSlots} Remaining</span>
                </span>
                <div class="font-serif font-bold text-base text-stone-800 dark:text-slate-200">Remaining ${remainingSlots} Workshop Volumes</div>
                <p class="text-xs leading-relaxed">
                  Currently ${subject.modules.length} of ${subject.totalPlannedModules} workshop modules are shelved. The remaining ${remainingSlots} will be bound here soon.
                </p>
              </div>
            ` : ''}
          </div>
        ` : `
          <div class="rounded-3xl border-2 border-dashed border-stone-300 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center space-y-2.5">
            <div class="w-12 h-12 rounded-2xl bg-[#F3EDE2] dark:bg-slate-800 border border-stone-300 dark:border-slate-700 text-amber-800 dark:text-amber-400 flex items-center justify-center mx-auto">
              <i class="fa-solid fa-scroll"></i>
            </div>
            <div class="font-serif font-bold text-base text-stone-800 dark:text-slate-200">
              ${q ? 'No matching volumes found' : 'Modules & Question Bank Coming Soon'}
            </div>
            <p class="text-xs text-stone-500 dark:text-slate-400 max-w-md mx-auto">
              ${q ? 'Try another search term or clear your filter.' : `Study volumes with integrated quizzes and broad questions for ${esc(subject.name)} will be shelved here soon.`}
            </p>
          </div>
        `;

        sections.push(`
          <section class="space-y-4">
            <div class="flex items-center gap-3">
              <span class="w-10 h-10 rounded-xl ${accent.iconBg} text-white flex items-center justify-center text-sm shadow-sm">
                <i class="fa-solid ${esc(subject.icon)}"></i>
              </span>
              <div>
                <h2 class="font-display text-lg sm:text-xl font-bold text-stone-900 dark:text-white tracking-wide">Modules &amp; Question Bank</h2>
                <p class="text-xs text-stone-600 dark:text-slate-400">Study volumes with built-in summaries, MCQs &amp; broad questions</p>
              </div>
            </div>
            ${modulesBody}
          </section>
        `);
      }

      // ONLY show Notes (Handwritten + Faculty) if actual notes exist
      if (hasNotes && (state.view === 'all' || state.view === 'notes')) {
        const visibleGroups = [];
        if (filteredHW.length) visibleGroups.push(renderNotesGroup(filteredHW, 'Handwritten Notes', 'fa-pen-fancy'));
        if (filteredFac.length) visibleGroups.push(renderNotesGroup(filteredFac, 'Faculty Notes', 'fa-chalkboard-user'));

        if (visibleGroups.length) {
          sections.push(`
            <section class="space-y-4">
              <div class="flex items-center gap-3">
                <span class="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-600 to-amber-800 text-white flex items-center justify-center text-sm shadow-sm">
                  <i class="fa-solid fa-file-pen"></i>
                </span>
                <div>
                  <h2 class="font-display text-lg sm:text-xl font-bold text-stone-900 dark:text-white tracking-wide">Notes (Handwritten + Faculty)</h2>
                  <p class="text-xs text-stone-600 dark:text-slate-400">Handwritten class notes and faculty handouts</p>
                </div>
              </div>

              <div class="rounded-3xl bg-white dark:bg-slate-900 border border-stone-300 dark:border-slate-800 p-5 sm:p-6 shadow-sm">
                <div class="grid grid-cols-1 ${visibleGroups.length > 1 ? 'md:grid-cols-2' : ''} gap-5">
                  ${visibleGroups.join('')}
                </div>
              </div>
            </section>
          `);
        }
      }

      document.getElementById('subjectContent').innerHTML = sections.join('');
    }

    function syncThemeIcon() {
      const isDark = document.documentElement.classList.contains('dark');
      const icon = document.getElementById('themeIcon');
      icon.className = isDark ? 'fa-solid fa-sun text-sm text-amber-300' : 'fa-solid fa-moon text-sm text-amber-200';
    }

    document.getElementById('themeToggle').addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      localStorage.setItem('coh-theme', isDark ? 'dark' : 'light');
      syncThemeIcon();
    });

    if (hasNotes) {
      document.querySelectorAll('#viewTabs button').forEach(btn => {
        btn.addEventListener('click', () => {
          state.view = btn.dataset.view;
          renderContent();
        });
      });
    }

    const searchEl = document.getElementById('subjectSearch');
    const clearEl = document.getElementById('clearSubjectSearch');

    searchEl.addEventListener('input', e => {
      state.search = e.target.value;
      clearEl.classList.toggle('hidden', !state.search);
      renderContent();
    });

    clearEl.addEventListener('click', () => {
      state.search = '';
      searchEl.value = '';
      clearEl.classList.add('hidden');
      renderContent();
      searchEl.focus();
    });

    document.addEventListener('keydown', e => {
      if (e.key === '/' && document.activeElement !== searchEl && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
        e.preventDefault();
        searchEl.focus();
      }
    });

    syncThemeIcon();
    renderContent();
    if (window.COH_INIT_CURATOR_MODAL) {
      window.COH_INIT_CURATOR_MODAL('curatorBtn');
    }
  };
})();
