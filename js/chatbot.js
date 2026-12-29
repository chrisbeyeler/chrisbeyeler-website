/* ===================================================================
   CHRIS BEYELER — Chatbot Widget
   FAQ-basierter Fallback + optional API-Anbindung
   =================================================================== */

const CHATBOT_API = 'https://chrisbeyeler-chatbot.chrisbeyeler.workers.dev/chat';

// FAQ-Datenbank fuer lokalen Fallback (RAG-Wissensbasis)
const FAQ_DATABASE = {
    'alter': {
        keywords: ['alt', 'alter', 'geburtstag', 'geboren', 'jahrgang', 'wie alt'],
        answer: 'Alter ist nur eine Zahl. Was zählt: Seit 2016 im KI-Game, über 2500 Menschen ausgebildet und immer noch neugierig wie am ersten Tag. Das ist doch relevanter, oder?'
    },
    'keynote': {
        keywords: ['keynote', 'vortrag', 'speech', 'buehne', 'buchen', 'anfragen', 'referent', 'speaker', 'rede'],
        answer: 'Ich hab sechs Keynote-Themen im Repertoire: «The State of AI» (der grosse Überblick mit Live-Demos), «KI und die Schweiz» (was auf uns zukommt), «Agentic AI» (autonome KI-Agenten, live gezeigt), «Führen im KI-Zeitalter» (Leadership mit Mensch und Maschine), «AI in Marketing» (Praxis pur) und «5 Erfolgsfaktoren für KI in KMU» (bodenständig und sofort umsetzbar). Dauer: 30–90 Minuten, alles individuell anpassbar. 90+ Speeches auf Bühnen wie OMT Summit, Power Pur und Digital Day Bern. Schreib mir: chris@beyonder.ch'
    },
    'frist': {
        keywords: ['frist', 'vorlauf', 'wie frueh', 'wie früh', 'im voraus', 'kurzfristig', 'wann anfragen', 'rechtzeitig', 'vorlaufzeit'],
        answer: 'Für eine gesicherte Zusage brauche ich deine Anfrage mindestens vier Monate vor dem Anlass. Bei kürzerer Frist ist eine Zusage möglich, aber nicht garantiert. Am schnellsten geht es über das Anfrageformular auf dieser Seite.'
    },
    'preis': {
        keywords: ['preis', 'kosten', 'budget', 'was kostet', 'preisliste', 'tarif', 'offerte', 'angebot'],
        answer: 'Eine Standard-Keynote gibt es ab CHF 3\'000, eine individuell entwickelte Keynote ab CHF 5\'000. Der genaue Preis hängt von Format, Dauer und Aufwand ab. Am schnellsten geht es über das Anfrageformular auf dieser Seite.'
    },
    'themen': {
        keywords: ['themen', 'topic', 'inhalt', 'worueber', 'wovon', 'state of ai', 'marketing', 'kmu', 'arbeit', 'agent', 'leadership', 'fuehrung', 'führung', 'ethik', 'grundlagen', 'entwicklung'],
        answer: 'Meine sechs Kernthemen: 1) The State of AI, der grosse Überblick mit Trends und Live-Demos. 2) KI und die Schweiz, was auf Arbeitsmarkt, Bildung und Standort zukommt. 3) Agentic AI, autonome KI-Agenten mit Live-Demos aus dem eigenen Betrieb. 4) Führen im KI-Zeitalter, Leadership mit Mensch und Maschine. 5) AI in Marketing, Content, Personalisierung, Automation, alles Praxis. 6) 5 Erfolgsfaktoren für KI in KMU, bodenständig mit klarem ROI-Fokus. Dazu: KI-Grundlagen, ethische KI-Nutzung und KI in der Softwareentwicklung.'
    },
    'chris': {
        keywords: ['chris', 'beyeler', 'wer', 'person', 'bio', 'ueber'],
        answer: 'Ich bin die digitale Version von Chris Beyeler. KI-Experte, Keynote Speaker, Gründer & CEO der BEYONDER AG und Präsident von swissAI. Seit 2016 im KI-Game, über 2500 Menschen ausgebildet, 90+ Speeches, 150 Podcast-Episoden. Digital Shaper 2026. Quellcode im Blut, Neugier im Kopf.'
    },
    'karriere': {
        keywords: ['karriere', 'lebenslauf', 'cv', 'werdegang', 'erfahrung', 'recruiting', 'siroop', 'mysign'],
        answer: 'Mein Weg in Kurzform: 2004–2008 Ausbildung Mediamatiker. Dann MySign, wo ich vom Frontend-Entwickler zum Teamleiter Marketing aufgestiegen bin. 2016 zu siroop (Swisscom/Coop), dort kam der erste Kontakt mit generativer KI. Danach CEO von RecruitingHUB, KI im HR. 2019 hab ich BEYONDER gegründet, 2023 swissAI. 2025 wurde BEYONDER zur AG. Und 2026 die Digital Shaper Auszeichnung. Kein gerader Weg, aber jeder Schritt hat mich hierhin gebracht.'
    },
    'swissai': {
        keywords: ['swissai', 'kimpact', 'verein', 'verband', 'schweiz', 'ki verband'],
        answer: 'swissAI ist der Schweizer Verband für Künstliche Intelligenz, den ich 2023 gegründet habe (damals noch als KImpact). Über 400 Mitglieder, gemeinnützig. Unsere Mission: Wissen teilen, Dialog fördern und verantwortungsvolle Innovation vorantreiben. Mehr auf swissai.ch'
    },
    'beyonder': {
        keywords: ['beyonder', 'firma', 'unternehmen', 'ag', 'kompetenzzentrum', 'team'],
        answer: 'BEYONDER ist mein Baby. Schweizer KI-Kompetenzzentrum in Gebenstorf. 2019 gegründet, seit Juli 2025 eine AG mit Vollfokus auf KI. Mein Team: David Henzmann, Michi Kyburz, Raphael Pflugi und Luca Conconi. Wir machen Schulungen, Beratung, Implementierung und Keynotes. Kunden wie SUVA, Rotes Kreuz, BKW und Mobiliar vertrauen uns. 4.9/5 auf Google bei 165 Bewertungen. Mehr auf beyonder.ch'
    },
    'schulung': {
        keywords: ['workshop', 'schulung', 'training', 'kurs', 'lernen', 'masterclass', 'weiterbildung'],
        answer: 'Wir bieten verschiedene Formate: Die KI-Business Masterclass (6 Stunden, max 6 Leute, inkl. Zmittag, das ist intensiv), KI-Basiskurse als Halb- oder Ganztag, massgeschneiderte Team-Workshops für 5 bis 200+ Personen. Alles praxisnah mit unserem CORE+ Prompt Framework. 4.9 Sterne auf Google sprechen für sich. Schreib mir: chris@beyonder.ch'
    },
    'podcast': {
        keywords: ['podcast', 'ai cast', 'episode', 'spotify', 'apple', 'youtube', 'marketing booster'],
        answer: 'Mein Podcast heisst AI Cast (früher Marketing BOOSTER). 150 Episoden seit 2019, 1000 Abonnenten, 8000 Reichweite pro Folge. Ich rede über KI in der Praxis, Mensch & Maschine, Zukunft & Verantwortung. Auf Spotify, Apple Podcasts und YouTube. Reinhören: aicast.ch'
    },
    'kontakt': {
        keywords: ['kontakt', 'email', 'mail', 'erreichen', 'schreiben', 'telefon', 'adresse'],
        answer: 'Am besten erreichst du mich per Mail: chris@beyonder.ch. BEYONDER AG: +41 56 560 11 00, Wambisterstrasse 1a, 5412 Gebenstorf. Auf LinkedIn, Instagram und TikTok findest du mich als @chrisbeyeler. Oder nutz einfach das Kontaktformular weiter unten.'
    },
    'digital_shaper': {
        keywords: ['digital shaper', 'auszeichnung', 'award', 'ringier', 'bilanz', 'acrobat'],
        answer: '2026 wurde ich als Digital Shaper ausgezeichnet, von Bilanz, Handelszeitung, PME und digitalswitzerland in der Kategorie «AI Acrobats». Die Digital Shapers ehren Persönlichkeiten, die die Digitalisierung in der Schweiz vorantreiben. Freut mich natürlich, aber die eigentliche Arbeit zählt mehr als der Titel.'
    },
    'dozent': {
        keywords: ['dozent', 'hwz', 'maz', 'sib', 'hochschule', 'universitaet', 'lehre', 'studiengang'],
        answer: 'Ich unterrichte an der HWZ, am MAZ und am SIB. War auch Studiengangsleiter am zB. Zentrum Bildung. Über 2500 Menschen hab ich zum Thema KI ausgebildet. Vermitteln liegt mir, das steckt in meiner DNA.'
    },
    'review': {
        keywords: ['review', 'bewertung', 'rezension', 'google', 'proven', 'sterne', 'erfahrung', 'feedback'],
        answer: '4.9 von 5 Sternen auf Google bei 165 Bewertungen für BEYONDER (Stand November 2026). Meine Teilnehmer schätzen die Praxisnähe und die verständlichen Erklärungen. «Hat meine Erwartungen übertroffen» (Daniel Keller), «Bringt Inspiration auf die Bühne» (Romi Hofer). Das freut mich jedes Mal.'
    },
    'essay': {
        keywords: ['essay', 'manifest', 'text', 'artikel', 'zukunft', 'meinung', 'hacker', 'cyberangriff', 'cybersicherheit', 'shutdown', 'betrug'],
        answer: 'Mein neues Essay heisst «Schütze, was du gestaltest». Es zeigt, wie du mit KI baust, was du früher nur im Kopf hattest, und wie du dein Werk in 5 Arbeitstagen schützt. Du findest es auf chrisbeyeler.ch/essay/2027/. Der Vorgänger von 2025, «Gestalte deine Zukunft mit KI», steht auf chrisbeyeler.ch/essay/2025/'
    },
    'medien': {
        keywords: ['medien', 'presse', 'interview', 'srf', 'zeitung', 'pressekit', 'foto'],
        answer: 'Du findest mich in SRF, Ringier/Bilanz, persoenlich.com, Aargauer Zeitung, Handelszeitung, topsoft, Netzwoche und weiteren Medien. Das Pressekit mit Bio-Texten und Profi-Fotos gibts auf chrisbeyeler.ch. Für Medienanfragen: chris@beyonder.ch'
    },
    'core': {
        keywords: ['core', 'framework', 'prompt', 'prompting', 'methode', 'skill-stack'],
        answer: 'CORE+ ist unser eigenes Prompt-Framework bei BEYONDER. Stell es dir vor wie ein Navi für den Prompting-Prozess: strukturiert, klar, wirkungsvoll. Das Plus steht für «bleib im Gespräch», weil gute Ergebnisse durch Zusammenarbeit entstehen. Auch mit KI.'
    },
    'format': {
        keywords: ['format', 'dauer', 'lang', 'kurz', 'halbtag', 'ganztag', 'moderation', 'podium'],
        answer: 'Ich biete verschiedene Formate: Keynote (30–60 Min), Workshop (Halb- oder Ganztag), Moderation (Events & Panels), Podium. Die KI-Business Masterclass dauert 6 Stunden mit max 6 Leuten. Alles individuell anpassbar. Was passt zu deinem Anlass?'
    },
    'default': {
        answer: 'Ich bin die digitale Version von Chris Beyeler und kann dir Infos geben zu: meiner Person, Keynotes, BEYONDER AG, swissAI, dem AI Cast Podcast oder KI-Workshops. Was interessiert dich? Für alles Weitere: chris@beyonder.ch'
    }
};

function findFAQAnswer(question) {
    const q = question.toLowerCase();

    let bestMatch = null;
    let bestScore = 0;

    for (const [key, faq] of Object.entries(FAQ_DATABASE)) {
        if (key === 'default') continue;

        let score = 0;
        for (const keyword of faq.keywords) {
            if (q.includes(keyword)) {
                score += keyword.length;
            }
        }

        if (score > bestScore) {
            bestScore = score;
            bestMatch = faq;
        }
    }

    return bestMatch ? bestMatch.answer : FAQ_DATABASE.default.answer;
}

const chatbotTrigger = document.getElementById('chatbotTrigger');
const chatbotWindow = document.getElementById('chatbotWindow');
const chatbotClose = document.getElementById('chatbotClose');
const chatbotMessages = document.getElementById('chatbotMessages');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotSend = document.getElementById('chatbotSend');
const chatbotQuickReplies = document.getElementById('chatbotQuickReplies');

let chatHistory = [];
let apiAvailable = null; // null = unknown, true/false after first attempt

// Toggle chat window
if (chatbotTrigger) {
    chatbotTrigger.addEventListener('click', () => {
        chatbotWindow.classList.toggle('active');
        if (chatbotWindow.classList.contains('active')) {
            chatbotInput.focus();
        }
    });
}

if (chatbotClose) {
    chatbotClose.addEventListener('click', () => {
        chatbotWindow.classList.remove('active');
    });
}

// Quick reply buttons
if (chatbotQuickReplies) {
    chatbotQuickReplies.querySelectorAll('.chatbot__quickreply').forEach(btn => {
        btn.addEventListener('click', () => {
            const question = btn.getAttribute('data-question');
            chatbotInput.value = question;
            // Hide quick replies after first use
            chatbotQuickReplies.style.display = 'none';
            sendMessage();
        });
    });
}

async function sendMessage() {
    const text = chatbotInput.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    chatbotInput.value = '';
    chatHistory.push({ role: 'user', content: text });

    // Hide quick replies
    if (chatbotQuickReplies) {
        chatbotQuickReplies.style.display = 'none';
    }

    const typingEl = addTypingIndicator();

    // Try API first if we haven't determined it's unavailable
    if (apiAvailable !== false) {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 10000);

            const response = await fetch(CHATBOT_API, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    messages: chatHistory.slice(-10)
                }),
                signal: controller.signal
            });

            clearTimeout(timeoutId);

            // 413 und 429 bringen eine eigene Antwort mit (zu lang, zu schnell)
            if (!response.ok && response.status !== 413 && response.status !== 429) throw new Error('API error');

            const data = await response.json();
            const reply = data.reply || findFAQAnswer(text);

            typingEl.remove();
            addMessage(reply, 'bot');
            chatHistory.push({ role: 'assistant', content: reply });
            apiAvailable = true;
            return;

        } catch (err) {
            apiAvailable = false;
        }
    }

    // Fallback: FAQ-basierte Antwort
    typingEl.remove();

    // Simulate short delay for natural feel
    await new Promise(resolve => setTimeout(resolve, 400 + Math.random() * 600));

    const reply = findFAQAnswer(text);
    addMessage(reply, 'bot');
    chatHistory.push({ role: 'assistant', content: reply });
}

function addTypingIndicator() {
    const msg = document.createElement('div');
    msg.className = 'chatbot__message chatbot__message--bot chatbot__message--typing';
    msg.innerHTML = '<div class="chatbot__typing-dots"><span></span><span></span><span></span></div>';
    chatbotMessages.appendChild(msg);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    return msg;
}

// Bot-Antworten kommen von einem Sprachmodell: zuerst alles HTML maskieren,
// dann nur wenige Markdown-Auszeichnungen und Links auf https: oder mailto: zulassen.
function escapeHTML(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function renderMarkdown(text) {
    return escapeHTML(text)
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>')
        .replace(/\[([^\]]+?)\]\(([^)\s]+?)\)/g, (match, label, url) =>
            /^(https:\/\/|mailto:)/i.test(url)
                ? '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + label + '</a>'
                : label)
        .replace(/`(.+?)`/g, '<code>$1</code>');
}

function addMessage(text, sender, isTyping = false) {
    const msg = document.createElement('div');
    msg.className = `chatbot__message chatbot__message--${sender === 'user' ? 'user' : 'bot'}`;
    if (isTyping) msg.classList.add('chatbot__message--typing');

    const p = document.createElement('p');
    if (sender === 'bot') {
        p.innerHTML = renderMarkdown(text);
    } else {
        p.textContent = text;
    }
    msg.appendChild(p);

    chatbotMessages.appendChild(msg);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    return msg;
}

// Event listeners
if (chatbotSend) {
    chatbotSend.addEventListener('click', sendMessage);
}
if (chatbotInput) {
    chatbotInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
}

// Close on outside click
document.addEventListener('click', (e) => {
    if (chatbotWindow && !e.target.closest('.chatbot') && chatbotWindow.classList.contains('active')) {
        chatbotWindow.classList.remove('active');
    }
});

// Focus Trap when chat window is open
document.addEventListener('keydown', (e) => {
    if (!chatbotWindow || !chatbotWindow.classList.contains('active')) return;

    if (e.key === 'Escape') {
        chatbotWindow.classList.remove('active');
        chatbotTrigger.focus();
        return;
    }

    if (e.key !== 'Tab') return;

    const focusable = chatbotWindow.querySelectorAll(
        'button, input, [tabindex]:not([tabindex="-1"])'
    );
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey) {
        if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
        }
    } else {
        if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    }
});

// ===== CHAT SECTION (Full Page) =====
(function() {
    const chatFullMessages = document.getElementById('chatFullMessages');
    const chatFullInput = document.getElementById('chatFullInput');
    const chatFullSend = document.getElementById('chatFullSend');
    const chatFullQuickReplies = document.getElementById('chatFullQuickReplies');
    if (!chatFullMessages || !chatFullInput) return;

    let chatFullHistory = [];

    function addFullTypingIndicator() {
        const el = document.createElement('div');
        el.className = 'chat-full__typing';
        el.innerHTML = '<span></span><span></span><span></span>';
        chatFullMessages.appendChild(el);
        chatFullMessages.scrollTop = chatFullMessages.scrollHeight;
        return el;
    }

    function addFullMessage(text, sender) {
        const msg = document.createElement('div');
        msg.className = 'chat-full__message chat-full__message--' + (sender === 'user' ? 'user' : 'bot');
        const p = document.createElement('p');
        if (sender === 'bot') {
            p.innerHTML = renderMarkdown(text);
        } else {
            p.textContent = text;
        }
        msg.appendChild(p);
        chatFullMessages.appendChild(msg);
        chatFullMessages.scrollTop = chatFullMessages.scrollHeight;
    }

    async function sendFullMessage() {
        const text = chatFullInput.value.trim();
        if (!text) return;

        addFullMessage(text, 'user');
        chatFullInput.value = '';
        chatFullHistory.push({ role: 'user', content: text });

        if (chatFullQuickReplies) chatFullQuickReplies.style.display = 'none';

        const typingEl = addFullTypingIndicator();

        // Try API first
        if (apiAvailable !== false) {
            try {
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), 10000);
                const response = await fetch(CHATBOT_API, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ messages: chatFullHistory.slice(-10) }),
                    signal: controller.signal
                });
                clearTimeout(timeoutId);
                // 413 und 429 bringen eine eigene Antwort mit (zu lang, zu schnell)
                if (!response.ok && response.status !== 413 && response.status !== 429) throw new Error('API error');
                const data = await response.json();
                const reply = data.reply || findFAQAnswer(text);
                typingEl.remove();
                addFullMessage(reply, 'bot');
                chatFullHistory.push({ role: 'assistant', content: reply });
                apiAvailable = true;
                return;
            } catch (err) {
                apiAvailable = false;
            }
        }

        typingEl.remove();
        await new Promise(resolve => setTimeout(resolve, 400 + Math.random() * 600));
        const reply = findFAQAnswer(text);
        addFullMessage(reply, 'bot');
        chatFullHistory.push({ role: 'assistant', content: reply });
    }

    chatFullSend.addEventListener('click', sendFullMessage);
    chatFullInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') sendFullMessage();
    });

    if (chatFullQuickReplies) {
        chatFullQuickReplies.querySelectorAll('.chatbot__quickreply').forEach(btn => {
            btn.addEventListener('click', () => {
                chatFullInput.value = btn.getAttribute('data-question');
                chatFullQuickReplies.style.display = 'none';
                sendFullMessage();
            });
        });
    }
})();
