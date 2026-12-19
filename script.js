(() => {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  // Navigation and mobile menu
  const menuToggle = $('#menuToggle');
  const mainNav = $('#mainNav');
  menuToggle?.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  $$('#mainNav a').forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }));

  // Reveal sections as they enter the viewport
  const revealElements = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealElements.forEach(element => revealObserver.observe(element));
  } else {
    revealElements.forEach(element => element.classList.add('visible'));
  }

  // Project filters
  const filterButtons = $$('.filter-chip');
  const projectCards = $$('.project-card');
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      projectCards.forEach(card => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.hidden = !matches;
      });
    });
  });

  // Project case study content
  const projects = {
    'clinic-performance': {
      kicker: 'OPERATIONS · BUSINESS PERFORMANCE',
      title: 'Clinic performance & service utilisation',
      summary: 'Using operational reporting to understand which services are performing, where capacity is underused, and where changes can improve overall centre performance.',
      tags: ['Excel', 'Power BI', 'Physician KPIs', 'Service utilisation', 'Operational improvement'],
      goal: 'Give management a clearer view of physician and departmental performance, identify service lines with weak cost recovery, and support practical improvement priorities without compromising patient experience.',
      approach: 'Prepare and present monthly revenue and performance reports, compare service and physician indicators, review average revenue per visit, and look at laboratory and radiology utilisation alongside operational context. Translate findings into service, workflow, and resource recommendations.',
      outcome: 'Contributed to a 54% revenue increase at a second branch. Also contributed to an approximately 32% improvement in average revenue per visit and stronger laboratory and radiology utilisation. Underlying revenue and patient-level figures are intentionally not shown.',
      tools: 'Microsoft Excel, Power BI, monthly reporting, KPI tracking, service-line analysis, physician productivity review, utilisation analysis.',
      note: 'The percentages describe outcomes from the role and do not disclose the underlying clinic revenue, visit values, patient information, or confidential reporting extracts.'
    },
    'pricing-model': {
      kicker: 'COMMERCIAL · SERVICE COSTING',
      title: 'Service costing & offer design',
      summary: 'A structured way to review the full cost of a service before preparing a promotion or pricing proposal.',
      tags: ['OPEX / CAPEX', 'Depreciation', 'Overhead allocation', 'Commission', 'Margin analysis'],
      goal: 'Prepare offers that retain a reasonable commission and target profit while keeping services accessible and protecting material standards, service quality, and patient experience.',
      approach: 'Consider direct material costs, equipment and machine depreciation, allocated overhead, commission provisions, and desired profit margin. Review the effect of each component on the proposed price rather than relying on direct material cost alone.',
      outcome: 'The costing approach makes the assumptions visible and helps compare possible offer structures before they are proposed. The interactive sandbox on this page uses invented figures only to demonstrate the calculation.',
      tools: 'Cost breakdowns, OPEX and CAPEX review support, depreciation assumptions, overhead allocation, commission and target-margin modelling.',
      note: 'No employer price list, actual service price, commission percentage, supplier cost, or confidential financial figure is included. Use the sandbox to explore illustrative assumptions.'
    },
    'workforce-planning': {
      kicker: 'OPERATIONS · WORKFORCE COST CONTROL',
      title: 'Staffing, CTC & overtime review',
      summary: 'Matching departmental staffing and scheduled hours to actual operating requirements while keeping service coverage in view.',
      tags: ['Staffing allocation', 'CTC awareness', 'Working hours', 'Overtime review', 'Operational budgets'],
      goal: 'Support appropriate allocation of people and working hours across departments, while understanding how total employment costs and unnecessary overtime affect the operating budget.',
      approach: 'Review departmental headcount, role coverage, scheduled working hours, workload patterns, and overtime records. Flag mismatches and avoidable overtime for management review, while considering patient demand, service coverage, and working conditions.',
      outcome: 'Provide clearer information for staffing and scheduling decisions. The goal is not indiscriminate headcount reduction. It is a better fit between staffing, real workload, operating cost, and the standard of service delivered.',
      tools: 'Staffing and attendance records, CTC and payroll-cost awareness, working-hour review, overtime monitoring, operational reporting.',
      note: 'The visual staffing example is illustrative. It does not represent actual headcount, salary, attendance, or overtime records from an employer.'
    },
    'registration-automation': {
      kicker: 'AUTOMATION · ADMINISTRATIVE SYSTEMS',
      title: 'Automated registration & confirmation',
      summary: 'A connected form workflow that turns a registration submission into a consistent confirmation document and email.',
      tags: ['Jotform', 'Online registration', 'PDF generation', 'Email workflow'],
      goal: 'Reduce manual data entry and repetitive confirmation work while making registration details easier to collect, organise, and confirm.',
      approach: 'A participant or parent submits an online Jotform. The response is used to generate a formatted PDF confirmation, which is then automatically sent by email as proof of registration.',
      outcome: 'Removed manual handling from the core confirmation steps and reduced avoidable data-entry errors across high-volume programme registrations. The portfolio reference describes use across hundreds of sign-ups.',
      tools: 'Jotform, form fields, automated PDF generation, email rules, spreadsheet-based record tracking.',
      note: 'This workflow was used for programme administration. The example is described at process level and contains no participant or parent data.'
    },
    'patient-intake': {
      kicker: 'AUTOMATION · DOCUMENTATION WORKFLOW',
      title: 'Patient intake & document routing',
      summary: 'A structured intake process that transfers form responses into a standard PDF document and files the completed record in the right location.',
      tags: ['Google Forms', 'Document templates', 'PDF workflow', 'File organisation'],
      goal: 'Reduce repeated data entry and support more consistent preparation and filing of intake and pre-employment documentation.',
      approach: 'Collect details through a structured Google Form, map the responses into a standard PDF template, then route the completed document into the appropriate company folder for retrieval and review.',
      outcome: 'A more consistent document workflow with fewer manual copy-and-paste steps. It supports organised record handling and administrative follow-through.',
      tools: 'Google Forms, Google Workspace, PDF templates, field mapping, automated file routing.',
      note: 'This is a process summary only. No patient information, identifiable record, or confidential healthcare document is displayed.'
    },
    'powerbi-survey': {
      kicker: 'ANALYTICS · POWER BI LEARNING PROJECT',
      title: 'Data professional survey analysis',
      summary: 'An interactive Power BI exploration of survey responses about data roles, salaries, tools, and work-life sentiment.',
      tags: ['Power BI', 'Data visualisation', 'Survey analysis', 'Interactive filters'],
      goal: 'Explore how role, location, preferred programming language, salary, and work-life sentiment vary across survey respondents.',
      approach: 'Use charts, comparisons, and filters to examine 630 survey responses. Review role representation, language preferences, and the difference between reported work-life and salary satisfaction.',
      outcome: 'The dashboard highlights Data Scientist as the most represented role, Python as the leading language preference, and work-life satisfaction at 5.74/10 compared with salary satisfaction at 4.27/10 in the sample. The reported average respondent age is 29.87.',
      tools: 'Power BI, visual analysis, interactive slicers, survey data exploration.',
      note: 'This is a portfolio learning project using a survey dataset, not internal employer data. The screenshot is from the supplied portfolio deck.'
    },
    'bike-sales': {
      kicker: 'ANALYTICS · EXCEL LEARNING PROJECT',
      title: 'Bike sales dashboard',
      summary: 'An Excel dashboard using customer data to explore purchase patterns and compare customer segments.',
      tags: ['Excel', 'Pivot tables', 'Linked charts', 'Slicers'],
      goal: 'Turn a customer dataset into a practical dashboard that makes purchase patterns easier to explore by customer and regional characteristics.',
      approach: 'Clean and organise a 1,026-record dataset, build pivot tables, connect charts, and add interactive slicers for region, marital status, and education level.',
      outcome: 'The analysis explores income, age group, commute distance, and regional differences in purchase behaviour. In the sample, the Pacific region records the highest purchase rate at 58.9%, while middle-aged customers form the largest buyer segment. It demonstrates how spreadsheet tools can support structured reporting and quick exploration.',
      tools: 'Microsoft Excel, data cleaning, pivot tables, linked charts, slicers.',
      note: 'This is a portfolio dataset and is not associated with an employer or actual retail customer records.'
    },
    'sql-layoffs': {
      kicker: 'ANALYTICS · SQL LEARNING PROJECT',
      title: 'Global tech layoffs analysis',
      summary: 'A SQL project exploring 2,361 layoff events recorded across 2022 and 2023.',
      tags: ['SQL', 'Data cleaning', 'CTEs', 'Window functions', 'Trend analysis'],
      goal: 'Prepare a structured dataset and identify patterns across companies, industries, countries, funding stages, and time periods.',
      approach: 'Clean missing and duplicate values, standardise records, group events, use common table expressions and window functions, and compare monthly and quarterly trends.',
      outcome: 'The project demonstrates querying, data preparation, ranking, aggregation, and communicating patterns from a dataset. It is an independent learning project rather than paid analyst work.',
      tools: 'SQL, CTEs, nested queries, DENSE_RANK, RANK, LAG, running totals, time-series comparisons.',
      note: 'This is a learning project using a public dataset. It should be read as evidence of developing SQL skills, not a claim of advanced professional SQL experience.'
    },
    'web-builds': {
      kicker: 'PERSONAL BUILDS · FRONT-END DEVELOPMENT',
      title: 'Small web tools & interfaces',
      summary: 'A collection of small browser-based projects built to practise HTML, CSS, JavaScript, interface design, and interactive behaviour.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Canvas', 'Responsive UI'],
      goal: 'Build useful small tools while developing practical confidence with front-end concepts and browser interaction.',
      approach: 'Create a smart calculator with expression parsing and history, a weather dashboard with location search and forecast views, a task board with smart filters, and a small canvas-based arcade game.',
      outcome: 'The four builds include a smart calculator, weather dashboard, Kanban-style task board, and Modern Invader arcade game. They show curiosity, independent learning, and the ability to turn an idea into a usable interface. They are practice projects, not production software delivered to clients.',
      tools: 'HTML, CSS, JavaScript, browser APIs, Canvas, responsive layout and interaction patterns.',
      note: 'Screenshots are included from the supplied portfolio deck. Public GitHub repositories or live demo URLs were not provided, so no external project links are implied.'
    }
  };

  // Modal interaction
  const modal = $('#projectModal');
  const modalDialog = $('.project-modal', modal);
  const modalClose = $('#modalClose');
  let lastFocusedElement = null;
  let modalOpen = false;

  function openProject(projectId) {
    const project = projects[projectId];
    if (!project || !modal) return;
    lastFocusedElement = document.activeElement;
    $('#modalKicker').textContent = project.kicker;
    $('#modalTitle').textContent = project.title;
    $('#modalSummary').textContent = project.summary;
    $('#modalGoal').textContent = project.goal;
    $('#modalApproach').textContent = project.approach;
    $('#modalOutcome').textContent = project.outcome;
    $('#modalTools').textContent = project.tools;
    $('#modalNote').textContent = project.note;
    const tags = $('#modalTags');
    tags.replaceChildren(...project.tags.map(tag => {
      const span = document.createElement('span');
      span.textContent = tag;
      return span;
    }));
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    modalOpen = true;
    modalClose.focus();
  }

  function closeProject() {
    if (!modalOpen) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    modalOpen = false;
    lastFocusedElement?.focus?.();
  }

  projectCards.forEach(card => card.addEventListener('click', () => openProject(card.dataset.project)));
  $$('[data-open-project]').forEach(button => button.addEventListener('click', () => openProject(button.dataset.openProject)));
  modalClose?.addEventListener('click', closeProject);
  modal?.addEventListener('click', event => { if (event.target === modal) closeProject(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeProject();
    if (modalOpen && event.key === 'Tab') {
      const focusable = $$('button, a[href], [tabindex="0"]', modalDialog).filter(el => !el.disabled);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  // Service pricing sandbox. Commission and target margin are treated as percentages of final price.
  const pricingInputs = {
    materials: $('#materialsInput'),
    depreciation: $('#depreciationInput'),
    overhead: $('#overheadInput'),
    commission: $('#commissionInput'),
    margin: $('#marginInput')
  };
  const money = value => Number(value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  function updatePricingModel() {
    if (!pricingInputs.materials) return;
    const materials = Number(pricingInputs.materials.value);
    const depreciation = Number(pricingInputs.depreciation.value);
    const overhead = Number(pricingInputs.overhead.value);
    const commissionRate = Number(pricingInputs.commission.value) / 100;
    const marginRate = Number(pricingInputs.margin.value) / 100;
    const totalCost = materials + depreciation + overhead;
    const denominator = 1 - commissionRate - marginRate;
    const price = denominator > 0 ? totalCost / denominator : 0;
    const commission = price * commissionRate;
    const profit = price * marginRate;

    $('#materialsValue').textContent = money(materials);
    $('#depreciationValue').textContent = money(depreciation);
    $('#overheadValue').textContent = money(overhead);
    $('#commissionValue').textContent = `${Math.round(commissionRate * 100)}%`;
    $('#marginValue').textContent = `${Math.round(marginRate * 100)}%`;
    $('#priceOutput').textContent = denominator > 0 ? `${money(price)} units` : 'Review inputs';
    $('#priceNote').textContent = 'Illustrative currency units. No employer data is used.';
    $('#breakMaterials').textContent = money(materials);
    $('#breakDepreciation').textContent = money(depreciation);
    $('#breakOverhead').textContent = money(overhead);
    $('#breakCommission').textContent = money(commission);
    $('#breakProfit').textContent = money(profit);
    $('#breakTotal').textContent = money(price);

    const directShare = price ? (totalCost / price) * 100 : 0;
    const commissionShare = price ? (commission / price) * 100 : 0;
    const profitShare = price ? (profit / price) * 100 : 0;
    $('#stackDirect').style.width = `${directShare}%`;
    $('#stackCommission').style.width = `${commissionShare}%`;
    $('#stackProfit').style.width = `${profitShare}%`;

    const insight = $('#modelInsight p');
    if (commissionRate + marginRate >= 0.55) {
      insight.textContent = 'A higher combined commission and margin assumption raises the required price. Review the offer structure and cost assumptions while protecting service quality and patient affordability.';
    } else {
      insight.textContent = 'The model keeps direct costs, equipment depreciation, overhead, commission, and target profit visible so an offer can be reviewed as a complete service cost.';
    }
  }
  Object.values(pricingInputs).forEach(input => input?.addEventListener('input', updatePricingModel));
  updatePricingModel();

  // Copy email address
  const emailAddress = 'florencealbano01@gmail.com';
  const copyEmail = $('#copyEmail');
  const copyFeedback = $('#copyFeedback');
  const toast = $('#toast');
  let toastTimeout;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => toast.classList.remove('show'), 2400);
  }
  copyEmail?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      copyFeedback.textContent = 'Email address copied.';
      showToast('Email address copied');
    } catch (error) {
      copyFeedback.textContent = `Email: ${emailAddress}`;
      showToast('Select the email address to copy it');
    }
  });

  // Dynamic year
  $('#currentYear').textContent = String(new Date().getFullYear());


  // Scroll-linked career timeline: progress fills as visitors move through each role.
  const experienceRail = $('#experienceRail');
  const experienceProgress = $('#experienceProgress');
  const experienceItems = $$('[data-experience-item]');
  let timelineFrame = 0;
  function updateExperienceProgress() {
    timelineFrame = 0;
    if (!experienceRail || !experienceProgress) return;
    const rect = experienceRail.getBoundingClientRect();
    const railHeight = experienceRail.offsetHeight;
    const viewportAnchor = window.innerHeight * 0.48;
    const progress = Math.max(0, Math.min(1, (viewportAnchor - rect.top) / Math.max(railHeight, 1)));
    experienceProgress.style.height = `${progress * 100}%`;
  }
  function queueExperienceProgress() {
    if (!timelineFrame) timelineFrame = requestAnimationFrame(updateExperienceProgress);
  }
  window.addEventListener('scroll', queueExperienceProgress, { passive: true });
  window.addEventListener('resize', queueExperienceProgress);
  updateExperienceProgress();
  if ('IntersectionObserver' in window && experienceItems.length) {
    const timelineObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          experienceItems.forEach(item => item.classList.toggle('is-active', item === entry.target));
        }
      });
    }, { rootMargin: '-38% 0px -48% 0px', threshold: 0 });
    experienceItems.forEach(item => timelineObserver.observe(item));
  }

  // Dashboard preview. The dataset is invented for demonstration and never uses employer data.
  const dashboardData = {
    all: {
      title: 'All services', revenue: '124', utilisation: '78%', variance: '−4.2%', quality: '96',
      trend: [67, 70, 72, 69, 76, 79, 75, 82, 84, 86, 91, 94],
      services: { consultations: 81, laboratory: 84, radiology: 76 },
      index: { consultations: 118, laboratory: 112, radiology: 109 },
      insight: 'Compare utilisation across service lines to identify where capacity, demand, and operational support may need attention.'
    },
    consultations: {
      title: 'Consultations', revenue: '118', utilisation: '81%', variance: '−1.8%', quality: '95',
      trend: [70, 72, 71, 74, 77, 78, 80, 79, 82, 84, 85, 88],
      services: { consultations: 81, laboratory: 84, radiology: 76 },
      index: { consultations: 118, laboratory: 112, radiology: 109 },
      insight: 'Review provider schedules, appointment demand, and working-hour coverage together. Utilisation should be considered alongside patient access and service quality.'
    },
    laboratory: {
      title: 'Laboratory', revenue: '112', utilisation: '84%', variance: '−3.6%', quality: '97',
      trend: [54, 58, 60, 62, 65, 68, 72, 75, 78, 83, 86, 91],
      services: { consultations: 81, laboratory: 84, radiology: 76 },
      index: { consultations: 118, laboratory: 112, radiology: 109 },
      insight: 'Monitor test demand, equipment capacity, material use, and turnaround time to understand whether available lab resources are being used effectively.'
    },
    radiology: {
      title: 'Radiology', revenue: '109', utilisation: '76%', variance: '−2.4%', quality: '96',
      trend: [52, 55, 59, 61, 64, 67, 70, 73, 75, 79, 83, 87],
      services: { consultations: 81, laboratory: 84, radiology: 76 },
      index: { consultations: 118, laboratory: 112, radiology: 109 },
      insight: 'Check scheduling gaps, referral flow, machine availability, and supporting staff coverage before deciding how to improve radiology utilisation.'
    }
  };
  const dashboardPeriods = { 6: ['SEP', 'OCT', 'NOV', 'DEC', 'JAN', 'FEB'], 12: ['MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC', 'JAN', 'FEB'] };
  let selectedDashboardScope = 'all';
  let selectedDashboardPeriod = 6;
  const dashFilters = $$('[data-dashboard-scope]');
  const dashPeriods = $$('[data-dashboard-period]');
  const dashSvg = $('#dashTrendChart');

  function renderDashboard() {
    if (!dashSvg) return;
    const record = dashboardData[selectedDashboardScope];
    $('#dashRevenue').textContent = record.revenue;
    $('#dashUtilisation').textContent = record.utilisation;
    $('#dashVariance').textContent = record.variance;
    $('#dashQuality').textContent = record.quality;
    $('#dashChartTitle').textContent = `${record.title} · Operating index`;
    $('#dashInsight').textContent = record.insight;

    const allTrend = record.trend;
    const values = selectedDashboardPeriod === 6 ? allTrend.slice(-6) : allTrend;
    const labels = dashboardPeriods[selectedDashboardPeriod];
    const left = 34, right = 615, top = 30, bottom = 190;
    const min = Math.min(...values) - 7;
    const max = Math.max(...values) + 7;
    const coords = values.map((value, index) => ({
      x: left + (index / Math.max(values.length - 1, 1)) * (right - left),
      y: bottom - ((value - min) / Math.max(max - min, 1)) * (bottom - top),
      value
    }));
    const path = coords.map((point, index) => `${index ? 'L' : 'M'} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(' ');
    const areaPath = `${path} L ${right} ${bottom + 16} L ${left} ${bottom + 16} Z`;
    $('#dashTrendLine').setAttribute('d', path);
    $('#dashTrendArea').setAttribute('d', areaPath);
    const pointGroup = $('#dashTrendPoints');
    pointGroup.replaceChildren(...coords.map(point => {
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', point.x.toFixed(1));
      circle.setAttribute('cy', point.y.toFixed(1));
      circle.setAttribute('r', values.length > 6 ? '3.5' : '4.6');
      circle.setAttribute('aria-label', `Index ${point.value}`);
      return circle;
    }));
    const axis = $('#dashAxisLabels');
    axis.replaceChildren(...labels.map(label => {
      const span = document.createElement('span');
      span.textContent = label;
      return span;
    }));

    $$('[data-service-bar]').forEach(row => {
      const key = row.dataset.serviceBar;
      const value = record.services[key];
      row.querySelector('b').textContent = `${value}%`;
      row.querySelector('em').style.width = `${value}%`;
      row.classList.toggle('is-selected', selectedDashboardScope === key);
    });
    $$('[data-service-row]').forEach(row => {
      const key = row.dataset.serviceRow;
      const utilisation = record.services[key];
      const index = record.index[key];
      const status = utilisation >= 83 ? ['Improving', 'status-good'] : utilisation >= 78 ? ['On track', 'status-good'] : ['Review capacity', 'status-review'];
      row.children[1].textContent = `${utilisation}%`;
      row.children[2].textContent = String(index);
      row.children[3].innerHTML = `<span class="status-pill ${status[1]}">${status[0]}</span>`;
      row.classList.toggle('is-selected', selectedDashboardScope === key);
    });
  }
  dashFilters.forEach(button => button.addEventListener('click', () => {
    selectedDashboardScope = button.dataset.dashboardScope;
    dashFilters.forEach(item => {
      const isActive = item === button;
      item.classList.toggle('active', isActive);
      item.setAttribute('aria-pressed', String(isActive));
    });
    renderDashboard();
  }));
  dashPeriods.forEach(button => button.addEventListener('click', () => {
    selectedDashboardPeriod = Number(button.dataset.dashboardPeriod);
    dashPeriods.forEach(item => {
      const isActive = item === button;
      item.classList.toggle('active', isActive);
      item.setAttribute('aria-pressed', String(isActive));
    });
    renderDashboard();
  }));
  renderDashboard();

  // Tilt, float, and swipe-to-flip interactions for the profile ID card.
  const profileIdCard = $('#profileIdCard');
  const flipProfileCard = $('#flipProfileCard');
  const profileIdStage = $('#profileIdStage');
  let profilePointerStart = null;
  let suppressProfileClick = false;
  function setProfileFlipped(flipped) {
    if (!profileIdCard) return;
    profileIdCard.classList.toggle('is-flipped', flipped);
    profileIdCard.setAttribute('aria-pressed', String(flipped));
    flipProfileCard?.setAttribute('aria-pressed', String(flipped));
    if (flipProfileCard) flipProfileCard.innerHTML = flipped ? 'SHOW PROFILE <b>↻</b>' : 'FLIP CARD <b>↻</b>';
  }
  function toggleProfileCard() {
    setProfileFlipped(!profileIdCard?.classList.contains('is-flipped'));
  }
  flipProfileCard?.addEventListener('click', event => { event.stopPropagation(); toggleProfileCard(); });
  profileIdCard?.addEventListener('click', () => {
    if (suppressProfileClick) { suppressProfileClick = false; return; }
    toggleProfileCard();
  });
  profileIdCard?.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggleProfileCard(); }
  });
  profileIdCard?.addEventListener('pointerdown', event => { profilePointerStart = { x: event.clientX, y: event.clientY }; });
  profileIdCard?.addEventListener('pointerup', event => {
    if (!profilePointerStart) return;
    const dx = event.clientX - profilePointerStart.x;
    const dy = event.clientY - profilePointerStart.y;
    if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy)) {
      suppressProfileClick = true;
      toggleProfileCard();
      window.setTimeout(() => { suppressProfileClick = false; }, 350);
    }
    profilePointerStart = null;
  });
  profileIdStage?.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || !profileIdCard || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = profileIdStage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    profileIdCard.style.setProperty('--tilt-x', `${x * 7}deg`);
    profileIdCard.style.setProperty('--tilt-y', `${-y * 7}deg`);
  });
  profileIdStage?.addEventListener('pointerleave', () => {
    profileIdCard?.style.setProperty('--tilt-x', '0deg');
    profileIdCard?.style.setProperty('--tilt-y', '0deg');
  });

  // Let externally hosted Simple Icons fail gracefully without hiding their text labels.
  $$('img[src*="cdn.simpleicons.org"]').forEach(image => image.addEventListener('error', () => {
    image.classList.add('logo-unavailable');
    image.setAttribute('aria-label', `${image.alt} (logo unavailable while offline)`);
  }));

  // Interactive dotted globe. Canvas rendering keeps the visual self-contained with no external 3D dependency.
  const canvas = $('#globeCanvas');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    const landPolygons = [
      [[-168,72],[-150,70],[-140,63],[-130,58],[-127,50],[-123,43],[-117,32],[-110,28],[-105,22],[-97,18],[-91,15],[-86,10],[-82,8],[-78,18],[-80,25],[-84,29],[-80,34],[-75,40],[-68,45],[-60,51],[-62,59],[-75,63],[-91,68],[-112,72],[-130,74],[-150,75]],
      [[-81,12],[-75,8],[-77,-2],[-80,-10],[-77,-18],[-72,-25],[-70,-34],[-66,-45],[-61,-54],[-53,-55],[-47,-47],[-43,-36],[-39,-25],[-35,-12],[-44,-5],[-50,1],[-58,6],[-68,10]],
      [[-11,71],[3,72],[16,68],[28,65],[39,61],[45,55],[39,48],[33,43],[28,37],[19,35],[10,37],[1,43],[-8,48],[-14,56]],
      [[-10,36],[-16,29],[-16,20],[-12,13],[-17,7],[-9,4],[-5,-5],[6,-9],[12,-18],[17,-28],[25,-35],[34,-31],[39,-20],[44,-10],[49,1],[42,12],[39,21],[30,30],[19,33],[8,37]],
      [[31,71],[48,69],[62,72],[78,70],[95,72],[114,69],[132,61],[146,54],[153,47],[144,39],[135,35],[129,29],[122,22],[114,18],[107,9],[100,4],[94,9],[87,20],[78,25],[70,27],[62,24],[55,27],[48,34],[42,42],[38,50],[34,60]],
      [[112,-11],[123,-10],[135,-13],[146,-19],[153,-28],[150,-38],[139,-43],[127,-42],[116,-35],[112,-25]],
      [[-53,82],[-42,80],[-28,74],[-23,67],[-36,60],[-48,60],[-58,68]],
      [[45,-13],[50,-16],[50,-25],[46,-26],[43,-18]]
    ];

    function pointInPolygon(lon, lat, polygon) {
      let inside = false;
      for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const xi = polygon[i][0], yi = polygon[i][1];
        const xj = polygon[j][0], yj = polygon[j][1];
        const crosses = ((yi > lat) !== (yj > lat)) && (lon < ((xj - xi) * (lat - yi)) / ((yj - yi) || 0.00001) + xi);
        if (crosses) inside = !inside;
      }
      return inside;
    }

    const landDots = [];
    for (let lat = -57; lat <= 80; lat += 3.3) {
      for (let lon = -179; lon <= 179; lon += 3.5) {
        if (landPolygons.some(poly => pointInPolygon(lon, lat, poly))) landDots.push({ lat, lon });
      }
    }

    const home = { lat: 12.8797, lon: 121.7740 };
    const remotePoints = [
      { lat: 1.3521, lon: 103.8198 },
      { lat: 25.2048, lon: 55.2708 },
      { lat: 51.5072, lon: -0.1276 },
      { lat: 37.7749, lon: -122.4194 }
    ];

    let width = 480;
    let height = 455;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rotation = -2.13;
    let tilt = -0.12;
    let dragging = false;
    let pointerX = 0;
    let pointerY = 0;
    let lastFrame = 0;
    let active = true;
    let isVisible = true;
    let animationRunning = false;

    function resizeGlobe() {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(220, rect.width);
      height = Math.max(250, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function project(lat, lon, radius, centerX, centerY) {
      const latR = lat * Math.PI / 180;
      const lonR = lon * Math.PI / 180 + rotation;
      let x = Math.cos(latR) * Math.sin(lonR);
      let y = Math.sin(latR);
      let z = Math.cos(latR) * Math.cos(lonR);
      const ty = y * Math.cos(tilt) - z * Math.sin(tilt);
      const tz = y * Math.sin(tilt) + z * Math.cos(tilt);
      y = ty; z = tz;
      return { x: centerX + x * radius, y: centerY - y * radius, z, nx: x, ny: y, nz: z };
    }

    function vectorFrom(lat, lon) {
      const a = lat * Math.PI / 180;
      const b = lon * Math.PI / 180;
      return [Math.cos(a) * Math.cos(b), Math.sin(a), Math.cos(a) * Math.sin(b)];
    }

    function slerp(a, b, t) {
      const dot = Math.max(-1, Math.min(1, a[0]*b[0] + a[1]*b[1] + a[2]*b[2]));
      const omega = Math.acos(dot);
      if (omega < 0.0001) return a;
      const sinOmega = Math.sin(omega);
      const s1 = Math.sin((1-t)*omega) / sinOmega;
      const s2 = Math.sin(t*omega) / sinOmega;
      return [a[0]*s1+b[0]*s2, a[1]*s1+b[1]*s2, a[2]*s1+b[2]*s2];
    }

    function drawArc(start, end, radius, cx, cy) {
      const v1 = vectorFrom(start.lat, start.lon);
      const v2 = vectorFrom(end.lat, end.lon);
      ctx.beginPath();
      let drawing = false;
      for (let step = 0; step <= 48; step++) {
        const t = step / 48;
        const v = slerp(v1, v2, t);
        const lat = Math.asin(v[1]) * 180 / Math.PI;
        const lon = Math.atan2(v[2], v[0]) * 180 / Math.PI;
        const p = project(lat, lon, radius, cx, cy);
        if (p.z > 0.05) {
          if (!drawing) { ctx.moveTo(p.x, p.y); drawing = true; }
          else ctx.lineTo(p.x, p.y);
        } else drawing = false;
      }
      ctx.strokeStyle = 'rgba(98, 207, 225, .55)';
      ctx.lineWidth = 1.05;
      ctx.setLineDash([3, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    function drawGlobe(time) {
      if (!active || !isVisible) return;
      const dt = Math.min((time - lastFrame) / 1000 || 0, 0.05);
      lastFrame = time;
      if (!dragging && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) rotation += dt * 0.055;

      ctx.clearRect(0, 0, width, height);
      const size = Math.min(width * 0.83, height * 0.84);
      const radius = size / 2;
      const cx = width / 2;
      const cy = height / 2 + 4;

      const ocean = ctx.createRadialGradient(cx - radius*.32, cy - radius*.43, radius*.05, cx, cy, radius*1.15);
      ocean.addColorStop(0, 'rgba(26, 91, 148, .95)');
      ocean.addColorStop(.52, 'rgba(12, 47, 83, .98)');
      ocean.addColorStop(1, 'rgba(4, 18, 34, .98)');
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = ocean;
      ctx.fill();
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI*2); ctx.clip();

      // Longitude and latitude grid
      ctx.strokeStyle = 'rgba(110, 174, 224, .14)';
      ctx.lineWidth = .6;
      for (let latitude of [-60, -30, 0, 30, 60]) {
        ctx.beginPath(); let drawing = false;
        for (let lon = -180; lon <= 180; lon += 3) {
          const p = project(latitude, lon, radius, cx, cy);
          if (p.z > 0) { if (!drawing) { ctx.moveTo(p.x,p.y); drawing=true; } else ctx.lineTo(p.x,p.y); }
          else drawing = false;
        }
        ctx.stroke();
      }
      for (let longitude = -180; longitude < 180; longitude += 30) {
        ctx.beginPath(); let drawing = false;
        for (let lat = -88; lat <= 88; lat += 3) {
          const p = project(lat, longitude, radius, cx, cy);
          if (p.z > 0) { if (!drawing) { ctx.moveTo(p.x,p.y); drawing=true; } else ctx.lineTo(p.x,p.y); }
          else drawing = false;
        }
        ctx.stroke();
      }

      // Dotted land masses, generated from simplified continent outlines
      for (const dot of landDots) {
        const p = project(dot.lat, dot.lon, radius, cx, cy);
        if (p.z > 0.03) {
          const alpha = Math.min(.88, .27 + p.z * .62);
          const r = 0.68 + p.z * .55;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(114, 192, 235, ${alpha})`;
          ctx.fill();
        }
      }

      // Connection arcs from the Philippines to global hubs
      remotePoints.forEach(point => drawArc(home, point, radius, cx, cy));

      // The Philippines marker
      const homePoint = project(home.lat, home.lon, radius, cx, cy);
      if (homePoint.z > 0) {
        ctx.beginPath(); ctx.arc(homePoint.x, homePoint.y, 8, 0, Math.PI*2);
        ctx.fillStyle = 'rgba(102, 231, 199, .13)'; ctx.fill();
        ctx.beginPath(); ctx.arc(homePoint.x, homePoint.y, 3.4, 0, Math.PI*2);
        ctx.fillStyle = '#75e5c8'; ctx.shadowColor = '#75e5c8'; ctx.shadowBlur = 14; ctx.fill(); ctx.shadowBlur = 0;
        ctx.beginPath(); ctx.arc(homePoint.x, homePoint.y, 8, 0, Math.PI*2);
        ctx.strokeStyle = 'rgba(117, 229, 200, .72)'; ctx.lineWidth = 1; ctx.stroke();
      }

      remotePoints.forEach(point => {
        const p = project(point.lat, point.lon, radius, cx, cy);
        if (p.z > .3) {
          ctx.beginPath(); ctx.arc(p.x, p.y, 2.1, 0, Math.PI*2);
          ctx.fillStyle = '#74bcff'; ctx.shadowColor = '#74bcff'; ctx.shadowBlur = 8; ctx.fill(); ctx.shadowBlur = 0;
        }
      });

      // Atmospheric highlight on the edge of the sphere
      const edge = ctx.createRadialGradient(cx-radius*.25, cy-radius*.36, radius*.52, cx, cy, radius*1.06);
      edge.addColorStop(0, 'rgba(0,0,0,0)');
      edge.addColorStop(.82, 'rgba(0,0,0,0)');
      edge.addColorStop(1, 'rgba(82, 174, 239, .28)');
      ctx.fillStyle = edge;
      ctx.fillRect(cx-radius, cy-radius, radius*2, radius*2);
      ctx.restore();

      // Outer ring and a faint latitude glow
      ctx.beginPath(); ctx.arc(cx, cy, radius + 1, 0, Math.PI*2);
      ctx.strokeStyle = 'rgba(96, 180, 238, .35)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx, cy, radius*1.24, radius*.34, -.34, 0, Math.PI*2);
      ctx.strokeStyle = 'rgba(79, 186, 231, .12)'; ctx.lineWidth = .8; ctx.stroke();
    }

    function startGlobeAnimation() {
      if (animationRunning || !active || !isVisible) return;
      animationRunning = true;
      const frame = time => {
        if (!active || !isVisible) { animationRunning = false; return; }
        drawGlobe(time);
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    }

    canvas.addEventListener('pointerdown', event => {
      dragging = true;
      pointerX = event.clientX;
      pointerY = event.clientY;
      canvas.setPointerCapture?.(event.pointerId);
    });
    const globeCursorLabel = $('#globeCursorLabel');
    const globeStage = $('.globe-stage');
    function moveGlobeCursorLabel(event) {
      if (!globeCursorLabel || !globeStage || event.pointerType === 'touch') return;
      const rect = globeStage.getBoundingClientRect();
      const x = Math.max(10, Math.min(rect.width - 120, event.clientX - rect.left + 13));
      const y = Math.max(10, Math.min(rect.height - 50, event.clientY - rect.top + 12));
      globeCursorLabel.style.left = `${x}px`;
      globeCursorLabel.style.top = `${y}px`;
      globeCursorLabel.classList.add('visible');
    }
    canvas.addEventListener('pointerenter', moveGlobeCursorLabel);
    canvas.addEventListener('pointermove', event => {
      moveGlobeCursorLabel(event);
      if (!dragging) return;
      const deltaX = event.clientX - pointerX;
      const deltaY = event.clientY - pointerY;
      rotation += deltaX * 0.008;
      tilt = Math.max(-0.55, Math.min(0.45, tilt + deltaY * 0.003));
      pointerX = event.clientX;
      pointerY = event.clientY;
    });
    canvas.addEventListener('pointerleave', () => globeCursorLabel?.classList.remove('visible'));
    const stopDrag = () => { dragging = false; };
    canvas.addEventListener('pointerup', stopDrag);
    canvas.addEventListener('pointercancel', stopDrag);
    canvas.addEventListener('lostpointercapture', stopDrag);

    if ('ResizeObserver' in window) new ResizeObserver(resizeGlobe).observe(canvas);
    else window.addEventListener('resize', resizeGlobe);
    if ('IntersectionObserver' in window) {
      const globeObserver = new IntersectionObserver(entries => {
        isVisible = entries[0].isIntersecting;
        if (isVisible) { lastFrame = 0; startGlobeAnimation(); }
      });
      globeObserver.observe(canvas);
    }
    resizeGlobe();
    startGlobeAnimation();
    document.addEventListener('visibilitychange', () => { active = !document.hidden; if (active) { lastFrame = 0; startGlobeAnimation(); } });
  }
})();
