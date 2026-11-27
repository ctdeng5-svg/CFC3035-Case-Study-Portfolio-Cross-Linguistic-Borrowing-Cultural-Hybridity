const pages = {
  home: {
    number: '01',
    title: 'Cross-Linguistic Borrowing and Cultural Hybridity in Greater Bay Area Foodscapes & Retail Texts',
    subtitle: 'A Sociolinguistic Case-Study Portfolio on Bottom-Up Commercial Communication',
    render: () => `
      <section class="hero">
        <div class="hero-aside">
          <div class="eyebrow">Page 01 / Home<br />GBA case portfolio</div>
          <div class="aside-note">A dynamic sociolinguistic contact zone characterized by constant flows of people, goods, and linguistic resources.</div>
        </div>
        <div class="hero-copy">
          <div class="cover-meta" aria-label="Course and student information">
            <div><span>Course Code</span><strong>CFC 3035</strong></div>
            <div><span>Student Name</span><strong>DENG CHUTONG</strong></div>
            <div><span>Student ID</span><strong>11481766</strong></div>
          </div>
          <h1 class="home-title">Cross-<em>Linguistic</em><br />Borrowing &amp;<br /><span class="outline">Cultural</span><br />Hybridity</h1>
          <div class="hero-bottom">
            <p class="hero-subtitle">A Sociolinguistic Case-Study Portfolio on Bottom-Up Commercial Communication</p>
            <div class="hero-scroll">FOODSCAPES / RETAIL TEXTS<br />GREATER BAY AREA ↓</div>
          </div>
          <div class="map-card" aria-label="Abstract line map of the Greater Bay Area">
            <svg viewBox="0 0 900 230" role="img" aria-hidden="true" preserveAspectRatio="none">
              <g fill="none" stroke="#f3f1eb" stroke-width="1" opacity=".52">
                <path d="M-30 175 C100 120 110 198 220 135 S390 70 510 142 S690 160 930 50" />
                <path d="M-30 201 C95 147 132 216 245 155 S385 94 520 162 S715 182 930 78" />
                <path d="M-30 228 C90 176 145 235 265 182 S392 125 530 190 S740 209 930 112" />
                <path d="M35 0 C92 66 158 75 214 22 S353 -18 408 54 S557 94 618 21 S771 -4 906 46" />
                <path d="M125 0 C170 54 214 83 267 39 S384 4 451 66 S574 113 652 54 S782 30 900 87" />
              </g>
              <g fill="#d7f05b">
                <circle cx="176" cy="121" r="4" /><circle cx="383" cy="111" r="4" /><circle cx="575" cy="145" r="4" /><circle cx="750" cy="116" r="4" />
              </g>
              <g fill="#f3f1eb" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1">
                <text x="150" y="102">GUANGZHOU</text><text x="355" y="92">SHENZHEN</text><text x="555" y="176">HONG KONG</text><text x="733" y="98">MACAO</text>
              </g>
            </svg>
            <span class="map-label">LINGUISTIC CONTACT ZONE / GREATER BAY AREA</span>
          </div>
        </div>
      </section>
      <section class="page-grid">
        <aside class="section-rail"><span class="section-index">01 / 03</span><strong>Introduction &amp; Research Scope</strong></aside>
        <div class="content-stack">
          <section class="content-section">
            <p class="section-lead">The Guangdong-Hong Kong-Macao Greater Bay Area (GBA) is not merely an integrated economic zone; it is a dynamic sociolinguistic contact zone characterized by constant flows of people, goods, and linguistic resources.</p>
            <p>Across the region, Cantonese, Mandarin, English, Japanese, and Portuguese interact daily in urban commercial spaces. Rather than keeping languages strictly compartmentalized, shop owners and commercial brands routinely blend scripts, dialects, and foreign loanwords to communicate with diverse audiences.</p>
            <p>This portfolio investigates how cross-linguistic borrowing, translanguaging, and lexical choice operate in GBA foodscapes and retail texts. Specifically, it addresses two central questions:</p>
            <ol class="numbered-list">
              <li>How do commercial actors combine Cantonese, Standard Chinese, English, and other foreign elements in menus, brand names, and ordering systems?</li>
              <li>What informational, symbolic, and pragmatic functions do these hybrid linguistic strategies serve in cross-cultural communication?</li>
            </ol>
          </section>
          <section class="content-section">
            <h2>02 / Theoretical Framework Cards</h2>
            <div class="theory-grid">
              <article class="theory-card"><strong>Bottom-Up Linguistic Landscape</strong><p>(Landry &amp; Bourhis, 1997): Unlike top-down government signage, commercial signs and menus represent bottom-up linguistic practices that reflect local market logic, cultural identity, and audience targeting.</p></article>
              <article class="theory-card"><strong>Translanguaging Spaces</strong><p>(Cenoz &amp; Gorter, 2015; Wen et al., 2022): Multilingual speakers and businesses deploy their entire linguistic repertoire fluidly as an integrated communicative system rather than treating languages as isolated codes.</p></article>
              <article class="theory-card"><strong>Written Chinese Continuum</strong><p>(Shi et al., 2014): Written texts in Hong Kong and the GBA span from Modern Standard Chinese to Hong Kong Written Chinese (HKWC) and Written Cantonese, allowing writers to shift registers for formality or local intimacy.</p></article>
            </div>
          </section>
          <section class="content-section">
            <h2>03 / Portfolio Overview</h2>
            <div class="overview-grid">
              <a class="overview-card" href="#case-1"><span class="case-number">CASE 01</span><h3>Multilingual Menus &amp; Price Tags</h3><p>Examines Cantonese phonetic loanwords, semi-transliterated culinary compounds, and trilingual (Chinese-English-Japanese) food labeling.</p></a>
              <a class="overview-card" href="#case-2"><span class="case-number">CASE 02</span><h3>Cross-City Brand Naming</h3><p>Analyzes phonetic transliteration, semantic adaptation, and bilingual brand positioning across GBA retail chains.</p></a>
              <a class="overview-card" href="#case-3"><span class="case-number">CASE 03</span><h3>Cha Chaan Teng Shorthand Codes</h3><p>Explores occupational translanguaging, alphanumeric abbreviations, and in-group communicative economy in local diners.</p></a>
            </div>
          </section>
        </div>
      </section>`
  },
  'case-1': {
    number: '02',
    title: 'Case Study 1: Loanword Adaptation and Multilingual Juxtaposition in Menus & Price Tags',
    kicker: 'Case 01 / Menus & Loanwords',
    render: () => `
      <section class="page-intro"><div class="kicker">Case 01 / Menus &amp; Loanwords</div><h1>Loanword <em>Adaptation</em><br />&amp; Multilingual<br />Juxtaposition</h1></section>
      <section class="page-grid"><aside class="section-rail"><span class="section-index">01 / 03</span><strong>Case Context &amp; Textual Evidence</strong></aside><div class="content-stack">
        <section class="content-section"><p class="section-lead">In GBA bakeries, noodle shops, and casual eateries, menus and product price tags serve as immediate points of contact between businesses and consumers.</p><p>Textual data collected from Hong Kong and GBA food outlets reveal three recurring patterns of cross-linguistic mixing:</p>
          <ul class="evidence-list">
            <li><strong>Evidence Set A</strong><span><b>Cantonese Phonetic Loanwords:</b> Everyday bakery and café menus frequently feature established Cantonese transliterations of English culinary terms written in Traditional Chinese characters, such as 「冬甩」 (donut), 「吞拿魚」 (tuna), 「啫喱」 (jelly), and 「奄列」 (omelette).</span></li>
            <li><strong>Evidence Set B</strong><span><b>Hybrid Culinary Compounds:</b> Cross-linguistic contact also produces semi-transliterated, semi-translated English expressions widely recognized in regional foodscapes, including char siu bun (combining Cantonese char siu with English bun), snow skin mooncake, and hoisin sauce.</span></li>
            <li><strong>Evidence Set C</strong><span><b>Trilingual Labeling &amp; Local Menu Registers:</b> Contemporary bakery price tags frequently juxtapose Japanese, Cantonese-inflected Chinese, and English within a single label—for example: 「日本直送!! 蛋沙律使用 / コーンツナ&amp;卵サラダドーナツ / 粟米吞拿魚蛋沙律吉列冬甩 / Corn Tuna &amp; Egg Salad Donut」. Similarly, local noodle shop menus pair colloquial Cantonese dish names with English translations and Japanese culinary borrowings, such as 「香滑雞肉米線」, 「餓嗎家姐米線（廚師發辦）」 (Omakase), and 「追加 / Add-on」.</span></li>
          </ul>
        </section>
        <section class="content-section"><div class="section-index">02 / 03</div><h2>Linguistic &amp; Pragmatic Analysis</h2><p>Linguistically, these examples demonstrate that lexical borrowing in the GBA is selective and creative rather than purely mechanical. Terms like 「冬甩」 and 「吞拿魚」 follow Cantonese phonological rules, adapting English syllables into familiar Chinese characters. Meanwhile, expressions like 「蛋沙律」 (egg salad) and 「香滑」 (silky smooth) sit firmly within the Hong Kong Written Chinese and Written Cantonese layers of the written continuum, capturing local culinary textures that Standard Mandarin equivalents might flatten.</p><p>From a communication perspective, multi-script juxtaposition fulfills a clear division of labor:</p><ol class="numbered-list"><li><span><b>Symbolic Function:</b> Incorporating Japanese script (katakana) or terms like 「直送」 (direct delivery) and Omakase projects authenticity, freshness, and artisanal prestige.</span></li><li><span><b>Informational Function:</b> Providing English equivalents alongside Chinese descriptions ensures accessibility for international visitors and non-Cantonese speakers.</span></li></ol></section>
        <section class="content-section"><div class="takeaway"><div class="takeaway-label">Case Takeaway</div><p>Case 1 shows that commercial menus operate as strategic translanguaging spaces. By layering Cantonese lexical familiarity with English clarity and Japanese aesthetic appeal, merchants simultaneously affirm local cultural taste and maximize cross-cultural readability.</p></div></section>
      </div></section>`
  },
  'case-2': {
    number: '03',
    title: 'Case Study 2: Brand Naming Strategies — Phonetic Transliteration, Semantic Adaptation, and Cultural Hybridity',
    kicker: 'Case 02 / Brand Naming',
    render: () => `
      <section class="page-intro"><div class="kicker">Case 02 / Brand Naming</div><h1>Brand <em>Naming</em><br />as Cultural<br />Negotiation</h1></section>
      <section class="page-grid"><aside class="section-rail"><span class="section-index">01 / 03</span><strong>Case Context &amp; Textual Evidence</strong></aside><div class="content-stack">
        <section class="content-section"><p class="section-lead">When regional and international food and beverage brands operate across Hong Kong, Macao, Guangzhou, and Shenzhen, brand naming becomes a critical site of cultural negotiation.</p><p>A comparative look at commercial brand signs and bilingual promotional menus highlights four distinct naming and translation strategies:</p><div class="table-wrap"><table class="strategy-table"><thead><tr><th>Naming Strategy</th><th>Textual Examples</th><th>Linguistic Mechanism</th></tr></thead><tbody><tr><td>Phonetic-Semantic Blending</td><td>SUBWAY 賽百味</td><td>Matches English syllables while evoking “surpassing a hundred flavors.”</td></tr><tr><td>Bilingual Complementary Naming</td><td>Sharetea 歇腳亭</td><td>Pairs an English brand name emphasizing sharing with a poetic Chinese name suggesting a relaxing rest stop.</td></tr><tr><td>Cross-Cultural Transliteration</td><td>Chiado 希雅度 (Macao Portuguese dining)</td><td>Retains the Lisbon neighborhood name in Portuguese/English while offering an elegant phonetic Chinese counterpart.</td></tr><tr><td>Creative Dish Localization</td><td>Cantonese specialty dishes in cha chaan teng menus (e.g., 「瀨尿牛丸」, 「西多士」)</td><td>Combines vivid local humor or Cantonese transliteration (French toast → 西多士) with explanatory English menu glosses.</td></tr></tbody></table></div></section>
        <section class="content-section"><div class="section-index">02 / 03</div><h2>Translation Ideology &amp; Audience Adaptation</h2><p>Drawing on sociolinguistic approaches to translation ideology in the linguistic landscape, these naming choices reflect a deliberate balance between foreignization (preserving international brand identity) and domestication (aligning with Chinese cultural aesthetics). In Cantonese-speaking markets, auspicious meanings and phonological harmony strongly influence consumer reception. For instance, 「賽百味」 avoids meaningless phonetic characters by embedding positive culinary connotations, while 「西多士」 abbreviates “Western-style toast” into a concise, localized three-character compound.</p><p>Furthermore, cross-border expansion within the GBA requires subtle orthographic and lexical calibration. Brands originating in Hong Kong or Taiwan often display Traditional characters and Cantonese-inflected terms in Hong Kong and Macao, whereas Mainland GBA branches adapt signage into Simplified characters and Mandarin-compatible phrasing to match local reading habits and regulatory norms.</p></section>
        <section class="content-section"><div class="takeaway"><div class="takeaway-label">Case Takeaway</div><p>Case 2 demonstrates that brand naming is never a neutral linguistic transfer. Instead, it is a socio-pragmatic strategy that negotiates brand prestige, cultural resonance, and regional legibility across different GBA urban sub-markets.</p></div></section>
      </div></section>`
  },
  'case-3': {
    number: '04',
    title: 'Case Study 3: Shorthand Codes and Occupational Translanguaging in Cha Chaan Teng Orders',
    kicker: 'Case 03 / Cha Chaan Teng Codes',
    render: () => `
      <section class="page-intro"><div class="kicker">Case 03 / Cha Chaan Teng Codes</div><h1>Shorthand<br /><em>Codes</em> for<br />Fast Service</h1></section>
      <section class="page-grid"><aside class="section-rail"><span class="section-index">01 / 03</span><strong>Case Context &amp; Textual Evidence</strong></aside><div class="content-stack">
        <section class="content-section"><p class="section-lead">Unlike customer-facing menus designed for visual appeal, handwritten order slips (lok daan, 落單) in Hong Kong-style cha chaan teng (tea restaurants) represent an internal, fast-paced occupational register.</p><p>To keep pace with peak dining hours, servers and beverage bar (seoi baa, 水吧) staff rely on a highly condensed hybrid shorthand system:</p><ul class="evidence-list"><li><strong>Alphanumeric &amp; English Initials</strong><span><b>0T =</b> Hot lemon tea (0 represents Cantonese ling 零/檸 “lemon” + T for “Tea”).<br /><b>C0T =</b> Iced lemon tea (C for “Cold” + 0 for “lemon” + T for “Tea”).</span></li><li><strong>Homophonic &amp; Abbreviated Chinese Characters</strong><span><b>非 =</b> Hot coffee (retaining only the phonetic radical of 「啡」 fe).<br /><b>冬非 =</b> Iced coffee (using homophone 「冬」 dung1 for 「凍」 “iced” + 「非」).<br /><b>單收 =</b> Single-table dine-in billing marker used between floor servers and cashiers.</span></li><li><strong>Euphemistic Culinary Replacements</strong><span>Alongside shorthand slips, traditional dining parlance replaces negatively associated homophones with auspicious substitutes—such as calling pork liver 「豬潤」 (jyu1 jeon6, “profit/smooth”) instead of 「豬肝」 (gon1, homophonous with “dry/depleted”), and loofah 「勝瓜」 (“victory melon”) instead of 「絲瓜」 (homophonous with “loss”).</span></li></ul></section>
        <section class="content-section"><div class="section-index">02 / 03</div><h2>Communicative Economy vs. Interactional Friction</h2><p>From a pragmatic standpoint, cha chaan teng shorthand exemplifies extreme communicative economy and in-group translanguaging. Servers effortlessly merge Roman letters (C, T), Arabic numerals (0), and simplified or homophonic Chinese characters (冬, 非) into single-syllable visual tokens. Within the workplace community, this shared repertoire minimizes writing strokes, prevents order bottlenecks, and reinforces occupational solidarity.</p><p>However, this high-context efficiency creates notable cross-regional communicative friction. As documented in online discussions among Mainland newcomers (gong piu, 港漂) and tourists in Hong Kong, unfamiliarity with Cantonese homophones and occupational abbreviations frequently turns order slips into “unreadable secret codes.” What functions as seamless efficiency for insiders becomes an opaque barrier for outsiders.</p></section>
        <section class="content-section"><div class="takeaway"><div class="takeaway-label">Case Takeaway</div><p>Case 3 highlights the dual nature of localized translanguaging: while hybrid occupational codes maximize speed and in-group cohesion in high-pressure service environments, they simultaneously expose the boundaries of mutual intelligibility within a diverse metropolitan region.</p></div></section>
      </div></section>`
  },
  synthesis: {
    number: '05',
    title: 'Synthesis: Patterns of GBA Commercial Communication & References',
    kicker: 'Synthesis / References',
    render: () => `
      <section class="page-intro"><div class="kicker">Synthesis / References</div><h1>Patterns of<br /><em>GBA</em><br />Communication</h1></section>
      <section class="page-grid"><aside class="section-rail"><span class="section-index">01 / 03</span><strong>Cross-Case Synthesis Matrix</strong></aside><div class="content-stack">
        <section class="content-section"><p class="section-lead">Comparing all three cases reveals systematic patterns in how commercial texts organize multilingual resources across the Greater Bay Area:</p><div class="table-wrap"><table class="synthesis-table"><thead><tr><th>Dimension</th><th>Case 1: Menus &amp; Price Tags</th><th>Case 2: Brand Naming</th><th>Case 3: Cha Chaan Teng Codes</th></tr></thead><tbody><tr><td>Primary Code Mix</td><td>Cantonese + English + Japanese</td><td>English/Portuguese + Standard/Cantonese Chinese</td><td>Cantonese homophones + English initials + Numerals</td></tr><tr><td>Dominant Function</td><td>Informational clarity &amp; aesthetic prestige</td><td>Brand positioning &amp; cultural domestication</td><td>Occupational speed &amp; in-group economy</td></tr><tr><td>Target Audience</td><td>Local diners, tourists, bilingual consumers</td><td>Cross-city retail &amp; dining consumers</td><td>Restaurant staff (insiders)</td></tr><tr><td>Communication Friction</td><td>Low (mitigated by bilingual glosses)</td><td>Moderate (requires script/lexical adaptation across cities)</td><td>High for outsiders unfamiliar with Cantonese puns</td></tr></tbody></table></div></section>
        <section class="content-section"><div class="section-index">02 / 03</div><h2>Key Insights &amp; Limitations</h2><h3>Core Insights</h3><ol class="numbered-list"><li><span><b>Functional Division of Languages:</b> Across GBA foodscapes, English and Standard Chinese anchor broad cross-regional comprehensibility; Cantonese lexical items and homophones construct local authenticity and operational speed; and Japanese or Portuguese elements add cosmopolitan or heritage value.</span></li><li><span><b>Audience-Driven Register Shifting:</b> Commercial actors constantly calibrate their position along the written Chinese continuum and multilingual spectrum depending on whether a text is outward-facing (menus, storefronts) or inward-facing (order slips).</span></li></ol><h3 style="margin-top:28px;">Limitations &amp; Future Direction</h3><p class="footer-note">Because this portfolio relies on curated textual evidence rather than longitudinal fieldwork, it captures synchronic linguistic patterns rather than diachronic shifts in signage. Future research could incorporate multimodal spatial analysis—examining font size, color hierarchy, and physical sign placement across Shenzhen, Guangzhou, Hong Kong, and Macao—to further enrich our understanding of GBA commercial communication.</p></section>
        <section class="content-section"><div class="section-index">03 / 03</div><h2>References</h2><ol class="reference-list"><li>Cenoz, J., &amp; Gorter, D. (Eds.). (2015). Multilingual education: Between language learning and translanguaging. Cambridge University Press.</li><li>Ge, S. (2026). Linguistic landscape in HK and Macao [Lecture slides]. Department of Chinese Language Studies, The Education University of Hong Kong.</li><li>Landry, R., &amp; Bourhis, R. Y. (1997). Linguistic landscape and ethnolinguistic vitality: An empirical study. Journal of Language and Social Psychology, 16(1), 23–49.</li><li>Shi, D., Shao, J., &amp; Chu, C. (2014). Gangshi Zhongwen liang’an sandi de cihui yu yufa [Hong Kong Written Chinese: Lexicon and grammar across the three regions]. City University of Hong Kong Press.</li><li>Wen, Z., Li, W., &amp; Zhou, P. (2022). Editorial: Rethinking language policy and planning in the Greater Bay Area of China: Insights from translanguaging theory. Journal of Multilingual and Multicultural Development, 43(7), 595–601.</li></ol></section>
      </div></section>`
  }
};

const pageOrder = ['home', 'case-1', 'case-2', 'case-3', 'synthesis'];
const app = document.querySelector('#app');
const footerPage = document.querySelector('#footer-page');

app.innerHTML = pageOrder.map((pageId) => {
  const page = pages[pageId];
  return `<article class="page" id="${pageId}" data-page="${pageId}"><div class="formal-title">${page.title}</div>${page.render()}</article>`;
}).join('');

document.title = `${pages.home.title} | GBA Language Contact Portfolio`;

function updateActivePage() {
  const marker = document.querySelector('.site-header').getBoundingClientRect().bottom + 90;
  let activePage = pageOrder[0];

  for (const pageId of pageOrder) {
    if (document.getElementById(pageId).getBoundingClientRect().top <= marker) {
      activePage = pageId;
    }
  }

  setActivePage(activePage);
}

function setActivePage(pageId) {
  footerPage.textContent = `${pages[pageId].number} / 05`;
  document.querySelectorAll('[data-page-link]').forEach((link) => {
    link.classList.toggle('active', link.dataset.pageLink === pageId);
  });
}

let scrollEndTimer;
let anchorNavigationTimer;
let anchorNavigationActive = false;

function finishAnchorNavigation() {
  if (!anchorNavigationActive) return;
  anchorNavigationActive = false;
  window.clearTimeout(anchorNavigationTimer);
  updateActivePage();
}

window.addEventListener('scroll', () => {
  if (anchorNavigationActive) return;
  window.clearTimeout(scrollEndTimer);
  scrollEndTimer = window.setTimeout(updateActivePage, 150);
}, { passive: true });
window.addEventListener('scrollend', finishAnchorNavigation);

window.addEventListener('hashchange', () => {
  const pageId = window.location.hash.slice(1);
  if (pages[pageId]) {
    anchorNavigationActive = true;
    window.clearTimeout(anchorNavigationTimer);
    anchorNavigationTimer = window.setTimeout(finishAnchorNavigation, 2500);
    setActivePage(pageId);
  }
});
updateActivePage();
