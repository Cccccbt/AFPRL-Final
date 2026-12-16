// Content for the magazine. Each section has an opener and an article.
const sections = [
    {
        title: "What Is the African Diaspora?",
        color: "#0b4a2c",
        image: "brookes.jpg",
        alt: "Historical diagram of the British slave ship Brookes",
        caption: "Diagram of the slave ship Brookes, late eighteenth century. British Library, public domain.",
        heading: "A history of displacement and connection",
        paragraphs: [
            "The African diaspora describes the movement of African peoples and their descendants across the world. The Atlantic slave trade forcibly displaced millions of Africans, separating people from their homes and creating new Black communities throughout the Americas. But the diaspora is also a history of survival, cultural exchange and resistance. [2]",
            "Audley Moore's own family reflected this history. Her father was born enslaved in Louisiana, while her mother's family came from a free Black community. After emancipation, her relatives pursued property ownership, education and political participation despite white supremacist violence. [1, ch. 1]",
            "These experiences help explain why the diaspora became a political idea as well as a geographical one: people separated by borders could recognize shared histories and organize around common goals."
        ],
        takeaway: "Displacement did not erase African identity. It helped create new forms of solidarity.",
        sources: "[1] Farmer, ch. 1; [2] Gomez."
    }, 
    {
        title: "Who Was Queen Mother Audley Moore?",
        color: "#c8102e",
        image: "audley-moore.jpg",
        alt: "Archival portrait of Audley Moore",
        caption: "Audley Moore. Photograph by Judith Sedwick, Schlesinger Library, Black Women Oral History Project.",
        heading: "From Louisiana to a life of activism",
        paragraphs: [
            "Born in New Iberia, Louisiana, on July 27, 1898, Moore grew up in a family that valued dignity and independence. As a child, she witnessed racial terror. Her family's resistance to racism helped shape her lifelong commitment to Black freedom. [1, ch. 1]",
            "In 1922, hearing Marcus Garvey in New Orleans transformed her understanding of Black identity. She joined his Universal Negro Improvement Association (UNIA), which promoted racial pride and economic and political independence. [1, ch. 4]",
            "Moore later migrated through Los Angeles and Chicago to Harlem. There she organized for tenants' rights, defended the Scottsboro Boys and joined the Communist Party in 1936. Her activism expanded across movements without abandoning Black self-determination. [1, ch. 5; 3]"
        ],
        takeaway: "Moore's political journey was shaped by both personal experience and collective struggle.",
        sources: "[1] Farmer, ch. 1, 4–5; [3] McDuffie."
    },
    {
        title: "Pan-Africanism and Black Nationalism",
        color: "#121212",
        image: "unia-parade.jpg",
        alt: "UNIA members parading in Harlem in 1920",
        caption: "UNIA parade, Harlem, 1920. James Van Der Zee / New York Public Library, public domain in the United States.",
        heading: "Two related visions of freedom",
        paragraphs: [
            "Pan-Africanism emphasizes unity and solidarity among African peoples and people of African descent around the world. Black nationalism emphasizes Black people's ability to determine their own political, economic and cultural futures. These ideas overlap, but they are not identical. [6]",
            "Garvey's UNIA connected both ideas through African history, racial pride and independent Black institutions. Moore learned to see herself as part of a global community rather than only as an American confronting local discrimination. [1, ch. 4]",
            "Her later support for Ethiopia against Italian imperialism in 1935 and her participation in the Sixth Pan-African Congress in Tanzania in 1974 demonstrate how international solidarity remained central to her politics. [1, ch. 5, 22; 9]"
        ],
        takeaway: "For Moore, African liberation and Black freedom in the United States were interconnected.",
        sources: "[1] Farmer, ch. 4–5, 22; [6] Gavins; [9] Farmer."
    },
    {
        title: "Black Women and Radical Activism",
        color: "#0b4a2c",
        graphic: '<div class="graphic"><span class="graphic-label">Women building movements</span><strong>Leadership<br>Education<br>Community</strong><div class="graphic-rule"></div><span>1957 · Universal Association of Ethiopian Women</span></div>',
        heading: "More than supporters of the movement",
        paragraphs: [
            "Black women helped build nationalist movements, even when male leaders restricted their authority. At the 1922 UNIA convention, women demanded a stronger role in the organization's national leadership. Moore initially accepted Garvey's traditional gender roles, but her own activism would demonstrate women's political power. [1, ch. 4]",
            "In 1957, she founded the Universal Association of Ethiopian Women (UAEW). The organization linked Black women's community work with campaigns against racial injustice, including efforts to defend Willie Labat and Nathaniel Poret, two Black men facing execution in Louisiana. [4]",
            "Moore also organized around housing, political education and prisoners' rights. Her work shows that Black women's experiences were essential to shaping radical politics, not merely supporting it."
        ],
        takeaway: "Black liberation movements depended on the organizing and leadership of Black women.",
        sources: "[1] Farmer, ch. 4–5, 12; [4] Farmer (2016)."
    },
    {
        title: "Reparations and Black Liberation",
        color: "#c8102e",
        graphic: '<div class="graphic document"><span class="graphic-label">A demand for justice</span><strong>Why<br>Reparations?</strong><div class="graphic-rule"></div><span>Audley Moore · 1963</span><span class="graphic-note">Editorial design referencing Moore’s pamphlet, not an archival facsimile.</span></div>',
        heading: "Repairing historical injustice",
        paragraphs: [
            "Moore argued that the legacy of slavery could not be addressed by legal equality alone. Enslaved people had produced wealth without compensation, while their descendants continued to face exclusion, economic inequality and discrimination. Reparations were a demand for material repair. [5]",
            "Her campaigns in the early 1960s brought this demand into public debate. In 1963, her pamphlet <em>Why reparations?</em> articulated the case for compensation. She also organized through the Reparations Committee. [1, ch. 14–15; 8]",
            "Reparations connected Moore's understanding of the African diaspora to political action: the descendants of enslaved Africans shared a history of exploitation that demanded recognition and redress. For her, reparations and Black self-determination were closely related goals."
        ],
        takeaway: "Freedom requires confronting the economic consequences of slavery as well as its legal legacy.",
        sources: "[1] Farmer, ch. 14–15; [5] Farmer (2018); [8] Moore."
    },
    {
        title: "Legacy and Connection to Africana Studies",
        color: "#121212",
        graphic: '<div class="graphic legacy"><span class="graphic-label">Ideas across generations</span><strong>History</strong><span class="down-arrow">↓</span><strong>Identity</strong><span class="down-arrow">↓</span><strong>Collective action</strong><div class="graphic-rule"></div><span>Africana Studies · Black self-determination</span></div>',
        heading: "Why her story still matters",
        paragraphs: [
            "Moore connected generations of Black activism, from Garveyism and Communist organizing to reparations and the Black Power era. Her participation in the Republic of New Afrika in 1968 and the Sixth Pan-African Congress in 1974 shows her continued commitment to self-determination. [1, ch. 19, 22; 3]",
            "Africana Studies examines African peoples and their descendants through history, culture and politics. The Black Campus Movement of the late 1960s and early 1970s helped establish Black Studies programs in American higher education. [7]",
            "Moore's life illustrates why these fields matter: studying the diaspora requires attention to both historical oppression and Black people's agency. Her organizing demonstrates how knowledge of the past can become a basis for collective action in the present."
        ],
        takeaway: "The history of the diaspora is a living history of resistance, knowledge and political possibility.",
        sources: "[1] Farmer, ch. 19, 21–22, 25; [3] McDuffie; [7] Rogers."
    }
];

// Selected milestones in Moore's life and activism.
const stops = [
    ["1898", "New Iberia"], ["1922", "New Orleans"],
    ["1920s", "Harlem"], ["1957", "New Orleans"],
    ["1963", "Los Angeles"], ["1968", "Detroit"],
    ["1972", "Ghana"], ["1974", "Dar es Salaam"]
];

const timeline = [
    ["1898", "Born in New Iberia, Louisiana."],
    ["1922", "Hears Marcus Garvey and joins the UNIA."],
    ["1920s", "Migrates to Harlem via Los Angeles and Chicago."],
    ["c. 1933", "Organizes in defense of the Scottsboro Boys."],
    ["1935", "Supports Ethiopia against Italian imperialism."],
    ["1936", "Joins the Communist Party."],
    ["1956", "Recovers her family's New Orleans home."],
    ["1957", "Founds the Universal Association of Ethiopian Women."],
    ["1963", "Publishes Why reparations?"],
    ["1968", "Signs the Republic of New Afrika declaration."],
    ["1972", "Travels to Ghana and receives the title Queen Mother."],
    ["1974", "Attends the Sixth Pan-African Congress in Tanzania."],
    ["1997", "Dies after a lifetime of organizing."]
];

const sources = [
    ["Ashley D. Farmer (2025)", "Queen Mother: Black Nationalism, Reparations, and the Untold Story of Audley Moore. Pantheon.", "https://www.penguinrandomhouse.com/books/745621/queen-mother-by-ashley-d-farmer/"],
    ["Michael A. Gomez (2005)", "Reversing Sail: A History of the African Diaspora. Cambridge University Press.", "https://assets.cambridge.org/052180/6623/excerpt/0521806623_excerpt.htm"],
    ["Erik S. McDuffie (2010)", "The diasporic radicalism of Queen Mother Audley Moore and the origins of black power. African and Black Diaspora, 3(2), 181–195.", "https://doi.org/10.1080/17528631.2010.481968"],
    ["Ashley D. Farmer (2016)", "Reframing African American Women's Grassroots Organizing. JAAH, 101(1–2), 69–96.", "https://doi.org/10.5323/jafriamerhist.101.1-2.0069"],
    ["Ashley D. Farmer (2018)", "‘Somebody Has to Pay’: Audley Moore and the Modern Reparations Movement. Palimpsest, 7(2), 108–134.", "https://doi.org/10.1353/pal.2018.0019"],
    ["Raymond Gavins (2016)", "Pan-African Movement. The Cambridge Guide to African American History.", "https://doi.org/10.1017/CBO9781316216453.234"],
    ["Ibram H. Rogers (2012)", "The Black Campus Movement. Palgrave Macmillan.", "https://doi.org/10.1057/9781137016508"],
    ["Audley Moore (1963)", "Why reparations? New York Public Library Digital Collections.", "https://old-digitalcollections.nypl.org/items/5a3265a0-2088-013a-67c4-0242ac110003"],
    ["Ashley D. Farmer (2017)", "The Pan-African Woman, 1972–1976. Remaking Black Power, 127–158.", "https://doi.org/10.5149/northcarolina/9781469634371.003.0005"]
];

function run(title) {
    return `<div class="run"><button data-go="1" title="Go to contents">The Diaspora Review ↺ Contents</button><span>${title}</span></div>`;
}
const route = () => {
    const W = 400, H = 330, xs = [60, 150, 90, 190, 120, 230, 300, 340], ys = [20, 58, 96, 134, 172, 210, 262, 300];
    let d = `M${xs[0]} ${ys[0]}`; for (let i = 1; i < xs.length; i++) { const my = (ys[i - 1] + ys[i]) / 2; d += ` C ${xs[i - 1]} ${my} ${xs[i]} ${my} ${xs[i]} ${ys[i]}`; }
    let o = `<svg class="rt" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" aria-label="Route of Audley Moore's life from New Iberia to Dar es Salaam">`;
    for (let k = 0; k < 3; k++)o += `<path d="M200 ${226 + k * 9} q 9 -6 18 0 t 18 0 t 18 0 t 18 0" fill="none" stroke="#7fb896" stroke-width="1.4"/>`;
    o += `<text x="281" y="232" fill="#7fb896" font-family="Archivo" font-size="9" font-weight="700">Atlantic</text>`;
    o += `<path d="${d}" fill="none" stroke="#ff4d5e" stroke-width="3.5" stroke-linecap="round"/>`;
    stops.forEach(([y, p], i) => {
        const af = i >= 6, left = xs[i] > 200;
        o += `<circle cx="${xs[i]}" cy="${ys[i]}" r="${af ? 6.5 : 5}" fill="${af ? '#111' : '#fff'}" stroke="${af ? '#3fd17f' : '#ff4d5e'}" stroke-width="2.6"/>`;
        o += `<text x="${left ? xs[i] - 12 : xs[i] + 12}" y="${ys[i] + 4}" text-anchor="${left ? 'end' : 'start'}" font-family="Archivo"><tspan font-size="12" font-weight="900" fill="#ff6b78">${y}</tspan><tspan dx="5" font-size="10" font-weight="700" fill="#f3faf5">${p}</tspan></text>`;
    });
    return o + '</svg>';
};

// Build the 18 magazine pages from the content above.
const P = [];
P.push({
    c: "cover",
    t: "Cover",
    h: `<div class="flag"><i></i><i></i><i></i></div>
        <div class="mast">The Diaspora Review<span>Final project</span></div>
        <h1>From Diaspora to Black Liberation</h1>
        ${route()}
        <div class="tip"><span>Tap the page or swipe to start reading</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="#ff6b78" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg></div>
        <div class="foot"><span>Audley Moore · Pan-Africanism · Black Nationalism</span><span>Werner &amp; Bintao Chi</span></div>`
});
P.push({
    t: "Contents",
    h: `${run("Contents")}<p class="lab" style="color:var(--green)">In this issue</p>
        <h2 style="margin-bottom:4cqw">Contents</h2><ul class="toc" id="toc"></ul>`
});
P.push({
    t: "Our question",
    h: `${run("Our question")}
        <p class="lab" style="color:var(--red)">Research question</p>
        <p class="pull" style="font-size:5.4cqw">How did the history and idea of the African diaspora shape Black nationalism, Pan-Africanism and the activism of Queen Mother Audley Moore?</p>
        <div class="thesis">
            <h3>Our argument</h3>
            <p>The African diaspora gave Moore both a historical understanding of Black oppression and a vision of shared identity. She turned that understanding into political action through Black nationalism, Pan-Africanism, community organizing and the movement for reparations.</p>
            <p>Her life helps us understand how ideas about belonging, freedom and self-determination can connect local struggles with international movements.</p>
        </div>`
});

sections.forEach((section, i) => {
    const label = "Section " + (i + 1);
    const visual = section.image
        ? `<figure class="artwork"><div class="photo"><img src="images/${section.image}" alt="${section.alt}"></div><figcaption>${section.caption}</figcaption></figure>`
        : section.graphic;
    P.push({
        c: "open", bg: section.color, t: label,
        h: `<span class="k" aria-hidden="true">${i + 1}</span>
            ${visual}<p class="lab" style="color:rgba(255,255,255,.8)">${label}</p><h2>${section.title}</h2>`
    });
    P.push({
        t: label,
        h: `${run(label)}<h2 class="article-title">${section.heading}</h2>
            <div class="article-text">${section.paragraphs.map(p => `<p>${p}</p>`).join("")}</div>
            <p class="takeaway">${section.takeaway}</p>
            <div class="section-sources"><button data-go="16">Sources for this section ↗</button><p>${section.sources}</p></div>`
    });
});

P.push({
    t: "Timeline",
    h: `${run("Timeline")}<h2 class="listing-title">Timeline</h2>
        <ul class="tl">${timeline.map(([year, event]) => `<li><b>${year}</b><span>${event}</span></li>`).join("")}</ul>
        <p class="timeline-credit">Sources: [1], [3], [4], [5], [8], [9].</p>`
});
P.push({
    t: "Sources",
    h: `${run("Sources")}<h2 class="listing-title">Sources</h2>
        <ol class="src">${sources.map(([author, title, url]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer"><b>${author}</b></a> — ${title}</li>`).join("")}</ol>
        <p class="timeline-credit">Image credits appear beneath each photograph or illustration. Chapters refer to Farmer's <em>Queen Mother</em>.</p>`
});
P.push({
    c: "backc",
    t: "Back cover",
    h: `<div class="flag" style="margin:-7cqw -7cqw 0"><i></i><i></i><i></i></div>
        <div class="closing"><p>The Diaspora Review</p><h2>From Diaspora to Black Liberation</h2><span>Queen Mother Audley Moore and the struggle for self-determination</span></div>
        <div style="font:700 3cqw Archivo,Arial,sans-serif;color:#cfd6d1">Final project · Werner &amp; Bintao Chi</div>`
});

// The original page-turn system: two pages on desktop, one on mobile.

const tocItems = [[2, '', 'Our question'], ...sections.map((s, i) => [3 + 2 * i, String(i + 1), s.title]), [15, '', 'Timeline'], [16, '', 'Sources']];
const pageHTML = (i) => {
    if (i < 0 || i >= P.length) return ''; const p = P[i];
    const toc = i === 1 ? '' : '';
    let inner = p.h;
    if (i === 1) inner = inner.replace('<ul class="toc" id="toc"></ul>', `<ul class="toc">${tocItems.map(([pg, n, t]) => `<li><button data-go="${pg}"><span class="n">${n}</span><span>${t}</span><span class="p">${pg}</span></button></li>`).join('')}</ul>`);
    const num = (i > 0 && i < P.length - 1) ? `<span class="num">${i}</span>` : '';
    return `<div class="pg">${inner}</div>${num}`;
};

const book = document.getElementById('book'), stage = document.getElementById('stage');
let mode = '', leaves = [], cur = 0;
const faceCls = (i, side) => { const p = P[i]; return `face ${side} ${p && p.c ? p.c : ''}`; };
const build = (keepPage) => {
    const spread = stage.clientWidth >= 760; mode = spread ? 'spread' : 'single';
    book.className = 'book ' + mode; book.innerHTML = ''; leaves = [];
    const n = spread ? Math.ceil(P.length / 2) : P.length;
    for (let k = 0; k < n; k++) {
        const fi = spread ? 2 * k : k, bi = spread ? 2 * k + 1 : -1;
        const el = document.createElement('div'); el.className = 'leaf';
        const f = P[fi], b = P[bi];
        el.innerHTML = `<div class="${faceCls(fi, 'front')}" style="${f && f.bg ? 'background:' + f.bg : ''}">${pageHTML(fi)}${fi < P.length - 1 ? '<span class="curl" aria-hidden="true"></span>' : ''}</div><div class="${spread ? faceCls(bi, 'back') : 'face back'}" style="${spread && b && b.bg ? 'background:' + b.bg : ''}">${spread ? pageHTML(bi) : ''}</div>`;
        book.appendChild(el); leaves.push(el);
    }
    cur = spread ? Math.floor((keepPage + 1) / 2) : keepPage;
    leaves.forEach((el, k) => el.classList.toggle('flipped', k < cur));
    layout(); stack(); ui();
};
const layout = () => {
    const spread = mode === 'spread', aw = stage.clientWidth - 24, ah = stage.clientHeight - 24;
    const ratio = 1.32; let pw = Math.min(spread ? aw / 2 : aw, ah / ratio); pw = Math.max(150, pw);
    book.style.setProperty('--pw', pw + 'px'); book.style.setProperty('--ph', pw * ratio + 'px'); book.style.setProperty('--n', spread ? 2 : 1);
    const L = leaves.length;
    book.style.transform = spread ? (cur === 0 ? `translateX(${-pw / 2}px)` : cur === L ? `translateX(${pw / 2}px)` : 'none') : 'none';
};
const stack = () => { const L = leaves.length; leaves.forEach((el, k) => { el.style.zIndex = k < cur ? k + 1 : L - k + 1; }); };
const lastFlip = () => mode === 'spread' ? leaves.length : leaves.length - 1;
const pagesShown = () => { if (mode === 'single') return [cur]; const l = 2 * cur - 1, r = 2 * cur; return [l, r].filter(i => i >= 0 && i < P.length); };
const ui = () => {
    leaves.forEach((el, k) => {
        el.querySelectorAll('.face').forEach(face => {
            const front = face.classList.contains('front');
            const visible = mode === 'spread' ? (front ? k === cur : k === cur - 1) : front && k === cur;
            face.inert = !visible;
            face.setAttribute('aria-hidden', String(!visible));
        });
    });
};
const turn = (dir) => {
    if (dir > 0 && cur >= lastFlip()) return false; if (dir < 0 && cur <= 0) return false;
    const k = dir > 0 ? cur : cur - 1, el = leaves[k];
    el.style.zIndex = leaves.length + 5; el.classList.add('turning');
    el.classList.toggle('flipped', dir > 0); cur += dir; layout(); ui();
    clearTimeout(el._t); el._t = setTimeout(() => { el.classList.remove('turning'); stack(); }, 900);
    return true;
};
const go = (page) => {
    const target = mode === 'spread' ? Math.floor((page + 1) / 2) : page; const dir = Math.sign(target - cur); if (!dir) return;
    if (Math.abs(target - cur) === 1) {
        turn(dir);
        return;
    }
    cur = target;
    book.classList.add('jumping');
    leaves.forEach((el, k) => {
        clearTimeout(el._t);
        el.classList.remove('turning');
        el.classList.toggle('flipped', k < cur);
    });
    layout();
    stack();
    ui();
    requestAnimationFrame(() => requestAnimationFrame(() => book.classList.remove('jumping')));
};

addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'PageDown') { turn(1); e.preventDefault(); } if (e.key === 'ArrowLeft' || e.key === 'PageUp') { turn(-1); e.preventDefault(); } if (e.key === 'Home') go(0); if (e.key === 'End') go(P.length - 1); });
let sx = null, sy = 0;
stage.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
stage.addEventListener('pointerup', e => {
    if (sx === null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
    if (e.target.closest('a, [data-go]')) return;
    if (window.getSelection().toString()) return;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { turn(dx < 0 ? 1 : -1); return; }
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) {
        if (cur === 0) { turn(1); return; }
        if (cur === lastFlip()) { turn(-1); return; }
        const r = book.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
        if (mode === 'spread') { const mid = e.clientX - stage.getBoundingClientRect().left > stage.clientWidth / 2; turn(mid ? 1 : -1); } else turn(x < .35 ? -1 : 1);
    }
});
book.addEventListener('click', e => {
    const g = e.target.closest('[data-go]');
    if (g) go(Number(g.dataset.go));
});
const ro = new ResizeObserver(() => {
    const m = stage.clientWidth >= 760 ? 'spread' : 'single';
    if (m !== mode) { const keep = mode ? pagesShown().slice(-1)[0] || 0 : 0; build(keep); } else layout();
});
ro.observe(stage);
