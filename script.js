/* ==========================================================================
   Kutlu Acun — Academic Website Navigation, Theme & EN/TR Language Switcher
   ========================================================================== */

(function () {
  'use strict';

  /* 1. Bilingual EN / TR Translations */
  const TRANSLATIONS = {
    en: {
      page_title: 'Kutlu Acun — Political Science | University of Glasgow',
      lang_toggle_aria: 'Switch to Turkish',
      theme_toggle_aria: 'Switch between white and black background',
      menu_toggle_aria: 'Toggle navigation menu',
      copy_email_aria: 'Copy email address',
      skip_link: 'Skip to main content',
      nav_about: 'About',
      nav_research: 'Research',
      nav_presentations: 'Presentations',
      nav_experience: 'Teaching & Experience',
      nav_cv: 'CV',
      about_eyebrow: 'University of Glasgow · Glasgow, United Kingdom',
      about_role: 'Ph.D. Candidate in Political Science',
      about_bio_1:
        'I am a Ph.D. candidate in Political Science at the <strong>University of Glasgow</strong>. My research lies in comparative politics, examining how political institutions and party systems shape democratic resilience and erosion.',
      about_bio_2:
        'Specifically, I study when <em>federalism and subnational autonomy</em> can constrain democratic backsliding, as well as how <em>establishment parties</em> respond to electoral and institutional challenges in opposition—combining large-N cross-national analyses with comparative case studies of India and Turkey.',
      about_cta_cv: 'Curriculum Vitae',
      link_email: 'Email',
      dossier_heading: 'Academic Profile',
      dossier_affiliation_dt: 'Affiliation',
      dossier_affiliation_dd:
        '<strong>University of Glasgow</strong><br><span class="dossier-sub">Glasgow, United Kingdom</span>',
      dossier_fields_dt: 'Research Fields',
      field_1: 'Comparative Politics',
      field_2: 'Democratic Backsliding',
      field_3: 'Federalism & Subnational Autonomy',
      field_4: 'Political Parties',
      field_5: 'Indian Politics',
      dossier_methods_dt: 'Methods & Software',
      dossier_correspondence_dt: 'Correspondence',
      btn_copy: 'Copy',
      btn_copied: 'Copied',
      research_heading: 'Research & Working Papers',
      status_under_review: 'Under Review',
      label_working_paper: 'Working Paper',
      paper1_authors: 'Sole-authored',
      paper1_keywords:
        '<span>Topics:</span> Federalism · Subnational Authority · Democratic Backsliding · Party Competition',
      paper2_authors: 'With Prof. Kürşat Çınar',
      paper2_keywords:
        '<span>Topics:</span> Establishment Parties · Opposition Politics · Indian Politics (INC) · Turkish Politics (CHP)',
      btn_cite: 'Cite (BibTeX)',
      btn_copy_bibtex: 'Copy BibTeX',
      research_workflow:
        '<strong>Replication &amp; Research Workflow:</strong> Statistical scripts, replication materials, and academic workflow templates (Stata, R, and LaTeX/Overleaf) are maintained on <a href="https://github.com/kutluacun" target="_blank" rel="noopener noreferrer">GitHub</a>.',
      presentations_heading: 'Conference Presentations',
      pres1_venue: 'General Conference of the European Consortium for Political Research (ECPR)',
      pres1_desc:
        '“Establishment Parties in Opposition: A Comparative Perspective on the Cases of the Congress Party (INC) in India and the Republican People\'s Party (CHP) in Turkey,” with Prof. Kürşat Çınar.',
      pres3_venue: 'Turkish Political Science Association',
      experience_heading: 'Teaching & Experience',
      exp_col_academic: 'Academic & Teaching',
      exp_ta_role: 'Teaching Assistant',
      exp_ta_org: 'Sabancı University, Istanbul, Turkey',
      exp_ta_bullet1:
        'Facilitated discussion hours for <em>SPS102 – Humanity and Society</em>, a mandatory foundational course for all freshman students.',
      exp_ta_bullet2: 'Graded midterms, final exams, and written assignments.',
      exp_col_research: 'Research & Analytical',
      exp_da_role: 'Data Analyst',
      exp_da_dates: '2026–present',
      exp_da_org: 'Angora Research, Ankara, Turkey',
      exp_intern_role: 'Research Intern',
      exp_intern_org: 'AVİM (Center for Eurasian Studies), Ankara, Turkey',
      cv_heading: 'Curriculum Vitae',
      btn_print_cv: 'Print / Save as PDF',
      cv_print_role: 'Ph.D. Candidate in Political Science',
      cv_print_loc: 'University of Glasgow · Glasgow, United Kingdom',
      cv_sec_education: 'Education',
      cv_edu_1:
        '<strong>Ph.D. in Political Science</strong>, <em class="institution">University of Glasgow</em>, Glasgow, United Kingdom',
      cv_edu_2:
        '<strong>Ph.D. in Political Science</strong>, <em class="institution">Sabancı University</em>, Istanbul, Turkey',
      cv_edu_3:
        '<strong>M.A. in Political Science and Public Administration</strong>, <em class="institution">Middle East Technical University</em>, Ankara, Turkey',
      cv_edu_4:
        '<strong>B.A. in Political Science and International Relations</strong>, <em class="institution">TED University</em>, Ankara, Turkey',
      cv_sec_papers: 'Working Papers',
      cv_paper2:
        '“Establishment Parties in Opposition: The Congress Party (INC) and the Republican People\'s Party (CHP) in Comparative Perspective,” with Prof. Kürşat Çınar.',
      cv_sec_presentations: 'Presentations',
      cv_pres1:
        '<strong>General Conference of the European Consortium for Political Research (ECPR)</strong> — “Establishment Parties in Opposition: A Comparative Perspective on the Cases of the Congress Party (INC) in India and the Republican People\'s Party (CHP) in Turkey,” with Prof. Kürşat Çınar.',
      cv_pres3:
        '<strong>Turkish Political Science Association</strong> — “Establishment and Anti-establishment Parties: The Cases of India and Turkey.”',
      cv_sec_experience: 'Academic & Professional Experience',
      cv_exp1: '<strong>Data Analyst</strong>, <em class="institution">Angora Research</em>, Ankara, Turkey',
      cv_exp2:
        '<strong>Teaching Assistant</strong>, <em class="institution">Sabancı University</em>, Istanbul, Turkey — Facilitated discussion hours and graded coursework for <em>SPS102 – Humanity and Society</em>.',
      cv_exp3:
        '<strong>Research Intern</strong>, <em class="institution">AVİM (Center for Eurasian Studies)</em>, Ankara, Turkey',
      cv_sec_grants: 'Fellowships, Honors & Grants',
      cv_grant1: '<strong>Research Support Grant</strong>',
      cv_grant2:
        '<strong>Comprehensive Merit Scholarship</strong>, <em class="institution">TED University</em>',
      cv_sec_trainings: 'Trainings & Certificates',
      cv_training1: '<strong>Survey Design</strong>, <em class="institution">RECSM Summer School</em>',
      cv_sec_skills: 'Skills',
      cv_skill_lang_label: 'Languages',
      cv_skill_lang_val: 'Turkish (Native), English (Fluent, IELTS Score: 8)',
      cv_skill_soft_label: 'Software',
      cv_sec_extra: 'Extra-Curricular Activities',
      cv_extra1:
        '<strong>Bağlama Player and Teacher</strong>, <em class="institution">Türk Halk Bilimi Topluluğu (THBT)</em> and its Choir, Middle East Technical University',
      cv_extra2:
        '<strong>Hult Prize Campus Director</strong>, <em class="institution">TED University</em>, Ankara, Turkey',
      cv_sec_refs: 'References',
      cv_refs_note: 'Academic references are available upon request.',
      footer_meta:
        'Ph.D. Candidate in Political Science · University of Glasgow · Last updated November 2026'
    },
    tr: {
      page_title: 'Kutlu Acun — Siyaset Bilimi | Glasgow Üniversitesi',
      lang_toggle_aria: 'Switch to English',
      theme_toggle_aria: 'Beyaz ve siyah arka plan arasında geçiş yap',
      menu_toggle_aria: 'Gezinme menüsünü aç veya kapat',
      copy_email_aria: 'E-posta adresini kopyala',
      skip_link: 'Ana içeriğe geç',
      nav_about: 'Hakkında',
      nav_research: 'Araştırma',
      nav_presentations: 'Sunumlar',
      nav_experience: 'Öğretim & Deneyim',
      nav_cv: 'Özgeçmiş',
      about_eyebrow: 'Glasgow Üniversitesi · Glasgow, Birleşik Krallık',
      about_role: 'Siyaset Bilimi Doktora Adayı',
      about_bio_1:
        '<strong>Glasgow Üniversitesi</strong>’nde Siyaset Bilimi alanında doktora adayıyım. Karşılaştırmalı siyaset alanındaki araştırmalarımda, siyasal kurumların ve parti sistemlerinin demokratik dayanıklılığı ve demokratik gerilemeyi nasıl şekillendirdiğini inceliyorum.',
      about_bio_2:
        'Özellikle <em>federalizm ve alt-ulusal özerkliğin</em> demokratik gerilemeyi hangi koşullarda sınırlandırabildiğini ve <em>yerleşik partilerin</em> muhalefette seçimlerde ve kurumsal düzlemde karşılaştıkları meydan okumalara nasıl yanıt verdiğini araştırıyorum; bu doğrultuda geniş örneklemli ülkelerarası analizleri Hindistan ve Türkiye üzerine karşılaştırmalı vaka çalışmalarıyla birleştiriyorum.',
      about_cta_cv: 'Özgeçmiş',
      link_email: 'E-posta',
      dossier_heading: 'Akademik Profil',
      dossier_affiliation_dt: 'Kurum',
      dossier_affiliation_dd:
        '<strong>Glasgow Üniversitesi</strong><br><span class="dossier-sub">Glasgow, Birleşik Krallık</span>',
      dossier_fields_dt: 'Araştırma Alanları',
      field_1: 'Karşılaştırmalı Siyaset',
      field_2: 'Demokratik Gerileme',
      field_3: 'Federalizm ve Alt-Ulusal Özerklik',
      field_4: 'Siyasi Partiler',
      field_5: 'Hindistan Siyaseti',
      dossier_methods_dt: 'Yöntem ve Yazılımlar',
      dossier_correspondence_dt: 'İletişim',
      btn_copy: 'Kopyala',
      btn_copied: 'Kopyalandı',
      research_heading: 'Araştırma ve Çalışma Metinleri',
      status_under_review: 'Değerlendirmede',
      label_working_paper: 'Çalışma Metni',
      paper1_authors: 'Tek yazarlı',
      paper1_keywords:
        '<span>Konular:</span> Federalizm · Alt-Ulusal Yetki · Demokratik Gerileme · Parti Rekabeti',
      paper2_authors: 'Prof. Dr. Kürşat Çınar ile',
      paper2_keywords:
        '<span>Konular:</span> Yerleşik Partiler · Muhalefet Siyaseti · Hindistan Siyaseti (INC) · Türkiye Siyaseti (CHP)',
      btn_cite: 'Atıf (BibTeX)',
      btn_copy_bibtex: 'BibTeX Kopyala',
      research_workflow:
        '<strong>Tekrarlanabilirlik ve Araştırma İş Akışı:</strong> İstatistiksel kodlar, replikasyon materyalleri ve akademik iş akışı şablonları (Stata, R ve LaTeX/Overleaf) <a href="https://github.com/kutluacun" target="_blank" rel="noopener noreferrer">GitHub</a> üzerinde paylaşılmaktadır.',
      presentations_heading: 'Konferans Sunumları',
      pres1_venue: 'Avrupa Siyaset Bilimi Konsorsiyumu (ECPR) Genel Konferansı',
      pres1_desc:
        '“Establishment Parties in Opposition: A Comparative Perspective on the Cases of the Congress Party (INC) in India and the Republican People\'s Party (CHP) in Turkey,” Prof. Dr. Kürşat Çınar ile.',
      pres3_venue: 'Siyasi İlimler Türk Derneği',
      experience_heading: 'Öğretim ve Deneyim',
      exp_col_academic: 'Akademik ve Öğretim Deneyimi',
      exp_ta_role: 'Öğretim Asistanı',
      exp_ta_org: 'Sabancı Üniversitesi, İstanbul, Türkiye',
      exp_ta_bullet1:
        'Tüm birinci sınıf öğrencileri için zorunlu olan <em>SPS102 – İnsanlık ve Toplum (Humanity and Society)</em> dersinin tartışma saatlerinin yürütülmesi.',
      exp_ta_bullet2: 'Ara sınav, final sınavı ve ödevlerin değerlendirilmesi.',
      exp_col_research: 'Araştırma ve Analitik Deneyim',
      exp_da_role: 'Veri Analisti',
      exp_da_dates: '2026–devam',
      exp_da_org: 'Angora Research, Ankara, Türkiye',
      exp_intern_role: 'Araştırma Stajyeri',
      exp_intern_org: 'AVİM (Avrasya İncelemeleri Merkezi), Ankara, Türkiye',
      cv_heading: 'Özgeçmiş',
      btn_print_cv: 'Yazdır / PDF Olarak Kaydet',
      cv_print_role: 'Siyaset Bilimi Doktora Adayı',
      cv_print_loc: 'Glasgow Üniversitesi · Glasgow, Birleşik Krallık',
      cv_sec_education: 'Eğitim',
      cv_edu_1:
        '<strong>Siyaset Bilimi Doktorası</strong>, <em class="institution">Glasgow Üniversitesi</em>, Glasgow, Birleşik Krallık',
      cv_edu_2:
        '<strong>Siyaset Bilimi Doktorası</strong>, <em class="institution">Sabancı Üniversitesi</em>, İstanbul, Türkiye',
      cv_edu_3:
        '<strong>Siyaset Bilimi ve Kamu Yönetimi Yüksek Lisansı</strong>, <em class="institution">Orta Doğu Teknik Üniversitesi (ODTÜ)</em>, Ankara, Türkiye',
      cv_edu_4:
        '<strong>Siyaset Bilimi ve Uluslararası İlişkiler Lisansı</strong>, <em class="institution">TED Üniversitesi</em>, Ankara, Türkiye',
      cv_sec_papers: 'Çalışma Metinleri',
      cv_paper2:
        '“Establishment Parties in Opposition: The Congress Party (INC) and the Republican People\'s Party (CHP) in Comparative Perspective,” Prof. Dr. Kürşat Çınar ile.',
      cv_sec_presentations: 'Konferans Sunumları',
      cv_pres1:
        '<strong>Avrupa Siyaset Bilimi Konsorsiyumu (ECPR) Genel Konferansı</strong> — “Establishment Parties in Opposition: A Comparative Perspective on the Cases of the Congress Party (INC) in India and the Republican People\'s Party (CHP) in Turkey,” Prof. Dr. Kürşat Çınar ile.',
      cv_pres3:
        '<strong>Siyasi İlimler Türk Derneği</strong> — “Establishment and Anti-establishment Parties: The Cases of India and Turkey.”',
      cv_sec_experience: 'Akademik ve Profesyonel Deneyim',
      cv_exp1: '<strong>Veri Analisti</strong>, <em class="institution">Angora Research</em>, Ankara, Türkiye',
      cv_exp2:
        '<strong>Öğretim Asistanı</strong>, <em class="institution">Sabancı Üniversitesi</em>, İstanbul, Türkiye — <em>SPS102 – İnsanlık ve Toplum</em> dersinde tartışma saatlerinin yürütülmesi ve sınav/ödev değerlendirmesi.',
      cv_exp3:
        '<strong>Araştırma Stajyeri</strong>, <em class="institution">AVİM (Avrasya İncelemeleri Merkezi)</em>, Ankara, Türkiye',
      cv_sec_grants: 'Burslar, Ödüller ve Hibeler',
      cv_grant1: '<strong>Araştırma Destek Hibesi</strong> (Research Support Grant)',
      cv_grant2:
        '<strong>Kapsamlı Başarı Bursu</strong>, <em class="institution">TED Üniversitesi</em>',
      cv_sec_trainings: 'Eğitimler ve Sertifikalar',
      cv_training1:
        '<strong>Anket Tasarımı (Survey Design)</strong>, <em class="institution">RECSM Yaz Okulu</em>',
      cv_sec_skills: 'Beceriler',
      cv_skill_lang_label: 'Diller',
      cv_skill_lang_val: 'Türkçe (Anadil), İngilizce (Akıcı, IELTS: 8)',
      cv_skill_soft_label: 'Yazılımlar',
      cv_sec_extra: 'Ders Dışı Faaliyetler',
      cv_extra1:
        '<strong>Bağlama İcracısı ve Eğitmeni</strong>, <em class="institution">Türk Halk Bilimi Topluluğu (THBT)</em> ve Korosu, Orta Doğu Teknik Üniversitesi',
      cv_extra2:
        '<strong>Hult Prize Kampüs Direktörü</strong>, <em class="institution">TED Üniversitesi</em>, Ankara, Türkiye',
      cv_sec_refs: 'Referanslar',
      cv_refs_note: 'Akademik referanslar talep üzerine sunulabilir.',
      footer_meta:
        'Siyaset Bilimi Doktora Adayı · Glasgow Üniversitesi · Son güncelleme: Kasım 2026'
    }
  };

  const root = document.documentElement;
  const langToggle = document.getElementById('lang-toggle');
  const themeToggle = document.getElementById('theme-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  let currentLang = localStorage.getItem('lang') === 'tr' ? 'tr' : 'en';

  function applyLanguage(lang) {
    currentLang = lang === 'tr' ? 'tr' : 'en';
    const dict = TRANSLATIONS[currentLang];

    root.setAttribute('lang', currentLang);
    document.title = dict.page_title;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-html');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.innerHTML = dict[key];
      }
    });

    if (langToggle) {
      langToggle.setAttribute('aria-label', dict.lang_toggle_aria);
      langToggle.querySelectorAll('[data-lang-label]').forEach(function (span) {
        span.classList.toggle('is-active', span.getAttribute('data-lang-label') === currentLang);
      });
    }

    if (themeToggle) {
      themeToggle.setAttribute('aria-label', dict.theme_toggle_aria);
    }

    if (menuToggle) {
      menuToggle.setAttribute('aria-label', dict.menu_toggle_aria);
    }

    if (copyEmailBtn) {
      copyEmailBtn.setAttribute('aria-label', dict.copy_email_aria);
    }

    localStorage.setItem('lang', currentLang);
  }

  if (langToggle) {
    langToggle.addEventListener('click', function () {
      applyLanguage(currentLang === 'en' ? 'tr' : 'en');
    });
  }

  applyLanguage(currentLang);

  /* 2. Pure White / Pure Black Theme Toggle */
  const savedTheme = localStorage.getItem('theme');

  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.setAttribute('data-theme', savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    });
  }

  /* 3. Mobile Navigation Drawer */
  const primaryNav = document.getElementById('primary-nav');

  function closeMobileNav() {
    if (primaryNav && menuToggle) {
      primaryNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', function () {
      const isOpen = primaryNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  /* 4. Non-Scrolling Tab Switcher */
  const validTabs = ['about', 'research', 'presentations', 'experience', 'cv'];
  const tabLinks = Array.from(document.querySelectorAll('[data-tab]'));
  const tabPanels = Array.from(document.querySelectorAll('.tab-panel'));

  function activateTab(tabName, updateHash) {
    const target = validTabs.indexOf(tabName) !== -1 ? tabName : 'about';

    tabLinks.forEach(function (link) {
      const isActive = link.getAttribute('data-tab') === target;
      link.classList.toggle('is-active', isActive);
      link.setAttribute('aria-selected', String(isActive));
    });

    tabPanels.forEach(function (panel) {
      const isTarget = panel.id === 'panel-' + target;
      if (isTarget) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', '');
      }
    });

    if (updateHash) {
      const newHash = '#' + target;
      if (window.location.hash !== newHash) {
        history.replaceState(null, '', newHash);
      }
    }

    if (window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    closeMobileNav();
  }

  /* Bind header tabs */
  tabLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      activateTab(link.getAttribute('data-tab'), true);
    });
  });

  /* Bind brand link & internal tab triggers (e.g. Curriculum Vitae button) */
  document.querySelectorAll('[data-tab-trigger]').forEach(function (trigger) {
    trigger.addEventListener('click', function (event) {
      event.preventDefault();
      activateTab(trigger.getAttribute('data-tab-trigger'), true);
    });
  });

  /* Support deep links (e.g. #research) and browser history */
  function syncTabFromHash() {
    const hash = window.location.hash.replace(/^#/, '');
    activateTab(hash || 'about', false);
  }

  window.addEventListener('hashchange', syncTabFromHash);
  syncTabFromHash();

  /* 5. Copy Helpers (Language-Aware) */
  function copyText(text, button, labelKey) {
    if (!navigator.clipboard) {
      return;
    }
    navigator.clipboard.writeText(text).then(function () {
      button.textContent = TRANSLATIONS[currentLang].btn_copied;
      setTimeout(function () {
        button.textContent = TRANSLATIONS[currentLang][labelKey];
      }, 1800);
    });
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function () {
      const email = copyEmailBtn.getAttribute('data-copy');
      if (email) {
        copyText(email, copyEmailBtn, 'btn_copy');
      }
    });
  }

  /* 6. BibTeX Citation Drawers & Copy */
  document.querySelectorAll('.cite-link').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetId = btn.getAttribute('data-target');
      const panel = targetId ? document.getElementById(targetId) : null;
      if (!panel) return;
      const isHidden = panel.hasAttribute('hidden');
      if (isHidden) {
        panel.removeAttribute('hidden');
        btn.setAttribute('aria-expanded', 'true');
      } else {
        panel.setAttribute('hidden', '');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  document.querySelectorAll('.copy-bibtex-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetId = btn.getAttribute('data-copy-target');
      const panel = targetId ? document.getElementById(targetId) : null;
      const code = panel ? panel.querySelector('code') : null;
      if (code) {
        copyText(code.textContent.trim(), btn, 'btn_copy_bibtex');
      }
    });
  });

  /* 7. Print / Save CV as PDF */
  const printBtn = document.getElementById('print-cv-btn');
  if (printBtn) {
    printBtn.addEventListener('click', function () {
      window.print();
    });
  }
})();
