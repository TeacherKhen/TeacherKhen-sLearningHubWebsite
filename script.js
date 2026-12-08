/* =========================================================
   TEACHER KHEN'S LEARNING HUB
   GENERAL WEBSITE FUNCTIONS + SUPABASE AUTHENTICATION
   + PAYPAL PREMIUM SUBSCRIPTIONS
   ========================================================= */


/* =========================================================
   SUPABASE CONFIGURATION
   ========================================================= */

const SUPABASE_URL =
    "https://onigbrcsfcbuporhylxv.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_MMXsHQKzKYn0mAA3MQOlWA_pEdCS-r3";

const supabaseClient =
    window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_PUBLISHABLE_KEY
    );


/* =========================================================
   PREMIUM PRICING
   Change these values anytime in the future.
   ========================================================= */

const PREMIUM_PRICING = {

    monthly: {
        price: 4,
        label: "$4 / month",
        period: "month"
    },

    yearly: {
        price: 20,
        label: "$20 / year",
        period: "year"
    }

};


/* =========================================================
   CURRENT USER / MEMBERSHIP
   ========================================================= */

let currentUser = null;
let currentMembership = null;


/* =========================================================
   SELECTED PREMIUM PLAN
   ========================================================= */

let selectedPremiumPlan = "monthly";


/* =========================================================
   WEBSITE COLORS
   ========================================================= */

const colors = [
    '#29abe2',
    '#f06eaa',
    '#009245',
    '#fbb03b',
    '#b481f1'
];


const titleText =
    "Teacher Khen's Learning Hub";


/* =========================================================
   GENERATE COLORFUL WEBSITE TITLE
   ========================================================= */

function generateTitle() {

    const titleContainer =
        document.getElementById(
            'main-title'
        );

    if (!titleContainer) {
        return;
    }

    titleContainer.innerHTML = "";

    let colorIndex = 0;

    titleText
        .split(' ')
        .forEach(function(word, wIdx) {

            const wordSpan =
                document.createElement(
                    'span'
                );

            wordSpan.style.whiteSpace =
                "nowrap";

            [...word].forEach(function(char) {

                const span =
                    document.createElement(
                        'span'
                    );

                span.className =
                    'letter';

                span.textContent =
                    char;

                span.style.color =
                    colors[
                        colorIndex %
                        colors.length
                    ];

                wordSpan.appendChild(
                    span
                );

                colorIndex++;

            });

            titleContainer.appendChild(
                wordSpan
            );

            if (
                wIdx <
                titleText.split(' ').length - 1
            ) {

                const space =
                    document.createElement(
                        'span'
                    );

                space.innerHTML =
                    "&nbsp;";

                titleContainer.appendChild(
                    space
                );

            }

        });

}


/* =========================================================
   ENTER WEBSITE
   ========================================================= */

function enterSite() {

    const sound =
        document.getElementById(
            'welcome-sound'
        );

    if (sound) {

        sound.play()
            .catch(function() {});

    }

    const welcome =
        document.getElementById(
            'welcome-overlay'
        );

    if (welcome) {

        welcome.style.transform =
            "translateY(-100%)";

    }

}


/* =========================================================
   REMINDER MODAL
   ========================================================= */

function toggleReminder(show) {

    const overlay =
        document.getElementById(
            'reminder-overlay'
        );

    if (!overlay) {
        return;
    }

    if (show) {

        overlay.classList.add(
            'active'
        );

        document.body.classList.add(
            'modal-open'
        );

    } else {

        overlay.classList.remove(
            'active'
        );

        document.body.classList.remove(
            'modal-open'
        );

    }

}


/* =========================================================
   DONATE MODAL
   ========================================================= */

function toggleDonateModal(show) {

    const overlay =
        document.getElementById(
            'donate-modal'
        );

    if (!overlay) {
        return;
    }

    if (show) {

        overlay.classList.add(
            'active'
        );

        document.body.classList.add(
            'modal-open'
        );

    } else {

        overlay.classList.remove(
            'active'
        );

        document.body.classList.remove(
            'modal-open'
        );

    }

}


/* =========================================================
   FOOTER INFORMATION POPUPS
   ========================================================= */

function openFooterInfo(id) {

    const overlay =
        document.getElementById(id);

    if (!overlay) {
        return;
    }

    document
        .querySelectorAll(
            '.footer-info-overlay'
        )
        .forEach(function(item) {

            item.classList.remove(
                'active'
            );

        });

    overlay.classList.add(
        'active'
    );

    document.body.classList.add(
        'modal-open'
    );

}


function closeFooterInfo(event) {

    if (
        event &&
        event.target &&
        event.target.closest &&
        event.target.closest(
            '.footer-info-card'
        )
    ) {

        return;

    }

    document
        .querySelectorAll(
            '.footer-info-overlay'
        )
        .forEach(function(overlay) {

            overlay.classList.remove(
                'active'
            );

        });

    document.body.classList.remove(
        'modal-open'
    );

}


/* =========================================================
   AUTH MODAL
   ========================================================= */

function openAuthModal() {

    const modal =
        document.getElementById(
            'auth-modal'
        );

    if (!modal) {
        return;
    }

    modal.classList.add(
        'active'
    );

    document.body.classList.add(
        'modal-open'
    );

    showLoginForm();

}


function closeAuthModal() {

    const modal =
        document.getElementById(
            'auth-modal'
        );

    if (!modal) {
        return;
    }

    modal.classList.remove(
        'active'
    );

    document.body.classList.remove(
        'modal-open'
    );

    clearAuthMessage();

}


function showLoginForm() {

    const loginForm =
        document.getElementById(
            'loginForm'
        );

    const signupForm =
        document.getElementById(
            'signupForm'
        );

    if (loginForm) {

        loginForm.style.display =
            'block';

    }

    if (signupForm) {

        signupForm.style.display =
            'none';

    }

    const title =
        document.getElementById(
            'authTitle'
        );

    const subtitle =
        document.getElementById(
            'authSubtitle'
        );

    if (title) {

        title.textContent =
            'Welcome Back!';

    }

    if (subtitle) {

        subtitle.textContent =
            'Log in to your Teacher Khen account.';

    }

    clearAuthMessage();

}


function showSignupForm() {

    const loginForm =
        document.getElementById(
            'loginForm'
        );

    const signupForm =
        document.getElementById(
            'signupForm'
        );

    if (loginForm) {

        loginForm.style.display =
            'none';

    }

    if (signupForm) {

        signupForm.style.display =
            'block';

    }

    const title =
        document.getElementById(
            'authTitle'
        );

    const subtitle =
        document.getElementById(
            'authSubtitle'
        );

    if (title) {

        title.textContent =
            'Create Your Account';

    }

    if (subtitle) {

        subtitle.textContent =
            'Create an account for Teacher Khen\'s Learning Hub.';

    }

    clearAuthMessage();

}


/* =========================================================
   AUTH MESSAGE
   ========================================================= */

function showAuthMessage(
    message,
    type = 'info'
) {

    const messageBox =
        document.getElementById(
            'authMessage'
        );

    if (!messageBox) {
        return;
    }

    messageBox.textContent =
        message;

    messageBox.className =
        'auth-message ' + type;

}


function clearAuthMessage() {

    const messageBox =
        document.getElementById(
            'authMessage'
        );

    if (!messageBox) {
        return;
    }

    messageBox.textContent =
        '';

    messageBox.className =
        'auth-message';

}


/* =========================================================
   SIGN UP
   ========================================================= */

async function signupUser() {

    const email =
        document
            .getElementById(
                'signupEmail'
            )
            .value
            .trim();

    const password =
        document
            .getElementById(
                'signupPassword'
            )
            .value;

    const confirmPassword =
        document
            .getElementById(
                'signupPasswordConfirm'
            )
            .value;

    if (!email || !password) {

        showAuthMessage(
            'Please enter your email and password.',
            'error'
        );

        return;

    }

    if (password.length < 6) {

        showAuthMessage(
            'Password must be at least 6 characters.',
            'error'
        );

        return;

    }

    if (
        password !==
        confirmPassword
    ) {

        showAuthMessage(
            'Passwords do not match.',
            'error'
        );

        return;

    }

    showAuthMessage(
        'Creating your account...',
        'info'
    );

    const {
        data,
        error
    } =
         await supabaseClient.auth.signUp({
             email: email,
             password: password,
             options: {
                 emailRedirectTo: 'https://teacherkhen.com/email-confirmed.html'
             }
         });


    if (error) {

        console.error(
            'Signup error:',
            error
        );

        showAuthMessage(
            error.message,
            'error'
        );

        return;

    }

    console.log(
        'Signup successful:',
        data
    );

    if (
        data.user &&
        !data.session
    ) {

        showAuthMessage(
            'Account created! Please check your email and confirm your account before logging in.',
            'success'
        );

    } else {

        showAuthMessage(
            'Account created successfully!',
            'success'
        );

    }

}


/* =========================================================
   LOGIN
   ========================================================= */

async function loginUser() {

    const email =
        document
            .getElementById(
                'loginEmail'
            )
            .value
            .trim();

    const password =
        document
            .getElementById(
                'loginPassword'
            )
            .value;

    if (!email || !password) {

        showAuthMessage(
            'Please enter your email and password.',
            'error'
        );

        return;

    }

    showAuthMessage(
        'Logging in...',
        'info'
    );

    const {
        data,
        error
    } =
        await supabaseClient.auth.signInWithPassword({

            email: email,

            password: password

        });

    if (error) {

        console.error(
            'Login error:',
            error
        );

        showAuthMessage(
            error.message,
            'error'
        );

        return;

    }

    console.log(
        'Login successful:',
        data
    );

    showAuthMessage(
        'Login successful!',
        'success'
    );

    if (
        data.session &&
        data.session.user
    ) {

        updateAuthUI(
            data.session.user
        );

        await loadMembership(
            data.session.user
        );

        updateMembershipUI();

        generateGames();

    }

    setTimeout(
        function() {

            closeAuthModal();

        },
        700
    );

}


/* =========================================================
   LOGOUT
   ========================================================= */

async function logoutUser() {

    const {
        error
    } =
        await supabaseClient.auth.signOut();

    if (error) {

        console.error(
            'Logout error:',
            error
        );

        return;

    }

    currentUser = null;

    currentMembership = null;

    updateAuthUI(null);

    generateGames();

}


/* =========================================================
   UPDATE LOGIN / ACCOUNT UI
   ========================================================= */

function updateAuthUI(user) {

    const loginBtn =
        document.getElementById(
            'loginBtn'
        );

    const userAccount =
        document.getElementById(
            'userAccount'
        );

    const userEmail =
        document.getElementById(
            'userEmail'
        );

    if (!loginBtn || !userAccount) {
        return;
    }

    if (user) {

        currentUser =
            user;

        loginBtn.style.display =
            'none';

        userAccount.style.display =
            'flex';

        if (userEmail) {

            userEmail.textContent =
                user.email || 'Account';

        }

        updateMembershipUI();

    } else {

        currentUser =
            null;

        currentMembership =
            null;

        loginBtn.style.display =
            'flex';

        userAccount.style.display =
            'none';

        updateMembershipUI();

    }

}


/* =========================================================
   PREMIUM MEMBERSHIP CHECK
   ========================================================= */

function isPremiumMember() {

    if (
        !currentUser ||
        !currentMembership
    ) {

        return false;

    }

    /*
       Supported Premium plan values:

       monthly
       yearly
       premium

       "premium" is kept for your
       existing manually-created Premium account.
    */

    const validPremiumPlans = [
        "monthly",
        "yearly",
        "premium"
    ];

    const membershipPlan =
        String(
            currentMembership.plan || ""
        )
            .trim()
            .toLowerCase();

    const membershipStatus =
        String(
            currentMembership.status || ""
        )
            .trim()
            .toLowerCase();

    const hasPremiumPlan =
        validPremiumPlans.includes(
            membershipPlan
        );

    const isActive =
        membershipStatus ===
        "active";

    if (
        !hasPremiumPlan ||
        !isActive
    ) {

        return false;

    }

    /*
       Check expiration date.

       If expires_at exists and is already
       past, Premium access is removed.
    */

    if (
        currentMembership.expires_at
    ) {

        const expiration =
            new Date(
                currentMembership.expires_at
            );

        const now =
            new Date();

        if (
            Number.isNaN(
                expiration.getTime()
            )
        ) {

            console.warn(
                "Invalid membership expiration date:",
                currentMembership.expires_at
            );

            return false;

        }

        if (
            expiration <= now
        ) {

            return false;

        }

    }

    return true;

}


/* =========================================================
   UPDATE MEMBERSHIP UI
   ========================================================= */

function updateMembershipUI() {

    const userPlan =
        document.getElementById(
            'userPlan'
        );

    const upgradeButton =
        document.getElementById(
            'upgradeAccountBtn'
        );

    if (!userPlan) {
        return;
    }

    console.log(
        "================================="
    );

    console.log(
        "UPDATING MEMBERSHIP UI"
    );

    console.log(
        "Current user:",
        currentUser
    );

    console.log(
        "Current membership:",
        currentMembership
    );

    const premiumAccess =
        isPremiumMember();

    console.log(
        "⭐ Premium access:",
        premiumAccess
    );

    if (!currentUser) {

        userPlan.textContent =
            'FREE MEMBER';

        userPlan.classList.remove(
            'premium-member'
        );

        if (upgradeButton) {

            upgradeButton.style.display =
                'none';

        }

        return;

    }

    if (premiumAccess) {

        console.log(
            "⭐ PREMIUM ACCESS CONFIRMED"
        );

        userPlan.textContent =
            '⭐ PREMIUM MEMBER';

        userPlan.classList.add(
            'premium-member'
        );

        if (upgradeButton) {

            upgradeButton.style.display =
                'none';

        }

        return;

    }

    let isExpired =
        false;

    if (
        currentMembership &&
        currentMembership.expires_at
    ) {

        const expiration =
            new Date(
                currentMembership.expires_at
            );

        const now =
            new Date();

        if (
            !Number.isNaN(
                expiration.getTime()
            ) &&
            expiration <= now
        ) {

            isExpired =
                true;

        }

    }

    if (isExpired) {

        userPlan.textContent =
            'FREE MEMBER • EXPIRED';

    } else {

        userPlan.textContent =
            'FREE MEMBER';

    }

    userPlan.classList.remove(
        'premium-member'
    );

    if (upgradeButton) {

        upgradeButton.style.display =
            'flex';

    }

}


/* =========================================================
   LOAD MEMBERSHIP
   ========================================================= */

async function loadMembership(user) {

    if (!user) {

        console.log(
            "No user supplied to loadMembership()."
        );

        currentMembership =
            null;

        updateMembershipUI();

        return null;

    }

    console.log(
        "================================="
    );

    console.log(
        "LOADING MEMBERSHIP"
    );

    console.log(
        "User email:",
        user.email
    );

    console.log(
        "User ID:",
        user.id
    );

    console.log(
        "================================="
    );

    const {
        data,
        error
    } =
        await supabaseClient
            .from(
                "learning_hub_memberships"
            )
            .select(
                "id, user_id, plan, status, expires_at, created_at, email"
            )
            .eq(
                "user_id",
                user.id
            )
            .maybeSingle();

    if (error) {

        console.error(
            "❌ MEMBERSHIP ERROR:",
            error
        );

        currentMembership =
            null;

        updateMembershipUI();

        return null;

    }

    console.log(
        "✅ MEMBERSHIP DATA:",
        data
    );

    currentMembership =
        data || null;

    updateMembershipUI();

    return currentMembership;

}


/* =========================================================
   CHECK CURRENT SESSION
   ========================================================= */

async function checkAuthSession() {

    console.log(
        "Checking current Supabase session..."
    );

    const {
        data,
        error
    } =
        await supabaseClient.auth.getSession();

    if (error) {

        console.error(
            'Session error:',
            error
        );

        updateAuthUI(null);

        generateGames();

        return;

    }

    const session =
        data.session;

    if (session) {

        console.log(
            "Existing session found:",
            session.user.email
        );

        updateAuthUI(
            session.user
        );

        await loadMembership(
            session.user
        );

        generateGames();

    } else {

        console.log(
            "No active session."
        );

        updateAuthUI(
            null
        );

        generateGames();

    }

}


/* =========================================================
   LISTEN FOR LOGIN / LOGOUT CHANGES
   ========================================================= */

supabaseClient.auth.onAuthStateChange(
    function(event, session) {

        console.log(
            'Auth event:',
            event
        );

        updateAuthUI(
            session
                ? session.user
                : null
        );

        if (
            session &&
            session.user
        ) {

            setTimeout(
                async function() {

                    await loadMembership(
                        session.user
                    );

                    updateMembershipUI();

                    generateGames();

                },
                0
            );

        } else {

            currentMembership =
                null;

            updateMembershipUI();

            generateGames();

        }

    }
);


/* =========================================================
   CLOSE MODALS WITH ESCAPE
   ========================================================= */

document.addEventListener(
    'keydown',
    function(event) {

        if (
            event.key === 'Escape'
        ) {

            toggleReminder(false);

            toggleDonateModal(false);

            closeAuthModal();

            closePremiumModal();

            document
                .querySelectorAll(
                    '.footer-info-overlay'
                )
                .forEach(function(overlay) {

                    overlay.classList.remove(
                        'active'
                    );

                });

            document.body.classList.remove(
                'modal-open'
            );

        }

    }
);


/* =========================================================
   CLOSE MODALS WHEN CLICKING OUTSIDE
   ========================================================= */

document.addEventListener(
    'click',
    function(event) {

        if (
            event.target.id ===
            'reminder-overlay'
        ) {

            toggleReminder(false);

        }

        if (
            event.target.id ===
            'donate-modal'
        ) {

            toggleDonateModal(false);

        }

        if (
            event.target.id ===
            'auth-modal'
        ) {

            closeAuthModal();

        }

        if (
            event.target.id ===
            'premium-modal'
        ) {

            closePremiumModal();

        }

    }
);


/* =========================================================
   PREMIUM PLAN SELECTION
   ========================================================= */

function openPremiumModal() {

    const modal =
        document.getElementById(
            "premium-modal"
        );

    if (!modal) {

        console.warn(
            "Premium modal not found."
        );

        return;

    }

    /*
       If the user has ANY active Premium
       plan, do not show the upgrade modal.
    */

    if (
        isPremiumMember()
    ) {

        console.log(
            "Premium user already has access."
        );

        return;

    }

    selectedPremiumPlan =
        "monthly";

    updatePremiumPlanUI();
    updatePaymentProviderUI();

    const paymentMessage =
        document.getElementById(
            "premium-payment-message"
        );

    if (paymentMessage) {

        paymentMessage.innerHTML =
            '<i class="fas fa-credit-card"></i> ' +
            'Choose PayPal or PayMongo QR Ph to pay securely.';

    }

    modal.classList.add(
        "active"
    );

    document.body.classList.add(
        "modal-open"
    );

}


/* =========================================================
   CLOSE PREMIUM MODAL
   ========================================================= */

function closePremiumModal() {

    const modal =
        document.getElementById(
            "premium-modal"
        );

    if (!modal) {
        return;
    }

    modal.classList.remove(
        "active"
    );

    document.body.classList.remove(
        "modal-open"
    );

}


/* =========================================================
   SELECT PREMIUM PLAN
   ========================================================= */

function selectPremiumPlan(plan) {

    if (
        typeof PREMIUM_PRICING === "undefined" ||
        !PREMIUM_PRICING[plan]
    ) {

        console.warn(
            "Invalid Premium plan selected:",
            plan
        );

        return;

    }

    selectedPremiumPlan =
        plan;

    updatePremiumPlanUI();
    updatePaymentProviderUI();

    console.log(
        "Premium plan selected:",
        plan,
        PREMIUM_PRICING[plan]
    );

}


/* =========================================================
   UPDATE PREMIUM PLAN UI
   ========================================================= */

function updatePremiumPlanUI() {

    const monthlyOption =
        document.getElementById(
            "premium-plan-monthly"
        );

    const yearlyOption =
        document.getElementById(
            "premium-plan-yearly"
        );

    const selectedLabel =
        document.getElementById(
            "selected-premium-plan-label"
        );

    if (monthlyOption) {

        monthlyOption.classList.remove(
            "selected"
        );

    }

    if (yearlyOption) {

        yearlyOption.classList.remove(
            "selected"
        );

    }

    if (
        selectedPremiumPlan === "monthly" &&
        monthlyOption
    ) {

        monthlyOption.classList.add(
            "selected"
        );

    }

    if (
        selectedPremiumPlan === "yearly" &&
        yearlyOption
    ) {

        yearlyOption.classList.add(
            "selected"
        );

    }

    if (
        selectedLabel &&
        typeof PREMIUM_PRICING !== "undefined" &&
        PREMIUM_PRICING[selectedPremiumPlan]
    ) {

        selectedLabel.textContent =
            PREMIUM_PRICING[
                selectedPremiumPlan
            ].label;
        if (typeof updatePaymentProviderUI === "function") updatePaymentProviderUI();

    }

    const planButtons =
        document.querySelectorAll(
            ".premium-plan-option"
        );

    planButtons.forEach(
        function(button) {

            const selectLabel =
                button.querySelector(
                    ".premium-plan-select"
                );

            if (!selectLabel) {
                return;
            }

            if (
                button.id ===
                "premium-plan-" +
                selectedPremiumPlan
            ) {

                selectLabel.textContent =
                    "SELECTED";

            } else {

                selectLabel.textContent =
                    "SELECT";

            }

        }
    );

}


/* Payment provider UI (existing PayPal flow preserved) */
function selectedPaymentProvider() {
    return document.querySelector('input[name="tk-payment-provider"]:checked')?.value || 'paypal';
}
function updatePaymentProviderUI() {
    const label = document.getElementById('tk-payment-price');
    if (!label) return;
    const yearly = selectedPremiumPlan === 'yearly';
    label.textContent = selectedPaymentProvider() === 'paymongo'
      ? `PayMongo QR Ph: ${yearly ? '₱1,260 / year' : '₱250 / month'} (one-time)`
      : `PayPal: ${yearly ? '$20 / year' : '$4 / month'}`;
}
async function startPayMongoCheckout() {
    const message = document.getElementById('premium-payment-message');
    const button = document.querySelector('.premium-upgrade-btn');
    if (!currentUser) {
        if (message) message.textContent = 'Please log in before paying.';
        closePremiumModal(); openAuthModal(); return;
    }
    if (isPremiumMember()) return;
    if (button) { button.disabled = true; button.textContent = 'Preparing QR Ph checkout...'; }
    try {
        const { data: sessionData } = await supabaseClient.auth.getSession();
        if (!sessionData?.session?.access_token) throw new Error('Please log in again.');
        const { data, error } = await supabaseClient.functions.invoke('paymongo-create-checkout', {
            body: { plan: selectedPremiumPlan }
        });
        if (error) {
            let detail = error.message;
            try { detail = (await error.context?.json())?.error || detail; } catch (_) {}
            throw new Error(detail);
        }
        if (!data?.checkout_url || !/^https:\/\/checkout\.paymongo\.com\//.test(data.checkout_url))
            throw new Error('PayMongo did not return a valid checkout URL.');
        window.location.assign(data.checkout_url);
    } catch (err) {
        if (message) message.textContent = err.message || 'Unable to create checkout.';
        if (button) { button.disabled = false; button.innerHTML = '<i class="fas fa-credit-card"></i> Continue to Payment'; }
    }
}

/* =========================================================
   CONTINUE TO PAYMENT
   PAYPAL SUBSCRIPTION CONNECTION
   ========================================================= */

async function continueToPayment() {
    if (selectedPaymentProvider() === 'paymongo') return startPayMongoCheckout();

    if (
        typeof PREMIUM_PRICING === "undefined" ||
        !PREMIUM_PRICING[selectedPremiumPlan]
    ) {

        console.warn(
            "Premium pricing information is unavailable."
        );

        return;

    }

    if (!currentUser) {

        const paymentMessage =
            document.getElementById(
                "premium-payment-message"
            );

        if (paymentMessage) {

            paymentMessage.innerHTML =
                '<i class="fas fa-user-lock"></i> ' +
                'Please log in or create an account before subscribing.';

        }

        setTimeout(
            function() {

                closePremiumModal();

                openAuthModal();

            },
            1200
        );

        return;

    }

    /*
       Do not allow an already active Premium
       member to purchase another subscription
       from this button.
    */

    if (
        isPremiumMember()
    ) {

        console.log(
            "User already has an active Premium membership."
        );

        return;

    }

    const pricing =
        PREMIUM_PRICING[
            selectedPremiumPlan
        ];

    console.log(
        "Starting PayPal subscription:",
        {
            plan: selectedPremiumPlan,
            price: pricing.label,
            userId: currentUser.id
        }
    );

    const paymentMessage =
        document.getElementById(
            "premium-payment-message"
        );

    const paymentButton =
        document.querySelector(
            ".premium-upgrade-btn"
        );

    if (paymentButton) {

        paymentButton.disabled =
            true;

        paymentButton.style.opacity =
            "0.65";

        paymentButton.style.pointerEvents =
            "none";

        paymentButton.innerHTML =
            '<i class="fas fa-spinner fa-spin"></i> ' +
            'Connecting to PayPal...';

    }

    if (paymentMessage) {

        paymentMessage.innerHTML =
            '<i class="fas fa-spinner fa-spin"></i> ' +
            'Preparing your secure PayPal checkout...';

    }

    try {

        const {
            data,
            error
        } =
            await supabaseClient.functions.invoke(
                "paypal-create-subscription",
                {
                    body: {
                        plan:
                            selectedPremiumPlan
                    }
                }
            );

        if (error) {

            console.error(
                "PayPal Edge Function error:",
                error
            );

            let detailedMessage =
                error.message ||
                "Unable to connect to PayPal.";

            if (
                error.context &&
                typeof error.context.json === "function"
            ) {

                try {

                    const errorData =
                        await error.context.json();

                    if (
                        errorData &&
                        errorData.error
                    ) {

                        detailedMessage =
                            errorData.error;

                    }

                } catch (
                    contextError
                ) {

                    console.warn(
                        "Could not read Edge Function error response:",
                        contextError
                    );

                }

            }

            throw new Error(
                detailedMessage
            );

        }

        console.log(
            "PayPal Edge Function response:",
            data
        );

        if (
            !data ||
            !data.success
        ) {

            throw new Error(
                data?.error ||
                "PayPal could not create the subscription."
            );

        }

        if (
            !data.approval_url
        ) {

            throw new Error(
                "PayPal did not provide a checkout link."
            );

        }

        try {

            sessionStorage.setItem(
                "paypal_subscription_id",
                data.subscription_id || ""
            );

            sessionStorage.setItem(
                "paypal_subscription_plan",
                selectedPremiumPlan
            );

        } catch (
            storageError
        ) {

            console.warn(
                "Could not save PayPal session information:",
                storageError
            );

        }

        if (paymentMessage) {

            paymentMessage.innerHTML =
                '<i class="fab fa-paypal"></i> ' +
                'Redirecting you to PayPal...';

        }

        console.log(
            "PayPal subscription created:",
            data.subscription_id
        );

        window.location.href =
            data.approval_url;

    } catch (error) {

        console.error(
            "Premium payment error:",
            error
        );

        if (paymentButton) {

            paymentButton.disabled =
                false;

            paymentButton.style.opacity =
                "1";

            paymentButton.style.pointerEvents =
                "auto";

            paymentButton.innerHTML =
                '<i class="fas fa-credit-card"></i> ' +
                'Continue to Payment';

        }

        if (paymentMessage) {

            paymentMessage.innerHTML =
                '<i class="fas fa-exclamation-circle"></i> ' +
                (
                    error &&
                    error.message
                        ? error.message
                        : 'Something went wrong. Please try again.'
                );

        }

    }

}


/* =========================================================
   INITIALIZE PREMIUM PLAN
   ========================================================= */

function initializePremiumPlan() {

    selectedPremiumPlan =
        "monthly";

    updatePremiumPlanUI();

}


/* =========================================================
   INITIALIZE WEBSITE
   ========================================================= */

window.addEventListener(
    'DOMContentLoaded',
    function() {

        generateTitle();

        initializePremiumPlan();

        generateGames();

        checkAuthSession();

    }
);
