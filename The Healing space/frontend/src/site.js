const navItems = [
  ["/", "Home", "01"],
  ["/about", "About", "02"],
  ["/services", "Services", "03"],
  ["/approach", "Approach", "04"],
  ["/journal", "Journal", "05"],
  ["/contact", "Contact", "06"]
];

const services = [
  {
    number: "01",
    icon: "01",
    title: "Individual Counselling",
    category: "individual",
    duration: "50 minutes · In-person / video",
    description: "A confidential one-to-one space to explore personal concerns, emotions and experiences at a pace that feels right for you.",
    points: ["Life changes, grief and relationships", "Patterns that feel hard to shift", "Space for reflection and meaning-making"],
    note: "Paced for reflective safety"
  },
  {
    number: "02",
    icon: "02",
    title: "Student Support",
    category: "student",
    duration: "50 minutes · Flexible cadence",
    description: "Support around academic pressure, adjustment, motivation and the emotional shifts of student life.",
    points: ["Study pressure and perfectionism", "Transitions, belonging and identity", "Burnout and finding a steadier rhythm"],
    note: "For emerging adults and students"
  },
  {
    number: "03",
    icon: "03",
    title: "Stress & Anxiety Support",
    category: "anxiety",
    duration: "50 minutes · Weekly / fortnightly",
    description: "Understand the ways stress shows up in your mind and body, and explore sustainable ways to respond.",
    points: ["Anxiety and persistent overthinking", "Grounding and emotional regulation", "Recognising patterns and triggers"],
    note: "A collaborative, gentle approach"
  },
  {
    number: "04",
    icon: "04",
    title: "Self-Understanding",
    category: "individual",
    duration: "50 minutes · Open cadence",
    description: "Build emotional literacy, notice familiar patterns and make room for considered personal growth.",
    points: ["Self-esteem and self-criticism", "Values, boundaries and relationships", "A clearer sense of what matters to you"],
    note: "Introspective depth and reflection"
  }
];

const articles = [
  {
    slug: "why-we-overthink",
    title: "Why Do We Overthink? Unpacking the Mind’s Need for Control",
    category: "Overthinking",
    minutes: 5,
    image: "/assets/sanctuary-room.jpg",
    summary: "Overthinking is rarely a failure of will. It can be a mind trying to predict safety when the future feels uncertain.",
    sections: [
      ["When thinking becomes a loop", "Thinking things through can help us prepare. But when a question circles without bringing new information, the mind can start rehearsing every possible outcome. That effort often comes from a wish to feel safer or more certain."],
      ["Notice the need underneath", "Instead of criticising yourself for overthinking, try noticing what the loop is asking for. Is it reassurance, more information, a boundary, or permission to make an imperfect choice? Naming the need can make the next step feel more manageable."],
      ["A small way to pause", "Bring your attention to one thing you can sense right now. Then ask: what do I know, what am I imagining, and what is one kind action I can take today? You do not have to solve every possibility before you move." ]
    ]
  },
  {
    slug: "understanding-anxiety",
    title: "Understanding Anxiety: The Physiology of Worry",
    category: "Anxiety & stress",
    minutes: 4,
    image: "/assets/sanctuary-room.jpg",
    summary: "A gentle look at the body’s alarm response and grounding practices that can help you reconnect with the present.",
    sections: [
      ["An alarm doing its job", "Anxiety can bring a quicker heartbeat, tight muscles or a mind scanning for what might go wrong. These sensations are part of an alarm system designed to help us respond to possible danger. They can feel intense, even when there is no immediate threat."],
      ["Orient to the present", "If it feels comfortable, let your eyes rest on a few ordinary details in the room. Feel the support beneath you and allow your out-breath to lengthen naturally. These small cues may help you notice that this moment is different from the one your mind is anticipating."],
      ["Find what helps you", "There is no single exercise that suits everyone. A therapist can help you understand your own patterns and explore grounding options at a pace that feels manageable." ]
    ]
  },
  {
    slug: "self-esteem-and-approval",
    title: "What Is Self-Esteem? Moving From Conditional Approval",
    category: "Self-concept",
    minutes: 6,
    image: "/assets/anu-saini.jpg",
    summary: "Why external validation can feel so important, and how a warmer relationship with yourself can grow over time.",
    sections: [
      ["The rules we learn", "Many of us learn, often early, that approval follows certain roles or achievements. Those rules may once have helped us belong, but they can become exhausting when our worth feels dependent on always getting things right."],
      ["Practising a different response", "Self-esteem is not constant confidence. It can include treating yourself with basic respect when you feel unsure, make a mistake or need support. Curiosity is often more useful than trying to force positive thoughts."],
      ["Build from small moments", "Notice one moment when you act in line with a value, even if no one else sees it. Over time, these moments can offer a steadier source of self-trust than external approval alone." ]
    ]
  },
  {
    slug: "what-happens-in-counselling",
    title: "What Actually Happens in Counselling?",
    category: "Counselling 101",
    minutes: 5,
    image: "/assets/sanctuary-room.jpg",
    summary: "From the first conversation to relational confidentiality, a look at what a counselling space can feel like.",
    sections: [
      ["Starting with a conversation", "The first meeting is a chance to hear what brings you in, ask questions and talk about what support might look like. You do not need a prepared story or a clear goal before you arrive."],
      ["Working at your pace", "Counselling may include reflecting on feelings, relationships and recurring patterns. Sometimes there are practical tools; sometimes the most useful work is slowing down and making sense of an experience together."],
      ["A shared process", "You can let your counsellor know what feels useful, confusing or uncomfortable. Questions about privacy, boundaries and the process are welcome at any point." ]
    ]
  },
  {
    slug: "emotional-literacy",
    title: "Emotional Literacy: Why Naming Your Feelings Matters",
    category: "Self-concept",
    minutes: 4,
    image: "/assets/anu-saini.jpg",
    summary: "A practical reflection on finding more precise words for what you feel, without judging the feeling itself.",
    sections: [
      ["Beyond fine or not fine", "Sometimes a broad word like stressed holds many experiences at once: pressure, uncertainty, disappointment or tiredness. Finding a closer-fitting word can help you understand what the feeling might be responding to."],
      ["Curiosity over correction", "Naming an emotion does not mean you have to fix it. You might simply notice where you feel it, what was happening before it arrived, and what it would like you to understand."],
      ["Make room for complexity", "More than one feeling can be present at the same time. You can feel relieved and sad, hopeful and afraid. Emotional language is a way to listen, not a test you need to pass." ]
    ]
  },
  {
    slug: "the-anatomy-of-burnout",
    title: "The Anatomy of Burnout in Academic and Professional Life",
    category: "Anxiety & stress",
    minutes: 5,
    image: "/assets/sanctuary-room.jpg",
    summary: "Distinguishing tiredness from deeper depletion, and considering the boundaries that make recovery possible.",
    sections: [
      ["When rest does not feel like enough", "Burnout can involve a lasting sense of depletion, distance from work or study, and the feeling that ordinary tasks take more than you have to give. It is shaped by many factors, including workload, support and the room you have to recover."],
      ["Look at the conditions", "Individual coping tools can help, but they cannot replace workable expectations and support. It may be useful to notice what is within your control, what needs a conversation, and where a boundary could protect some space."],
      ["Recovery is not a performance", "A slower pace can be part of recovery. Small, realistic changes and support from people you trust may help you find a more sustainable rhythm." ]
    ]
  }
];

const faqs = [
  ["What happens in our first conversation?", "The first conversation is a chance to understand what brings you here, answer your questions and talk through expectations. You do not need notes or prepared answers. We can take it one step at a time."],
  ["How quickly will I hear back?", "Anu reviews each inquiry and aims to respond within one to two business days with possible next steps. Sending an inquiry does not confirm an appointment."],
  ["What fees apply?", "Fees and payment arrangements are discussed before ongoing sessions begin. Please use the inquiry form to ask about current rates."],
  ["Can I begin with a brief discovery conversation?", "Yes. You can ask about a brief exploratory conversation in your inquiry. It is a chance to discuss fit and ask questions, with no pressure to continue."],
  ["Are sessions available online?", "Both in-person and video sessions are offered. If you choose video, you can connect from a private, comfortable space of your own."],
  ["Is counselling an emergency service?", "No. The Healing Space is not an emergency or crisis service. If you need immediate help in Australia, call 000. Lifeline is available on 13 11 14." ]
];

function apiUrl(path) {
  const base = String(import.meta.env.VITE_API_BASE_URL || "").trim().replace(/\/+$/, "");
  return `${base}${path}`;
}

function header(activePath) {
  const nav = navItems.map(([href, label]) => `<a href="${href}" data-link${activePath === href ? ' aria-current="page"' : ""}>${label}</a>`).join("");
  return `<header class="site-header" id="site-header">
    <div class="header-inner">
      <a class="brand" href="/" data-link aria-label="The Healing Space home">
        <img src="/assets/emblem.png" alt="" />
        <span class="brand-copy"><span class="brand-name">THE HEALING SPACE</span><span class="brand-tag">COUNSELLING PSYCHOLOGY</span></span>
      </a>
      <nav class="desktop-nav" aria-label="Main navigation">${nav}</nav>
      <div class="header-actions">
        <a class="button button-primary header-book" href="/contact" data-link aria-label="Book a conversation"><span class="header-book-long">Book a conversation</span><span class="header-book-short" aria-hidden="true">Book</span></a>
        <button class="mobile-menu-button" type="button" aria-label="Open navigation" aria-expanded="false" data-menu>☰</button>
      </div>
    </div>
  </header>
  <nav class="bottom-nav" aria-label="Quick navigation">${navItems.map(([href, label, number]) => `<a href="${href}" data-link${activePath === href ? ' aria-current="page"' : ""}><span>${number}</span><span>${label}</span></a>`).join("")}</nav>`;
}

function footer() {
  return `<footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-about">
          <a class="brand" href="/" data-link><img src="/assets/emblem.png" alt="" /><span class="brand-copy"><span class="brand-name">THE HEALING SPACE</span><span class="brand-tag">COUNSELLING PSYCHOLOGY</span></span></a>
          <p>A considered, confidential space to explore your experiences and move forward at your own pace. Anu Saini practises under qualified clinical supervision.</p>
        </div>
        <div class="footer-col"><h3>Explore</h3><a href="/about" data-link>Meet Anu</a><a href="/services" data-link>Ways of working</a><a href="/approach" data-link>Our approach</a><a href="/journal" data-link>Psychology journal</a></div>
        <div class="footer-col"><h3>Get in touch</h3><p>Richmond, Melbourne<br />Victoria, Australia</p><a href="mailto:sanctuary@thehealingspace.com.au">sanctuary@thehealingspace.com.au</a><a href="/contact" data-link>Ask about an appointment →</a></div>
      </div>
      <div class="footer-bottom"><span>© ${new Date().getFullYear()} The Healing Space</span><span>Private, considered support · <a href="/contact" data-link>Contact the practice</a></span></div>
    </div>
  </footer>`;
}

function faqMarkup(items = faqs) {
  return `<div class="faq-list">${items.map(([question, answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join("")}</div>`;
}

function articleCard(article, featured = false) {
  return `<article class="journal-card${featured ? " journal-card-featured" : ""}">
    <a href="/journal/${article.slug}" data-link aria-label="Read ${article.title}">
      <div class="journal-image"><img src="${article.image}" alt="A quiet, sunlit space for reflection" loading="lazy" /><span>${article.category}</span></div>
    </a>
    <div class="journal-copy"><span class="overline">${article.minutes} min read</span><h3><a href="/journal/${article.slug}" data-link>${article.title}</a></h3><p>${article.summary}</p><a class="link-arrow" href="/journal/${article.slug}" data-link>Read essay <span>→</span></a></div>
  </article>`;
}

function homePage() {
  return `<section class="hero-home"><div class="container hero-grid">
    <div class="hero-copy"><span class="eyebrow">A thoughtful space to begin</span><h1 class="display">Come as you are.<br /><em>Leave with a little</em><br /><em>more clarity.</em></h1>
      <p class="lead">A supportive place to understand your emotions, explore your experiences and develop healthier ways of moving forward.</p>
      <div class="hero-actions"><a class="button button-primary" href="/contact" data-link>Book a conversation <span>→</span></a><a class="button button-outline" href="/about" data-link>Explore the space</a></div>
      <div class="hero-note">ONLINE &amp; IN-PERSON CONSULTATIONS AVAILABLE</div>
    </div>
    <div class="hero-visual"><img src="/assets/sanctuary-room.jpg" alt="A warm, quiet counselling room with a green armchair and natural light" /><div class="hero-stat"><div><strong>01</strong><span>step at your own pace</span></div></div><div class="visual-caption">A quiet place to make room for your story.</div></div>
  </div></section>
  <section class="intro-band"><div class="container intro-band-inner"><blockquote>“Sometimes, we don’t need more answers. We need space to understand the questions.”</blockquote><p>Counselling can offer a structured and supportive environment to explore thoughts, emotions, experiences and patterns — without judgment.</p></div></section>
  <section class="section"><div class="container two-col">
    <div class="profile-card"><img src="/assets/anu-saini.jpg" alt="Anu Saini in a calm, sunlit room" loading="lazy" /><div class="profile-card-caption"><strong>Anu Saini</strong><span>Counselling Psychology Trainee</span></div></div>
    <div class="profile-content"><span class="eyebrow">A little about your counsellor</span><h2 class="title">Meet Anu</h2><p>An empathetic listener with a growing foundation in counselling psychology. Anu offers a collaborative space where you can bring what is happening in your life without needing to have it all figured out first.</p>
      <div class="credential-row"><div class="credential"><span>Undergraduate</span><strong>BA Psychology</strong><small>Completed with distinction</small></div><div class="credential"><span>Graduate</span><strong>MA Psychology</strong><small>Clinical specialization in progress</small></div></div>
      <div class="notice"><strong>Practising under supervision</strong><p>Anu is a counselling psychology trainee and practises under direct clinical supervision, guided by professional ethics and confidentiality.</p></div>
      <p style="margin-top:22px"><a class="link-arrow" href="/about" data-link>Read Anu’s story <span>→</span></a></p>
    </div>
  </div></section>
  <section class="section section-soft"><div class="container"><div class="section-head"><div class="head-copy"><span class="eyebrow">Areas of care</span><h2 class="title">Support for the person,<br /><em>not just the problem.</em></h2><p>Support is shaped around your circumstances, your questions and the pace that works for you.</p></div><a class="link-arrow" href="/services" data-link>Explore all services <span>→</span></a></div>
    <div class="service-grid">${services.map((service) => `<article class="service-card"><span class="service-number">SANCTUARY PILLAR ${service.number}</span><span class="service-icon">${service.icon}</span><h3>${service.title}</h3><p>${service.description}</p><a class="link-arrow" href="/services" data-link>Learn more <span>→</span></a></article>`).join("")}</div>
  </div></section>
  <section class="section section-dark"><div class="container"><div class="section-head"><div class="head-copy"><span class="eyebrow">A gentle, four-phase arc</span><h2 class="title">A process shaped around you.</h2><p>Healing is neither linear nor hurried. We move through thoughtful milestones at your cadence.</p></div><a class="button button-light" href="/approach" data-link>Explore our approach</a></div>
    <div class="steps"><div class="step"><span class="step-index">01</span><h3>First conversation</h3><p>Listen, settle in and understand what brings you here.</p></div><div class="step"><span class="step-index">02</span><h3>Exploration</h3><p>Notice emotions, experiences and familiar patterns.</p></div><div class="step"><span class="step-index">03</span><h3>Goals</h3><p>Clarify what you would genuinely like to work towards.</p></div><div class="step"><span class="step-index">04</span><h3>Ongoing support</h3><p>Work gradually, checking in on your pace and progress.</p></div></div>
  </div></section>
  <section class="section"><div class="container"><div class="section-head"><div class="head-copy"><span class="eyebrow">Reflections &amp; clinical essays</span><h2 class="title">The Psychology Journal</h2><p>Simple psychology. Real life. Better understanding.</p></div><a class="link-arrow" href="/journal" data-link>Visit the journal <span>→</span></a></div><div class="journal-grid">${articles.slice(0, 3).map((article) => articleCard(article)).join("")}</div></div></section>
  <section class="section section-soft"><div class="container"><div class="section-head"><div class="head-copy"><span class="eyebrow">Clarity &amp; care</span><h2 class="title">A few things you might be wondering.</h2></div></div>${faqMarkup(faqs.slice(0, 4))}</div></section>
  <section class="section" style="padding-top:0"><div class="container"><div class="contact-banner"><div><h2>You don’t have to figure everything out at once.</h2><p>Ask a question or request an initial conversation, with no pressure to commit.</p></div><a class="button button-light" href="/contact" data-link>Make an inquiry <span>→</span></a></div></div></section>`;
}

function aboutPage() {
  return `<section class="page-intro"><div class="container"><span class="eyebrow">Clinician background &amp; philosophy</span><h1 class="title">A grounded foundation.<br /><em>An unhurried space.</em></h1><p class="lead">Get to know Anu and the values that shape the work at The Healing Space.</p></div></section>
    <section class="container about-hero"><div class="about-portrait"><img src="/assets/anu-saini.jpg" alt="Anu Saini, counselling psychology trainee" /><div class="portrait-label"><strong>Anu Saini</strong><span>Counselling Psychology Trainee</span></div></div><div class="about-statement"><span class="overline">A note from Anu</span><blockquote>“Therapy is not about giving quick answers. It is about creating a psychologically safe space where you can explore your experiences without fear of judgment.”</blockquote><p>An empathetic listener with a grounded foundation in counselling psychology. The work is collaborative, careful and guided by direct clinical supervision.</p><div class="credential-row"><div class="credential"><span>Undergraduate</span><strong>BA Psychology</strong><small>Completed with distinction</small></div><div class="credential"><span>Graduate</span><strong>MA Psychology</strong><small>Clinical specialization · in progress</small></div></div><div class="notice"><strong>Supervised clinical practice</strong><p>Anu practises as a counselling psychology trainee under direct clinical supervision and in accordance with professional ethics and confidentiality standards.</p></div></div></section>
    <section class="section section-soft"><div class="container"><div class="section-head"><div class="head-copy"><span class="eyebrow">The foundations of our work</span><h2 class="title">Values &amp; therapeutic philosophy</h2></div></div><div class="values-grid"><article class="value-card"><span class="service-number">01 · ACCEPTANCE</span><h3>Radical non-judgment</h3><p>Every emotion and personal narrative is met with acceptance. A person should not have to fear condemnation to begin exploring what matters.</p></article><article class="value-card"><span class="service-number">02 · TRUST</span><h3>Relational safety</h3><p>Trust is built through emotional consistency, transparency and careful boundaries. The therapeutic relationship is a shared process.</p></article><article class="value-card"><span class="service-number">03 · INQUIRY</span><h3>Evidence-informed curiosity</h3><p>Psychological models can offer useful perspectives when held with care for your particular life and worldview.</p></article></div></div></section>
    <section class="section"><div class="container two-col"><div><span class="eyebrow">Before we begin</span><h2 class="title">The first conversation is exploratory.</h2><p class="lead">We can talk about what has brought you to counselling, what you hope might change and whether the work feels like a good fit. There is no pressure to commit.</p><a class="button button-primary" href="/contact" data-link>Book a conversation <span>→</span></a></div><div class="quote-panel"><blockquote>“You are welcome to arrive with questions, uncertainty, or simply a feeling that something doesn’t quite fit.”</blockquote></div></div></section>`;
}

function servicesPage() {
  const cards = services.map((service) => `<article class="service-detail" data-service-category="${service.category}"><div class="service-detail-top"><span class="service-number">SANCTUARY PILLAR ${service.number}</span><span class="pill">${service.duration}</span></div><h2>${service.title}</h2><p>${service.description}</p><ul>${service.points.map((point) => `<li>${point}</li>`).join("")}</ul><div class="service-detail-footer"><span>${service.note}</span><a class="link-arrow" href="/contact" data-link>Ask about this <span>→</span></a></div></article>`).join("");
  return `<section class="page-intro"><div class="container"><span class="eyebrow">Areas of care &amp; clinical support</span><h1 class="title">Support for the person,<br /><em>not just the problem.</em></h1><p class="lead">A structured, empathetic setting to explore emotional transitions, overwhelming thoughts and the pursuit of clarity.</p></div></section>
    <section class="container" style="padding-bottom:74px"><div class="service-filter" role="group" aria-label="Filter counselling services"><button class="filter-button" data-service-filter="all" aria-pressed="true">All pathways</button><button class="filter-button" data-service-filter="individual" aria-pressed="false">Individual</button><button class="filter-button" data-service-filter="student" aria-pressed="false">Academic &amp; youth</button><button class="filter-button" data-service-filter="anxiety" aria-pressed="false">Stress &amp; anxiety</button></div><div class="services-list">${cards}</div>
    <div class="two-col" style="margin-top:60px"><div><span class="eyebrow">The consultation experience</span><h2 class="title">What a session looks like</h2><p class="lead">A calm, confidential appointment with room to arrive, reflect and decide together what might be helpful.</p></div><div>${faqMarkup([["Duration & a protected time", "Sessions are usually around 50 minutes, with time to settle in and close the conversation thoughtfully."], ["Frequency & cadence", "Weekly or fortnightly sessions may be considered. Timing is discussed together and can change as your needs shift."], ["Preparing and arriving", "You do not need to prepare notes or rehearse what to say. Arrive as you are; we can begin with what feels most present."], ["Collaborative goal direction", "The work is collaborative. We revisit what is useful and adjust the pace and focus with you."]])}</div></div>
    <div style="margin-top:50px" class="contact-banner"><div><h2>Not sure which support fits?</h2><p>A brief conversation can help clarify questions and possible next steps.</p></div><a class="button button-light" href="/contact" data-link>Request an intake conversation <span>→</span></a></div></section>`;
}

function approachPage() {
  const phases = [
    ["01", "Initial phase", "Listen & intake", "We prioritise safety, calm pacing and building rapport. Together, we map your current context, identify what matters and begin to define what peace might look like for you."],
    ["02", "Discovery phase", "Understand & formulate", "We make sense of triggers, protective instincts and thought patterns. We connect present concerns with your history without reducing you to a diagnosis or a single explanation."],
    ["03", "Active translation", "Explore & equip", "Insight can become small experiments in daily life. Depending on what fits, this may include grounding, reframing, regulation practices or trying a different way to communicate."],
    ["04", "Integration", "Grow & sustain", "We notice what has changed, strengthen boundaries and consider what ongoing support or completion could look like." ]
  ];
  return `<section class="page-intro"><div class="container"><span class="eyebrow">Therapeutic methodology</span><h1 class="title">Every individual has a different story.<br /><em>Counselling makes room for that difference.</em></h1><p class="lead">The practice is grounded in a humanistic, collaborative framework. Cognitive-behavioural discernment, somatic awareness and reflective inquiry are considered under credentialed supervision and in the context of your life.</p></div></section>
    <section class="section section-dark"><div class="container"><div class="section-head"><div class="head-copy"><span class="eyebrow">Clinical stewardship</span><h2 class="title">The four pillars of clinical ethics</h2><p>The trust between counsellor and client is protected through clear standards and a commitment to human dignity.</p></div></div><div class="principles"><article class="principle"><span class="service-number">01 · CONFIDENTIALITY</span><h3>Privacy with care</h3><p>Clinical records and conversations are handled with professional care and confidentiality.</p></article><article class="principle"><span class="service-number">02 · DIGNITY</span><h3>Respect &amp; autonomy</h3><p>Your choices, boundaries and right to ask questions stay central to the process.</p></article><article class="principle"><span class="service-number">03 · NON-JUDGMENT</span><h3>Space to be human</h3><p>We make room for complicated feelings and experiences without condemnation.</p></article><article class="principle"><span class="service-number">04 · BOUNDARIES</span><h3>Clear expectations</h3><p>We discuss roles, scheduling and the limits of the work transparently.</p></article></div></div></section>
    <section class="section"><div class="container"><div class="section-head"><div class="head-copy"><span class="eyebrow">The therapeutic trajectory</span><h2 class="title">A gentle, four-phase arc.</h2><p>There is no fixed timetable for change. These phases are a flexible map, not a test or a promise of a particular outcome.</p></div></div><div class="phase-list">${phases.map(([number, phase, title, description], index) => `<details${index === 0 ? " open" : ""}><summary><span class="phase-index">${number}</span><span><small>${phase}</small><strong>${title}</strong></span></summary><p>${description}</p></details>`).join("")}</div></div></section>
    <section class="section section-soft"><div class="container two-col"><div class="quote-panel"><blockquote>“Therapy is not an interrogation of flaws; it is an unhurried homecoming to the self in a room where you are safe.”</blockquote><cite>A reflection on the work</cite></div><div><span class="eyebrow">Frequently asked</span><h2 class="title">What is expected of me?</h2><p class="lead">Nothing more than arriving as you are. You do not need notes, pre-formulated explanations or practiced answers. You may speak, pause or take a moment to settle into the space.</p><a class="link-arrow" href="/contact" data-link>Ask a question <span>→</span></a></div></div></section>
    <section class="section" style="padding-top:0"><div class="container"><div class="contact-banner"><div><h2>Ready to take a first step?</h2><p>Book an initial conversation or exploratory video consult.</p></div><a class="button button-light" href="/contact" data-link>Schedule a conversation <span>→</span></a></div></div></section>`;
}

function journalPage() {
  return `<section class="page-intro"><div class="container"><span class="eyebrow">Reflections &amp; clinical essays</span><h1 class="title">The Psychology Journal</h1><p class="lead">Simple psychology. Real life. Better understanding.</p></div></section>
    <section class="container" style="padding-bottom:45px"><article class="journal-feature"><div class="journal-feature-image"><img src="/assets/sanctuary-room.jpg" alt="Sunlight falling into a quiet room" /></div><div class="journal-feature-copy"><span class="overline">Featured essay · 5 min read</span><h2>${articles[0].title}</h2><p>${articles[0].summary}</p><a class="button button-primary" href="/journal/${articles[0].slug}" data-link>Read the essay <span>→</span></a></div></article>
      <div class="journal-toolbar"><div><span class="eyebrow">Recent essays</span><div class="journal-filter" role="group" aria-label="Filter journal essays"><button class="filter-button" data-journal-filter="all" aria-pressed="true">All essays</button><button class="filter-button" data-journal-filter="Anxiety & stress" aria-pressed="false">Anxiety &amp; stress</button><button class="filter-button" data-journal-filter="Overthinking" aria-pressed="false">Overthinking</button><button class="filter-button" data-journal-filter="Self-concept" aria-pressed="false">Self-concept</button><button class="filter-button" data-journal-filter="Counselling 101" aria-pressed="false">Counselling 101</button></div></div><label><span class="skip-link">Search essays</span><input class="search-field" type="search" placeholder="Search the journal…" aria-label="Search journal essays" data-search /></label></div>
      <div class="journal-list" id="journal-list">${articles.map((article) => `<div data-journal-category="${article.category}" data-journal-title="${article.title.toLowerCase()} ${article.summary.toLowerCase()}">${articleCard(article)}</div>`).join("")}</div>
      <p class="journal-empty" id="journal-empty" hidden>No essays match that search. Try another word or topic.</p>
    </section>
    <section class="section section-soft"><div class="container"><div class="newsletter"><div><span class="eyebrow">Bi-weekly reflections</span><h2>The Reflective Mind</h2><p>Receive thoughtful psychological insights grounded in practice. No spam, just considered notes for your inbox.</p></div><form class="newsletter-form" data-form="newsletter"><label class="skip-link" for="newsletter-email">Email address</label><input id="newsletter-email" type="email" name="email" placeholder="Your email address" autocomplete="email" required /><button class="button button-light" type="submit">Subscribe <span>↗</span></button><p class="newsletter-feedback" role="status" aria-live="polite"></p></form></div></div></section>`;
}

function articlePage(article) {
  if (!article) return `<section class="article-not-found container"><span class="eyebrow">Essay not found</span><h1 class="title">This page has wandered off.</h1><p><a class="button button-primary" href="/journal" data-link>Return to the journal</a></p></section>`;
  return `<section class="section"><article class="article container"><div class="article-meta"><span>${article.category}</span><span>·</span><span>${article.minutes} min read</span></div><h1>${article.title}</h1><p class="article-dek">${article.summary}</p><img class="article-cover" src="${article.image}" alt="A quiet space for reflection" /><div class="article-body">${article.sections.map(([title, text]) => `<h2>${title}</h2><p>${text}</p>`).join("")}</div><aside class="article-note"><strong>A gentle reminder</strong>This essay is for general reflection and is not a substitute for individual mental health care. If something feels difficult to hold alone, consider reaching out to a qualified professional.</aside><p><a class="link-arrow" href="/journal" data-link>← Back to all essays</a></p></article></section><section class="section section-soft"><div class="container"><div class="contact-banner"><div><h2>Keep exploring, at your own pace.</h2><p>Browse more reflections or ask about a first conversation.</p></div><a class="button button-light" href="/contact" data-link>Make an inquiry <span>→</span></a></div></div></section>`;
}

function contactPage() {
  return `<section class="page-intro"><div class="container"><span class="eyebrow">Intake &amp; inquiries</span><h1 class="title">You don’t have to figure<br /><em>everything out at once.</em></h1><p class="lead">Taking the first step into counselling can feel vulnerable. This is a quiet, unhurried space to begin.</p></div></section>
    <section class="container booking-layout">
      <aside class="booking-aside"><img class="booking-photo" src="/assets/sanctuary-room.jpg" alt="A welcoming therapy room with natural daylight" /><h2>Choose a session format</h2><p>Both formats offer a thoughtful, confidential conversation. Share only what feels comfortable; you can decide together what might help.</p><div class="location-card"><h3>Practice location &amp; hours</h3><address>The Healing Space Sanctuary<br />Level 1, 142 Church Street<br />Richmond VIC 3121, Australia</address><p style="margin-top:10px">Monday–Thursday · 8:30 am–6:30 pm<br />Friday · 9 am–5 pm<br />Weekend · By appointment</p><p style="margin-top:10px"><a href="mailto:sanctuary@thehealingspace.com.au">sanctuary@thehealingspace.com.au</a></p></div><div class="crisis-note"><strong>Immediate support</strong><br />The Healing Space is not an emergency service. If you or someone else needs immediate help in Australia, call <strong>000</strong>. Lifeline is available on <strong>13 11 14</strong>, day or night.</div></aside>
      <form class="booking-form" data-form="inquiry">
        <div class="form-heading"><span class="overline">Initial consultation request</span><h2>Let’s start with a conversation.</h2><p>Your inquiry is reviewed by Anu. It does not confirm an appointment.</p></div>
        <div class="form-success" role="status" aria-live="polite" hidden></div>
        <div class="form-grid">
          <div class="field"><label for="name">Full name *</label><input id="name" name="name" type="text" placeholder="Your name" autocomplete="name" minlength="2" maxlength="100" required /></div>
          <div class="field"><label for="email">Email address *</label><input id="email" name="email" type="email" placeholder="you@example.com" autocomplete="email" maxlength="254" required /></div>
          <div class="field field-wide"><label for="phone">Contact number <span style="font-weight:400;text-transform:none;letter-spacing:0">(optional)</span></label><input id="phone" name="phone" type="tel" placeholder="Your number, if you prefer a call" autocomplete="tel" maxlength="40" /></div>
          <fieldset class="field field-wide" style="padding:0;border:0;margin-inline:0"><legend class="group-label">Preferred session format *</legend><div class="radio-row"><label class="choice"><input type="radio" name="format" value="in-person" required /><span><strong>In-person sanctuary</strong><small>A quiet room in Richmond, Melbourne</small></span></label><label class="choice"><input type="radio" name="format" value="video" /><span><strong>Video session</strong><small>Connect from your own private space</small></span></label></div></fieldset>
          <fieldset class="field field-wide" style="padding:0;border:0;margin-inline:0"><legend class="group-label">General availability *</legend><span class="field-hint">Choose any time windows that tend to suit you.</span><div class="check-row"><label class="choice"><input type="checkbox" name="availability" value="morning" /><span><strong>Mornings</strong><small>8 am–12 pm</small></span></label><label class="choice"><input type="checkbox" name="availability" value="afternoon" /><span><strong>Afternoons</strong><small>12–5 pm</small></span></label><label class="choice"><input type="checkbox" name="availability" value="evening" /><span><strong>Evenings</strong><small>5–7 pm</small></span></label></div></fieldset>
          <div class="field field-wide"><label for="note">What would you like us to know? <span style="font-weight:400;text-transform:none;letter-spacing:0">(optional)</span></label><span class="field-hint">A couple of sentences is plenty. Please avoid including highly sensitive details.</span><textarea id="note" name="note" maxlength="1200" placeholder="Share only what feels comfortable…"></textarea></div>
        </div>
        <label class="consent-row"><input type="checkbox" name="consent" required /><span>I understand Anu Saini practises as a counselling psychology trainee under qualified clinical supervision, following professional ethics and privacy standards.</span></label>
        <button class="button button-primary" type="submit">Send inquiry <span>→</span></button><p class="form-status" role="status" aria-live="polite"></p>
      </form>
    </section>
    <section class="section section-soft"><div class="container"><div class="section-head"><div class="head-copy"><span class="eyebrow">Clarity &amp; ease</span><h2 class="title">Frequently asked questions</h2></div></div>${faqMarkup(faqs.slice(1))}</div></section>`;
}

function contactDetailsPage() {
  return `<section class="page-intro"><div class="container"><span class="eyebrow">Contact the practice</span><h1 class="title">A first step can be simple.</h1><p class="lead">Get in touch with a question, or request an initial consultation. You can share as much or as little as you like.</p></div></section><section class="container" style="padding-bottom:90px"><div class="contact-details"><div class="contact-detail"><span>Email</span><a href="mailto:sanctuary@thehealingspace.com.au">sanctuary@thehealingspace.com.au</a></div><div class="contact-detail"><span>Location</span><strong>Richmond, Melbourne</strong></div><div class="contact-detail"><span>Sessions</span><strong>In-person &amp; video</strong></div></div><div style="margin-top:30px"><a class="button button-primary" href="/contact" data-link>Request a conversation <span>→</span></a></div></section>`;
}

function render() {
  const path = decodeURIComponent(window.location.pathname).replace(/\/$/, "") || "/";
  let content;
  let active = path;
  let title = "The Healing Space — Counselling Psychology";
  if (path === "/") content = homePage();
  else if (path === "/about") { content = aboutPage(); title = "About Anu — The Healing Space"; }
  else if (path === "/services") { content = servicesPage(); title = "Counselling Services — The Healing Space"; }
  else if (path === "/approach") { content = approachPage(); title = "Our Approach — The Healing Space"; }
  else if (path === "/journal") { content = journalPage(); title = "The Psychology Journal — The Healing Space"; }
  else if (path.startsWith("/journal/")) {
    const article = articles.find((item) => item.slug === path.slice("/journal/".length));
    content = articlePage(article);
    active = "/journal";
    title = article ? `${article.title} — The Healing Space Journal` : "Essay not found — The Healing Space";
  }
  else if (path === "/contact") { content = contactPage(); title = "Book a Conversation — The Healing Space"; }
  else if (path === "/contact-details") { content = contactDetailsPage(); title = "Contact — The Healing Space"; active = "/contact"; }
  else { content = `<section class="article-not-found container"><span class="eyebrow">Page not found</span><h1 class="title">A quiet moment to find your way back.</h1><p><a class="button button-primary" href="/" data-link>Return home</a></p></section>`; title = "Page not found — The Healing Space"; }
  window.__setHealingMarkup?.(`${header(active)}<main id="main">${content}</main>${footer()}`, title);
}

function navigate(href) {
  if (!href || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("#")) return;
  const target = new URL(href, window.location.origin);
  if (target.origin !== window.location.origin) return;
  window.history.pushState({}, "", `${target.pathname}${target.search}${target.hash}`);
  render();
  window.scrollTo(0, 0);
}

function applyJournalFilters() {
  const search = document.querySelector("[data-search]");
  const list = document.getElementById("journal-list");
  if (!list) return;
  const active = document.querySelector("[data-journal-filter][aria-pressed='true']")?.dataset.journalFilter || "all";
  const query = (search?.value || "").trim().toLowerCase();
  let visible = 0;
  list.querySelectorAll("[data-journal-category]").forEach((card) => {
    const categoryMatch = active === "all" || card.dataset.journalCategory === active;
    const textMatch = !query || card.dataset.journalTitle.includes(query);
    card.hidden = !(categoryMatch && textMatch);
    if (!card.hidden) visible += 1;
  });
  const empty = document.getElementById("journal-empty");
  if (empty) empty.hidden = visible > 0;
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-link]");
  if (link && !event.metaKey && !event.ctrlKey && !event.shiftKey && event.button === 0) {
    event.preventDefault();
    navigate(link.getAttribute("href"));
    return;
  }
  const menu = event.target.closest("[data-menu]");
  if (menu) {
    const headerElement = document.getElementById("site-header");
    const open = headerElement.classList.toggle("mobile-open");
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  }
  const serviceFilter = event.target.closest("[data-service-filter]");
  if (serviceFilter) {
    document.querySelectorAll("[data-service-filter]").forEach((button) => button.setAttribute("aria-pressed", String(button === serviceFilter)));
    document.querySelectorAll("[data-service-category]").forEach((card) => { card.hidden = serviceFilter.dataset.serviceFilter !== "all" && card.dataset.serviceCategory !== serviceFilter.dataset.serviceFilter; });
  }
  const journalFilter = event.target.closest("[data-journal-filter]");
  if (journalFilter) {
    document.querySelectorAll("[data-journal-filter]").forEach((button) => button.setAttribute("aria-pressed", String(button === journalFilter)));
    applyJournalFilters();
  }
});

document.addEventListener("input", (event) => {
  if (event.target.matches("[data-search]")) applyJournalFilters();
});

document.addEventListener("submit", async (event) => {
  const form = event.target.closest("form[data-form]");
  if (!form) return;
  event.preventDefault();
  const submit = form.querySelector("[type='submit']");
  const status = form.querySelector(".form-status, .newsletter-feedback");
  const data = new FormData(form);
  let endpoint;
  let payload;

  if (form.dataset.form === "inquiry") {
    const windows = data.getAll("availability");
    if (windows.length === 0) {
      status.textContent = "Please choose at least one time window that usually works for you.";
      status.dataset.state = "error";
      form.querySelector("input[name='availability']")?.focus();
      return;
    }
    endpoint = "/api/inquiries";
    payload = {
      name: data.get("name"),
      email: data.get("email"),
      phone: data.get("phone"),
      format: data.get("format"),
      availability: windows,
      note: data.get("note"),
      consent: data.get("consent") === "on"
    };
  } else {
    endpoint = "/api/newsletter";
    payload = { email: data.get("email") };
  }

  if (status) { status.textContent = "Sending…"; status.dataset.state = ""; }
  if (submit) submit.disabled = true;
  try {
    const response = await fetch(apiUrl(endpoint), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Please try again.");
    if (form.dataset.form === "inquiry") {
      const success = form.querySelector(".form-success");
      success.innerHTML = `<strong>Thank you for reaching out.</strong> Your inquiry has been received. Anu aims to reply within one to two business days. Reference: ${result.id.slice(0, 8)}.`;
      success.hidden = false;
      form.reset();
      success.scrollIntoView({ behavior: "smooth", block: "center" });
      status.textContent = "";
    } else {
      status.textContent = result.message || "Thank you for subscribing.";
      form.reset();
    }
  } catch (error) {
    if (status) { status.textContent = error.message || "We couldn’t send that just now. Please try again."; status.dataset.state = "error"; }
  } finally {
    if (submit) submit.disabled = false;
  }
});

window.addEventListener("popstate", render);

export { render };
