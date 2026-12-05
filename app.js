// আপনার Deploy করা Google Apps Script Web App URL এখানে বসান
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbztoUrRCs_JLFuU_8kW0LZh5VO1mhxctThTUR6TklEw__9gnp4c4WDHnRfAM6Tl2jZrUA/exec';

const physicsDatabase = {
    ssc: {
        className: "নবম-দশম শ্রেণি (SSC)",
        papers: {
            physics: {
                bookKey: "physics",
                paperName: "পদার্থবিজ্ঞান",
                fullTitle: "নবম-দশম শ্রেণি — পদার্থবিজ্ঞান",
                chapters: [
                    { num: "অধ্যায় ১", sheetTab: "chapter1", title: "ভৌত রাশি ও পরিমাপ", formula: "L = [M⁰L¹T⁰]", topics: "মৌলিক ও লব্ধ রাশি, মাত্রা সমীকরণ, ভার্নিয়ার স্কেল ও স্ক্রু-গজ" },
                    { num: "অধ্যায় ২", sheetTab: "chapter2", title: "গতি", formula: "v² = u² + 2as", topics: "স্কেলার ও ভেক্টর রাশি, গতির সমীকরণ, পড়ন্ত বস্তুর সূত্র ও লেখচিত্র" },
                    { num: "অধ্যায় ৩", sheetTab: "chapter3", title: "বল", formula: "F = ma", topics: "নিউটনের গতিসূত্র, ভরবেগের সংরক্ষণশীলতা, ঘর্ষণ ও মহাকর্ষ বল" },
                    { num: "অধ্যায় ৪", sheetTab: "chapter4", title: "কাজ, ক্ষমতা ও শক্তি", formula: "Eₖ = ½mv²", topics: "গতিশক্তি, বিভবশক্তি, শক্তির নিত্যতা সূত্র, কর্মদক্ষতা ও ক্ষমতা" },
                    { num: "অধ্যায় ৫", sheetTab: "chapter5", title: "পদার্থের অবস্থা ও চাপ", formula: "P = hρg", topics: "ঘনত্ব, প্যাসকেলের সূত্র, আর্কিমিডিসের নীতি, প্লবতা ও হুকের সূত্র" },
                    { num: "অধ্যায় ৬", sheetTab: "chapter6", title: "বস্তুর উপর তাপের প্রভাব", formula: "Q = msΔθ", topics: "তাপ ও তাপমাত্রা, তাপীয় প্রসারণ, আপেক্ষিক তাপ ও সুপ্ততাপ" },
                    { num: "অধ্যায় ৭", sheetTab: "chapter7", title: "তরঙ্গ ও শব্দ", formula: "v = fλ", topics: "অনুপ্রস্থ ও অনুদৈর্ঘ্য তরঙ্গ, প্রতিধ্বনি, শব্দের বেগ ও কম্পাঙ্ক" },
                    { num: "অধ্যায় ৮", sheetTab: "chapter8", title: "আলোর প্রতিফলন", formula: "1/u + 1/v = 1/f", topics: "সমতল ও গোলীয় দর্পণ, প্রতিবিম্ব গঠন, বিবর্ধন ও ব্যবহার" },
                    { num: "অধ্যায় ৯", sheetTab: "chapter9", title: "আলোর প্রতিসরণ", formula: "n₁ sin θ₁ = n₂ sin θ₂", topics: "স্নেলের সূত্র, পূর্ণ অভ্যন্তরীণ প্রতিফলন, লেন্স ও চোখের ত্রুটি" },
                    { num: "অধ্যায় ১০", sheetTab: "chapter10", title: "স্থির তড়িৎ", formula: "F = C(q₁q₂ / r²)", topics: "আধান, কুলম্বের সূত্র, তড়িৎ ক্ষেত্র, তড়িৎ বিভব ও ধারক" },
                    { num: "অধ্যায় ১১", sheetTab: "chapter11", title: "চল তড়িৎ", formula: "V = IR", topics: "ওহমের সূত্র, রোধের শ্রেণি ও সমান্তরাল সন্নিবেশ, তড়িৎ ক্ষমতা" },
                    { num: "অধ্যায় ১২", sheetTab: "chapter12", title: "তড়িতের চৌম্বক ক্রিয়া", formula: "Eₚ/Eₛ = Nₚ/Nₛ", topics: "তাড়িতচৌম্বক আবেশ, তড়িৎ মোটর, জেনারেটর ও ট্রান্সফর্মার" },
                    { num: "অধ্যায় ১৩", sheetTab: "chapter13", title: "আধুনিক পদার্থবিজ্ঞান ও ইলেকট্রনিক্স", formula: "E = hf", topics: "তেজস্ক্রিয়তা, অর্ধপরিবাহী, p-n জংশন ডায়োড ও ট্রানজিস্টর" },
                    { num: "অধ্যায় ১৪", sheetTab: "chapter14", title: "জীবন বাঁচাতে পদার্থবিজ্ঞান", formula: "X-Ray, MRI, ECG", topics: "চিকিৎসা বিজ্ঞানে এক্স-রে, আল্ট্রাসনোগ্রাফি, সিটি স্ক্যান ও এমআরআই" }
                ]
            }
        }
    },
    hsc: {
        className: "একাদশ-দ্বাদশ শ্রেণি (HSC)",
        papers: {
            paper1: {
                bookKey: "paper1",
                paperName: "পদার্থবিজ্ঞান ১ম পত্র",
                fullTitle: "একাদশ-দ্বাদশ শ্রেণি — পদার্থবিজ্ঞান ১ম পত্র",
                chapters: [
                    { num: "অধ্যায় ১", sheetTab: "chapter1", title: "ভৌত জগৎ ও পরিমাপ", formula: "Δx / x × 100%", topics: "পদার্থবিজ্ঞানের পরিসর, পরিমাপের ত্রুটি, স্ক্রু-গজ ও স্ফেরোমিটার" },
                    { num: "অধ্যায় ২", sheetTab: "chapter2", title: "ভেক্টর", formula: "A⃗ · B⃗, A⃗ × B⃗", topics: "ভেক্টর যোজন-বিয়োজন, ডট ও ক্রস গুণন, গ্রেডিয়েন্ট, ডাইভারজেন্স ও কার্ল" },
                    { num: "অধ্যায় ৩", sheetTab: "chapter3", title: "গতিবিদ্যা", formula: "R = u² sin2α / g", topics: "তাৎক্ষণিক বেগ ও ত্বরণ, প্রাসের গতি, বৃত্তাকার গতি ও কৌণিক বেগ" },
                    { num: "অধ্যায় ৪", sheetTab: "chapter4", title: "নিউটনিয়ান বলবিদ্যা", formula: "τ = Iα , L = Iω", topics: "জড়তার ভ্রামক, কৌণিক ভরবেগ, কেন্দ্রমুখী বল ও রাস্তার ব্যাংকিং" },
                    { num: "অধ্যায় ৫", sheetTab: "chapter5", title: "কাজ, শক্তি ও ক্ষমতা", formula: "W = F⃗ · s⃗", topics: "পরিবর্তনশীল বল দ্বারা কৃতকাজ, স্প্রিং বল, শক্তির নিত্যতা ও ক্ষমতা" },
                    { num: "অধ্যায় ৬", sheetTab: "chapter6", title: "মহাকর্ষ ও অভিকর্ষ", formula: "vₑ = √(2GM / R)", topics: "কেপলারের সূত্র, মহাকর্ষ সূত্র, অভিকর্ষজ ত্বরণ, মুক্তিবেগ ও উপগ্রহ" },
                    { num: "অধ্যায় ৭", sheetTab: "chapter7", title: "পদার্থের গাঠনিক ধর্ম", formula: "Y = FL / Al", topics: "স্থিতিস্থাপকতা, ইয়ং-এর গুণাঙ্ক, পয়সনের অনুপাত, পৃষ্ঠটান ও সান্দ্রতা" },
                    { num: "অধ্যায় ৮", sheetTab: "chapter8", title: "পর্যাবৃত্ত গতি", formula: "T = 2π√(L / g)", topics: "সরল ছন্দিত স্পন্দন, ব্যবকলনীয় সমীকরণ, সরল দোলক ও স্প্রিং" },
                    { num: "অধ্যায় ৯", sheetTab: "chapter9", title: "তরঙ্গ", formula: "y = A sin(ωt - kx)", topics: "অগ্রগামী ও স্থির তরঙ্গ, বিট বা স্বরকম্প, তীব্রতা ও ডপলার ক্রিয়া" },
                    { num: "অধ্যায় ১০", sheetTab: "chapter10", title: "আদর্শ গ্যাস ও গ্যাসের গতিতত্ত্ব", formula: "PV = nRT", topics: "গ্যাসের সূত্রাবলি, গড় বর্গবেগের বর্গমূল, স্বাধীনতার মাত্রা ও শিশিরাঙ্ক" }
                ]
            },
            paper2: {
                bookKey: "paper2",
                paperName: "পদার্থবিজ্ঞান ২য় পত্র",
                fullTitle: "একাদশ-দ্বাদশ শ্রেণি — পদার্থবিজ্ঞান ২য় পত্র",
                chapters: [
                    { num: "অধ্যায় ১", sheetTab: "chapter1", title: "তাপগতিবিদ্যা", formula: "dQ = dU + dW", topics: "তাপগতিবিদ্যার প্রথম ও দ্বিতীয় সূত্র, কার্নো ইঞ্জিন, কর্মদক্ষতা ও এনট্রপি" },
                    { num: "অধ্যায় ২", sheetTab: "chapter2", title: "স্থির তড়িৎ", formula: "C = ε₀A / d", topics: "গাউসের সূত্র, তড়িৎ প্রাবল্য ও বিভব, ধারকত্ব ও সঞ্চিত শক্তি" },
                    { num: "অধ্যায় ৩", sheetTab: "chapter3", title: "চল তড়িৎ", formula: "∑I = 0 , ∑IR = ∑E", topics: "কার্শফের সূত্রাবলি, হুইটস্টোন ব্রিজ, মিটার ব্রিজ ও পটেনশিওমিটার" },
                    { num: "অধ্যায় ৪", sheetTab: "chapter4", title: "তড়িৎ প্রবাহের চৌম্বক ক্রিয়া ও চুম্বকত্ব", formula: "F⃗ = q(v⃗ × B⃗)", topics: "বায়ো-স্যাভার্ট সূত্র, অ্যাম্পিয়ারের সূত্র, হল ক্রিয়া ও ভূ-চৌম্বকত্ব" },
                    { num: "অধ্যায় ৫", sheetTab: "chapter5", title: "তাড়িতচৌম্বকীয় আবেশ ও পরিবর্তী প্রবাহ", formula: "e = -N(dΦ / dt)", topics: "ফ্যারাডের সূত্র, লেঞ্জের সূত্র, স্বকীয় ও পারস্পরিক আবেশ ও AC প্রবাহ" },
                    { num: "অধ্যায় ৬", sheetTab: "chapter6", title: "জ্যামিতিক আলোকবিজ্ঞান", formula: "1/f = (μ-1)(1/r₁ - 1/r₂)", topics: "প্রিজম, লেন্স নির্মাতার সূত্র, অণুবীক্ষণ ও দূরবীক্ষণ যন্ত্র" },
                    { num: "অধ্যায় ৭", sheetTab: "chapter7", title: "ভৌত আলোকবিজ্ঞান", formula: "d sinθ = nλ", topics: "হাইগেনসের নীতি, ইয়ং-এর দ্বি-চিড় ব্যতিচার, অপবর্তন ও সমবর্তন" },
                    { num: "অধ্যায় ৮", sheetTab: "chapter8", title: "আধুনিক পদার্থবিজ্ঞানের সূচনা", formula: "E = mc² , hf = Φ₀ + Kₘₐₓ", topics: "আপেক্ষিকতা তত্ত্ব, কাল দীর্ঘায়ন, ভর বৃদ্ধি, ফটোতড়িৎ ও কম্পটন ক্রিয়া" },
                    { num: "অধ্যায় ৯", sheetTab: "chapter9", title: "পরমাণুর মডেল এবং নিউক্লিয়ার পদার্থবিজ্ঞান", formula: "N = N₀ e⁻ˡᵗ", topics: "বোর পরমাণু মডেল, তেজস্ক্রিয় ক্ষয় সূত্র, অর্ধায়ু, ফিশন ও ফিউশন" },
                    { num: "অধ্যায় ১০", sheetTab: "chapter10", title: "সেমিকন্ডাক্টর ও ইলেকট্রনিক্স", formula: "Iₑ = Iᵦ + I꜀", topics: "ব্যান্ড তত্ত্ব, রেকটিফায়ার, ট্রানজিস্টর অ্যামপ্লিফায়ার ও লজিক গেট" },
                    { num: "অধ্যায় ১১", sheetTab: "chapter11", title: "জ্যোতির্বিজ্ঞান", formula: "v = H₀d", topics: "নক্ষত্রের জীবনচক্র, শ্বেত বামন, নিউট্রন তারা, কৃষ্ণগহ্বর ও মহাবিশ্ব" }
                ]
            }
        }
    }
};

const $ = id => document.getElementById(id);

const homeViewEl = $('home-view');
const chapterViewEl = $('chapter-page-view');
const problemListEl = $('problemList');

const overlay = $('sheetOverlay');
const sheetTitle = $('sheetTitle');
const pageBadge = $('pageBadge');
const backBtn = $('backBtn');
const canvas = $('paperCanvas');
const playBtn = $('play');
const pauseBtn = $('pause');
const resetBtn = $('reset');
const instantBtn = $('instantBtn');
const statusEl = $('status');
const bar = $('bar');

let currentClass = 'ssc';
let currentPaper = 'physics';
let activeBookKey = 'physics';
let activeChapter = null;

let problemsData = [];
let speed = 20;
let running = false;
let paused = false;
let finished = false;
let instantMode = false;
let generation = 0;

let activeItems = [];
let itemIndex = 0;
let charIndex = 0;
let currentPage = 1;
let openTimer = null;

let currentEl = null;
let pauseWaiters = [];

const sleep = ms => instantMode ? Promise.resolve() : new Promise(resolve => setTimeout(resolve, ms));

function nextFrame() {
    return new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}

function splitCharacters(text) {
    if (typeof Intl.Segmenter !== 'undefined') {
        const segmenter = new Intl.Segmenter('bn', { granularity: 'grapheme' });
        return [...segmenter.segment(text)].map(x => x.segment);
    }
    return Array.from(text);
}

function waitIfPaused() {
    if (!paused || instantMode) return Promise.resolve();
    return new Promise(resolve => pauseWaiters.push(resolve));
}

function resumeWaiters() {
    const waiting = [...pauseWaiters];
    pauseWaiters = [];
    waiting.forEach(resolve => resolve());
}

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

/* --- লগইন স্ট্যাটাস চেক ও হেডার আপডেট --- */
function isUserLoggedIn() {
    const studentName = sessionStorage.getItem('studentName');
    return Boolean(studentName && studentName.trim() !== '');
}

function updateAuthHeader() {
    const container = $('authHeaderControls');
    if (!container) return;

    const studentName = sessionStorage.getItem('studentName');
    const studentClass = sessionStorage.getItem('studentClass');

    if (studentName) {
        container.innerHTML = `
            <div class="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold">
                <i class="fa-solid fa-user-check text-emerald-600"></i>
                <span>${escapeHtml(studentName)}${studentClass ? ` (${escapeHtml(studentClass)})` : ''}</span>
            </div>
            <button onclick="logoutStudent()" class="bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-700 text-xs sm:text-sm font-semibold px-3 py-2 rounded-xl border border-slate-200 transition flex items-center gap-1.5" title="লগআউট">
                <i class="fa-solid fa-right-from-bracket"></i>
                <span class="hidden sm:inline">লগআউট</span>
            </button>
        `;
    } else {
        container.innerHTML = `
            <a href="register.html" class="border border-primary-200 text-primary-700 hover:bg-primary-50 text-sm font-semibold px-3.5 py-2 rounded-xl transition flex items-center gap-1.5">
                <i class="fa-solid fa-right-to-bracket"></i>
                <span>লগইন</span>
            </a>
            <a href="#class-selector" onclick="navigateToSection('class-selector')" class="bg-primary-600 hover:bg-primary-700 text-white text-sm sm:text-base font-semibold px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl shadow-sm transition flex items-center gap-2">
                <i class="fa-solid fa-book-open"></i>
                <span class="hidden sm:inline">পড়া শুরু করো</span>
                <span class="sm:hidden">অধ্যায়</span>
            </a>
        `;
    }
}

function logoutStudent() {
    sessionStorage.removeItem('studentName');
    sessionStorage.removeItem('studentClass');
    sessionStorage.removeItem('studentPhone');
    updateAuthHeader();
    backToHome();
}

function navigateToSection(sectionId) {
    if (overlay.classList.contains('active')) {
        closeSolutionSheet();
    }
    chapterViewEl.classList.add('hidden');
    homeViewEl.classList.remove('hidden');

    setTimeout(() => {
        const el = $(sectionId);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }, 30);
}

function selectClassFromHero(classKey) {
    selectMainClass(classKey);
    navigateToSection('class-selector');
}

function selectMainClass(classKey) {
    currentClass = classKey;
    currentPaper = classKey === 'ssc' ? 'physics' : 'paper1';
    $('chapter-search').value = '';

    const sscBtn = $('btn-class-ssc');
    const hscBtn = $('btn-class-hsc');
    const sscIcon = $('icon-class-ssc');
    const hscIcon = $('icon-class-hsc');
    const sscCheck = $('check-class-ssc');
    const hscCheck = $('check-class-hsc');

    if (classKey === 'ssc') {
        sscBtn.className = "group text-left p-6 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between bg-white border-primary-600 shadow-md ring-4 ring-primary-50";
        sscIcon.className = "w-14 h-14 rounded-2xl bg-primary-600 text-white flex items-center justify-center text-2xl font-serif font-bold shadow-sm transition";
        sscCheck.className = "w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center";

        hscBtn.className = "group text-left p-6 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between bg-white border-slate-200 hover:border-primary-300 shadow-sm";
        hscIcon.className = "w-14 h-14 rounded-2xl bg-slate-100 text-slate-700 group-hover:bg-primary-100 group-hover:text-primary-700 flex items-center justify-center text-2xl font-serif font-bold transition";
        hscCheck.className = "w-8 h-8 rounded-full border-2 border-slate-200 text-transparent flex items-center justify-center";
    } else {
        hscBtn.className = "group text-left p-6 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between bg-white border-primary-600 shadow-md ring-4 ring-primary-50";
        hscIcon.className = "w-14 h-14 rounded-2xl bg-primary-600 text-white flex items-center justify-center text-2xl font-serif font-bold shadow-sm transition";
        hscCheck.className = "w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center";

        sscBtn.className = "group text-left p-6 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between bg-white border-slate-200 hover:border-primary-300 shadow-sm";
        sscIcon.className = "w-14 h-14 rounded-2xl bg-slate-100 text-slate-700 group-hover:bg-primary-100 group-hover:text-primary-700 flex items-center justify-center text-2xl font-serif font-bold transition";
        sscCheck.className = "w-8 h-8 rounded-full border-2 border-slate-200 text-transparent flex items-center justify-center";
    }

    renderPaperTabs();
    renderChapters();
}

function renderPaperTabs() {
    const tabsContainer = $('paper-tabs');
    const papers = physicsDatabase[currentClass].papers;
    tabsContainer.innerHTML = '';

    Object.keys(papers).forEach(paperKey => {
        const isActive = paperKey === currentPaper;
        const btn = document.createElement('button');
        btn.onclick = () => {
            currentPaper = paperKey;
            $('chapter-search').value = '';
            renderPaperTabs();
            renderChapters();
        };

        btn.className = isActive
            ? "px-5 py-2.5 rounded-xl font-bold text-sm sm:text-base bg-primary-600 text-white shadow-sm transition flex items-center gap-2"
            : "px-5 py-2.5 rounded-xl font-semibold text-sm sm:text-base bg-slate-100 text-slate-700 hover:bg-slate-200 transition flex items-center gap-2";

        btn.innerHTML = `
            <i class="fa-solid ${isActive ? 'fa-book-open' : 'fa-book'}"></i>
            <span>${papers[paperKey].paperName}</span>
        `;
        tabsContainer.appendChild(btn);
    });
}

function renderChapters() {
    const grid = $('chapters-grid');
    const emptyState = $('empty-state');
    const searchQuery = $('chapter-search').value.trim().toLowerCase();
    const loggedIn = isUserLoggedIn();

    const subjectData = physicsDatabase[currentClass].papers[currentPaper];
    $('current-subject-title').innerHTML = `
        <span class="w-2.5 h-7 bg-emerald-500 rounded-full inline-block"></span>
        <span>${subjectData.fullTitle}</span>
    `;

    const filteredChapters = subjectData.chapters.filter(ch =>
        ch.title.toLowerCase().includes(searchQuery) ||
        ch.num.toLowerCase().includes(searchQuery) ||
        ch.sheetTab.toLowerCase().includes(searchQuery) ||
        ch.topics.toLowerCase().includes(searchQuery)
    );

    const bengaliDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    const countBn = String(filteredChapters.length).replace(/\d/g, d => bengaliDigits[d]);
    $('chapter-count-badge').textContent = `মোট ${countBn}টি অধ্যায়`;

    grid.innerHTML = '';

    if (filteredChapters.length === 0) {
        grid.classList.add('hidden');
        emptyState.classList.remove('hidden');
        return;
    }

    grid.classList.remove('hidden');
    emptyState.classList.add('hidden');

    filteredChapters.forEach((chapter, index) => {
        const card = document.createElement('div');
        card.style.animationDelay = `${index * 40}ms`;
        card.className = "bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm card-hover flex flex-col justify-between cursor-pointer group fade-in";
        card.onclick = () => openChapterPage(chapter);

        card.innerHTML = `
            <div>
                <div class="flex items-center justify-between gap-2 mb-4">
                    <span class="px-3 py-1 rounded-lg bg-primary-50 text-primary-700 font-bold text-xs sm:text-sm border border-primary-100">
                        ${chapter.num}
                    </span>
                    <span class="font-serif text-xs sm:text-sm font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100">
                        ${chapter.formula}
                    </span>
                </div>

                <h4 class="font-serif text-xl font-bold text-slate-900 group-hover:text-primary-600 transition mb-2">
                    ${chapter.title}
                </h4>

                <p class="text-slate-500 text-sm leading-relaxed mb-5">
                    ${chapter.topics}
                </p>
            </div>

            <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span class="text-xs font-medium ${loggedIn ? 'text-emerald-600' : 'text-amber-600'} flex items-center gap-1">
                    <i class="fa-solid ${loggedIn ? 'fa-unlock' : 'fa-lock'}"></i>
                </span>
                <span class="inline-flex items-center gap-1.5 text-sm font-bold text-primary-600 group-hover:text-emerald-600 transition">
                    <span>অধ্যায় খুলুন</span>
                    <i class="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                </span>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterChapters() {
    renderChapters();
}

function clearSearch() {
    $('chapter-search').value = '';
    renderChapters();
}

/* অধ্যায়ে ক্লিক করলে প্রথমে sessionStorage থেকে লগইন চেক করা */
function openChapterPage(chapter) {
    if (!isUserLoggedIn()) {
        sessionStorage.setItem('pendingChapter', JSON.stringify({
            classKey: currentClass,
            paperKey: currentPaper,
            sheetTab: chapter.sheetTab
        }));
        window.location.href = 'register.html';
        return;
    }

    const classInfo = physicsDatabase[currentClass];
    const paperInfo = classInfo.papers[currentPaper];
    activeBookKey = paperInfo.bookKey;
    activeChapter = chapter;

    $('cp-class-name').textContent = classInfo.className;
    $('cp-paper-name').textContent = paperInfo.paperName;
    $('cp-chapter-badge').textContent = chapter.num;
    $('cp-tab-name').textContent = chapter.sheetTab;
    $('cp-title').textContent = `${chapter.num}: ${chapter.title}`;
    $('cp-desc').textContent = `আলোচ্য বিষয়: ${chapter.topics}`;
    $('cp-formula').textContent = chapter.formula;

    homeViewEl.classList.add('hidden');
    chapterViewEl.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    loadChapterProblems(activeBookKey, chapter, false);
}

function refreshCurrentChapter() {
    if (activeChapter && activeBookKey) {
        loadChapterProblems(activeBookKey, activeChapter, true);
    }
}

function backToHome() {
    if (overlay.classList.contains('active')) {
        closeSolutionSheet();
    }
    chapterViewEl.classList.add('hidden');
    homeViewEl.classList.remove('hidden');
    renderChapters();
    const selectorEl = $('class-selector');
    if (selectorEl) {
        selectorEl.scrollIntoView({ behavior: 'smooth' });
    }
}

async function loadChapterProblems(bookKey, chapter, forceRefresh = false) {
    const cacheKey = `physics_sheet_${bookKey}_${chapter.sheetTab}_v1`;
    problemListEl.innerHTML = `<div class="state-box">গুগল শিট (${escapeHtml(chapter.sheetTab)}) থেকে "${escapeHtml(chapter.num)}: ${escapeHtml(chapter.title)}"-এর প্রশ্ন ও সমাধান লোড হচ্ছে...</div>`;

    if (!forceRefresh) {
        const cached = sessionStorage.getItem(cacheKey);
        if (cached) {
            try {
                const parsed = JSON.parse(cached);
                if (Array.isArray(parsed) && parsed.length) {
                    problemsData = parsed;
                    renderProblemCards(problemsData);
                    return;
                }
            } catch (_) {}
        }
    }

    try {
        const url = `${APPS_SCRIPT_URL}?book=${encodeURIComponent(bookKey)}&tab=${encodeURIComponent(chapter.sheetTab)}`;
        const res = await fetch(url, { cache: 'no-store' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const json = await res.json();
        if (json.status !== 'success' || !Array.isArray(json.problems)) {
            throw new Error(json.message || 'অবৈধ ডেটা ফরম্যাট');
        }

        problemsData = json.problems;
        if (problemsData.length) {
            sessionStorage.setItem(cacheKey, JSON.stringify(problemsData));
        }
        renderProblemCards(problemsData);
    } catch (err) {
        problemListEl.innerHTML = `
            <div class="state-box error">
                <strong>ডেটা লোড করা যায়নি:</strong> ${escapeHtml(err.message)}<br>
                <button class="retry-btn" id="retryLoadBtn">↻ আবার চেষ্টা করুন</button>
            </div>`;
        $('retryLoadBtn')?.addEventListener('click', () => loadChapterProblems(bookKey, chapter, true));
    }
}

function renderProblemCards(list) {
    if (!list.length) {
        problemListEl.innerHTML = `<div class="state-box">এই অধ্যায়ের (${escapeHtml(activeChapter?.sheetTab || '')}) শিটে এখনো কোনো প্রশ্ন যুক্ত করা হয়নি।</div>`;
        return;
    }

    problemListEl.innerHTML = '';
    list.forEach((prob, idx) => {
        const article = document.createElement('article');
        article.className = 'problem-card';
        article.innerHTML = `
            <span class="problem-badge">${escapeHtml(prob.badge || `সমস্যা ${idx + 1}`)}</span>
            <p class="problem-text">${escapeHtml(prob.question || prob.boardTitle || '')}</p>
            <button class="solve-btn" data-problem="${idx}">▶ সমাধান দেখুন</button>
        `;
        problemListEl.appendChild(article);
    });

    document.querySelectorAll('.solve-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.problem);
            openSolutionSheet(idx);
        });
    });
}

async function renderMediaContent(picContainer, item) {
    if (item.svg && String(item.svg).trim().startsWith('<svg')) {
        picContainer.innerHTML = item.svg;
    } else if (item.imageUrl) {
        const img = document.createElement('img');
        img.src = item.imageUrl;
        img.alt = item.caption || 'চিত্র';
        img.loading = 'eager';
        picContainer.appendChild(img);

        await new Promise(resolve => {
            if (img.complete) return resolve();
            img.onload = resolve;
            img.onerror = resolve;
            setTimeout(resolve, 2500);
        });
    }

    if (item.caption) {
        const cap = document.createElement('div');
        cap.className = 'caption';
        cap.textContent = item.caption;
        picContainer.appendChild(cap);
    }
}

function updatePageBadge() {
    pageBadge.textContent = `পৃষ্ঠা ${currentPage}`;
}

function createPositionedNode(item) {
    const wrapper = document.createElement('div');
    wrapper.className = 'sheet-node';
    if (item.box) wrapper.classList.add('has-box');
    if (item.underline) wrapper.classList.add('has-underline');
    if (item.type === 'hint') wrapper.style.zIndex = '20';

    wrapper.style.left = `${item.x ?? 4}%`;
    wrapper.style.top = `${item.y ?? 5}%`;
    wrapper.style.width = `${item.w ?? 30}%`;
    wrapper.style.textAlign = item.align || 'left';

    canvas.appendChild(wrapper);
    return wrapper;
}

async function renderMath(el) {
    let retries = 0;
    while (typeof renderMathInElement !== 'function' && retries < 30) {
        await sleep(100);
        retries++;
    }
    if (typeof renderMathInElement !== 'function') return false;

    renderMathInElement(el, {
        delimiters: [
            { left: '\\[', right: '\\]', display: true },
            { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false
    });
    return true;
}

async function typeText(el, text, id) {
    if (instantMode) {
        el.textContent = text;
        return id === generation;
    }

    const characters = splitCharacters(text);
    el.classList.add('typing');

    while (charIndex < characters.length) {
        if (id !== generation) return false;
        await waitIfPaused();
        if (id !== generation) return false;

        el.appendChild(document.createTextNode(characters[charIndex]));
        charIndex++;

        await nextFrame();
        if (id !== generation) return false;
        await sleep(speed);
    }

    el.classList.remove('typing');
    return id === generation;
}

async function wipeToPage(nextPage, id) {
    if (id !== generation) return;
    statusEl.textContent = `নতুন পাতা শুরু হচ্ছে (পৃষ্ঠা ${nextPage})...`;

    if (!instantMode) {
        canvas.classList.add('wiping');
        await sleep(380);
        if (id !== generation) return;
    }

    canvas.innerHTML = '';
    currentPage = nextPage;
    updatePageBadge();

    canvas.classList.remove('wiping');
    await nextFrame();
    if (!instantMode) await sleep(180);
}

function updateProgress() {
    const total = activeItems.length;
    if (!total) return;
    bar.style.width = Math.min(100, (itemIndex / total) * 100) + '%';
}

async function process() {
    const id = generation;

    while (itemIndex < activeItems.length) {
        if (id !== generation) return;
        await waitIfPaused();
        if (id !== generation) return;

        const item = activeItems[itemIndex];
        const targetPage = item.page || 1;

        if (targetPage > currentPage) {
            await sleep(700);
            if (id !== generation) return;
            await wipeToPage(targetPage, id);
            if (id !== generation) return;
        }

        if (!currentEl) {
            if (instantMode && item.type === 'hint') {
                itemIndex++;
                updateProgress();
                continue;
            }

            const wrapper = createPositionedNode(item);
            charIndex = 0;

            const alignLabel = item.align === 'center' ? 'মাঝে' : item.align === 'right' ? 'ডানে' : 'বামে';
            statusEl.textContent = item.type === 'hint'
                ? `শিক্ষকের ব্যাখ্যা ...`
                : `পৃষ্ঠা ${currentPage} · খাতার ${alignLabel} অংশে লেখা হচ্ছে...`;

            if (item.type === 'image') {
                const pic = document.createElement('div');
                pic.className = 'node-picture';
                wrapper.appendChild(pic);

                await renderMediaContent(pic, item);
                if (id !== generation) return;

                await nextFrame();
                if (id !== generation) return;
                pic.classList.add('show');
                await sleep(350);
            } else if (item.type === 'math') {
                const mathEl = document.createElement('div');
                mathEl.className = 'node-math';
                mathEl.textContent = `\\[${item.text}\\]`;
                wrapper.appendChild(mathEl);

                await renderMath(mathEl);
                await nextFrame();
                if (id !== generation) return;
                await sleep(420);
            } else {
                const textEl = document.createElement('div');
                textEl.className =
                    item.type === 'title' ? 'node-title' :
                    item.type === 'data' ? 'node-data' :
                    item.type === 'result' ? 'node-result' :
                    item.type === 'note' ? 'node-note' :
                    item.type === 'hint' ? 'node-hint' : 'node-text';

                wrapper.appendChild(textEl);
                currentEl = textEl;

                const done = await typeText(currentEl, item.text, id);
                if (!done) return;

                if (item.type === 'hint') {
                    const holdTime = item.hold ?? 2500;
                    let elapsed = 0;
                    const stepMs = 100;

                    while (elapsed < holdTime) {
                        if (id !== generation) return;
                        if (instantMode) break;
                        await waitIfPaused();
                        if (id !== generation) return;
                        await sleep(stepMs);
                        elapsed += stepMs;
                    }

                    if (id !== generation) return;

                    if (!instantMode) {
                        textEl.classList.add('fade-out');
                        await sleep(460);
                        if (id !== generation) return;
                    }
                    wrapper.remove();
                } else {
                    await sleep(220);
                }
            }
        }

        currentEl = null;
        itemIndex++;
        updateProgress();
    }

    if (id === generation) {
        running = false;
        paused = false;
        finished = true;
        instantMode = false;
        statusEl.textContent = 'সমাধান ✓';
        playBtn.disabled = false;
        playBtn.textContent = '↻ আবার শুরু';
        bar.style.width = '100%';
    }
}

function start() {
    if (running) return;
    if (paused) { resume(); return; }
    if (finished) resetSheetState();

    running = true;
    generation++;
    playBtn.disabled = true;
    playBtn.textContent = '▶ চলছে';
    statusEl.textContent = 'খাতায় লেখা শুরু হচ্ছে...';
    process();
}

function pause() {
    if (!running) return;
    paused = true;
    running = false;
    playBtn.disabled = false;
    playBtn.textContent = '▶ Resume';
    statusEl.textContent = 'বিরতিতে আছে';
}

function resume() {
    if (!paused) return;
    paused = false;
    running = true;
    playBtn.disabled = true;
    playBtn.textContent = '▶ চলছে';
    statusEl.textContent = 'আবার লেখা চলছে...';
    resumeWaiters();
}

function resetSheetState() {
    generation++;
    if (openTimer) { clearTimeout(openTimer); openTimer = null; }

    running = false;
    paused = false;
    finished = false;
    instantMode = false;
    resumeWaiters();

    itemIndex = 0;
    charIndex = 0;
    currentPage = 1;
    currentEl = null;

    canvas.classList.remove('wiping');
    canvas.innerHTML = '';
    updatePageBadge();

    bar.style.width = '0%';
    statusEl.textContent = 'প্রস্তুত';
    playBtn.disabled = false;
    playBtn.textContent = '▶ শুরু';
}

function showAllInstantly() {
    if (finished) return;
    instantMode = true;
    if (paused) {
        paused = false;
        resumeWaiters();
    }
    if (!running) {
        running = true;
        generation++;
        playBtn.disabled = true;
        process();
    }
}

function openSolutionSheet(problemIndex) {
    const problem = problemsData[problemIndex];
    if (!problem) return;

    resetSheetState();
    activeItems = problem.items || [];
    sheetTitle.textContent = problem.boardTitle || 'সমাধান খাতা';

    document.body.style.overflow = 'hidden';
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');

    openTimer = setTimeout(() => {
        openTimer = null;
        if (overlay.classList.contains('active')) start();
    }, 280);
}

function closeSolutionSheet() {
    generation++;
    if (openTimer) { clearTimeout(openTimer); openTimer = null; }

    running = false;
    paused = false;
    instantMode = false;
    resumeWaiters();

    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

backBtn.addEventListener('click', closeSolutionSheet);
playBtn.addEventListener('click', start);
pauseBtn.addEventListener('click', pause);
instantBtn.addEventListener('click', showAllInstantly);
resetBtn.addEventListener('click', () => {
    resetSheetState();
    start();
});

$('speed').addEventListener('change', e => {
    speed = Number(e.target.value);
});

window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
        closeSolutionSheet();
    }
});

window.addEventListener('DOMContentLoaded', () => {
    updateAuthHeader();
    renderPaperTabs();
    renderChapters();

    const pendingRaw = sessionStorage.getItem('pendingChapter');
    if (pendingRaw && isUserLoggedIn()) {
        sessionStorage.removeItem('pendingChapter');
        try {
            const pending = JSON.parse(pendingRaw);
            if (pending.classKey && physicsDatabase[pending.classKey]) {
                selectMainClass(pending.classKey);
                if (pending.paperKey && physicsDatabase[pending.classKey].papers[pending.paperKey]) {
                    currentPaper = pending.paperKey;
                    renderPaperTabs();
                    renderChapters();
                }
                const targetChapter = physicsDatabase[pending.classKey]
                    ?.papers[currentPaper]
                    ?.chapters.find(c => c.sheetTab === pending.sheetTab);
                if (targetChapter) {
                    openChapterPage(targetChapter);
                }
            }
        } catch (_) {}
    }
});