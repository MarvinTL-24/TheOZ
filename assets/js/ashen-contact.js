(function () {
    'use strict';

    function initContact() {
        const form = document.getElementById('contactForm');
        const notice = document.getElementById('formNotice');
        const copyBtn = document.getElementById('copyEmailBtn');
        if (!form && !copyBtn) return;

        let lastNoticeKey = null;

        function showNotice(key) {
            lastNoticeKey = key;
            const ui = window.AshenI18n ? window.AshenI18n.ui() : null;
            if (key === 'copied') {
                notice.innerHTML = `<i class="fas fa-check text-emerald"></i> ${ui ? ui.copied : 'Copied <strong>ash@ashbonegames.com</strong> to clipboard.'}`;
            } else if (key === 'emailFallback') {
                notice.innerHTML = ui ? ui.emailFallback : 'Official studio email: <strong>ash@ashbonegames.com</strong>';
            } else if (key === 'draftReady') {
                notice.innerHTML = `<i class="fas fa-feather-pointed text-emerald"></i> ${ui ? ui.draftReady : 'Your email draft to <strong>ash@ashbonegames.com</strong> is ready in your mail app. Thank you for reaching out!'}`;
            }
            notice.classList.add('show');
        }

        window.addEventListener('ashen:langchange', () => {
            if (lastNoticeKey && notice.classList.contains('show')) {
                showNotice(lastNoticeKey);
            }
        });

        if (copyBtn) {
            copyBtn.addEventListener('click', () => {
                navigator.clipboard.writeText('ash@ashbonegames.com').then(() => {
                    showNotice('copied');
                }).catch(() => {
                    showNotice('emailFallback');
                });
            });
        }

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = document.getElementById('senderName').value.trim();
                const email = document.getElementById('senderEmail').value.trim();
                const cat = document.getElementById('inquiryType').value;
                const subj = document.getElementById('inquirySubject').value.trim();
                const msg = document.getElementById('inquiryMessage').value.trim();

                const mailSubject = encodeURIComponent(`[${cat}] ${subj} — from ${name}`);
                const mailBody = encodeURIComponent(`Name: ${name}\nReply Email: ${email}\nCategory: ${cat}\n\n${msg}`);
                window.location.href = `mailto:ash@ashbonegames.com?subject=${mailSubject}&body=${mailBody}`;

                showNotice('draftReady');
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initContact);
    } else {
        initContact();
    }
})();
