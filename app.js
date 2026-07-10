
/* Android/iOS stable viewport helper: keeps mobile layout consistent when browser bars appear/disappear */
(function () {
    function setStableViewportUnits() {
        var height = (window.visualViewport && window.visualViewport.height) ? window.visualViewport.height : window.innerHeight;
        var width = (window.visualViewport && window.visualViewport.width) ? window.visualViewport.width : window.innerWidth;
        document.documentElement.style.setProperty('--app-vh', (height * 0.01) + 'px');
        document.documentElement.style.setProperty('--app-vw', (width * 0.01) + 'px');
        document.documentElement.classList.toggle('android-device', /Android/i.test(navigator.userAgent || ''));
        document.documentElement.classList.toggle('ios-device', /iPhone|iPad|iPod/i.test(navigator.userAgent || ''));
    }
    setStableViewportUnits();
    window.addEventListener('resize', setStableViewportUnits, { passive: true });
    window.addEventListener('orientationchange', function () { setTimeout(setStableViewportUnits, 120); }, { passive: true });
    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', setStableViewportUnits, { passive: true });
        window.visualViewport.addEventListener('scroll', setStableViewportUnits, { passive: true });
    }
})();

/**
 * Escape Programmer - Core Game Logic
 * Implements room SVG rendering with 50 randomized hiding spots, Daily Challenge tracking,
 * multiple-choice answer evaluation, hint support, state persistence, rewards, special rooms, and level handling.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Game State
    const TOTAL_STAGES = 6;
    const ROOMS_PER_STAGE = 3;

    let gameState = {
        currentLevel: 'beginner', // beginner, intermediate, advanced
        currentStage: 1,          // 1 to 6
        currentRoom: 1,           // 1 to 3
        stageProgress: 0,         // 0 to 100%
        profileXP: 0,             // 0 to 100%
        profileRank: 'متدرب C++', // Developer rank name
        usedQuestionIds: [],      // Tracks served question IDs to avoid repetition
        usedQuestionSignatures: [],// Tracks served question content so the same code/question is not repeated
        missionPlan: {},          // Special room modes: normal/debug/timed
        rewardPlan: {},           // Random room rewards
        collectedRewards: {},     // Claimed rewards by global room index
        eliminators: 0,           // Reward inventory: remove two wrong answers
        timeFreezes: 0            // Reward inventory: freeze/add time in timed rooms
    };

    // DOM Screen Elements
    const screenIntro = document.getElementById('screen-intro');
    const screenLevels = document.getElementById('screen-levels');
    const screenGame = document.getElementById('screen-game');

    // DOM Buttons
    const btnGoToLevels = document.getElementById('btn-go-to-levels');
    const btnBackToIntro = document.getElementById('btn-back-to-intro');
    const btnAbandonGame = document.getElementById('btn-abandon-game');
    const btnTriggerExit = document.getElementById('btn-trigger-exit');
    const btnCancelExit = document.getElementById('btn-cancel-exit');
    const btnOpenMenu = document.getElementById('btn-open-menu');
    const btnCloseMenu = document.getElementById('btn-close-menu');
    const sideMenu = document.getElementById('side-menu');
    const drawerOverlay = document.getElementById('drawer-overlay');
    const menuHomeView = document.getElementById('menu-home-view');
    const menuDetailView = document.getElementById('menu-detail-view');
    const btnMenuBack = document.getElementById('btn-menu-back');
    const menuPageButtons = document.querySelectorAll('[data-menu-page]');
    const menuDetailPages = document.querySelectorAll('[data-menu-detail]');

    // DOM Profile / Game Info
    const devRankDisplay = document.getElementById('dev-rank');
    const devProgressBar = document.getElementById('dev-progress-bar');
    const devXpValueDisplay = document.getElementById('dev-xp-value');
    const infoCurrentLevel = document.getElementById('info-current-level');
    const infoCurrentStage = document.getElementById('info-current-stage');
    const infoCurrentRoom = document.getElementById('info-current-room');
    const infoPercentage = document.getElementById('info-percentage');
    const radialProgressBar = document.getElementById('radial-progress-bar');

    // DOM Modals
    const modalQuestion = document.getElementById('modal-question');
    const modalExitLock = document.getElementById('modal-exit-lock');
    const modalMissionComplete = document.getElementById('modal-mission-complete');
    const btnCompleteMissionControl = document.getElementById('btn-complete-mission-control');
    const btnCompleteRestart = document.getElementById('btn-complete-restart');

    // Main Question Elements
    const codeSnippetDisplay = document.getElementById('code-snippet-display');
    const questionTextDisplay = document.getElementById('question-text-display');
    const questionInput = document.getElementById('question-input');
    const questionInputArea = document.getElementById('question-input-area');
    const questionOptionsContainer = document.getElementById('question-options-container');
    const btnSubmitQuestion = document.getElementById('btn-submit-question');
    const questionFeedback = document.getElementById('question-feedback');
    const btnQuestionHint = document.getElementById('btn-question-hint');
    const questionHintText = document.getElementById('question-hint-text');

    // Room Hint Elements
    const btnHint = document.getElementById('btn-hint');
    const hintMessage = document.getElementById('hint-message');

    // Exit Modal Elements
    const exitCodeDisplay = document.getElementById('exit-code-display');
    const exitQuestionDisplay = document.getElementById('exit-question-display');
    const exitOptionsContainer = document.getElementById('exit-options-container');
    const exitInputArea = document.getElementById('exit-input-area');
    const exitInput = document.getElementById('exit-input');
    const btnSubmitExit = document.getElementById('btn-submit-exit');
    const exitFeedback = document.getElementById('exit-feedback');

    // Daily Challenge DOM Elements
    const dailyChallengePanel = document.getElementById('daily-challenge-panel');
    const dailyChallengeToggle = document.getElementById('daily-challenge-toggle');
    const btnCloseDaily = document.getElementById('btn-close-daily');
    const dailyBadgeStatus = document.getElementById('daily-badge-status');
    const dailyChallengeCode = document.getElementById('daily-challenge-code');
    const dailyChallengeQuestion = document.getElementById('daily-challenge-question');
    const dailyOptionsContainer = document.getElementById('daily-options-container');
    const dailyChallengeInput = document.getElementById('daily-challenge-input');
    const dailyChallengeInputArea = document.getElementById('daily-challenge-input-area');
    const btnSubmitDaily = document.getElementById('btn-submit-daily');
    const dailyChallengeFeedback = document.getElementById('daily-challenge-feedback');

    // Power-up / special challenge DOM Elements
    const eliminatorsCount = document.getElementById('eliminators-count');
    const timeFreezesCount = document.getElementById('time-freezes-count');
    const btnEliminateTwo = document.getElementById('btn-eliminate-two');
    const btnTimeFreeze = document.getElementById('btn-time-freeze');
    const eliminateCountBadge = document.getElementById('eliminate-count-badge');
    const timeFreezeCountBadge = document.getElementById('time-freeze-count-badge');
    const questionIntroText = document.getElementById('question-intro-text');
    const challengeModeBar = document.getElementById('challenge-mode-bar');
    const challengeModeLabel = document.getElementById('challenge-mode-label');
    const questionTimerPill = document.getElementById('question-timer-pill');
    const questionTimerValue = document.getElementById('question-timer-value');

    // Current active items
    let activeQuestion = null;
    let activeExitQuestion = null;
    let activeDailyQuestion = null;
    let completionMode = 'final'; // 'stage' or 'final'
    let lastClearedStage = 0;
    let currentActiveSpot = null;
    let currentTargetTextNode = null;
    let hintCount = 0;
    let activeQuestionMode = 'normal';
    let questionTimerInterval = null;
    let activeTimerSeconds = 0;
    let rewardMessageTimeout = null;

    function normalizeAnswer(value) {
        return String(value ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
    }


    function shuffleArrayLocal(array) {
        const copy = [...array];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function getGlobalRoomIndex(stage = gameState.currentStage, room = gameState.currentRoom) {
        return ((stage - 1) * ROOMS_PER_STAGE) + room;
    }

    function getRoomKey(stage = gameState.currentStage, room = gameState.currentRoom) {
        return String(getGlobalRoomIndex(stage, room));
    }

    function generateMissionPlan() {
        const plan = {};
        const totalRooms = TOTAL_STAGES * ROOMS_PER_STAGE;
        const candidateRooms = Array.from({ length: totalRooms - 3 }, (_, idx) => idx + 4);
        const specialCount = Math.min(4, candidateRooms.length);
        let attempts = 0;

        while (attempts < 400) {
            attempts++;
            const picked = shuffleArrayLocal(candidateRooms).slice(0, specialCount).sort((a, b) => a - b);
            const candidatePlan = {};
            picked.forEach((roomIndex, idx) => {
                candidatePlan[String(roomIndex)] = idx % 2 === 0 ? 'debug' : 'timed';
            });

            let valid = true;
            for (let i = 1; i <= totalRooms - 2; i++) {
                const a = candidatePlan[String(i)];
                const b = candidatePlan[String(i + 1)];
                const c = candidatePlan[String(i + 2)];
                if (a && b && c) { valid = false; break; }
            }
            if (valid) return candidatePlan;
        }

        // Safe deterministic fallback: no special modes in the first stage and no 3 in a row.
        return { '5': 'debug', '8': 'timed', '12': 'debug', '16': 'timed' };
    }

    function generateRewardPlan() {
        const plan = {};
        const rewardTypes = ['developer_xp', 'eliminate_two', 'time_freeze'];
        const rewardSpotCount = 5; // rare enough to feel valuable, not every room
        const totalRooms = TOTAL_STAGES * ROOMS_PER_STAGE;
        const candidates = Array.from({ length: totalRooms - 3 }, (_, idx) => idx + 4);
        const shuffled = shuffleArrayLocal(candidates);
        const picked = [];

        for (const roomIndex of shuffled) {
            const tooClose = picked.some(existing => Math.abs(existing - roomIndex) <= 1);
            if (!tooClose) picked.push(roomIndex);
            if (picked.length >= rewardSpotCount) break;
        }

        const finalRooms = picked.length >= rewardSpotCount ? picked : [4, 7, 10, 14, 17];
        finalRooms.slice(0, rewardSpotCount).forEach((roomIndex, idx) => {
            plan[String(roomIndex)] = {
                type: rewardTypes[(roomIndex + idx) % rewardTypes.length],
                spotIndex: (roomIndex * 7 + idx * 11) % 18,
                delay: 1200 + ((roomIndex * 431 + idx * 907) % 3400)
            };
        });
        return plan;
    }

    function ensureRunPlans(force = false) {
        if (force || !gameState.missionPlan || Object.keys(gameState.missionPlan).length === 0) {
            gameState.missionPlan = generateMissionPlan();
        }
        if (force || !gameState.rewardPlan || Object.keys(gameState.rewardPlan).length === 0) {
            gameState.rewardPlan = generateRewardPlan();
        }
        if (!gameState.collectedRewards) gameState.collectedRewards = {};
        if (typeof gameState.eliminators !== 'number') gameState.eliminators = 0;
        if (typeof gameState.timeFreezes !== 'number') gameState.timeFreezes = 0;
    }

    function getCurrentRoomMode() {
        ensureRunPlans(false);
        return gameState.missionPlan?.[getRoomKey()] || 'normal';
    }

    function updatePowerupUI() {
        const eliminators = Number(gameState.eliminators || 0);
        const timeFreezes = Number(gameState.timeFreezes || 0);
        if (eliminatorsCount) eliminatorsCount.textContent = eliminators;
        if (timeFreezesCount) timeFreezesCount.textContent = timeFreezes;
        if (eliminateCountBadge) eliminateCountBadge.textContent = eliminators;
        if (timeFreezeCountBadge) timeFreezeCountBadge.textContent = timeFreezes;
        if (btnEliminateTwo) {
            btnEliminateTwo.disabled = eliminators <= 0;
            btnEliminateTwo.classList.toggle('disabled', eliminators <= 0);
        }
        if (btnTimeFreeze) {
            const canFreeze = timeFreezes > 0 && activeQuestionMode === 'timed' && activeTimerSeconds > 0;
            btnTimeFreeze.disabled = !canFreeze;
            btnTimeFreeze.classList.toggle('disabled', !canFreeze);
            btnTimeFreeze.title = canFreeze ? 'Freeze the timed room for +15 seconds' : 'Available only inside timed rooms';
        }
    }

    function showRoomMessage(message, kind = 'info') {
        if (!hintMessage) return;
        hintMessage.textContent = message;
        hintMessage.classList.remove('reward-msg', 'warning-msg', 'success-msg');
        hintMessage.classList.add(kind === 'success' ? 'success-msg' : kind === 'warning' ? 'warning-msg' : 'reward-msg');
        clearTimeout(rewardMessageTimeout);
        rewardMessageTimeout = setTimeout(() => {
            hintMessage.classList.remove('reward-msg', 'warning-msg', 'success-msg');
        }, 3800);
    }

    function disableOptionButtons(container, disabled = true) {
        if (!container) return;
        container.querySelectorAll('.option-btn').forEach(btn => {
            btn.disabled = disabled;
            btn.classList.toggle('disabled', disabled);
        });
    }

    function renderOptionButtons(container, options, correctAnswer, onSelect, isLocked = false) {
        if (!container) return;
        container.innerHTML = '';

        const uniqueOptions = [...new Set(options || [])];
        uniqueOptions.forEach(option => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'option-btn';
            button.textContent = option;
            button.disabled = isLocked;
            if (isLocked) button.classList.add('disabled');
            button.addEventListener('click', () => onSelect(option, button));
            container.appendChild(button);
        });
    }

    function getQuestionHint(q) {
        const question = String(q?.question || '').toLowerCase();
        const code = String(q?.code || '').toLowerCase();
        const combined = `${question} ${code}`;

        if (combined.includes('arr[') || combined.includes('مصفوف') || combined.includes('index')) {
            return 'تلميح: انتبه أن الفهارس في C++ تبدأ من 0، يعني آخر فهرس صحيح للمصفوفة حجـم 7 هو 6.';
        }
        if (combined.includes('a++') || combined.includes('++a') || combined.includes('prefix') || combined.includes('postfix')) {
            return 'تلميح: a++ يستخدم القيمة القديمة أولاً ثم يزيدها، أما ++a يزيد القيمة أولاً ثم يستخدمها.';
        }
        if (combined.includes('for (') || combined.includes('while') || combined.includes('loop') || combined.includes('تكرار')) {
            return 'تلميح: اكتب قيم المتغير في كل دورة على ورقة، ولا تنسَ شرط التوقف وآخر قيمة قبل الخروج من الحلقة.';
        }
        if (combined.includes('%') || combined.includes('/') || combined.includes('integer operations') || combined.includes('الحسابية الصحيحة')) {
            return 'تلميح: في القسمة الصحيحة int يتم حذف الجزء العشري، أما % يعطي باقي القسمة فقط.';
        }
        if (combined.includes('scope') || combined.includes('النطاق')) {
            return 'تلميح: المتغير داخل الأقواس { } له نطاق مؤقت، وبعد الخروج نرجع لقيمة المتغير الخارجي.';
        }
        if (combined.includes('pass by value') || combined.includes('بالنسخ')) {
            return 'تلميح: التمرير بالنسخ يرسل نسخة من المتغير، لذلك التعديل داخل الدالة لا يغير الأصل.';
        }
        if (combined.includes('reference') || combined.includes('&ref') || combined.includes('مرجع')) {
            return 'تلميح: المرجع Reference يكون اسمًا ثانيًا لنفس المتغير، فأي تعديل عليه يغيّر المتغير الأصلي.';
        }
        if (combined.includes('pointer') || combined.includes('*p') || combined.includes('مؤشر')) {
            return 'تلميح: المؤشر يحمل عنوان متغير، واستخدام * يعني الوصول للقيمة الموجودة في ذلك العنوان.';
        }
        if (combined.includes('constructor') || combined.includes('منشئ') || combined.includes('class')) {
            return 'تلميح: عند إنشاء كائن، راقب الـ constructor وأي قيمة يتم وضعها داخل خصائص الكائن.';
        }
        if (combined.includes('delete[]') || combined.includes('new int[')) {
            return 'تلميح: الذاكرة المحجوزة كمصفوفة باستخدام new[] يجب تحريرها باستخدام delete[].';
        }
        if (combined.includes('virtual') || combined.includes('polymorphism') || combined.includes('افتراضية')) {
            return 'تلميح: وجود virtual يجعل الاستدعاء يعتمد على نوع الكائن الحقيقي وقت التشغيل، وليس نوع المؤشر فقط.';
        }
        if (combined.includes('unique_ptr') || combined.includes('shared_ptr') || combined.includes('smart')) {
            return 'تلميح: المؤشرات الذكية تتحكم بالملكية تلقائياً؛ ركّز هل الملكية انتقلت أم تمت مشاركتها.';
        }
        if (combined.includes('operator') || combined.includes('عامل')) {
            return 'تلميح: عامل operator overloaded يعمل كأنه دالة عادية، تتبع القيم الداخلة والراجعة منها.';
        }
        if (combined.includes('template') || combined.includes('printtype')) {
            return 'تلميح: في القوالب Templates يختار المترجم النسخة الأنسب حسب نوع القيمة المرسلة.';
        }
        if (combined.includes('lambda') || combined.includes('mutable')) {
            return 'تلميح: mutable يسمح للـ lambda بتعديل نسختها الداخلية من المتغير، وليس بالضرورة المتغير الأصلي.';
        }
        return 'تلميح: ركّز على آخر سطر طباعة، وتتبع قيم المتغيرات خطوة خطوة قبل اختيار الإجابة.';
    }

    function showQuestionHint() {
        if (!activeQuestion || !questionHintText) return;
        questionHintText.textContent = getQuestionHint(activeQuestion);
        questionHintText.classList.remove('hidden');
    }

    function eliminateTwoWrongOptions() {
        if (!activeQuestion || !questionOptionsContainer || Number(gameState.eliminators || 0) <= 0) return;
        const buttons = [...questionOptionsContainer.querySelectorAll('.option-btn:not(.eliminated)')];
        const wrongButtons = buttons.filter(btn => normalizeAnswer(btn.textContent) !== normalizeAnswer(activeQuestion.answer));
        const toRemove = shuffleArrayLocal(wrongButtons).slice(0, 2);
        toRemove.forEach(btn => {
            btn.classList.add('eliminated');
            btn.disabled = true;
            btn.innerHTML = '<i class="fa-solid fa-ban"></i> Eliminated';
        });
        gameState.eliminators -= 1;
        saveProgress();
        updatePowerupUI();
    }

    function useTimeFreeze() {
        if (Number(gameState.timeFreezes || 0) <= 0 || activeQuestionMode !== 'timed' || activeTimerSeconds <= 0) return;
        activeTimerSeconds += 15;
        if (questionTimerValue) questionTimerValue.textContent = activeTimerSeconds;
        gameState.timeFreezes -= 1;
        saveProgress();
        updatePowerupUI();
        questionFeedback.className = 'feedback-msg success';
        questionFeedback.innerHTML = `<p class="msg-content"><i class="fa-solid fa-stopwatch"></i> Time Freeze activated. +15 seconds added.</p>`;
        setTimeout(() => {
            if (questionFeedback.classList.contains('success')) questionFeedback.className = 'feedback-msg hidden';
        }, 1400);
    }

    function markSelectedOption(container, selectedButton, selectedValue, correctAnswer) {
        if (!container) return false;
        const isCorrect = normalizeAnswer(selectedValue) === normalizeAnswer(correctAnswer);
        disableOptionButtons(container, true);

        // Do not reveal the correct answer after a wrong choice.
        // Only the selected answer is marked, then the player can try again.
        if (selectedButton) {
            selectedButton.classList.add(isCorrect ? 'correct' : 'incorrect');
        }

        return isCorrect;
    }


    function resetMenuPages() {
        if (menuHomeView) menuHomeView.classList.add('active');
        if (menuDetailView) menuDetailView.classList.remove('active');
        menuDetailPages.forEach(page => page.classList.remove('active'));
    }

    function openMenu() {
        document.body.classList.add('menu-open');
        if (sideMenu) sideMenu.setAttribute('aria-hidden', 'false');
        if (btnOpenMenu) btnOpenMenu.setAttribute('aria-expanded', 'true');
    }

    function closeMenu() {
        document.body.classList.remove('menu-open');
        if (sideMenu) sideMenu.setAttribute('aria-hidden', 'true');
        if (btnOpenMenu) btnOpenMenu.setAttribute('aria-expanded', 'false');
        setTimeout(resetMenuPages, 180);
    }

    function toggleMenu() {
        if (document.body.classList.contains('menu-open')) closeMenu();
        else openMenu();
    }

    function openMenuPage(pageName) {
        if (menuHomeView) menuHomeView.classList.remove('active');
        if (menuDetailView) menuDetailView.classList.add('active');
        menuDetailPages.forEach(page => {
            page.classList.toggle('active', page.dataset.menuDetail === pageName);
        });
        if (sideMenu) sideMenu.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function forceDarkMode() {
        document.body.classList.remove('light-mode');
        localStorage.removeItem('escape_programmer_theme');
    }

    if (btnOpenMenu) btnOpenMenu.addEventListener('click', toggleMenu);
    if (btnCloseMenu) btnCloseMenu.addEventListener('click', closeMenu);
    if (drawerOverlay) drawerOverlay.addEventListener('click', closeMenu);
    if (btnMenuBack) btnMenuBack.addEventListener('click', resetMenuPages);
    menuPageButtons.forEach(button => {
        button.addEventListener('click', () => openMenuPage(button.dataset.menuPage));
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
    });

    forceDarkMode();

    // Load state on startup
    loadProgress();
    ensureRunPlans(false);
    updateProfileUI();
    updatePowerupUI();
    initDailyChallenge();

    /* ==========================================================================
       NAVIGATION & ROUTING
       ========================================================================== */
    function showScreen(screen) {
        closeMenu();
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        screen.classList.add('active');
        if (screen === screenIntro || screen === screenLevels) {
            initDailyChallenge(); // Refresh daily challenge solved status when returning to menu pages
            collapseDailyChallenge();
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    btnGoToLevels.addEventListener('click', () => {
        showScreen(screenLevels);
    });

    btnBackToIntro.addEventListener('click', () => {
        showScreen(screenIntro);
    });

    btnAbandonGame.addEventListener('click', () => {
        if (confirm('هل أنت متأكد أنك تريد مغادرة التحدي الحالي؟ لن يتم فقدان رتبتك العامة.')) {
            showScreen(screenLevels);
        }
    });

    // Setup Difficulty Card Clicks
    document.querySelectorAll('.level-card').forEach(card => {
        card.addEventListener('click', () => {
            const selectedLevel = card.getAttribute('data-level');
            startNewRun(selectedLevel);
        });
    });

    /* ==========================================================================
       GAME INITIATION & RUN MANAGEMENT
       ========================================================================== */
    function startNewRun(level) {
        gameState.currentLevel = level;
        gameState.currentStage = 1;
        gameState.currentRoom = 1;
        gameState.usedQuestionIds = [];
        gameState.usedQuestionSignatures = [];
        gameState.stageProgress = 0;
        gameState.missionPlan = generateMissionPlan();
        gameState.rewardPlan = generateRewardPlan();
        gameState.collectedRewards = {};
        gameState.eliminators = 0;
        gameState.timeFreezes = 0;

        saveProgress();
        updateGameUI();
        updatePowerupUI();
        generateRoom();
        showScreen(screenGame);
    }

    function updateGameUI() {
        const levelNames = {
            'beginner': 'Beginner (المستوى الأول)',
            'intermediate': 'Intermediate (المستوى الثاني)',
            'advanced': 'Advanced (المستوى الثالث)'
        };
        infoCurrentLevel.textContent = levelNames[gameState.currentLevel] || 'Beginner';

        infoCurrentStage.textContent = gameState.currentStage;
        infoCurrentRoom.textContent = gameState.currentRoom;

        for (let i = 1; i <= 3; i++) {
            const keyEl = document.getElementById(`key-${i}`);
            if (i < gameState.currentRoom) {
                keyEl.classList.add('active');
                keyEl.querySelector('i').className = 'fa-solid fa-unlock-keyhole';
            } else {
                keyEl.classList.remove('active');
                keyEl.querySelector('i').className = 'fa-solid fa-key';
            }
        }

        const totalRoomsSolved = ((gameState.currentStage - 1) * ROOMS_PER_STAGE) + (gameState.currentRoom - 1);
        const totalRooms = TOTAL_STAGES * ROOMS_PER_STAGE;
        let percentage = Math.round((totalRoomsSolved / totalRooms) * 100);
        if (gameState.stageProgress === 100) percentage = 100;
        gameState.stageProgress = percentage;

        infoPercentage.textContent = `${percentage}%`;
        updatePowerupUI();
        applyStageThemeUI(getStageTheme(gameState.currentStage));
        const radius = 40;
        const circumference = 2 * Math.PI * radius;
        const strokeDashoffset = circumference - (percentage / 100) * circumference;
        radialProgressBar.style.strokeDashoffset = strokeDashoffset;
    }

    /* ========================================================================== 
       DAILY CHALLENGE SYSTEM
       ========================================================================== */
    function expandDailyChallenge() {
        if (!dailyChallengePanel) return;
        dailyChallengePanel.classList.add('open');
        if (dailyChallengeToggle) dailyChallengeToggle.setAttribute('aria-expanded', 'true');
        setTimeout(() => dailyChallengePanel.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
    }

    function collapseDailyChallenge() {
        if (!dailyChallengePanel) return;
        dailyChallengePanel.classList.remove('open');
        if (dailyChallengeToggle) dailyChallengeToggle.setAttribute('aria-expanded', 'false');
    }

    function toggleDailyChallenge() {
        if (!dailyChallengePanel) return;
        if (dailyChallengePanel.classList.contains('open')) {
            collapseDailyChallenge();
        } else {
            expandDailyChallenge();
        }
    }

    function initDailyChallenge() {
        const today = new Date();
        const dateString = today.toDateString();
        const oneDayMs = 24 * 60 * 60 * 1000;

        const dailyDb = window.questionsDatabase.daily;
        const dailyIndex = Math.floor(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / oneDayMs) % dailyDb.length;
        activeDailyQuestion = dailyDb[dailyIndex] || dailyDb[0];

        const solvedKey = `escape_programmer_daily_solved_${dateString}`;
        const isSolved = localStorage.getItem(solvedKey) === 'true';

        dailyChallengeCode.textContent = activeDailyQuestion.code;
        dailyChallengeQuestion.textContent = activeDailyQuestion.question;

        if (dailyChallengeInputArea) dailyChallengeInputArea.style.display = 'none';
        if (dailyChallengeInput) dailyChallengeInput.value = '';
        if (dailyChallengeInput) dailyChallengeInput.disabled = isSolved;
        if (btnSubmitDaily) btnSubmitDaily.disabled = isSolved;
        dailyChallengeFeedback.className = 'feedback-msg hidden';

        renderOptionButtons(
            dailyOptionsContainer,
            activeDailyQuestion.options,
            activeDailyQuestion.answer,
            (selectedValue, selectedButton) => checkDailyAnswer(solvedKey, selectedValue, selectedButton),
            isSolved
        );

        if (isSolved) {
            dailyBadgeStatus.textContent = 'Solved 🎉';
            dailyBadgeStatus.className = 'daily-badge solved';
            dailyChallengeFeedback.className = 'feedback-msg success';
            dailyChallengeFeedback.innerHTML = `<p class="msg-content"><i class="fa-solid fa-circle-check"></i> Daily challenge solved successfully! Come back tomorrow for a new question from the 100-question bank.</p>`;
        } else {
            dailyBadgeStatus.textContent = 'Unsolved';
            dailyBadgeStatus.className = 'daily-badge';
        }
    }

    function checkDailyAnswer(solvedKey, selectedValue = null, selectedButton = null) {
        const inputVal = selectedValue ?? (dailyChallengeInput ? dailyChallengeInput.value : '');
        const correctVal = activeDailyQuestion.answer;
        const isCorrect = markSelectedOption(dailyOptionsContainer, selectedButton, inputVal, correctVal);

        if (dailyChallengeInput) dailyChallengeInput.disabled = true;
        if (btnSubmitDaily) btnSubmitDaily.disabled = true;

        if (isCorrect) {
            dailyChallengeFeedback.className = 'feedback-msg success';
            dailyChallengeFeedback.innerHTML = `<p class="msg-content"><i class="fa-solid fa-circle-check"></i> Correct! Daily challenge solved. You earned +5% bonus XP 🎉</p>`;
            
            localStorage.setItem(solvedKey, 'true');
            dailyBadgeStatus.textContent = 'Solved 🎉';
            dailyBadgeStatus.className = 'daily-badge solved';

            gameState.profileXP += 5;
            if (gameState.profileXP > 100) gameState.profileXP = 100;
            gameState.profileRank = calculateRank(gameState.profileXP);
            saveProgress();
            updateProfileUI();
        } else {
            dailyChallengeFeedback.className = 'feedback-msg error';
            dailyChallengeFeedback.innerHTML = `<p class="msg-content"><i class="fa-solid fa-circle-xmark"></i> Wrong answer. Try another option without revealing the solution.</p>`;

            setTimeout(() => {
                if (dailyChallengeInput) dailyChallengeInput.disabled = false;
                if (btnSubmitDaily) btnSubmitDaily.disabled = false;
                dailyChallengeFeedback.className = 'feedback-msg hidden';
                renderOptionButtons(
                    dailyOptionsContainer,
                    activeDailyQuestion.options,
                    activeDailyQuestion.answer,
                    (selected, button) => checkDailyAnswer(solvedKey, selected, button),
                    false
                );
            }, 2200);
        }
    }

    if (btnSubmitDaily && dailyChallengeInput) {
        btnSubmitDaily.addEventListener('click', () => {
            const today = new Date();
            const solvedKey = `escape_programmer_daily_solved_${today.toDateString()}`;
            checkDailyAnswer(solvedKey);
        });

        dailyChallengeInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const today = new Date();
                const solvedKey = `escape_programmer_daily_solved_${today.toDateString()}`;
                checkDailyAnswer(solvedKey);
            }
        });
    }


    if (dailyChallengeToggle) {
        dailyChallengeToggle.addEventListener('click', toggleDailyChallenge);
        dailyChallengeToggle.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleDailyChallenge();
            }
        });
    }

    if (btnCloseDaily) {
        btnCloseDaily.addEventListener('click', (e) => {
            e.stopPropagation();
            collapseDailyChallenge();
        });
    }

    /* ========================================================================== 
       INTERACTIVE ROOM CANVAS & exactly 50 HIDING SPOTS
       ========================================================================== */
    const roomCanvas = document.getElementById('room-canvas-container');

    // Exactly 50 high-fidelity hiding coordinates.
    // 25 coordinates are directly on the main computer monitor, and 25 are distributed around the room.
    const hidingSpots = [
        { x: 338, y: 218, size: 8, fill: '#60a5fa', text: 'C++' },  // Monitor code row 1 left
        { x: 365, y: 218, size: 8, fill: '#34d399', text: 'C++' },  // Monitor code row 1 mid
        { x: 421, y: 218, size: 8, fill: '#60a5fa', text: 'C++' },  // Monitor code row 1 right
        { x: 456, y: 218, size: 7, fill: '#94a3b8', text: 'C++' },  // Monitor screen corner
        { x: 342, y: 232, size: 7, fill: '#34d399', text: 'C++' },  // Monitor row 2 left
        { x: 374, y: 232, size: 8, fill: '#f87171', text: 'C++' },  // Monitor row 2 mid
        { x: 414, y: 232, size: 8, fill: '#f87171', text: 'C++' },  // Monitor row 2 text
        { x: 452, y: 235, size: 8, fill: '#f87171', text: 'C++' },  // Monitor row 2 edge
        { x: 338, y: 248, size: 7, fill: '#34d399', text: 'C++' },  // Monitor row 3 left
        { x: 365, y: 248, size: 8, fill: '#34d399', text: 'C++' },  // Monitor row 3 comment
        { x: 395, y: 248, size: 8, fill: '#60a5fa', text: 'C++' },  // Monitor row 3 center
        { x: 432, y: 248, size: 7, fill: '#34d399', text: 'C++' },  // Monitor row 3 right
        { x: 340, y: 265, size: 8, fill: '#60a5fa', text: 'C++' },  // Monitor row 4 left
        { x: 368, y: 264, size: 7, fill: '#60a5fa', text: 'C++' },  // Monitor lower code
        { x: 404, y: 265, size: 8, fill: '#34d399', text: 'C++' },  // Monitor lower center
        { x: 432, y: 265, size: 9, fill: '#34d399', text: 'C++' },  // Monitor lower right
        { x: 462, y: 265, size: 7, fill: '#94a3b8', text: 'C++' },  // Monitor lower corner
        { x: 333, y: 203, size: 7, fill: '#1e293b', text: 'C++' },  // Monitor top left corner
        { x: 468, y: 203, size: 7, fill: '#1e293b', text: 'C++' },  // Monitor top right corner
        { x: 333, y: 278, size: 7, fill: '#1e293b', text: 'C++' },  // Monitor bottom left
        { x: 467, y: 278, size: 7, fill: '#1e293b', text: 'C++' },  // Monitor bottom right
        { x: 350, y: 207, size: 7, fill: '#00d2ff', text: 'C++' },  // Monitor top code glow
        { x: 389, y: 208, size: 7, fill: '#00d2ff', text: 'C++' },  // Monitor top center
        { x: 431, y: 208, size: 7, fill: '#00d2ff', text: 'C++' },  // Monitor top right glow
        { x: 400, y: 276, size: 7, fill: '#334155', text: 'C++' },  // Monitor bottom line
        { x: 350, y: 352, size: 10, fill: '#1e3656', text: 'C++' },  // Keyboard keys left
        { x: 385, y: 352, size: 9, fill: '#1e3656', text: 'C++' },  // Keyboard keys center
        { x: 420, y: 352, size: 9, fill: '#1e3656', text: 'C++' },  // Keyboard keys center right
        { x: 450, y: 352, size: 10, fill: '#1e3656', text: 'C++' },  // Keyboard keys right
        { x: 395, y: 310, size: 11, fill: '#1e293b', text: 'C++' },  // Monitor stand
        { x: 376, y: 321, size: 8, fill: '#334155', text: 'C++' },  // Stand base left
        { x: 421, y: 321, size: 8, fill: '#334155', text: 'C++' },  // Stand base right
        { x: 520, y: 345, size: 8, fill: '#64748b', text: 'C++' },  // Coffee mug logo
        { x: 527, y: 331, size: 7, fill: '#cbd5e1', text: 'C++' },  // Mug handle
        { x: 335, y: 120, size: 11, fill: '#10b981', text: 'C++' },  // Poster code line
        { x: 282, y: 91, size: 7, fill: '#3b82f6', text: 'C++' },  // Poster include
        { x: 405, y: 111, size: 7, fill: '#10b981', text: 'C++' },  // Poster cout
        { x: 385, y: 132, size: 7, fill: '#3b82f6', text: 'C++' },  // Poster return
        { x: 65, y: 110, size: 9, fill: '#1e293b', text: 'C++' },  // Server top bay
        { x: 120, y: 120, size: 9, fill: '#1f2937', text: 'C++' },  // Server light casing
        { x: 65, y: 165, size: 8, fill: '#1e3656', text: 'C++' },  // Server second bay
        { x: 115, y: 232, size: 8, fill: '#1f2937', text: 'C++' },  // Server indicators
        { x: 75, y: 280, size: 10, fill: '#0b0f19', text: 'C++' },  // Server vent 1
        { x: 115, y: 320, size: 10, fill: '#0b0f19', text: 'C++' },  // Server vent 3
        { x: 98, y: 345, size: 8, fill: '#0b0f19', text: 'C++' },  // Server lower vent
        { x: 175, y: 295, size: 10, fill: '#101b2e', text: 'C++' },  // Cable loop
        { x: 230, y: 330, size: 9, fill: '#1e293b', text: 'C++' },  // Desk joint
        { x: 515, y: 396, size: 8, fill: '#1e3a8a', text: 'C++' },  // Right cable end
        { x: 250, y: 447, size: 8, fill: '#101b2e', text: 'C++' },  // Floor panel line
        { x: 552, y: 448, size: 8, fill: '#101b2e', text: 'C++' },  // Floor panel right
    ];


    const rewardSpots = [
        { x: 610, y: 120 }, { x: 690, y: 205 }, { x: 600, y: 355 }, { x: 210, y: 150 },
        { x: 185, y: 365 }, { x: 700, y: 420 }, { x: 260, y: 425 }, { x: 520, y: 115 },
        { x: 155, y: 450 }, { x: 625, y: 270 }, { x: 205, y: 85 }, { x: 575, y: 455 },
        { x: 675, y: 95 }, { x: 285, y: 290 }, { x: 455, y: 145 }, { x: 720, y: 330 },
        { x: 165, y: 185 }, { x: 500, y: 390 }
    ];

    function getStageTheme(stage) {
        const themes = [
            { name: 'Terminal Lab', accent: '#00e5ff', accent2: '#4f8cff', bg: '#061423', panel: '#071a2e', glow: 'rgba(0,229,255,.45)', icon: '\uf120' },
            { name: 'Server Vault', accent: '#39ff88', accent2: '#00d66f', bg: '#06180f', panel: '#082416', glow: 'rgba(57,255,136,.42)', icon: '\uf233' },
            { name: 'Data Archive', accent: '#ffb000', accent2: '#ff6b00', bg: '#1b1205', panel: '#241706', glow: 'rgba(255,176,0,.42)', icon: '\uf1c0' },
            { name: 'Firewall Core', accent: '#ff3b6b', accent2: '#ff784f', bg: '#1a0710', panel: '#260a15', glow: 'rgba(255,59,107,.42)', icon: '\uf3ed' },
            { name: 'AI Control', accent: '#b86cff', accent2: '#00e5ff', bg: '#12071f', panel: '#1a0b2d', glow: 'rgba(184,108,255,.42)', icon: '\uf544' },
            { name: 'Final Gateway', accent: '#e5f6ff', accent2: '#00e5ff', bg: '#03111f', panel: '#06172a', glow: 'rgba(229,246,255,.36)', icon: '\uf0e7' }
        ];
        return themes[(stage - 1) % themes.length];
    }

    function applyStageThemeUI(theme) {
        if (!theme) return;
        const root = document.documentElement;
        root.style.setProperty('--stage-accent', theme.accent);
        root.style.setProperty('--stage-accent-2', theme.accent2);
        root.style.setProperty('--stage-bg', theme.bg);
        root.style.setProperty('--stage-panel', theme.panel);
        root.style.setProperty('--stage-glow', theme.glow);
        document.body.dataset.stageTheme = String(gameState.currentStage || 1);
    }

    function drawStageTheme(svg, svgNamespace, theme) {
        const decor = document.createElementNS(svgNamespace, 'g');
        decor.setAttribute('class', `stage-theme stage-${gameState.currentStage}`);
        decor.innerHTML = `
            <defs>
                <radialGradient id="stageGlow" cx="75%" cy="18%" r="58%">
                    <stop offset="0%" stop-color="${theme.accent}" stop-opacity="0.22" />
                    <stop offset="45%" stop-color="${theme.accent2}" stop-opacity="0.08" />
                    <stop offset="100%" stop-color="${theme.bg}" stop-opacity="0" />
                </radialGradient>
                <linearGradient id="stageLine" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="${theme.accent}" stop-opacity="0" />
                    <stop offset="50%" stop-color="${theme.accent}" stop-opacity="0.55" />
                    <stop offset="100%" stop-color="${theme.accent2}" stop-opacity="0" />
                </linearGradient>
            </defs>
            <rect x="0" y="0" width="800" height="500" fill="${theme.bg}" opacity="0.70" />
            <rect x="0" y="0" width="800" height="500" fill="url(#stageGlow)" opacity="0.95" />
            <path d="M40 72 H250 M585 76 H760 M95 442 H330 M500 438 H760" stroke="url(#stageLine)" stroke-width="2" opacity="0.62" stroke-linecap="round" />
            <path d="M650 70 C710 70 748 112 748 172" fill="none" stroke="${theme.accent}" stroke-width="2" opacity="0.22" />
            <circle cx="690" cy="92" r="46" fill="none" stroke="${theme.accent}" stroke-width="2" opacity="0.16" />
            <text x="690" y="107" fill="${theme.accent}" font-size="38" font-family="FontAwesome" text-anchor="middle" opacity="0.14">${theme.icon}</text>
        `;
        svg.appendChild(decor);
    }

    function getRewardInfo(type) {
        const map = {
            developer_xp: { label: 'XP CORE', icon: '\uf0e7', color: '#39ff88', title: 'Developer C++ XP Core', desc: '+5% Developer C++ XP added instantly.' },
            eliminate_two: { label: '50/50', icon: '\uf00d', color: '#ff8a3d', title: '50/50 Hack Token', desc: 'Removes two wrong answers from one question.' },
            time_freeze: { label: 'TIME', icon: '\uf2f2', color: '#60a5fa', title: 'Time Freeze Token', desc: 'Adds +15 seconds during a timed room.' }
        };
        return map[type] || map.developer_xp;
    }

    function drawReward(svg, svgNamespace) {
        ensureRunPlans(false);
        const key = getRoomKey();
        const rewardData = gameState.rewardPlan?.[key];
        if (!rewardData || gameState.collectedRewards?.[key]) return;

        const spot = rewardSpots[rewardData.spotIndex % rewardSpots.length];
        const info = getRewardInfo(rewardData.type);
        const g = document.createElementNS(svgNamespace, 'g');
        g.setAttribute('class', 'room-reward-node reward-hidden');
        g.setAttribute('cursor', 'pointer');
        g.setAttribute('tabindex', '0');
        g.setAttribute('role', 'button');
        g.setAttribute('aria-label', `${info.title}: ${info.desc}`);
        g.innerHTML = `
            <defs>
                <filter id="rewardGlow${key}" x="-80%" y="-80%" width="260%" height="260%">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
                <linearGradient id="rewardFill${key}" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="rgba(255,255,255,.12)" />
                    <stop offset="100%" stop-color="rgba(5,12,24,.96)" />
                </linearGradient>
            </defs>
            <circle class="reward-hit-area" cx="${spot.x}" cy="${spot.y}" r="50" fill="transparent" />
            <circle class="reward-sonar" cx="${spot.x}" cy="${spot.y}" r="34" fill="none" stroke="${info.color}" stroke-width="2" opacity="0.55" />
            <path class="reward-gem" d="M ${spot.x} ${spot.y-28} L ${spot.x+25} ${spot.y-14} L ${spot.x+25} ${spot.y+14} L ${spot.x} ${spot.y+28} L ${spot.x-25} ${spot.y+14} L ${spot.x-25} ${spot.y-14} Z" fill="url(#rewardFill${key})" stroke="${info.color}" stroke-width="2.5" filter="url(#rewardGlow${key})" />
            <circle cx="${spot.x}" cy="${spot.y}" r="17" fill="rgba(0,0,0,.26)" stroke="${info.color}" stroke-width="1" opacity=".85" />
            <text x="${spot.x}" y="${spot.y-1}" fill="${info.color}" font-size="18" font-family="FontAwesome" text-anchor="middle" dominant-baseline="middle">${info.icon}</text>
            <rect x="${spot.x - 36}" y="${spot.y + 31}" width="72" height="20" rx="10" fill="rgba(5,12,24,.88)" stroke="${info.color}" stroke-width="1" />
            <text x="${spot.x}" y="${spot.y + 45}" fill="${info.color}" font-size="10" font-family="Outfit" font-weight="900" text-anchor="middle" style="letter-spacing:.08em">${info.label}</text>
        `;
        const rewardHandler = (e) => {
            e.preventDefault();
            e.stopPropagation();
            collectReward(key, rewardData.type, g);
        };
        g.addEventListener('click', rewardHandler);
        g.addEventListener('pointerdown', (e) => {
            if (e.pointerType === 'touch') rewardHandler(e);
        });
        g.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') rewardHandler(e);
        });
        svg.appendChild(g);

        const delay = Number(rewardData.delay || 1800);
        setTimeout(() => {
            if (!gameState.collectedRewards?.[key] && roomCanvas.contains(svg)) {
                g.classList.remove('reward-hidden');
                g.classList.add('reward-revealed');
                showRoomMessage('Rare reward signal detected inside the room.', 'success');
            }
        }, delay);
    }

    function showRewardToast(info) {
        let toast = document.getElementById('reward-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'reward-toast';
            toast.className = 'reward-toast';
            document.body.appendChild(toast);
        }
        toast.innerHTML = `
            <div class="reward-toast-icon" style="--reward-color:${info.color}"><i class="fa-solid ${info.label === 'XP CORE' ? 'fa-bolt' : info.label === 'TIME' ? 'fa-stopwatch' : 'fa-filter-circle-xmark'}"></i></div>
            <div><strong>${info.title}</strong><span>${info.desc}</span></div>
        `;
        toast.classList.remove('show');
        void toast.offsetWidth;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3400);
    }

    function collectReward(key, type, element) {
        if (gameState.collectedRewards?.[key]) return;
        gameState.collectedRewards[key] = true;
        const info = getRewardInfo(type);
        let message = '';
        if (type === 'developer_xp') {
            gameState.profileXP = Math.min(100, Number(gameState.profileXP || 0) + 5);
            gameState.profileRank = calculateRank(gameState.profileXP);
            message = 'Developer C++ XP boosted +5%.';
            updateProfileUI();
        } else if (type === 'time_freeze') {
            gameState.timeFreezes = Number(gameState.timeFreezes || 0) + 1;
            message = 'Time Freeze token added to inventory.';
        } else if (type === 'eliminate_two') {
            gameState.eliminators = Number(gameState.eliminators || 0) + 1;
            message = '50/50 token added to inventory.';
        }
        saveProgress();
        updatePowerupUI();
        if (element) {
            element.classList.add('reward-claimed');
            setTimeout(() => element.remove(), 450);
        }
        showRoomMessage(message, 'success');
        showRewardToast(info);
    }

    function generateRoom() {
        const hud = roomCanvas.querySelector('.room-hud');
        roomCanvas.innerHTML = '';
        roomCanvas.appendChild(hud);
        ensureRunPlans(false);
        updatePowerupUI();
        const roomMode = getCurrentRoomMode();
        const stageTheme = getStageTheme(gameState.currentStage);
        applyStageThemeUI(stageTheme);
        roomCanvas.dataset.roomMode = roomMode;
        roomCanvas.dataset.stageTheme = String(gameState.currentStage);

        const svgNamespace = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(svgNamespace, "svg");
        svg.setAttribute("viewBox", "0 0 800 500");
        svg.setAttribute("width", "100%");
        svg.setAttribute("height", "100%");
        svg.setAttribute("dir", "ltr");
        svg.setAttribute("direction", "ltr");
        svg.style.background = stageTheme.bg;
        svg.style.direction = "ltr";
        drawStageTheme(svg, svgNamespace, stageTheme);

        // Draw Server Racks
        const serverRack = document.createElementNS(svgNamespace, "g");
        serverRack.innerHTML = `
            <!-- Left server rack -->
            <rect x="50" y="80" width="100" height="340" rx="5" fill="#111827" stroke="#1f2937" stroke-width="3" />
            <rect x="60" y="100" width="80" height="40" rx="3" fill="#1f2937" />
            <circle cx="75" cy="120" r="4" fill="#00d2ff" class="screen-glow" />
            <circle cx="90" cy="120" r="4" fill="#10b981" />
            <circle cx="105" cy="120" r="4" fill="#ef4444" />
            
            <rect x="60" y="155" width="80" height="40" rx="3" fill="#1f2937" />
            <line x1="70" y1="175" x2="130" y2="175" stroke="#10b981" stroke-width="2" stroke-dasharray="4 2" />
            
            <rect x="60" y="210" width="80" height="40" rx="3" fill="#1f2937" />
            <circle cx="75" cy="230" r="3" fill="#00d2ff" class="screen-glow" />
            <circle cx="85" cy="230" r="3" fill="#00d2ff" class="screen-glow" />
            <circle cx="95" cy="230" r="3" fill="#00d2ff" class="screen-glow" />
            
            <!-- Bottom grill panel -->
            <rect x="60" y="265" width="80" height="140" fill="#0b0f19" stroke="#1e293b" />
            <line x1="70" y1="285" x2="130" y2="285" stroke="#334155" stroke-width="2" />
            <line x1="70" y1="305" x2="130" y2="305" stroke="#334155" stroke-width="2" />
            <line x1="70" y1="325" x2="130" y2="325" stroke="#334155" stroke-width="2" />
            <line x1="70" y1="345" x2="130" y2="345" stroke="#334155" stroke-width="2" />
        `;
        svg.appendChild(serverRack);

        // Draw Desk and Main Monitor
        const deskGroup = document.createElementNS(svgNamespace, "g");
        deskGroup.innerHTML = `
            <!-- Background Wall Poster -->
            <rect x="250" y="60" width="180" height="110" fill="#0f172a" stroke="${stageTheme.accent}" stroke-width="2" />
            <text x="340" y="90" fill="#3b82f6" font-size="10" font-family="Courier New" text-anchor="middle">#include &lt;iostream&gt;</text>
            <text x="340" y="110" fill="#10b981" font-size="11" font-family="Courier New" text-anchor="middle">std::cout &lt;&lt; "ESC";</text>
            <text x="340" y="130" fill="#3b82f6" font-size="10" font-family="Courier New" text-anchor="middle">return 0;</text>

            <!-- Desk -->
            <path d="M 200,320 L 600,320 L 650,420 L 150,420 Z" fill="#1e293b" stroke="#334155" stroke-width="2" />
            <rect x="220" y="420" width="40" height="60" fill="#0f172a" stroke="#1e293b" />
            <rect x="540" y="420" width="40" height="60" fill="#0f172a" stroke="#1e293b" />

            <!-- PC Monitor -->
            <rect x="310" y="180" width="180" height="118" rx="10" fill="#111827" stroke="${stageTheme.accent}" stroke-width="4" filter="drop-shadow(0 0 10px ${stageTheme.glow})" />
            <rect x="322" y="194" width="156" height="90" rx="3" fill="#050b14" stroke="${stageTheme.accent}" stroke-width="0.8" opacity="0.96" />
            <rect x="322" y="194" width="156" height="15" rx="3" fill="#0b1728" opacity="0.95" />
            <circle cx="466" cy="201" r="3" fill="#ef4444" />
            <circle cx="456" cy="201" r="3" fill="#f59e0b" />
            <circle cx="446" cy="201" r="3" fill="#22c55e" />
            <text x="330" y="204" fill="#64748b" font-size="6.5" font-family="Courier New" direction="ltr" unicode-bidi="bidi-override" text-anchor="start">escape.cpp</text>
            <g direction="ltr" unicode-bidi="bidi-override" text-anchor="start" font-family="Courier New" font-size="7.5" font-weight="700">
                <text x="330" y="222" fill="#64748b">1</text>
                <text x="342" y="222" fill="${stageTheme.accent}">int main() {</text>
                <text x="330" y="238" fill="#64748b">2</text>
                <text x="342" y="238" fill="#f87171">char state[] = "LOCKED";</text>
                <text x="330" y="254" fill="#64748b">3</text>
                <text x="342" y="254" fill="${stageTheme.accent2}">// system locked</text>
                <text x="330" y="270" fill="#64748b">4</text>
                <text x="342" y="270" fill="${stageTheme.accent}">return unlock();</text>
                <text x="330" y="281" fill="#64748b">5</text>
                <text x="342" y="281" fill="#60a5fa">}</text>
            </g>
            
            <!-- Monitor Stand -->
            <path d="M 380,298 L 420,298 L 430,325 L 370,325 Z" fill="#334155" />
            
            <!-- Keyboard -->
            <polygon points="340,340 460,340 470,365 330,365" fill="#0f172a" stroke="#1e293b" />
            <line x1="345" y1="350" x2="455" y2="350" stroke="#334155" stroke-width="2" />
            <line x1="340" y1="358" x2="460" y2="358" stroke="#334155" stroke-width="2" />

            <!-- Coffee Mug -->
            <ellipse cx="520" cy="335" rx="10" ry="12" fill="#e2e8f0" stroke="#cbd5e1" />
            <path d="M 528,328 C 536,328 536,342 528,342" fill="none" stroke="#cbd5e1" stroke-width="2" />
            <ellipse cx="520" cy="326" rx="8" ry="3" fill="#78350f" />
        `;
        svg.appendChild(deskGroup);

        // Draw Cables and Floor Panels
        const detailsGroup = document.createElementNS(svgNamespace, "g");
        detailsGroup.innerHTML = `
            <line x1="0" y1="440" x2="800" y2="440" stroke="#101b2e" stroke-width="2" />
            <line x1="300" y1="420" x2="250" y2="500" stroke="#101b2e" stroke-width="2" />
            <line x1="500" y1="420" x2="550" y2="500" stroke="#101b2e" stroke-width="2" />

            <!-- Cable bundle -->
            <path d="M 140,230 C 180,250 170,360 210,380" fill="none" stroke="${stageTheme.accent}" stroke-width="4" stroke-linecap="round" />
            <path d="M 145,230 C 190,260 175,370 215,385" fill="none" stroke="#0284c7" stroke-width="2" stroke-linecap="round" />
            <path d="M 450,290 C 490,300 480,390 530,395" fill="none" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" />
        `;
        svg.appendChild(detailsGroup);

        // Randomly select one of the 50 spots on every room render.
        // This keeps the search less predictable while still using precise mapped coordinates.
        const spotIndex = Math.floor(Math.random() * hidingSpots.length);
        const activeSpot = hidingSpots[spotIndex];
        currentActiveSpot = activeSpot;
        hintCount = 0;
        if (hintMessage) {
            const modeText = roomMode === 'debug' ? 'A hidden Debug Mode may activate after you find C++.' : roomMode === 'timed' ? 'A timed lock may activate after you find C++.' : 'Search the room for the hidden C++ mark.';
            hintMessage.textContent = `${modeText} Rare rewards may appear suddenly in some rooms.`;
        }
        if (btnHint) btnHint.disabled = false;

        // Draw visible random reward before the hidden target
        drawReward(svg, svgNamespace);

        // Draw the hidden target
        const targetElement = document.createElementNS(svgNamespace, "g");
        targetElement.setAttribute("cursor", "pointer");

        const textNode = document.createElementNS(svgNamespace, "text");
        textNode.setAttribute("x", activeSpot.x);
        textNode.setAttribute("y", activeSpot.y);
        textNode.setAttribute("fill", activeSpot.fill);
        textNode.setAttribute("font-size", activeSpot.size);
        textNode.setAttribute("font-family", "Outfit, sans-serif");
        textNode.setAttribute("font-weight", "800");
        textNode.setAttribute("direction", "ltr");
        textNode.setAttribute("unicode-bidi", "bidi-override");
        textNode.setAttribute("text-anchor", "start");
        textNode.setAttribute("class", "hidden-target");
        textNode.textContent = activeSpot.text;
        currentTargetTextNode = textNode;

        targetElement.appendChild(textNode);
        targetElement.addEventListener('click', (e) => {
            e.stopPropagation();
            openQuestionModal();
        });

        svg.appendChild(targetElement);
        roomCanvas.appendChild(svg);
    }

    function getSpotZone(spot) {
        if (!spot) return 'الغرفة';
        if (spot.x >= 320 && spot.x <= 480 && spot.y >= 190 && spot.y <= 290) return 'شاشة الكمبيوتر';
        if (spot.x >= 330 && spot.x <= 470 && spot.y >= 330 && spot.y <= 370) return 'لوحة المفاتيح';
        if (spot.x >= 50 && spot.x <= 150) return 'السيرفرات على يسار الغرفة';
        if (spot.x >= 250 && spot.x <= 430 && spot.y <= 170) return 'لوحة الأكواد على الحائط';
        if (spot.x >= 500 && spot.y >= 320 && spot.y <= 410) return 'الكوب أو الأسلاك يمين المكتب';
        if (spot.y >= 420) return 'أرضية الغرفة وخطوطها';
        return 'المكتب والأسلاك';
    }

    function getSpotDirection(spot) {
        if (!spot) return 'بالقرب من منتصف المشهد';
        const horizontal = spot.x < 280 ? 'يسار' : spot.x > 520 ? 'يمين' : 'منتصف';
        const vertical = spot.y < 180 ? 'أعلى' : spot.y > 340 ? 'أسفل' : 'وسط';
        return `${vertical} / ${horizontal}`;
    }

    if (btnHint) {
        btnHint.addEventListener('click', () => {
            hintCount += 1;
            const zone = getSpotZone(currentActiveSpot);
            const direction = getSpotDirection(currentActiveSpot);

            if (hintCount === 1) {
                hintMessage.textContent = `تلميح 1: كلمة C++ مخفية في منطقة: ${zone}.`;
            } else if (hintCount === 2) {
                hintMessage.textContent = `تلميح 2: ركّز على اتجاه: ${direction}.`;
            } else {
                hintMessage.textContent = 'تلميح 3: تم إظهار الهدف بتوهج خفيف، اضغط عليه لفتح السؤال.';
                if (currentTargetTextNode) currentTargetTextNode.classList.add('hint-reveal');
                btnHint.disabled = true;
            }
        });
    }

    /* ========================================================================== 
       QUESTION MODAL & MULTIPLE-CHOICE EVALUATION
       ========================================================================== */
    function getQuestionSignature(q) {
        return `${String(q?.question || '').trim()}|${String(q?.code || '').replace(/\s+/g, ' ').trim()}`;
    }

    function pickQuestionFromBank(bankName, usedPrefix = bankName) {
        const questionsList = window.questionsDatabase[bankName] || window.questionsDatabase.beginner || [];
        if (!Array.isArray(gameState.usedQuestionIds)) gameState.usedQuestionIds = [];
        if (!Array.isArray(gameState.usedQuestionSignatures)) gameState.usedQuestionSignatures = [];

        // Important: signatures are GLOBAL across normal/debug/timed banks.
        // This prevents the same code/question from reappearing in the same run even if it comes from another bank.
        let availableQuestions = questionsList.filter(q => {
            const idKey = `${bankName}:${q.id}`;
            const sigKey = getQuestionSignature(q);
            return !gameState.usedQuestionIds.includes(idKey) && !gameState.usedQuestionSignatures.includes(sigKey);
        });

        // With 200 questions per bank this should not happen during one run.
        // If it ever does, reset only IDs for this bank but keep global signatures whenever possible.
        if (availableQuestions.length === 0) {
            gameState.usedQuestionIds = gameState.usedQuestionIds.filter(id => !id.startsWith(`${bankName}:`));
            availableQuestions = questionsList.filter(q => !gameState.usedQuestionSignatures.includes(getQuestionSignature(q)));
            if (availableQuestions.length === 0) availableQuestions = questionsList;
        }

        const randomIndex = Math.floor(Math.random() * availableQuestions.length);
        const selected = availableQuestions[randomIndex];
        gameState.usedQuestionIds.push(`${bankName}:${selected.id}`);
        gameState.usedQuestionSignatures.push(getQuestionSignature(selected));
        saveProgress();
        return selected;
    }

    function setQuestionModeUI(mode) {
        activeQuestionMode = mode;
        if (questionTimerPill) questionTimerPill.classList.add('hidden');
        if (!challengeModeBar || !challengeModeLabel) return;
        challengeModeBar.classList.remove('mode-debug', 'mode-timed', 'mode-normal');

        if (mode === 'debug') {
            challengeModeBar.classList.remove('hidden');
            challengeModeBar.classList.add('mode-debug');
            challengeModeLabel.innerHTML = '<i class="fa-solid fa-bug"></i> OH NO — DEBUG MODE';
            if (questionIntroText) questionIntroText.textContent = 'Special room detected: find the beginner-level bug to unlock this gate.';
        } else if (mode === 'timed') {
            challengeModeBar.classList.remove('hidden');
            challengeModeBar.classList.add('mode-timed');
            challengeModeLabel.innerHTML = '<i class="fa-solid fa-stopwatch"></i> OH NO — TIMED ROOM';
            if (questionIntroText) questionIntroText.textContent = 'Timed room detected: solve this easy C++ lock before the timer ends.';
        } else {
            challengeModeBar.classList.add('hidden');
            if (questionIntroText) questionIntroText.textContent = 'Gate locked. Solve the C++ challenge to decrypt the room key.';
        }
        updatePowerupUI();
    }

    function clearQuestionTimer() {
        if (questionTimerInterval) {
            clearInterval(questionTimerInterval);
            questionTimerInterval = null;
        }
        activeTimerSeconds = 0;
        if (questionTimerPill) questionTimerPill.classList.add('hidden');
    }

    function startQuestionTimer(seconds = 30) {
        clearQuestionTimer();
        activeTimerSeconds = seconds;
        if (questionTimerPill) questionTimerPill.classList.remove('hidden');
        if (questionTimerValue) questionTimerValue.textContent = activeTimerSeconds;
        updatePowerupUI();
        questionTimerInterval = setInterval(() => {
            activeTimerSeconds -= 1;
            if (questionTimerValue) questionTimerValue.textContent = activeTimerSeconds;
            if (activeTimerSeconds <= 0) {
                clearQuestionTimer();
                updatePowerupUI();
                modalQuestion.classList.remove('active');
                showRoomMessage('Time is over! الغرفة أُعيد تشغيلها. ابحث عن C++ مرة ثانية.', 'warning');
                generateRoom();
            }
        }, 1000);
    }

    function openQuestionModal() {
        clearQuestionTimer();
        const roomMode = getCurrentRoomMode();
        let bankName = gameState.currentLevel;
        if (roomMode === 'debug') bankName = 'debugRooms';
        if (roomMode === 'timed') bankName = 'easyTimed';

        activeQuestion = pickQuestionFromBank(bankName, roomMode);
        setQuestionModeUI(roomMode);

        if (questionTimerPill) questionTimerPill.classList.add('hidden');

        // Populate fields
        codeSnippetDisplay.textContent = activeQuestion.code;
        questionTextDisplay.textContent = activeQuestion.question;

        // Prefer choices; keep text input only as fallback if options are missing
        questionFeedback.className = 'feedback-msg hidden';
        if (questionHintText) {
            questionHintText.textContent = '';
            questionHintText.classList.add('hidden');
        }
        updatePowerupUI();

        if (activeQuestion.options && activeQuestion.options.length > 0) {
            if (questionInputArea) questionInputArea.style.display = 'none';
            renderOptionButtons(
                questionOptionsContainer,
                activeQuestion.options,
                activeQuestion.answer,
                (selectedValue, selectedButton) => checkMainAnswer(selectedValue, selectedButton),
                false
            );
        } else {
            if (questionOptionsContainer) questionOptionsContainer.innerHTML = '';
            if (questionInputArea) questionInputArea.style.display = 'block';
            questionInput.value = '';
            questionInput.disabled = false;
            btnSubmitQuestion.disabled = false;
        }

        // Open modal
        modalQuestion.classList.add('active');
        if (roomMode === 'timed') startQuestionTimer(30);
        else if (questionTimerPill) questionTimerPill.classList.add('hidden');
        if (!(activeQuestion.options && activeQuestion.options.length > 0)) {
            setTimeout(() => questionInput.focus(), 100);
        }
    }

    function checkMainAnswer(selectedValue = null, selectedButton = null) {
        const userVal = selectedValue ?? questionInput.value;
        const correctVal = activeQuestion.answer;
        const hasOptions = activeQuestion.options && activeQuestion.options.length > 0;
        const isCorrect = hasOptions
            ? markSelectedOption(questionOptionsContainer, selectedButton, userVal, correctVal)
            : normalizeAnswer(userVal) === normalizeAnswer(correctVal);

        if (questionInput) questionInput.disabled = true;
        if (btnSubmitQuestion) btnSubmitQuestion.disabled = true;

        if (isCorrect) {
            clearQuestionTimer();
            questionFeedback.className = 'feedback-msg success';
            questionFeedback.innerHTML = `<p class="msg-content"><i class="fa-solid fa-circle-check"></i> Correct. Gate decrypted successfully.</p>`;
            
            setTimeout(() => {
                modalQuestion.classList.remove('active');
                advanceGame();
            }, 1800);
        } else {
            const hintText = getQuestionHint(activeQuestion);
            questionFeedback.className = 'feedback-msg error';
            questionFeedback.innerHTML = `
                <p class="msg-content"><i class="fa-solid fa-circle-xmark"></i> Wrong answer. Try again.</p>
                <div class="wrong-answer-hint">
                    <i class="fa-solid fa-lightbulb"></i>
                    <span>${hintText}</span>
                </div>
            `;

            // On phones, keep the wrong-answer hint visible without changing the laptop layout.
            if (window.matchMedia && window.matchMedia('(max-width: 700px)').matches) {
                setTimeout(() => {
                    questionFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }, 80);
            }
            
            setTimeout(() => {
                if (hasOptions) {
                    renderOptionButtons(
                        questionOptionsContainer,
                        activeQuestion.options,
                        activeQuestion.answer,
                        (selected, button) => checkMainAnswer(selected, button),
                        false
                    );
                } else {
                    questionInput.disabled = false;
                    btnSubmitQuestion.disabled = false;
                    questionInput.focus();
                }
            }, 900);
        }
    }

    if (btnSubmitQuestion && questionInput) {
        btnSubmitQuestion.addEventListener('click', () => checkMainAnswer());

        questionInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                checkMainAnswer();
            }
        });
    }


    if (btnQuestionHint) {
        btnQuestionHint.addEventListener('click', showQuestionHint);
    }

    if (btnEliminateTwo) {
        btnEliminateTwo.addEventListener('click', eliminateTwoWrongOptions);
    }

    if (btnTimeFreeze) {
        btnTimeFreeze.addEventListener('click', useTimeFreeze);
    }

    /* ========================================================================== 
       GAME PROGRESSION LOGIC
       ========================================================================== */
    function advanceGame() {
        if (gameState.currentRoom < ROOMS_PER_STAGE) {
            gameState.currentRoom++;
            saveProgress();
            updateGameUI();
            generateRoom();
            return;
        }

        // Finishing 3 rooms clears the current stage. Keep the original game concept:
        // 6 stages, each stage contains 3 rooms.
        if (gameState.currentStage < TOTAL_STAGES) {
            lastClearedStage = gameState.currentStage;
            gameState.currentStage++;
            gameState.currentRoom = 1;
            saveProgress();
            updateGameUI();
            generateRoom();
            showMissionComplete('stage', lastClearedStage);
            return;
        }

        lastClearedStage = TOTAL_STAGES;
        gameState.stageProgress = 100;
        gameState.profileXP += 20;
        if (gameState.profileXP > 100) gameState.profileXP = 100;
        gameState.profileRank = calculateRank(gameState.profileXP);

        saveProgress();
        updateGameUI();
        updateProfileUI();
        showMissionComplete('final', TOTAL_STAGES);
    }

    function getMissionDeveloperName() {
        const authState = window.escapeProgrammerAuthState || {};
        if (authState.mode !== 'signed-in' || !authState.user) return '';

        const rawName = authState.developerName
            || authState.user.user_metadata?.developer_name
            || window.escapeProgrammerAuth?.getDeveloperName?.()
            || '';

        const cleanName = String(rawName || '')
            .trim()
            .replace(/\s+/g, ' ')
            .replace(/[^a-zA-Z0-9 _\-]/g, '')
            .slice(0, 18);

        return cleanName;
    }

    function showMissionComplete(mode = 'final', clearedStage = TOTAL_STAGES) {
        completionMode = mode;
        lastClearedStage = clearedStage;
        if (modalQuestion) modalQuestion.classList.remove('active');

        if (modalMissionComplete) {
            const kicker = modalMissionComplete.querySelector('.mission-kicker');
            const title = modalMissionComplete.querySelector('h2');
            const message = modalMissionComplete.querySelector('p');
            const stats = modalMissionComplete.querySelector('.mission-stats');
            const developerName = getMissionDeveloperName();
            const namedOperator = developerName ? `<strong>${developerName}</strong>` : 'operator';
            if (mode === 'stage') {
                if (kicker) kicker.textContent = `STAGE ${String(clearedStage).padStart(2, '0')}: CLEAR`;
                if (title) title.textContent = 'MISSION CHECKPOINT';
                if (message) message.innerHTML = `Great work, ${namedOperator}. You cleared <strong>3 rooms</strong> in Stage <strong>${clearedStage}</strong>. The next encrypted stage is ready.`;
                if (stats) stats.innerHTML = `
                    <div><strong>3/3</strong><span>Rooms Clear</span></div>
                    <div><strong>${clearedStage}/6</strong><span>Stages</span></div>
                    <div><strong>Unlocked</strong><span>Next Gate</span></div>
                `;
                if (btnCompleteMissionControl) btnCompleteMissionControl.innerHTML = `Continue to Stage ${gameState.currentStage} <i class="fa-solid fa-arrow-right"></i>`;
                if (btnCompleteRestart) btnCompleteRestart.textContent = 'Mission Control';
            } else {
                if (kicker) kicker.textContent = 'SYSTEM STATUS: CLEAR';
                if (title) title.textContent = 'MISSION COMPLETE';
                if (message) message.innerHTML = `Congratulations, ${namedOperator}. You cleared all <strong>6 stages</strong>, reached <strong>100%</strong> mission progress, and your <strong>Developer C++</strong> profile increased with a <strong>+20% XP bonus</strong>.`;
                if (stats) stats.innerHTML = `
                    <div><strong>100%</strong><span>Progress</span></div>
                    <div><strong>+20%</strong><span>XP Bonus</span></div>
                    <div><strong>Developer C++</strong><span>Upgraded</span></div>
                `;
                if (btnCompleteMissionControl) btnCompleteMissionControl.innerHTML = `Mission Control <i class="fa-solid fa-arrow-right"></i>`;
                if (btnCompleteRestart) btnCompleteRestart.textContent = 'Restart Mission';
            }

            modalMissionComplete.classList.add('active');
        }
    }

    function resetAfterMissionComplete(targetScreen = screenLevels) {
        if (modalMissionComplete) modalMissionComplete.classList.remove('active');
        gameState.currentStage = 1;
        gameState.currentRoom = 1;
        gameState.stageProgress = 0;
        gameState.usedQuestionIds = [];
        gameState.usedQuestionSignatures = [];
        saveProgress();
        updateGameUI();
        showScreen(targetScreen);
    }

    if (btnCompleteMissionControl) {
        btnCompleteMissionControl.addEventListener('click', () => {
            if (completionMode === 'stage') {
                if (modalMissionComplete) modalMissionComplete.classList.remove('active');
                showScreen(screenGame);
            } else {
                resetAfterMissionComplete(screenLevels);
            }
        });
    }

    if (btnCompleteRestart) {
        btnCompleteRestart.addEventListener('click', () => {
            if (completionMode === 'stage') {
                resetAfterMissionComplete(screenLevels);
            } else {
                if (modalMissionComplete) modalMissionComplete.classList.remove('active');
                startNewRun(gameState.currentLevel || 'beginner');
            }
        });
    }

    function calculateRank(xp) {
        if (xp >= 100) return 'كبير مهندسي C++ (Architect)';
        if (xp >= 80) return 'مطور محترف (Senior C++)';
        if (xp >= 60) return 'مطور متقدم (Mid-level C++)';
        if (xp >= 40) return 'مطور نشط (Junior C++)';
        if (xp >= 20) return 'مساعد مبرمج (Associate)';
        return 'متدرب C++ (Intern)';
    }

    /* ==========================================================================
       SUPABASE CLOUD SAVE
       ========================================================================== */
    let cloudSaveTimer = null;
    let cloudSaveBusy = false;
    let cloudLoadBusy = false;
    let cloudLoadedUserId = null;

    function getCloudAuthState() {
        return window.escapeProgrammerAuthState || { mode: 'guest', user: null };
    }

    function getCloudClient() {
        return window.escapeProgrammerSupabase || window.escapeProgrammerAuth?.getClient?.() || null;
    }

    function isCloudSaveAvailable() {
        const authState = getCloudAuthState();
        return !!getCloudClient() && authState.mode === 'signed-in' && !!authState.user?.id;
    }

    function collectDailySolvedState() {
        const solved = {};
        try {
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key && key.startsWith('escape_programmer_daily_solved_')) {
                    solved[key.replace('escape_programmer_daily_solved_', '')] = localStorage.getItem(key) === 'true';
                }
            }
        } catch (error) {
            console.warn('Could not read daily solved local state:', error);
        }
        return solved;
    }

    function applyDailySolvedState(dailySolved) {
        if (!dailySolved || typeof dailySolved !== 'object') return;
        try {
            Object.entries(dailySolved).forEach(([dateKey, solved]) => {
                if (solved) localStorage.setItem(`escape_programmer_daily_solved_${dateKey}`, 'true');
            });
        } catch (error) {
            console.warn('Could not apply daily solved cloud state:', error);
        }
    }

    function buildCloudPayload(user) {
        return {
            user_id: user.id,
            developer_xp: Number(gameState.profileXP || 0),
            developer_rank: gameState.profileRank || calculateRank(Number(gameState.profileXP || 0)),
            current_level: gameState.currentLevel || 'beginner',
            current_stage: Number(gameState.currentStage || 1),
            current_room: Number(gameState.currentRoom || 1),
            stage_progress: Number(gameState.stageProgress || 0),
            rewards: {
                fiftyFifty: Number(gameState.eliminators || 0),
                timeFreeze: Number(gameState.timeFreezes || 0),
                missionPlan: gameState.missionPlan || {},
                rewardPlan: gameState.rewardPlan || {},
                collectedRewards: gameState.collectedRewards || {},
                usedQuestionIds: Array.isArray(gameState.usedQuestionIds) ? gameState.usedQuestionIds : [],
                usedQuestionSignatures: Array.isArray(gameState.usedQuestionSignatures) ? gameState.usedQuestionSignatures : []
            },
            daily_solved: collectDailySolvedState(),
            updated_at: new Date().toISOString()
        };
    }

    function applyCloudProgress(data) {
        if (!data) return;
        const rewardData = data.rewards && typeof data.rewards === 'object' ? data.rewards : {};

        gameState.profileXP = Number(data.developer_xp ?? gameState.profileXP ?? 0);
        gameState.profileRank = data.developer_rank || calculateRank(gameState.profileXP);
        gameState.currentLevel = data.current_level || gameState.currentLevel || 'beginner';
        gameState.currentStage = Number(data.current_stage || gameState.currentStage || 1);
        gameState.currentRoom = Number(data.current_room || gameState.currentRoom || 1);
        gameState.stageProgress = Number(data.stage_progress ?? gameState.stageProgress ?? 0);

        gameState.eliminators = Number(rewardData.fiftyFifty ?? gameState.eliminators ?? 0);
        gameState.timeFreezes = Number(rewardData.timeFreeze ?? gameState.timeFreezes ?? 0);
        gameState.missionPlan = rewardData.missionPlan || gameState.missionPlan || {};
        gameState.rewardPlan = rewardData.rewardPlan || gameState.rewardPlan || {};
        gameState.collectedRewards = rewardData.collectedRewards || gameState.collectedRewards || {};
        gameState.usedQuestionIds = Array.isArray(rewardData.usedQuestionIds) ? rewardData.usedQuestionIds : (gameState.usedQuestionIds || []);
        gameState.usedQuestionSignatures = Array.isArray(rewardData.usedQuestionSignatures) ? rewardData.usedQuestionSignatures : (gameState.usedQuestionSignatures || []);

        if (!gameState.currentStage || gameState.currentStage > TOTAL_STAGES) gameState.currentStage = 1;
        if (!gameState.currentRoom || gameState.currentRoom > ROOMS_PER_STAGE) gameState.currentRoom = 1;
        ensureRunPlans(false);
        applyDailySolvedState(data.daily_solved);
    }

    function refreshAfterCloudLoad() {
        updateProfileUI();
        updatePowerupUI();
        updateGameUI();
        initDailyChallenge();
        if (screenGame && screenGame.classList.contains('active')) {
            generateRoom();
        }
    }

    async function loadCloudProgress(user) {
        if (!user?.id || !getCloudClient() || cloudLoadBusy) return;
        if (cloudLoadedUserId === user.id) return;

        cloudLoadBusy = true;
        try {
            const { data, error } = await getCloudClient()
                .from('user_progress')
                .select('*')
                .eq('user_id', user.id)
                .maybeSingle();

            if (error) {
                console.error('Cloud progress load failed:', error.message || error);
                return;
            }

            cloudLoadedUserId = user.id;

            if (data) {
                applyCloudProgress(data);
                saveProgress({ cloud: false });
                refreshAfterCloudLoad();
            } else {
                await saveCloudProgress(true);
            }
        } finally {
            cloudLoadBusy = false;
        }
    }

    function scheduleCloudSave() {
        if (!isCloudSaveAvailable() || cloudLoadBusy) return;
        clearTimeout(cloudSaveTimer);
        cloudSaveTimer = setTimeout(() => saveCloudProgress(false), 650);
    }

    async function saveCloudProgress(force = false) {
        if (!isCloudSaveAvailable() || cloudSaveBusy) return;
        if (!force && cloudLoadBusy) return;

        const authState = getCloudAuthState();
        const client = getCloudClient();
        const payload = buildCloudPayload(authState.user);

        cloudSaveBusy = true;
        try {
            const { error } = await client
                .from('user_progress')
                .upsert(payload, { onConflict: 'user_id' });

            if (error) {
                console.error('Cloud progress save failed:', error.message || error);
            }
        } finally {
            cloudSaveBusy = false;
        }
    }

    function handleAuthReadyForCloud(event) {
        const { mode, user } = event.detail || {};
        if (mode === 'signed-in' && user?.id) {
            loadCloudProgress(user);
        }
    }

    window.addEventListener('escape-programmer-auth-ready', handleAuthReadyForCloud);
    if (window.escapeProgrammerAuthState?.mode === 'signed-in' && window.escapeProgrammerAuthState.user) {
        loadCloudProgress(window.escapeProgrammerAuthState.user);
    }

    /* ==========================================================================
       PROFILE & STORAGE
       ========================================================================== */
    function saveProgress(options = {}) {
        localStorage.setItem('cpp_escape_room_state', JSON.stringify(gameState));
        if (options.cloud !== false) scheduleCloudSave();
    }

    function loadProgress() {
        const savedState = localStorage.getItem('cpp_escape_room_state');
        if (savedState) {
            try {
                gameState = JSON.parse(savedState);
                if (!gameState.currentStage || gameState.currentStage > TOTAL_STAGES) gameState.currentStage = 1;
                if (!gameState.currentRoom || gameState.currentRoom > ROOMS_PER_STAGE) gameState.currentRoom = 1;
                if (!gameState.missionPlan) gameState.missionPlan = {};
                if (!gameState.rewardPlan) gameState.rewardPlan = {};
                if (!gameState.collectedRewards) gameState.collectedRewards = {};
                if (typeof gameState.eliminators !== 'number') gameState.eliminators = 0;
                if (typeof gameState.timeFreezes !== 'number') gameState.timeFreezes = 0;
                if (!Array.isArray(gameState.usedQuestionIds)) gameState.usedQuestionIds = [];
                if (!Array.isArray(gameState.usedQuestionSignatures)) gameState.usedQuestionSignatures = [];
                ensureRunPlans(false);
            } catch (e) {
                console.error("Error loading localStorage progress", e);
            }
        }
    }

    function updateProfileUI() {
        if (devRankDisplay) devRankDisplay.textContent = gameState.profileRank;
        if (devXpValueDisplay) devXpValueDisplay.textContent = gameState.profileXP;
        if (devProgressBar) devProgressBar.style.width = `${gameState.profileXP}%`;
    }

    /* ==========================================================================
       EXIT GAME DOOR (Secure exit block implementation)
       ========================================================================== */
    window.addEventListener('beforeunload', (e) => {
        // Only warn while the player is actively inside a room.
        if (screenGame.classList.contains('active')) {
            e.preventDefault();
            e.returnValue = '';
        }
    });

    btnTriggerExit.addEventListener('click', () => {
        closeMenu();
        openExitLockModal();
    });

    btnCancelExit.addEventListener('click', () => {
        modalExitLock.classList.remove('active');
    });

    function openExitLockModal() {
        const exitQuestions = window.questionsDatabase.exit;
        const randomIndex = Math.floor(Math.random() * exitQuestions.length);
        activeExitQuestion = exitQuestions[randomIndex];

        exitCodeDisplay.textContent = activeExitQuestion.code;
        exitQuestionDisplay.textContent = activeExitQuestion.question;
        exitFeedback.className = 'feedback-msg hidden';

        // Prefer multiple-choice answers for the exit lock.
        // Text input remains only as a fallback if a future question has no options.
        if (activeExitQuestion.options && activeExitQuestion.options.length > 0) {
            if (exitInputArea) exitInputArea.style.display = 'none';
            renderOptionButtons(
                exitOptionsContainer,
                activeExitQuestion.options,
                activeExitQuestion.answer,
                (selectedValue, selectedButton) => checkExitAnswer(selectedValue, selectedButton),
                false
            );
        } else {
            if (exitOptionsContainer) exitOptionsContainer.innerHTML = '';
            if (exitInputArea) exitInputArea.style.display = 'block';
            exitInput.value = '';
            exitInput.disabled = false;
            btnSubmitExit.disabled = false;
            setTimeout(() => exitInput.focus(), 100);
        }

        modalExitLock.classList.add('active');
    }

    function checkExitAnswer(selectedValue = null, selectedButton = null) {
        const hasOptions = activeExitQuestion.options && activeExitQuestion.options.length > 0;
        const userVal = selectedValue ?? (exitInput ? exitInput.value : '');
        const correctVal = activeExitQuestion.answer;
        const isCorrect = hasOptions
            ? markSelectedOption(exitOptionsContainer, selectedButton, userVal, correctVal)
            : normalizeAnswer(userVal) === normalizeAnswer(correctVal);

        if (exitInput) exitInput.disabled = true;
        if (btnSubmitExit) btnSubmitExit.disabled = true;

        if (isCorrect) {
            exitFeedback.className = 'feedback-msg success';
            exitFeedback.innerHTML = `<p class="msg-content"><i class="fa-solid fa-circle-check"></i> إجابة صحيحة! تم فك قفل الخروج بأمان.</p>`;

            setTimeout(() => {
                modalExitLock.classList.remove('active');
                executeSystemShutdown();
            }, 1400);
        } else {
            exitFeedback.className = 'feedback-msg error';
            exitFeedback.innerHTML = `<p class="msg-content"><i class="fa-solid fa-circle-xmark"></i> الإجابة غلط. جرّب خياراً آخر بدون ما نكشف الحل.</p>`;

            setTimeout(() => {
                exitFeedback.className = 'feedback-msg hidden';
                if (hasOptions) {
                    renderOptionButtons(
                        exitOptionsContainer,
                        activeExitQuestion.options,
                        activeExitQuestion.answer,
                        (selected, button) => checkExitAnswer(selected, button),
                        false
                    );
                } else {
                    exitInput.disabled = false;
                    btnSubmitExit.disabled = false;
                    exitInput.focus();
                }
            }, 1600);
        }
    }

    if (btnSubmitExit && exitInput) {
        btnSubmitExit.addEventListener('click', () => checkExitAnswer());

        exitInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                checkExitAnswer();
            }
        });
    }

    function executeSystemShutdown() {
        const shutdownScreen = document.createElement('div');
        shutdownScreen.style.position = 'fixed';
        shutdownScreen.style.top = '0';
        shutdownScreen.style.left = '0';
        shutdownScreen.style.width = '100vw';
        shutdownScreen.style.height = '100vh';
        shutdownScreen.style.background = '#000000';
        shutdownScreen.style.color = '#00d2ff';
        shutdownScreen.style.fontFamily = 'Outfit, monospace';
        shutdownScreen.style.display = 'flex';
        shutdownScreen.style.flexDirection = 'column';
        shutdownScreen.style.justifyContent = 'center';
        shutdownScreen.style.alignItems = 'center';
        shutdownScreen.style.zIndex = '99999';
        shutdownScreen.style.padding = '30px';
        shutdownScreen.style.textAlign = 'center';

        shutdownScreen.innerHTML = `
            <div style="font-size: 50px; margin-bottom: 20px; color: #10b981;">
                <i class="fa-solid fa-circle-check"></i>
            </div>
            <h1 style="font-size: 28px; margin-bottom: 15px; letter-spacing: 2px;">PROCESS TERMINATED</h1>
            <p style="font-size: 14px; color: #94a3b8; max-width: 500px; margin-bottom: 30px; line-height: 1.6;">
                تم فك تشفير الكود وإغلاق النظام بنجاح. لقد تم حفظ نسبة تطوير المبرمج (Programmer Development) الخاصة بك بأمان في المتصفح. يمكنك إغلاق علامة تبويب المتصفح الآن.
            </p>
            <div style="font-size: 12px; color: #334155;">
                antigravity_core_process_exit: status 0
            </div>
        `;

        document.body.appendChild(shutdownScreen);

        setTimeout(() => {
            window.close();
        }, 3000);
    }
});
