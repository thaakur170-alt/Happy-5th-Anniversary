/* =====================================================================
   ✨ EDIT YOUR ANNIVERSARY HERE FIRST
   Change the words and photo URLs below. Keep quotation marks and commas.
   Photos can be local files such as "photos/our-first-trip.jpg".
   ===================================================================== */
const LOVE_CONFIG = {
  coupleNames: "Our names here",
  pageTitle: "Five Years, Forever — Our 5th Anniversary",
  anniversaryDate: "January 4, 2027",
  heroLine: "Happy 5th Anniversary,",
  heroName: "My Love!",
  memories: [
     { caption: 'A little mirror-side moment', category: 'Goofy Moments', image: 'photos/12.jpeg' },
    { caption: 'A heart made with our hands', category: 'Dates', image: 'photos/WhatsApp Image 2026-12-13 at 12.19.21 AM.jpeg' },
    { caption: 'The way you look at me', category: 'Dates', image: 'photos/14.jpeg' },
    { caption: 'A birthday wish together', category: 'Dates', image: 'photos/23.jpeg' },
    { caption: 'Miles apart, still close', category: 'Goofy Moments', image: 'photos/27.jpeg' },
    { caption: 'A day in our traditional colours', category: 'Dates', image: 'photos/26.jpeg' },
    { caption: 'A moment dressed up together', category: 'Dates', image: 'photos/24.jpeg' },
    { caption: 'One of my favourite smiles', category: 'Dates', image: 'photos/25.jpeg' },
    { caption: 'Just us, close and happy', category: 'Dates', image: 'photos/22.jpeg' },
    { caption: 'A quiet moment together', category: 'Goofy Moments', image: 'photos/2.jpeg' },
    { caption: 'Our little close-up', category: 'Dates', image: 'photos/3.jpeg' },
    { caption: 'Holding on to this moment', category: 'Dates', image: 'photos/4.jpeg' }
    ]
};


    // ------------------------------------------------------------
    // EDITABLE ARRAYS & PERSONAL DETAILS
    // ------------------------------------------------------------
    const reasons = [
      "You make ordinary days feel like something worth remembering.",
      "Your smile can turn my whole day around.",
      "You listen—even when my stories go on forever.",
      "You make me laugh at exactly the right moment.",
      "You are my favourite hello and hardest goodbye.",
      "You make even silence feel comfortable.",
      "You believe in me when I forget to believe in myself.",
      "You have a way of making every place feel like home.",
      "You remember the little things that matter to me.",
      "You are still the person I want to tell everything to.",
      "Your hugs feel like the safest place in the world.",
      "You make adventures more exciting and detours more fun.",
      "You are wonderfully, unapologetically yourself.",
      "You celebrate my wins as if they were your own.",
      "You make me want to become a kinder person.",
      "You can make me smile with just one look.",
      "You are patient with my quirks and silly habits.",
      "You make calls, music, and weekends better just by being there.",
      "You turn inside jokes into our own little language.",
      "You make Year 6 feel exciting instead of frightening.",
      "You hold my heart across the miles and say a thousand things.",
      "You make Pokhara and every dream feel close.",
      "You know when I need encouragement and when I just need warmth.",
      "You make the smallest celebrations feel special.",
      "You are my favourite person to share every plan with.",
      "You inspire me with the way you keep going.",
      "You make me feel seen, heard, and appreciated.",
      "You are beautiful in ways words cannot fully explain.",
      "You make quiet evenings feel cosy.",
      "You are the person I want beside me in every photograph.",
      "You can turn a simple call into a treasured memory.",
      "You make me laugh until my cheeks hurt.",
      "You are thoughtful in a hundred quiet ways.",
      "You let me be completely myself.",
      "You make even long-distance waiting feel meaningful.",
      "You are brave, caring, and stronger than you know.",
      "You make our shared dreams feel possible.",
      "You bring warmth into every conversation.",
      "You make me proud to be on your team.",
      "You are my favourite notification.",
      "You make home feel less like a place and more like a person.",
      "You keep choosing us, and I never take that for granted.",
      "You make life's changes easier to walk through.",
      "You are the first person I want to celebrate with.",
      "You make me excited for all the Year 6 stories we haven't lived yet.",
      "You have a laugh I could listen to forever.",
      "You make love feel gentle, joyful, and real.",
      "You are my favourite part of every plan.",
      "Five years later, I still get butterflies.",
      "Because, out of everyone in this world, I would still choose you."
    ];

    const defaultMemories = LOVE_CONFIG.memories;
    // Apply the small set of central details from LOVE_CONFIG. The full page copy remains editable directly in index.html.
    document.title = LOVE_CONFIG.pageTitle || document.title;
    const coupleBrand = document.querySelector('nav a[href="#top"] span');
    if (coupleBrand && LOVE_CONFIG.coupleNames && LOVE_CONFIG.coupleNames !== 'Our names here') coupleBrand.textContent = `${LOVE_CONFIG.coupleNames} ♥`;
    const heroHeading = document.querySelector('h1.serif');
    if (heroHeading && LOVE_CONFIG.heroLine && LOVE_CONFIG.heroName) heroHeading.innerHTML = `${LOVE_CONFIG.heroLine}<br><em class="font-normal text-[#f3d994]">${LOVE_CONFIG.heroName}</em>`;

    const dreams = [
      "Plan our next reunion trip together",
      "Host a cosy movie watch party with matching snacks on call",
      "Cook the exact same recipe together on video call",
      "Send a surprise snack, coffee, or red rose treat across the miles",
      "Step into Year 6 with a shared vision board",
      "Record long voice notes sharing our favourite Year 5 moments",
      "Take a sunset walk together while on video call",
      "Play two-player online games for a laugh",
      "Swap custom Year 6 playlists for our week",
      "Start a Year 6 album of every call, milestone & visit"
    ];

    const defaultPromises = [
      "Weekly long-distance movie watch party or call in Year 6",
      "Keep our Malaysia ↔ Pokhara check-ins warm and unhurried",
      "Send little surprise notes and voice messages just because"
    ];

    const quiz = [
      { q: "When did our love story first bloom?", a: ["January 4, 2022", "January 4, 2023", "February 14, 2022", "December 31, 2021"], correct: 0, why: "January 4, 2022—the day our favourite love story began." },
      { q: "What's my favourite long-distance date to do with you?", a: ["Movie watch party & snacks on call", "Watching paint dry", "Arguing over nothing", "Ignoring your texts"], correct: 0, why: "A cosy watch party with matching snacks and your voice on call beats everything." },
      { q: "Which sweet habit makes me smile every single time?", a: ["Your voice notes & cute nicknames", "Being grumpy", "Forgetting to say goodnight", "Silent treatment"], correct: 0, why: "Your voice notes and little nicknames melt my heart across every mile." },
      { q: "What happened on June 23, 2025 in our story?", a: ["I flew to Malaysia after our Nepal days", "We stopped talking", "We forgot our anniversary", "Nothing at all"], correct: 0, why: "Before June 23, 2025 we were in Nepal, and then I flew to Malaysia while keeping our love strong with Pokhara." },
      { q: "If I could send you a surprise across the miles right now, what would it be?", a: ["Red roses, sweet treats & a big hug", "Homework", "A rainy cloud", "Empty boxes"], correct: 0, why: "Red roses, your favourite treats, and a giant hug waiting for when we meet." },
      { q: "Which chapter are we stepping into after 5 complete years?", a: ["Year 6 together, stronger than ever", "Giving up halfway", "Back to square one", "A mystery ending"], correct: 0, why: "Five years down and stepping into Year 6 with even deeper love and excitement!" },
      { q: "What is my go-to love language when we're miles apart?", a: ["Words of affirmation, voice notes & quality calls", "Cold silence", "Leaving you on read", "Skipping dates"], correct: 0, why: "Hearing your voice, sweet notes, and spending real quality time together keeps us close." },
      { q: "How much do I love you stepping into Year 6?", a: ["More than words, roses, or stars can say", "Just a tiny bit", "Only on weekends", "Can't measure it"], correct: 0, why: "Five years in and my love for you keeps blooming into Year 6 and forever. 🌹" }
    ];

    // Toast notification helper (never uses alert())
    const toastEl = document.getElementById("toastBanner");
    let toastTimer = null;
    function showToast(msg) {
      toastEl.textContent = msg;
      toastEl.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2800);
    }

    // Opening curtain dismissal
    window.addEventListener("load", () => {
      setTimeout(() => {
        document.getElementById("curtainPreloader").classList.add("hidden-curtain");
      }, 650);
    });

    // Reading progress ribbon & back-to-top
    const scrollRibbon = document.getElementById("scrollRibbon");
    const backTop = document.getElementById("backTop");
    window.addEventListener("scroll", () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
      scrollRibbon.style.width = pct + "%";
      backTop.classList.toggle("visible", window.scrollY > 600);
    }, { passive: true });
    backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    // Scroll reveal observer
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll(".reveal-on-scroll").forEach(el => revealObserver.observe(el));

    // Live 5-year relationship timer since January 4, 2022
    const startDate = new Date(2022, 0, 4, 0, 0, 0);
    const pad = n => String(n).padStart(2, "0");
    function updateTimer() {
      const now = new Date();
      if (now < startDate) {
        ["years", "days", "hours", "minutes", "seconds"].forEach(id => {
          document.getElementById(id).textContent = "—";
        });
        return;
      }
      let cursor = new Date(startDate), years = 0;
      while (true) {
        const next = new Date(cursor);
        next.setFullYear(next.getFullYear() + 1);
        if (next <= now) { cursor = next; years++; } else break;
      }
      const totalSeconds = Math.floor((now - cursor) / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor(totalSeconds % 86400 / 3600);
      const minutes = Math.floor(totalSeconds % 3600 / 60);
      const seconds = totalSeconds % 60;
      document.getElementById("years").textContent = pad(years);
      document.getElementById("days").textContent = String(days).padStart(3, "0");
      document.getElementById("hours").textContent = pad(hours);
      document.getElementById("minutes").textContent = pad(minutes);
      document.getElementById("seconds").textContent = pad(seconds);
    }
    updateTimer();
    setInterval(updateTimer, 1000);

    // Live Malaysia (UTC+8) & Pokhara, Nepal (UTC+5:45) clocks
    function updateDualClocks() {
      const now = new Date();
      const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
      const myDate = new Date(utcMs + 8 * 3600000);
      const npDate = new Date(utcMs + 5.75 * 3600000);
      document.getElementById("myClock").textContent = `${pad(myDate.getHours())}:${pad(myDate.getMinutes())}:${pad(myDate.getSeconds())}`;
      document.getElementById("npClock").textContent = `${pad(npDate.getHours())}:${pad(npDate.getMinutes())}:${pad(npDate.getSeconds())}`;
    }
    updateDualClocks();
    setInterval(updateDualClocks, 1000);

    // Drifting Red Rose Petals & Hearts + Cursor Trail
    let trailEnabled = true;
    const trailToggle = document.getElementById("trailToggle");
    trailToggle.addEventListener("click", () => {
      trailEnabled = !trailEnabled;
      trailToggle.setAttribute("aria-pressed", String(trailEnabled));
      trailToggle.style.opacity = trailEnabled ? "1" : "0.5";
      showToast(trailEnabled ? "Rose & sparkle trail enabled 🌹" : "Sparkle trail paused");
    });

    function spawnRosePetal() {
      const petal = document.createElement("span");
      petal.className = "rose-petal";
      petal.innerHTML = `<svg width="20" height="20" viewBox="0 0 36 36"><path d="M18 3 C8 4, 4 14, 9 23 C12 29, 18 32, 18 32 C18 32, 24 29, 27 23 C32 14, 28 4, 18 3 Z" fill="${Math.random() > .35 ? '#A61C38' : '#D42E4F'}" opacity=".9"/></svg>`;
      petal.style.left = (Math.random() * 100) + "vw";
      petal.style.setProperty("--sway", ((Math.random() - 0.5) * 90) + "px");
      petal.style.animationDuration = (8.5 + Math.random() * 7.5) + "s";
      document.body.appendChild(petal);
      setTimeout(() => petal.remove(), 16500);
    }
    for (let i = 0; i < 6; i++) setTimeout(spawnRosePetal, i * 650);
    setInterval(spawnRosePetal, 2200);

    function makeParticle() {
      const p = document.createElement("span");
      p.className = "particle";
      p.textContent = Math.random() > .4 ? "♥" : "✦";
      p.style.left = Math.random() * 100 + "vw";
      p.style.fontSize = (10 + Math.random() * 14) + "px";
      p.style.animationDuration = (10 + Math.random() * 12) + "s";
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 23000);
    }
    for (let i = 0; i < 10; i++) setTimeout(makeParticle, i * 450);
    setInterval(makeParticle, 1800);

    function heartBurst(x, y) {
      for (let i = 0; i < 7; i++) {
        const p = document.createElement("span");
        p.className = "particle";
        p.textContent = Math.random() > .4 ? "🌹" : "♥";
        p.style.position = "fixed";
        p.style.left = (x + (Math.random() - 0.5) * 65) + "px";
        p.style.bottom = "auto";
        p.style.top = y + "px";
        p.style.animationDuration = (1 + Math.random() * .8) + "s";
        p.style.fontSize = (13 + Math.random() * 10) + "px";
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 2000);
      }
    }

    function confettiBurst() {
      const colors = ["#D4AF37", "#A61C38", "#FAD0C4", "#F4DBA0", "#FFF9F5"];
      for (let i = 0; i < 80; i++) {
        const c = document.createElement("i");
        c.className = "confetti";
        c.style.left = Math.random() * 100 + "vw";
        c.style.background = colors[Math.floor(Math.random() * colors.length)];
        c.style.borderRadius = Math.random() > .5 ? "50%" : "2px";
        c.style.setProperty("--drift", `${(Math.random() - 0.5) * 260}px`);
        c.style.animationDelay = (Math.random() * .45) + "s";
        document.body.appendChild(c);
        setTimeout(() => c.remove(), 2500);
      }
    }

    window.addEventListener("pointermove", (e) => {
      if (!trailEnabled || e.pointerType === "touch") return;
      if (Math.random() > 0.35) return;
      const dot = document.createElement("span");
      dot.className = "trail-dot";
      dot.textContent = Math.random() > 0.45 ? "✦" : "♥";
      dot.style.left = e.clientX + "px";
      dot.style.top = e.clientY + "px";
      dot.style.color = Math.random() > 0.5 ? "#D4AF37" : "#D42E4F";
      dot.style.fontSize = (10 + Math.random() * 8) + "px";
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 850);
    }, { passive: true });

    const reasonNepali = [
      'तिमीसँग साधारण दिन पनि विशेष बन्छ।',
      'तिम्रो मुस्कानले मेरो दिन उज्यालो बनाउँछ।',
      'मेरो हरेक कुरा धैर्यले सुन्ने तिमी।',
      'तिमीले हँसाउँदा मन हलुका हुन्छ।',
      'मेरो सबैभन्दा प्यारो भेट र बिदाइ।',
      'तिमीसँग मौनता पनि मिठो लाग्छ।',
      'म आफैंलाई बिर्सँदा पनि तिमीले ममाथि विश्वास गर्छौ।',
      'तिमी जहाँ छौ, त्यहीँ घरको न्यानोपन छ।',
      'मेरा साना कुरा सम्झिने तिम्रो बानी।',
      'सबैभन्दा पहिले तिमीलाई नै सुनाउन मन लाग्छ।',
      'तिम्रो अँगालो मेरो सुरक्षित संसार हो।',
      'तिमीसँग हरेक यात्रा रमाइलो हुन्छ।',
      'तिमी आफ्नै अनौठोपनमा कति सुन्दर छौ।',
      'मेरो खुसीलाई आफ्नै खुसी बनाउने तिमी।',
      'तिमीले मलाई अझ मायालु बन्न सिकाउँछौ।',
      'तिम्रो एउटा नजरले पनि मुस्कान आउँछ।',
      'मेरा साना बानीलाई माया गर्ने तिमी।',
      'तिमी हुँदा फोन र संगीत पनि मिठा लाग्छन्।',
      'हाम्रा ठट्टा हाम्रो आफ्नै भाषा बनेका छन्।',
      'तिमीसँग छैटौँ वर्षको सपना झन् सुन्दर छ।',
      'माया दूरीभन्दा धेरै बलियो हुन्छ भन्ने तिमीले सिकायौ।',
      'तिमीसँग पोखरा र सपनाहरू नजिक लाग्छन्।',
      'कहिले हौसला, कहिले न्यानोपन दिने तिमी।',
      'साना उत्सवलाई पनि यादगार बनाउँछौ।',
      'हरेक योजना तिमीसँग बाँड्न मन लाग्छ।',
      'तिम्रो हिम्मतले मलाई प्रेरणा दिन्छ।',
      'तिमीसँग म बुझिएको र स्वीकारिएको महसुस गर्छु।',
      'शब्दले बयान गर्न नसक्ने सुन्दरता तिमीमा छ।',
      'तिमीसँग शान्त साँझ पनि उत्सवजस्तै हुन्छ।',
      'हरेक तस्बिरमा मेरो छेउमा तिमी नै चाहिन्छौ।',
      'एउटा फोनकल पनि मीठो सम्झना बन्छ।',
      'तिमीसँग हाँस्दा गाला दुख्दासम्म हाँस्छु।',
      'तिम्रो स्नेह साना कुरामा झल्किन्छ।',
      'तिमीसँग म आफूजस्तै हुन पाउँछु।',
      'पर्खाइलाई पनि अर्थपूर्ण बनाउने हाम्रो माया।',
      'तिमी साहसी, दयालु र अद्भुत छौ।',
      'हाम्रा साझा सपना सम्भव लाग्छन्।',
      'तिम्रो हरेक कुराकानीमा न्यानोपन हुन्छ।',
      'तिम्रो साथ पाउँदा गर्व लाग्छ।',
      'मेरो मनले खोज्ने सबैभन्दा प्यारो सूचना तिमी।',
      'घर भनेको ठाउँ होइन, तिमी भएको अनुभूति हो।',
      'हरेक दिन फेरि हामीलाई रोज्ने तिमी।',
      'जीवनका परिवर्तनमा हात समातेर हिँड्ने तिमी।',
      'खुसीको खबर सबैभन्दा पहिले तिमीलाई सुनाउन चाहन्छु।',
      'हामीले अझै लेख्न बाँकी वर्ष ६ का कथाहरू।',
      'तिम्रो हाँसो सधैं सुनिरहन मन लाग्छ।',
      'तिमीसँगको माया कोमल, रमाइलो र साँचो छ।',
      'मेरो हरेक योजनाको सबैभन्दा प्यारो हिस्सा तिमी।',
      'पाँच वर्षपछि पनि तिमीलाई देख्दा मनमा पुतली उड्छन्।',
      'यो संसारमा फेरि रोज्न पाए पनि म तिमीलाई नै रोज्थेँ।',
    ];

    // 50 Reasons Flip Cards
    const reasonGrid = document.getElementById("reasonsGrid");
    reasons.forEach((reason, i) => {
      const year = Math.floor(i / 10) + 1;
      const card = document.createElement("button");
      card.type = "button";
      card.className = "flip-card text-left";
      card.setAttribute("aria-label", `Reason ${i + 1}: tap to reveal`);
      card.setAttribute("aria-pressed", "false");
      card.innerHTML = `
        <span class="flip-inner">
          <span class="flip-face flip-front">
            <span>
              <span class="block font-script text-3xl text-[#b38b42]">${String(i + 1).padStart(2, "0")}</span>
              <span class="mt-2 block text-[10px] uppercase tracking-[.2em] text-[#9c7775]">Year ${year} · tap to reveal</span>
              <span class="mt-3 block text-2xl text-crimson">🌹</span>
            </span>
          </span>
          <span class="flip-face flip-back">
            <span>
              <span class="mb-2 block text-xs uppercase tracking-[.2em] text-[#f1d58d]">Reason ${i + 1}</span>
              <span class="font-display text-lg leading-6">${reason}</span>
              <span class="reason-nepali" lang="ne">${reasonNepali[i]}</span>
            </span>
          </span>
        </span>`;
      card.addEventListener("click", () => {
        const isFlipped = card.classList.toggle("flipped");
        card.setAttribute("aria-pressed", String(isFlipped));
      });
      reasonGrid.appendChild(card);
    });

    // Unified Memory Scrapbook & Lightbox
    const scrapbookGrid = document.getElementById("scrapbookGrid");
    const lightbox = document.getElementById("lightbox");
    let localScrapbook = [];
    try {
      localScrapbook = JSON.parse(localStorage.getItem("anniversaryScrapbook2027") || "[]");
      if (!Array.isArray(localScrapbook)) localScrapbook = [];
    } catch (e) { localScrapbook = []; }

    let activeGalleryFilter = "All";
    function renderScrapbook(filter = activeGalleryFilter) {
      activeGalleryFilter = filter;
      scrapbookGrid.innerHTML = "";
      const combined = [
        ...defaultMemories.map((m, idx) => ({ ...m, localIndex: -1, tilt: [-2, 1.5, -1, 2, -1.5, 1, -2, 1.3][idx % 8] })),
        ...localScrapbook.map((m, idx) => ({ ...m, localIndex: idx, tilt: [-1.4, 1.2, -0.8, 1.6][idx % 4] }))
      ];

      combined.forEach((memory) => {
        if (filter !== "All" && memory.category !== filter) return;
        const wrapper = document.createElement("div");
        wrapper.className = "polaroid";
        wrapper.style.setProperty("--tilt", `${memory.tilt}deg`);

        const viewBtn = document.createElement("button");
        viewBtn.type = "button";
        viewBtn.className = "block w-full text-left cursor-zoom-in";
        viewBtn.innerHTML = `
          <img loading="lazy" src="${memory.image}" alt="${memory.caption}">
          <span class="block px-1 pt-3 font-display text-lg text-[#65424a]">${memory.caption}</span>
          <span class="block px-1 pt-1 text-[9px] uppercase tracking-widest text-[#b39a8d]">${memory.category}</span>`;
        viewBtn.addEventListener("click", () => {
          document.getElementById("lightboxImage").src = memory.image;
          document.getElementById("lightboxImage").alt = memory.caption;
          document.getElementById("lightboxCaption").textContent = memory.caption;
          lightbox.classList.add("show");
          document.body.style.overflow = "hidden";
        });
        wrapper.appendChild(viewBtn);

        if (memory.localIndex >= 0) {
          const delBtn = document.createElement("button");
          delBtn.type = "button";
          delBtn.className = "owner-only mt-2 text-xs text-[#9b6269] underline";
          delBtn.textContent = "Remove photo";
          delBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            localScrapbook.splice(memory.localIndex, 1);
            localStorage.setItem("anniversaryScrapbook2027", JSON.stringify(localScrapbook));
            renderScrapbook();
            showToast("Memory removed");
          });
          wrapper.appendChild(delBtn);
        }

        scrapbookGrid.appendChild(wrapper);
      });
    }
    renderScrapbook();

    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderScrapbook(btn.dataset.filter);
      });
    });

    document.getElementById("scrapbookForm").addEventListener("submit", (e) => {
      e.preventDefault();
      if (!isOwnerUnlocked) { showToast("Unlock Owner Mode first"); return; }
      const file = document.getElementById("scrapbookPhoto").files[0];
      const caption = document.getElementById("scrapbookCaption").value.trim();
      const category = document.getElementById("scrapbookCategory").value;
      if (!file || !caption) return;
      if (file.size > 3 * 1024 * 1024) { showToast("Choose an image under 3 MB"); return; }
      const reader = new FileReader();
      reader.onload = () => {
        localScrapbook.push({ caption, category, image: reader.result });
        try {
          localStorage.setItem("anniversaryScrapbook2027", JSON.stringify(localScrapbook));
          renderScrapbook();
          e.target.reset();
          showToast("Added to our scrapbook ♥");
        } catch (err) {
          showToast("Browser storage is full; try a smaller photo");
        }
      };
      reader.readAsDataURL(file);
    });

    function closeLightbox() {
      lightbox.classList.remove("show");
      document.body.style.overflow = "";
    }
    document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });

    // Cotton-Rag Letter Modal (Stays open cleanly when opened, never toggles off unexpectedly)
    const envelope = document.getElementById("envelope");
    const envelopeHint = document.getElementById("envelopeHint");
    const letterModal = document.getElementById("letterModal");

    function openLetterModal(e) {
      if (e) e.stopPropagation();
      letterModal.classList.add("open");
      document.body.style.overflow = "hidden";
      envelopeHint.textContent = "Letter unfolded ♥";
    }
    function closeLetterModal() {
      letterModal.classList.remove("open");
      document.body.style.overflow = "";
      envelopeHint.textContent = "Touch the wax seal to open your letter";
    }
    envelope.addEventListener("click", openLetterModal);
    envelope.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLetterModal(e); }
    });
    document.getElementById("closeLetterModal").addEventListener("click", closeLetterModal);
    document.getElementById("closeLetterBtnFooter").addEventListener("click", closeLetterModal);
    letterModal.addEventListener("click", e => { if (e.target === letterModal) closeLetterModal(); });

    // Persistent Anniversary Keepsake Surprise Modal (Never auto-closes)
    const anniversarySurpriseModal = document.getElementById("anniversarySurpriseModal");
    function openAnniversarySurprise(e) {
      if (e) e.stopPropagation();
      anniversarySurpriseModal.classList.add("open");
      document.body.style.overflow = "hidden";
      confettiBurst();
      heartBurst(window.innerWidth / 2, window.innerHeight / 2);
    }
    function closeAnniversarySurprise() {
      anniversarySurpriseModal.classList.remove("open");
      document.body.style.overflow = "";
    }
    document.getElementById("anniversaryUnlock").addEventListener("click", openAnniversarySurprise);
    document.getElementById("closeAnniversarySurprise").addEventListener("click", closeAnniversarySurprise);
    document.getElementById("closeAnniversarySurpriseFooter").addEventListener("click", closeAnniversarySurprise);
    anniversarySurpriseModal.addEventListener("click", e => { if (e.target === anniversarySurpriseModal) closeAnniversarySurprise(); });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        closeLightbox();
        closeLetterModal();
        closeAnniversarySurprise();
      }
    });

    // Bucket list
    const bucketGrid = document.getElementById("bucketGrid");
    const bucketProgress = document.getElementById("bucketProgress");
    let completed = new Set(JSON.parse(localStorage.getItem("anniversaryDreams2027") || "[]"));
    function renderDreams() {
      bucketGrid.innerHTML = "";
      dreams.forEach((dream, index) => {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "bucket-item w-full text-left" + (completed.has(index) ? " done" : "");
        item.innerHTML = `<span class="bucket-check">${completed.has(index) ? "✓" : ""}</span><span class="bucket-text text-sm leading-6 text-[#705b5b]">${dream}</span>`;
        item.addEventListener("click", e => {
          if (completed.has(index)) completed.delete(index);
          else { completed.add(index); heartBurst(e.clientX, e.clientY); }
          localStorage.setItem("anniversaryDreams2027", JSON.stringify([...completed]));
          renderDreams();
        });
        bucketGrid.appendChild(item);
      });
      bucketProgress.textContent = `${completed.size} of ${dreams.length} dreams checked off`;
    }
    renderDreams();

    // 8-Question Quiz
    let quizIndex = 0, score = 0, answered = false;
    const quizQuestion = document.getElementById("quizQuestion");
    const quizOptions = document.getElementById("quizOptions");
    const quizFeedback = document.getElementById("quizFeedback");
    const quizNext = document.getElementById("quizNext");

    function showQuestion() {
      answered = false;
      const q = quiz[quizIndex];
      document.getElementById("quizProgress").textContent = `QUESTION ${quizIndex + 1} OF ${quiz.length}`;
      document.getElementById("quizScore").textContent = `${score} correct`;
      document.getElementById("quizBar").style.width = ((quizIndex + 1) / quiz.length * 100) + "%";
      quizQuestion.textContent = q.q;
      quizOptions.innerHTML = "";
      quizFeedback.textContent = "";
      quizNext.classList.add("hidden");
      q.a.forEach((answer, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option text-sm text-[#705b5b]";
        btn.textContent = answer;
        btn.addEventListener("click", () => chooseAnswer(i, btn));
        quizOptions.appendChild(btn);
      });
    }

    function chooseAnswer(index, button) {
      if (answered) return;
      answered = true;
      const q = quiz[quizIndex];
      const buttons = [...quizOptions.children];
      buttons.forEach((b, i) => { b.disabled = true; if (i === q.correct) b.classList.add("correct"); });
      if (index === q.correct) {
        score++;
        button.classList.add("correct");
        quizFeedback.textContent = "That's right! " + q.why;
        quizFeedback.style.color = "#4d875c";
        confettiBurst();
      } else {
        button.classList.add("wrong");
        quizFeedback.textContent = "Not quite—here's the story: " + q.why;
        quizFeedback.style.color = "#9b5961";
      }
      document.getElementById("quizScore").textContent = `${score} correct`;
      quizNext.textContent = quizIndex === quiz.length - 1 ? "See our result ♥" : "Next question →";
      quizNext.classList.remove("hidden");
    }

    quizNext.addEventListener("click", () => {
      if (quizIndex < quiz.length - 1) {
        quizIndex++;
        showQuestion();
      } else {
        quizQuestion.textContent = `You got ${score} out of ${quiz.length}!`;
        quizOptions.innerHTML = "";
        quizFeedback.textContent = score === quiz.length
          ? "Perfect 8/8 score! You know our story from Nepal to Malaysia & Pokhara by heart. 🌹"
          : "Five years down and stepping into Year 6—every memory with you is a win. ♥";
        quizNext.textContent = "Play again";
        quizNext.classList.remove("hidden");
        quizNext.onclick = () => { quizIndex = 0; score = 0; quizNext.onclick = null; showQuestion(); };
        confettiBurst();
      }
    });
    showQuestion();

    // Surprise Studio: Long-distance surprises & date roulette
    const surprises = [
      "Send a voice note right now telling me one thing you love about us as we step into Year 6. 🌹",
      "Order a surprise coffee, snack, or treat for each other this week.",
      "Send a photo from before June 23, 2025 with: 'I still love us just as much.'",
      "Tonight's mission: set up a movie watch party with matching snacks on call.",
      "Share three things you look forward to in Year 6—one sweet, one fun, one big.",
      "Take a selfie today and send it across the miles between Malaysia and Pokhara.",
      "Have a slow video call before sleep with zero rush.",
      "Build a shared Year 6 playlist with six songs—one for each year of us.",
      "Enjoy a sweet treat together on call and share your favourite memory of Year 5.",
      "Write a little note about a favourite moment and send a photo of it."
    ];
    const dates = [
      "Movie watch party on call",
      "Cook the exact same recipe together on video call",
      "Surprise snack or coffee delivery",
      "Sunset or evening walk together on video call",
      "Two-player online game night",
      "Record long voice notes for each other",
      "Swap Year 6 playlists & listen together",
      "Plan our next reunion trip together",
      "Red rose letter & night-sky check-in on call",
      "Stargaze & share Year 6 wishes on call",
      "Build our Year 6 dream list together",
      "2-hour tea or coffee talk on call"
    ];
    function chooseRandom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

    document.getElementById("surpriseBtn").addEventListener("click", () => {
      const el = document.getElementById("surpriseResult");
      el.textContent = chooseRandom(surprises);
      el.animate([{ opacity: .2, transform: "scale(.97)" }, { opacity: 1, transform: "scale(1)" }], { duration: 420 });
      heartBurst(window.innerWidth / 2, window.innerHeight * .45);
    });

    document.getElementById("dateBtn").addEventListener("click", () => {
      const el = document.getElementById("dateResult");
      el.textContent = chooseRandom(dates);
      el.animate([{ transform: "rotate(-2deg) scale(.96)" }, { transform: "rotate(0) scale(1)" }], { duration: 350 });
      confettiBurst();
    });

    document.querySelectorAll(".open-when-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".open-when-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const noteBox = document.getElementById("openWhenNote");
        noteBox.textContent = btn.dataset.note;
        const nepali = document.createElement("span");
        nepali.className = "note-nepali";
        nepali.lang = "ne";
        nepali.textContent = ({"…you need a hug":"टाढा भए पनि मेरो माया सधैं तिम्रो वरिपरि छ।","…you need a laugh":"हाम्रो हाँसो कहिल्यै नसकियोस्।","…you need courage":"हामी सँगै छौँ, हरेक चुनौती पार गर्नेछौँ।","…you miss me":"दूरीले शरीर टाढा राख्ला, मन त सधैं तिमीसँगै छ।"})[btn.textContent.trim()] || "तिमी मेरो मनको सबैभन्दा प्यारो मान्छे हौ।";
        noteBox.appendChild(nepali);
      });
    });

    // 6-Pair Heart Matching Game
    const matchSymbols = ["🌹", "💗", "✨", "✈️", "🧸", "💌"], matchBoard = document.getElementById("matchBoard");
    let matchDeck = [], matchOpen = [], matchFound = new Set(), matchMoveCount = 0, matchLocked = false;
    function shuffleDeck() {
      matchDeck = [...matchSymbols, ...matchSymbols].sort(() => Math.random() - .5);
      matchOpen = [];
      matchFound = new Set();
      matchMoveCount = 0;
      matchLocked = false;
      renderMatch();
    }
    function renderMatch() {
      matchBoard.innerHTML = "";
      matchDeck.forEach((symbol, index) => {
        const tile = document.createElement("button");
        tile.type = "button";
        tile.className = "match-tile" + (matchOpen.includes(index) ? " revealed" : "") + (matchFound.has(index) ? " matched" : "");
        tile.textContent = (matchOpen.includes(index) || matchFound.has(index)) ? symbol : "♥";
        tile.disabled = matchFound.has(index) || matchLocked || matchOpen.includes(index);
        tile.addEventListener("click", () => flipMatch(index));
        matchBoard.appendChild(tile);
      });
      document.getElementById("matchMoves").textContent = `Moves: ${matchMoveCount}`;
      document.getElementById("matchPairs").textContent = `Pairs: ${matchFound.size / 2} / 6`;
    }
    function flipMatch(index) {
      if (matchLocked || matchOpen.includes(index) || matchFound.has(index)) return;
      matchOpen.push(index);
      renderMatch();
      if (matchOpen.length === 2) {
        matchMoveCount++;
        const [a, b] = matchOpen;
        if (matchDeck[a] === matchDeck[b]) {
          matchFound.add(a); matchFound.add(b); matchOpen = []; renderMatch();
          if (matchFound.size === 12) {
            document.getElementById("matchPairs").textContent = "All pairs found! Love wins 🌹";
            confettiBurst();
          }
        } else {
          matchLocked = true;
          setTimeout(() => { matchOpen = []; matchLocked = false; renderMatch(); }, 850);
        }
      }
    }
    document.getElementById("matchRestart").addEventListener("click", shuffleDeck);
    shuffleDeck();

    // Year 6 Promises (Editable in Owner Mode)
    const promiseInput = document.getElementById("promiseInput");
    const promiseList = document.getElementById("promiseList");
    let promises = [];
    try {
      const saved = JSON.parse(localStorage.getItem("anniversaryPromises2027") || "null");
      promises = Array.isArray(saved) ? saved : [...defaultPromises];
    } catch (e) { promises = [...defaultPromises]; }

    function renderPromises() {
      promiseList.innerHTML = "";
      promises.forEach((promise, index) => {
        const row = document.createElement("div");
        row.className = "promise-row";
        const text = document.createElement("span");
        text.textContent = "🌹  " + promise;
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "owner-only";
        remove.setAttribute("aria-label", "Remove promise");
        remove.textContent = "×";
        remove.addEventListener("click", () => {
          if (!isOwnerUnlocked) { showToast("Unlock Owner Mode first"); return; }
          promises.splice(index, 1);
          localStorage.setItem("anniversaryPromises2027", JSON.stringify(promises));
          renderPromises();
          showToast("Promise removed");
        });
        row.append(text, remove);
        promiseList.appendChild(row);
      });
      if (!promises.length) {
        const empty = document.createElement("p");
        empty.className = "text-xs text-[#a18b84]";
        empty.textContent = "No promises added yet.";
        promiseList.appendChild(empty);
      }
    }
    document.getElementById("promiseForm").addEventListener("submit", e => {
      e.preventDefault();
      if (!isOwnerUnlocked) { showToast("Unlock Owner Mode first"); return; }
      const value = promiseInput.value.trim();
      if (!value) return;
      promises.push(value);
      localStorage.setItem("anniversaryPromises2027", JSON.stringify(promises));
      promiseInput.value = "";
      renderPromises();
      heartBurst(window.innerWidth / 2, window.innerHeight * .55);
      showToast("Added to Year 6 promises ♥");
    });
    renderPromises();

    // Scratch-to-Reveal Cards
    const scratchCanvas = document.getElementById("scratchCanvas");
    const scratchCtx = scratchCanvas.getContext("2d");
    const scratchNotes = [
      "You make my world feel like home. 🌹",
      "Across Malaysia and Pokhara, you are always my favourite thought.",
      "If I could choose again, I would still choose you.",
      "From Nepal before June 23, 2025 to Year 6—every step is worth it.",
      "Five years later, my heart still does a little happy dance.",
      "Stepping into Year 6 with you is my favourite adventure."
    ];
    let scratchDrawing = false;
    function setupScratch() {
      const rect = scratchCanvas.getBoundingClientRect();
      const dpr = Math.max(1, window.devicePixelRatio || 1);
      scratchCanvas.width = Math.max(1, Math.round(rect.width * dpr));
      scratchCanvas.height = Math.max(1, Math.round(rect.height * dpr));
      scratchCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scratchCtx.globalCompositeOperation = "source-over";
      const g = scratchCtx.createLinearGradient(0, 0, rect.width, rect.height);
      g.addColorStop(0, "#c6a05c");
      g.addColorStop(.5, "#f4dfaa");
      g.addColorStop(1, "#b98d4e");
      scratchCtx.fillStyle = g;
      scratchCtx.fillRect(0, 0, rect.width, rect.height);
      scratchCtx.fillStyle = "#581825";
      scratchCtx.font = "600 15px DM Sans, sans-serif";
      scratchCtx.textAlign = "center";
      scratchCtx.fillText("🌹  SCRATCH HERE  🌹", rect.width / 2, rect.height / 2 + 5);
      scratchCtx.globalCompositeOperation = "destination-out";
    }
    function scratchAt(e) {
      const r = scratchCanvas.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      scratchCtx.beginPath();
      scratchCtx.arc(x, y, 20, 0, Math.PI * 2);
      scratchCtx.fill();
    }
    scratchCanvas.addEventListener("pointerdown", e => {
      scratchDrawing = true;
      scratchCanvas.setPointerCapture(e.pointerId);
      scratchAt(e);
    });
    scratchCanvas.addEventListener("pointermove", e => { if (scratchDrawing) scratchAt(e); });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(ev => {
      scratchCanvas.addEventListener(ev, () => { scratchDrawing = false; });
    });
    document.getElementById("scratchReset").addEventListener("click", () => {
      document.getElementById("scratchMessage").textContent = chooseRandom(scratchNotes);
      setupScratch();
    });
    if ("ResizeObserver" in window) {
      new ResizeObserver(() => setupScratch()).observe(document.getElementById("scratchWrap"));
    } else {
      window.addEventListener("resize", setupScratch);
    }
    setupScratch();

    // 5-Clue Treasure Hunt
    const huntSteps = [
      { q: "Where did our story begin? Enter the month in which we became “us”.", a: ["january", "jan"], ok: "January—the first page of our favourite story." },
      { q: "Which day of January marks our anniversary?", a: ["4", "04", "four", "fourth"], ok: "The 4th. A date that will always be special." },
      { q: "Which city in Nepal is close to your heart in our long distance?", a: ["pokhara"], ok: "Pokhara—a special part of our long-distance story." },
      { q: "Which year are we stepping into after 5 years?", a: ["6", "six", "year 6", "sixth"], ok: "Year 6—another exciting chapter ahead for us." },
      { q: "Complete this: “Forever and …”", a: ["always"], ok: "You found every clue. Your treasure is a red rose reminder: you are loved beyond words. 🌹" }
    ];
    let huntIndex = 0;
    document.getElementById("huntSubmit").addEventListener("click", () => {
      const v = document.getElementById("huntAnswer").value.trim().toLowerCase();
      const fb = document.getElementById("huntFeedback");
      if (!v) return;
      if (huntSteps[huntIndex].a.includes(v)) {
        fb.textContent = huntSteps[huntIndex].ok;
        fb.style.color = "#467a54";
        huntIndex++;
        document.getElementById("huntAnswer").value = "";
        if (huntIndex === huntSteps.length) {
          document.getElementById("huntProgress").textContent = "TREASURE FOUND";
          document.getElementById("huntClue").textContent = "You unlocked the whole trail. Stepping into Year 6 with you is my favourite plan. 🌹";
          document.getElementById("huntSubmit").disabled = true;
          confettiBurst();
        } else {
          document.getElementById("huntProgress").textContent = `Clue ${huntIndex + 1} of ${huntSteps.length}`;
          document.getElementById("huntClue").textContent = huntSteps[huntIndex].q;
        }
      } else {
        fb.textContent = "Not quite—try another answer. Think of our story. ♡";
        fb.style.color = "#9b4b54";
      }
    });
    document.getElementById("huntAnswer").addEventListener("keydown", e => {
      if (e.key === "Enter") document.getElementById("huntSubmit").click();
    });

    // Five Envelopes
    const letters = [
      ["Our Beginning", "I still smile when I think about the beginning of us. Thank you for turning one date into five years of meaning."],
      ["June 23, 2025", "Flying to Malaysia and carrying our love across the miles into long distance with Pokhara showed how strong we really are."],
      ["What I Adore", "I love your smile, your heart, your little habits, your strength, and all the ways you make every call feel like home."],
      ["My Promise", "I promise to keep listening, keep learning, keep laughing with you, and keep choosing us across the distance."],
      ["Stepping Into Year 6", "Five years down and stepping into Year 6, I cannot wait for all our virtual dates, reunions, and dreams still ahead."]
    ];
    const envRoot = document.getElementById("fiveEnvelopes");
    letters.forEach((letter, i) => {
      const b = document.createElement("button");
      b.className = "envelope-card";
      b.type = "button";
      b.innerHTML = `<span class="text-4xl">🌹</span><strong class="font-display text-xl text-burgundy">${letter[0]}</strong><span class="text-[10px] uppercase tracking-widest text-[#a27c45]">Open letter ${i + 1}</span>`;
      b.addEventListener("click", () => {
        const envelopeNepali = ["हाम्रो कथाको सुरुवात नै मेरो सबैभन्दा प्यारो सम्झना हो।", "दूरीले टाढा, मायाले नजिक — तिमी सधैं मेरो मनसँगै छौ।", "हरेक धड्कनमा तिम्रै नाम छ।", "हरेक दिन, हरेक दूरीमा, म तिमीलाई नै रोजिरहनेछु।", "हाम्रो यात्राका नयाँ रङहरू अझै बाँकी छन्।"];
        document.getElementById("envelopeReveal").innerHTML = `<p class="experience-kicker">Letter ${i + 1} · ${letter[0]}</p><p class="mt-2 font-display text-xl leading-relaxed">${letter[1]}</p><p class="note-nepali" lang="ne">${envelopeNepali[i]}</p>`;
        b.classList.add("border-[#c8a35a]");
        heartBurst(window.innerWidth / 2, window.innerHeight * .55);
      });
      envRoot.appendChild(b);
    });

    // 12-Slice Long-Distance & Year 6 Love Wheel (30deg per slice)
    const wheelIdeas = [
      "Watch party",
      "Cook on call",
      "Food surprise",
      "Virtual walk",
      "Co-op games",
      "Voice letter",
      "Playlist swap",
      "Plan reunion",
      "Red rose note",
      "Stargaze call",
      "Year 6 dream",
      "Tea & talk"
    ];
    const wheelDescriptions = {
      "Watch party": "Movie or show watch party together on call with snacks",
      "Cook on call": "Cook the same dish or treat together on video call",
      "Food surprise": "Send a surprise snack, coffee, or dessert treat",
      "Virtual walk": "Take an evening or sunset walk together on call",
      "Co-op games": "Play two-player online games & laugh together",
      "Voice letter": "Record heartfelt voice notes for each other",
      "Playlist swap": "Swap custom Year 6 songs & listen side-by-side",
      "Plan reunion": "Map out our next reunion trip & Year 6 milestones",
      "Red rose note": "Write a deep red-rose love letter & share it tonight",
      "Stargaze call": "Look up at the night sky across Malaysia & Pokhara on call",
      "Year 6 dream": "Pick one exciting dream to start in Year 6",
      "Tea & talk": "Pour tea or coffee and have an unhurried talk on call"
    };
    let wheelRotation = 0, wheelBusy = false;
    const spinWheelButton = document.getElementById("spinWheel");
    const loveWheelElement = document.getElementById("loveWheel");
    const wheelResultElement = document.getElementById("wheelResult");
    spinWheelButton.addEventListener("click", () => {
      if (wheelBusy) return;
      wheelBusy = true;
      spinWheelButton.disabled = true;
      spinWheelButton.textContent = "Spinning our little universe…";
      wheelResultElement.textContent = "A little surprise is on its way… ✨";
      const index = Math.floor(Math.random() * wheelIdeas.length);
      const sliceAngle = 360 / wheelIdeas.length;
      // The pointer is fixed at 12 o'clock. CSS conic-gradient starts at 12,
      // so centre the chosen 30° slice exactly beneath that pointer.
      const targetAngle = (360 - (index * sliceAngle + sliceAngle / 2)) % 360;
      const currentAngle = ((wheelRotation % 360) + 360) % 360;
      const delta = (targetAngle - currentAngle + 360) % 360;
      wheelRotation += 6 * 360 + delta;
      loveWheelElement.style.transform = `rotate(${wheelRotation}deg)`;
      loveWheelElement.setAttribute("aria-valuetext", "Spinning to a surprise");
      const finishSpin = () => {
        const picked = wheelIdeas[index];
        wheelResultElement.textContent = `♥ ${picked} ♥\n${wheelDescriptions[picked]}`;
        loveWheelElement.setAttribute("aria-valuetext", `Selected: ${picked}`);
        spinWheelButton.disabled = false;
        spinWheelButton.textContent = "Spin again for another surprise ✨";
        wheelBusy = false;
        confettiBurst();
      };
      loveWheelElement.addEventListener("transitionend", function onWheelStop(event) {
        if (event.propertyName !== "transform") return;
        loveWheelElement.removeEventListener("transitionend", onWheelStop);
        finishSpin();
      });
      // Fallback for browsers that do not emit transitionend after tab suspension.
      setTimeout(() => { if (wheelBusy) finishSpin(); }, 4700);
    });

    // Our Universe with Constellation Path
    const starNotes = [
      "The day our story began is one of my favourite dates.",
      "You are my favourite person to tell good news to.",
      "Even between Malaysia and Pokhara, distance feels closer when we share our days.",
      "Your laugh on call is one of my favourite sounds.",
      "From Nepal before June 23, 2025 to now, I am grateful for every step.",
      "Stepping into Year 6 with you feels so special.",
      "The next chapter has so many pages waiting.",
      "You will always be my favourite hello."
    ];
    const starPositions = [
      [12, 18], [30, 35], [76, 18], [87, 53],
      [19, 72], [48, 15], [65, 75], [43, 84]
    ];
    const starField = document.getElementById("universeField");
    const constellationPath = document.getElementById("constellationPath");
    const litStarPoints = [];

    starNotes.forEach((note, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "universe-star";
      b.textContent = i % 3 === 0 ? "✦" : "★";
      b.style.left = starPositions[i][0] + "%";
      b.style.top = starPositions[i][1] + "%";
      b.style.animationDelay = (i * .23) + "s";
      b.setAttribute("aria-label", "Reveal universe memory " + (i + 1));
      b.addEventListener("click", (e) => {
        b.classList.add("lit");
        const pt = `${starPositions[i][0]},${starPositions[i][1]}`;
        if (!litStarPoints.includes(pt)) litStarPoints.push(pt);
        constellationPath.setAttribute("points", litStarPoints.join(" "));
        document.getElementById("universeMessage").textContent = note;
        heartBurst(e.clientX, e.clientY);
      });
      starField.append(b);
    });

    // Anniversary Countdown & Locked Preview Override
    let forceUnlockedPreview = false;
    function updateAnniversaryCountdown() {
      const now = new Date();
      const target = new Date(2027, 0, 4, 0, 0, 0);
      const diff = target - now;
      const unlockBtn = document.getElementById("anniversaryUnlock");
      const lockBox = document.getElementById("countdownLock");

      if (diff <= 0 || forceUnlockedPreview) {
        if (diff <= 0) {
          ["annDays", "annHours", "annMinutes", "annSeconds"].forEach(id => {
            document.getElementById(id).textContent = "00";
          });
        }
        lockBox.textContent = "🌹 Our 5th Anniversary & Year 6 keepsake is ready to open!";
        unlockBtn.hidden = false;
        return;
      }

      unlockBtn.hidden = true;
      const d = Math.floor(diff / 86400000);
      const h = Math.floor(diff % 86400000 / 3600000);
      const m = Math.floor(diff % 3600000 / 60000);
      const s = Math.floor(diff % 60000 / 1000);
      document.getElementById("annDays").textContent = d;
      document.getElementById("annHours").textContent = pad(h);
      document.getElementById("annMinutes").textContent = pad(m);
      document.getElementById("annSeconds").textContent = pad(s);
    }
    updateAnniversaryCountdown();
    setInterval(updateAnniversaryCountdown, 1000);

    // Secret Door
    const SECRET_PHRASE = "forever";
    let secretDoorUnlocked = false;
    const secretFeedback = document.getElementById("secretFeedback");
    document.getElementById("secretForm").addEventListener("submit", e => {
      e.preventDefault();
      const value = document.getElementById("secretPassword").value.trim().toLowerCase();
      if (value === SECRET_PHRASE || secretDoorUnlocked) {
        secretDoorUnlocked = true;
        secretFeedback.textContent = "Unlocked: My favourite secret is that stepping into Year 6 with you across miles feels like we're gonna be together soon for forever. I love you. 🌹";
        secretFeedback.style.color = "#467a54";
        confettiBurst();
      } else {
        secretFeedback.textContent = "Not quite. Try the word that means us, always.";
        secretFeedback.style.color = "#9b4b54";
      }
    });

    // Private Owner Mode ('prabhu' or 'forever')
    const OWNER_KEYS = ["prabhu", "forever"];
    let isOwnerUnlocked = false;
    const ownerDock = document.getElementById("ownerDock");
    const ownerLoginBox = document.getElementById("ownerLoginBox");
    const ownerToolsBox = document.getElementById("ownerToolsBox");

    document.getElementById("ownerTriggerBtn").addEventListener("click", () => {
      ownerDock.classList.remove("hidden");
      if (!isOwnerUnlocked) document.getElementById("ownerKeyInput").focus();
    });

    document.getElementById("ownerLockBtn").addEventListener("click", () => {
      isOwnerUnlocked = false;
      document.body.classList.remove("owner-mode");
      ownerLoginBox.classList.remove("hidden");
      ownerToolsBox.classList.add("hidden");
      ownerDock.classList.add("hidden");
      renderScrapbook();
      renderPromises();
      showToast("Owner Mode locked");
    });

    document.getElementById("ownerLoginForm").addEventListener("submit", e => {
      e.preventDefault();
      const key = document.getElementById("ownerKeyInput").value.trim().toLowerCase();
      if (OWNER_KEYS.includes(key)) {
        isOwnerUnlocked = true;
        document.body.classList.add("owner-mode");
        ownerLoginBox.classList.add("hidden");
        ownerToolsBox.classList.remove("hidden");
        document.getElementById("ownerKeyInput").value = "";
        renderScrapbook();
        renderPromises();
        showToast("Owner Mode unlocked 🔑");
      } else {
        showToast("Incorrect owner key");
      }
    });

    document.getElementById("unlockAllFeaturesBtn").addEventListener("click", () => {
      forceUnlockedPreview = true;
      secretDoorUnlocked = true;
      updateAnniversaryCountdown();
      document.getElementById("secretPassword").value = SECRET_PHRASE;
      secretFeedback.textContent = "Unlocked: My favourite secret is that stepping into Year 6 with you—across Malaysia and Pokhara—feels like coming home. I love you. 🌹";
      secretFeedback.style.color = "#467a54";
      openAnniversarySurprise();
      showToast("All locked features unlocked for preview ✨");
    });

    document.getElementById("resetLocalDataBtn").addEventListener("click", () => {
      localStorage.removeItem("anniversaryDreams2027");
      localStorage.removeItem("anniversaryPromises2027");
      localStorage.removeItem("anniversaryScrapbook2027");
      completed = new Set();
      promises = [...defaultPromises];
      localScrapbook = [];
      forceUnlockedPreview = false;
      renderDreams();
      renderPromises();
      renderScrapbook();
      updateAnniversaryCountdown();
      showToast("Local browser data reset");
    });

    // Grand Finale
    document.getElementById("grandFinaleBtn").addEventListener("click", () => {
      document.getElementById("grandFinaleMessage").classList.remove("hidden");
      const symbols = ["🌹", "♥", "✦", "✧", "✨"];
      for (let i = 0; i < 48; i++) {
        const p = document.createElement("span");
        p.className = "ending-spark";
        p.textContent = symbols[i % symbols.length];
        p.style.left = Math.random() * 100 + "vw";
        p.style.top = (65 + Math.random() * 30) + "vh";
        p.style.color = ["#f4dba0", "#f5c8d0", "#ffffff"][i % 3];
        p.style.animationDelay = (Math.random() * .7) + "s";
        document.body.append(p);
        setTimeout(() => p.remove(), 3200);
      }
      confettiBurst();
      document.getElementById("grandFinaleMessage").scrollIntoView({ behavior: "smooth", block: "center" });
    });

    // Anniversary soundtrack: request audible autoplay immediately.
    // Browsers may block audible autoplay; retry on the first natural page interaction.
    const bgMusic = document.getElementById("bgMusic");
    const musicStatus = document.getElementById("musicStatus");
    let songPlaying = false;

    function syncMusicStatus(playing) {
      songPlaying = playing;
      if (musicStatus) {
        musicStatus.classList.toggle("playing", playing);
        musicStatus.title = playing ? "हाम्रो गीत बजिरहेको छ · Our song is playing" : "हाम्रो गीत · Our song";
      }
    }

    async function startAnniversarySong() {
      if (!bgMusic || !bgMusic.paused) return;
      try {
        bgMusic.muted = false;
        await bgMusic.play();
        syncMusicStatus(true);
      } catch (err) {
        // The browser has declined audible autoplay. Do not pretend it can be bypassed.
        syncMusicStatus(false);
      }
    }

    if (bgMusic) {
      bgMusic.addEventListener("play", () => syncMusicStatus(true));
      bgMusic.addEventListener("pause", () => syncMusicStatus(false));
      bgMusic.addEventListener("ended", () => syncMusicStatus(false));
      startAnniversarySong();
      window.addEventListener("pageshow", startAnniversarySong);
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible" && bgMusic.paused) startAnniversarySong();
      });
      // Any ordinary first interaction unlocks sound; no music-button tap is needed.
      ["pointerdown", "keydown", "touchstart", "scroll"].forEach((eventName) => {
        document.addEventListener(eventName, () => {
          if (bgMusic.paused) startAnniversarySong();
        }, { once: true, passive: true });
      });
    }

    // Add a Nepali poetic line beneath headings throughout the page.
    const nepaliLines = [
      ["Happy 5th Anniversary", "पाँच वर्षको माया, अनन्त यात्राको सुरुवात"],
      ["Our 5-Year Chapter", "हाम्रो पाँच वर्षको सुन्दर कथा"],
      ["The beginning of us", "जहाँबाट हाम्रो कथा सुरु भयो"],
      ["Growing side by side", "सँगै हुर्किँदै, सँगै मुस्कुराउँदै"],
      ["A thousand little adventures", "हजारौँ साना याद, अनगिन्ती खुसी"],
      ["Flew away", "दूरीले टाढा, मायाले सधैं नजिक"],
      ["Five years, stepping into Year 6", "पाँच वर्ष बिते, छैटौँ वर्षमा सँगै"],
      ["50 Reasons", "तिमीलाई माया गर्ने पचास कारण"],
      ["Memory", "हाम्रा सम्झनाका फूलहरू"],
      ["Surprise Studio", "मायाले सजिएका साना सरप्राइजहरू"],
      ["A Letter", "मनदेखि लेखिएको प्रेमपत्र"],
      ["Future", "हामीले सँगै बुनेका भोलिका सपना"],
      ["Know Us", "हाम्रो मायाको कथा कति चिन्छौ?"],
      ["Secret Love", "हाम्रो गोप्य मायाको संसार"],
      ["Universe", "तिमी नै मेरो सानो ब्रह्माण्ड"],
      ["Countdown", "हरेक पल तिमीतिर"],
      ["message", "मनको कुरा, तिम्रै लागि"],
      ["Finale", "माया सधैंभरि, कथा कहिल्यै नसकिने"],
      ["My Dearest Love", "मेरो सबैभन्दा प्यारो मान्छे"]
    ];
    document.querySelectorAll("h1, h2.section-title, h3").forEach((heading) => {
      if (heading.querySelector(".nepali-whisper")) return;
      const headingText = (heading.textContent || "").replace(/\s+/g, " ").trim();
      const match = nepaliLines.find(([key]) => headingText.toLowerCase().includes(key.toLowerCase()));
      const line = match ? match[1] : "हाम्रो माया, सधैंभरि";
      const whisper = document.createElement("span");
      whisper.className = "nepali-whisper";
      whisper.lang = "ne";
      whisper.textContent = line;
      heading.appendChild(whisper);
    });


// Gentle fairytale glints: extra motion for the Nepali romantic blend.
(() => {
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;
  const symbols = ['✦', '✧', '♡', '❀'];
  let count = 0;
  const addGlint = () => {
    if (document.hidden || count > 5) return;
    const glint = document.createElement('span');
    glint.className = 'fairytale-glint';
    glint.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    glint.style.left = (5 + Math.random() * 90) + 'vw';
    glint.style.top = (62 + Math.random() * 32) + 'vh';
    glint.style.fontSize = (10 + Math.random() * 12) + 'px';
    glint.style.setProperty('--drift', ((Math.random() - .5) * 90) + 'px');
    document.body.appendChild(glint);
    count++;
    glint.addEventListener('animationend', () => { glint.remove(); count = Math.max(0, count - 1); }, { once:true });
  };
  for (let i = 0; i < 4; i++) setTimeout(addGlint, i * 900);
  setInterval(addGlint, 2600);
})();
