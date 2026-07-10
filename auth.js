/**
 * Escape Programmer - Supabase Auth Gate
 * Front-end only authentication layer for GitHub Pages/static hosting.
 */
(function () {
    const SUPABASE_URL = 'https://dxmauwyqxjhhqpjlnfps.supabase.co';
    const SUPABASE_ANON_KEY = 'sb_publishable_icKoQJ8fWdNz--dYUHWi_A_rSeh7BfB';

    const GUEST_KEY = 'escape_programmer_guest_mode';
    const AUTH_MODE_KEY = 'escape_programmer_auth_mode';
    const AUTH_EMAIL_KEY = 'escape_programmer_auth_email';
    const AUTH_USER_ID_KEY = 'escape_programmer_auth_user_id';
    const DEV_NAME_PREFIX = 'escape_programmer_developer_name_';

    let supabaseClient = null;
    let authBusy = false;
    let currentAuthMode = 'locked';
    let currentAuthUser = null;

    function publishAuthState(mode, user = null) {
        currentAuthMode = mode;
        currentAuthUser = user || null;
        const developerName = mode === 'signed-in' && user ? getDeveloperName(user) : '';
        window.escapeProgrammerAuthState = { mode, user: user || null, developerName };
        window.escapeProgrammerCurrentUser = user || null;
        window.escapeProgrammerDeveloperName = developerName;
        window.dispatchEvent(new CustomEvent('escape-programmer-auth-ready', {
            detail: { mode, user: user || null, developerName }
        }));
    }


    function $(id) {
        return document.getElementById(id);
    }

    function setMessage(message, type = 'info') {
        const box = $('auth-message');
        if (!box) return;
        box.textContent = message || '';
        box.className = `auth-message ${message ? 'show' : ''} ${type}`;
    }

    function setBusy(isBusy) {
        authBusy = isBusy;
        ['btn-auth-login', 'btn-auth-signup', 'btn-auth-guest', 'btn-auth-reset', 'btn-save-developer-name'].forEach(id => {
            const el = $(id);
            if (el) el.disabled = isBusy;
        });
    }

    function createClientIfAvailable() {
        if (!window.supabase || !window.supabase.createClient) {
            setMessage('Supabase SDK did not load. You can still continue as guest.', 'warning');
            return null;
        }

        return window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
            auth: {
                persistSession: true,
                autoRefreshToken: true,
                detectSessionInUrl: true
            }
        });
    }


    function sanitizeDeveloperName(rawName) {
        return String(rawName || '')
            .trim()
            .replace(/\s+/g, ' ')
            .replace(/[^a-zA-Z0-9 _\-]/g, '')
            .slice(0, 18);
    }

    function getUserNameStorageKey(user) {
        return `${DEV_NAME_PREFIX}${user?.id || 'guest'}`;
    }

    function getDeveloperName(user) {
        if (!user) return '';
        const metadataName = sanitizeDeveloperName(user.user_metadata?.developer_name || user.user_metadata?.display_name || user.user_metadata?.name);
        if (metadataName) return metadataName;
        try {
            return sanitizeDeveloperName(localStorage.getItem(getUserNameStorageKey(user)) || '');
        } catch (_error) {
            return '';
        }
    }

    function getEmailFallbackName(user) {
        const emailPrefix = String(user?.email || '').split('@')[0] || 'Operator';
        return sanitizeDeveloperName(emailPrefix.replace(/[._-]+/g, ' ')) || 'Operator';
    }

    function setDeveloperNameForUser(user, name) {
        const cleanName = sanitizeDeveloperName(name) || getEmailFallbackName(user);
        if (user) {
            user.user_metadata = { ...(user.user_metadata || {}), developer_name: cleanName };
            try { localStorage.setItem(getUserNameStorageKey(user), cleanName); } catch (_error) {}
        }
        window.escapeProgrammerDeveloperName = cleanName;
        return cleanName;
    }

    function getDisplayDeveloperName(user) {
        return getDeveloperName(user) || getEmailFallbackName(user);
    }

    function setNamingMode(enabled) {
        const card = document.querySelector('.auth-card');
        const panel = $('developer-name-panel');
        card?.classList.toggle('naming-mode', !!enabled);
        panel?.classList.toggle('hidden', !enabled);
        if (enabled) {
            const input = $('developer-name-input');
            if (input) {
                input.value = getDeveloperName(currentAuthUser) || '';
                setTimeout(() => input.focus(), 80);
            }
        }
    }

    function openDeveloperNameGate(user) {
        currentAuthUser = user || null;
        document.body.classList.remove('auth-checking');
        document.body.classList.add('auth-locked');
        document.body.classList.remove('auth-ready');
        const screen = $('auth-screen');
        if (screen) screen.classList.remove('hidden');
        setNamingMode(true);
        setMessage('Choose your Developer Name to personalize your mission profile.', 'info');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    async function ensureDeveloperNameThenUnlock(user) {
        if (!user) return openAuthGate();
        const name = getDeveloperName(user);
        if (!name) {
            openDeveloperNameGate(user);
            return;
        }
        setDeveloperNameForUser(user, name);
        unlockGame('signed-in', user);
    }

    async function handleDeveloperNameSubmit(event) {
        event.preventDefault();
        if (authBusy || !currentAuthUser) return;
        const input = $('developer-name-input');
        const cleanName = sanitizeDeveloperName(input?.value || '');
        if (cleanName.length < 2) {
            setMessage('Developer Name must be at least 2 characters.', 'error');
            return;
        }

        setBusy(true);
        setMessage('Saving your Developer Name...', 'info');
        let updatedUser = currentAuthUser;
        if (supabaseClient) {
            const { data, error } = await supabaseClient.auth.updateUser({
                data: { developer_name: cleanName }
            });
            if (error) {
                console.warn('Could not save Developer Name to Supabase metadata:', error.message || error);
            } else if (data?.user) {
                updatedUser = data.user;
            }
        }
        setBusy(false);

        setDeveloperNameForUser(updatedUser, cleanName);
        setNamingMode(false);
        setMessage('', 'info');
        unlockGame('signed-in', updatedUser);
    }

    function updateMenuAccount(mode, user) {
        const label = $('auth-user-label');
        const email = $('auth-user-email');
        const switchBtn = $('btn-auth-switch');
        const logoutBtn = $('btn-auth-logout');

        if (mode === 'signed-in' && user) {
            const developerName = getDisplayDeveloperName(user);
            if (label) label.textContent = developerName;
            if (email) {
                email.innerHTML = `${user.email || 'Supabase player'}<span class="auth-user-name-line">Account Linked</span>`;
            }
            if (switchBtn) switchBtn.textContent = 'Switch';
            if (logoutBtn) logoutBtn.textContent = 'Logout';
            return;
        }

        if (label) label.textContent = 'Guest Mode';
        if (email) email.textContent = 'Playing without account';
        if (switchBtn) switchBtn.textContent = 'Sign In';
        if (logoutBtn) logoutBtn.textContent = 'Reset Guest';
    }

    function openAuthGate(message = '') {
        document.body.classList.remove('auth-checking');
        document.body.classList.add('auth-locked');
        document.body.classList.remove('auth-ready');
        const screen = $('auth-screen');
        if (screen) screen.classList.remove('hidden');
        setNamingMode(false);
        if (message) setMessage(message, 'info');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function unlockGame(mode, user = null) {
        localStorage.setItem(AUTH_MODE_KEY, mode);

        if (mode === 'signed-in' && user) {
            localStorage.removeItem(GUEST_KEY);
            localStorage.setItem(AUTH_EMAIL_KEY, user.email || '');
            localStorage.setItem(AUTH_USER_ID_KEY, user.id || '');
        } else {
            localStorage.setItem(GUEST_KEY, 'true');
            localStorage.setItem(AUTH_EMAIL_KEY, 'guest');
            localStorage.setItem(AUTH_USER_ID_KEY, 'guest');
        }

        setNamingMode(false);
        publishAuthState(mode, user);
        updateMenuAccount(mode, user);
        setMessage('', 'info');
        document.body.classList.remove('auth-checking');
        document.body.classList.remove('auth-locked');
        document.body.classList.add('auth-ready');
        const screen = $('auth-screen');
        if (screen) screen.classList.add('hidden');
    }

    function activateTab(tabName) {
        document.querySelectorAll('[data-auth-tab]').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.authTab === tabName);
        });
        document.querySelectorAll('[data-auth-form]').forEach(form => {
            form.classList.toggle('active', form.dataset.authForm === tabName);
        });
        setMessage('', 'info');
    }

    function getCurrentEmailInput() {
        const loginEmail = $('auth-login-email')?.value.trim();
        const signupEmail = $('auth-signup-email')?.value.trim();
        return loginEmail || signupEmail || '';
    }

    async function handleLogin(event) {
        event.preventDefault();
        if (authBusy || !supabaseClient) {
            setMessage('Auth service is not ready. Try guest mode or refresh the page.', 'error');
            return;
        }

        const email = $('auth-login-email')?.value.trim();
        const password = $('auth-login-password')?.value;
        if (!email || !password) {
            setMessage('Enter your email and password first.', 'error');
            return;
        }

        setBusy(true);
        setMessage('Checking secure access...', 'info');
        const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
        setBusy(false);

        if (error) {
            setMessage(error.message || 'Login failed. Check your credentials.', 'error');
            return;
        }

        await ensureDeveloperNameThenUnlock(data.user);
    }

    async function handleSignup(event) {
        event.preventDefault();
        if (authBusy || !supabaseClient) {
            setMessage('Auth service is not ready. Try guest mode or refresh the page.', 'error');
            return;
        }

        const email = $('auth-signup-email')?.value.trim();
        const password = $('auth-signup-password')?.value;
        if (!email || !password) {
            setMessage('Enter an email and password first.', 'error');
            return;
        }
        if (password.length < 6) {
            setMessage('Password must be at least 6 characters.', 'error');
            return;
        }

        setBusy(true);
        setMessage('Creating secure player account...', 'info');
        const { data, error } = await supabaseClient.auth.signUp({
            email,
            password,
            options: {
                emailRedirectTo: window.location.href.split('#')[0]
            }
        });
        setBusy(false);

        if (error) {
            setMessage(error.message || 'Could not create account.', 'error');
            return;
        }

        if (data.session && data.user) {
            await ensureDeveloperNameThenUnlock(data.user);
            return;
        }

        setMessage('Account created. Check your email to confirm it, then log in.', 'success');
        activateTab('login');
        const loginEmail = $('auth-login-email');
        if (loginEmail) loginEmail.value = email;
    }

    async function handlePasswordReset() {
        if (authBusy || !supabaseClient) {
            setMessage('Auth service is not ready. Try again after refresh.', 'error');
            return;
        }

        const email = getCurrentEmailInput();
        if (!email) {
            setMessage('Type your email first, then press reset.', 'error');
            return;
        }

        setBusy(true);
        setMessage('Sending password reset link...', 'info');
        const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
            redirectTo: window.location.href.split('#')[0]
        });
        setBusy(false);

        if (error) {
            setMessage(error.message || 'Could not send reset link.', 'error');
            return;
        }
        setMessage('Reset link sent. Check your inbox.', 'success');
    }

    async function logoutOrReset() {
        localStorage.removeItem(GUEST_KEY);
        localStorage.removeItem(AUTH_MODE_KEY);
        localStorage.removeItem(AUTH_EMAIL_KEY);
        localStorage.removeItem(AUTH_USER_ID_KEY);

        if (supabaseClient) {
            await supabaseClient.auth.signOut();
        }

        updateMenuAccount('guest', null);
        openAuthGate('You have left the mission access layer. Login or continue as guest.');
    }

    function bindEvents() {
        document.querySelectorAll('[data-auth-tab]').forEach(btn => {
            btn.addEventListener('click', () => activateTab(btn.dataset.authTab));
        });

        $('auth-login-form')?.addEventListener('submit', handleLogin);
        $('auth-signup-form')?.addEventListener('submit', handleSignup);
        $('developer-name-form')?.addEventListener('submit', handleDeveloperNameSubmit);
        $('btn-auth-guest')?.addEventListener('click', () => unlockGame('guest'));
        $('btn-auth-reset')?.addEventListener('click', handlePasswordReset);
        $('btn-auth-switch')?.addEventListener('click', () => openAuthGate('Login with a different account or continue as guest.'));
        $('btn-auth-logout')?.addEventListener('click', logoutOrReset);
    }

    async function initAuth() {
        bindEvents();
        supabaseClient = createClientIfAvailable();
        window.escapeProgrammerSupabase = supabaseClient;
        window.escapeProgrammerAuth = {
            getClient: () => supabaseClient,
            getCurrentUser: () => currentAuthUser,
            getMode: () => currentAuthMode,
            getDeveloperName: () => currentAuthUser ? getDeveloperName(currentAuthUser) : '',
            isSignedIn: () => currentAuthMode === 'signed-in' && !!currentAuthUser
        };

        // Guest mode should open instantly even if internet/CDN auth is slow.
        if (localStorage.getItem(GUEST_KEY) === 'true') {
            unlockGame('guest');
        }

        if (!supabaseClient) {
            if (localStorage.getItem(GUEST_KEY) !== 'true') {
                openAuthGate('Supabase auth could not load. Continue as guest to play now.');
            }
            return;
        }

        const { data, error } = await supabaseClient.auth.getSession();
        if (error) {
            console.warn('Auth session check failed:', error.message);
        }

        if (data?.session?.user) {
            await ensureDeveloperNameThenUnlock(data.session.user);
        } else if (localStorage.getItem(GUEST_KEY) !== 'true') {
            openAuthGate();
        } else {
            unlockGame('guest');
        }

        supabaseClient.auth.onAuthStateChange((_event, session) => {
            if (session?.user) {
                ensureDeveloperNameThenUnlock(session.user);
            }
        });
    }

    document.addEventListener('DOMContentLoaded', initAuth);
})();
