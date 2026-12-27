// Interactive data & state for Ch 2: Diversity in the Living World (Expanded)

const ANIMAL_GROUPS = {
  movement: {
    'Walk / Run': ['Cow', 'Horse', 'Lion'],
    'Fly': ['Pigeon', 'Bat'],
    'Swim': ['Fish', 'Dolphin'],
    'Crawl / Hop': ['Snake', 'Frog'],
  },
  habitat: {
    'Terrestrial (Land)': ['Cow', 'Horse', 'Lion', 'Pigeon', 'Bat', 'Snake'],
    'Aquatic (Water)': ['Fish', 'Dolphin'],
    'Amphibious (Both)': ['Frog'],
  },
  food: {
    'Herbivore (Plants)': ['Cow', 'Horse'],
    'Carnivore (Animals)': ['Lion', 'Snake', 'Frog', 'Dolphin'],
    'Omnivore / Mixed': ['Pigeon', 'Bat', 'Fish (varies)'],
  },
  covering: {
    'Fur / Hair': ['Cow', 'Horse', 'Lion', 'Bat'],
    'Feathers': ['Pigeon'],
    'Scales': ['Fish', 'Snake'],
    'Smooth / Moist Skin': ['Frog', 'Dolphin'],
  },
};

function renderAnimalGroups(basis) {
  const out = document.getElementById('animalGroupsOut');
  const data = ANIMAL_GROUPS[basis];
  out.innerHTML = Object.entries(data)
    .map(
      ([grp, items]) => `
      <div class="gcard">
        <div class="gcard-title">${grp}</div>
        <div class="gcard-items">${items.join('<br/>')}</div>
      </div>`
    )
    .join('');
}

document.getElementById('animalBasisBtns').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-basis]');
  if (!btn) return;
  document.querySelectorAll('#animalBasisBtns .chip').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  renderAnimalGroups(btn.dataset.basis);
});
renderAnimalGroups('movement');

// 10 Flashcards
const FLASHCARDS = [
  ['Q1: What is biodiversity?', 'The variety of plants, animals, and microorganisms found in a particular region or on Earth.'],
  ['Q2: Name the three main plant groups by height and stem.', 'Herbs (short, soft stem), Shrubs (medium, hard stem branching near base), Trees (tall, thick woody trunk).'],
  ['Q3: A leaf has net-like veins. What root system and seed type does the plant likely have?', 'Reticulate venation → Taproot → Dicot (2 cotyledons).'],
  ['Q4: A leaf has parallel veins. What root system and seed type?', 'Parallel venation → Fibrous root → Monocot (1 cotyledon).'],
  ['Q5: What is a habitat?', 'The natural home where a living thing lives and gets food, water, air, shelter, and space.'],
  ['Q6: What are adaptations? Give one example.', 'Special features that help an organism survive in its habitat. Example: Cactus has spines instead of leaves to reduce water loss in the desert.'],
  ['Q7: Why is the deodar tree cone-shaped?', 'So snow slides off easily instead of piling up and breaking the branches.'],
  ['Q8: Who is called the “Birdman of India”?', 'Salim Ali — he conducted bird surveys across India and helped create bird sanctuaries like Keoladeo National Park.'],
  ['Q9: What are Sacred Groves?', 'Patches of forest protected by local communities through cultural and religious traditions, where cutting trees and harming animals is forbidden.'],
  ['Q10: Is radish a taproot or fibrous root?', 'Taproot (a modified, swollen taproot storing food). Its leaves show reticulate venation — it is a dicot.'],
];
document.getElementById('flashcardsList').innerHTML = FLASHCARDS.map(
  ([q, a]) => `<details class="qa"><summary>${q}</summary><div class="qa-body">${a}</div></details>`
).join('');

// 10 Activities Tracker (persisted)
const ACTIVITIES = [
  ['2.1', 'Let us explore and record (Plants)', 'Nature walk. Observe stems, leaves, flowers. Fill Table 2.1 without plucking.'],
  ['2.2', 'Let us appreciate', 'Close eyes 30 s, picture 1 plant & 1 animal, draw on board, count class variety.'],
  ['2.3', 'Let us group', 'Picture cards — group by shared features and compare bases with other groups.'],
  ['2.4', 'Group by height & stem', 'Classify plants into herbs, shrubs, trees (Table 2.3).'],
  ['2.5', 'Observe leaf venation', 'Inspect leaves closely — identify reticulate vs parallel venation.'],
  ['2.6', 'Examine roots', 'Gently pull up small weeds/plants — compare taproot vs fibrous root.'],
  ['2.7', 'Connect venation to roots', 'Fill Table 2.4 — test whether the monocot/dicot rule holds.'],
  ['2.8', 'Explore seeds', 'Soak chickpea & maize overnight, peel seed coat, count cotyledons.'],
  ['2.9', 'Group animals', 'Group animals by movement, habitat, and food habits.'],
  ['2.10', 'Habitats & adaptations', 'Match organisms to environments and explain how adaptations help.'],
];
const actState = JSON.parse(localStorage.getItem('div6_acts_v1') || '{}');
const actBody = document.getElementById('activitiesBody');
actBody.innerHTML = ACTIVITIES.map(
  ([n, t, d]) => `<tr><td><strong>${n}</strong></td><td>${t}</td><td>${d}</td><td><input type="checkbox" data-act="${n}" ${actState[n] ? 'checked' : ''}/></td></tr>`
).join('');
actBody.addEventListener('change', (e) => {
  if (e.target.dataset.act) {
    actState[e.target.dataset.act] = e.target.checked;
    localStorage.setItem('div6_acts_v1', JSON.stringify(actState));
  }
});

// 20 Key Terms
const TERMS = [
  ['Biodiversity', 'The variety of plants, animals, and microorganisms living in a region'],
  ['Grouping / Classification', 'Sorting things into groups by shared features'],
  ['Herb', 'Short plant with a soft, green stem (Tomato, Tulsi)'],
  ['Shrub', 'Medium plant with hard, woody stems branching near the base (Hibiscus, Rose)'],
  ['Tree', 'Tall plant with a thick, hard trunk and branches high up (Neem, Mango)'],
  ['Climber', 'Plant with weak stem that climbs up supports (Pea, Money plant)'],
  ['Creeper', 'Plant with weak stem that spreads along the ground (Pumpkin, Watermelon)'],
  ['Venation', 'The pattern of veins on a leaf — parallel or reticulate'],
  ['Reticulate venation', 'Net-like web of veins (dicots)'],
  ['Parallel venation', 'Veins running side by side (monocots)'],
  ['Taproot', 'One main thick root with smaller side roots (dicots)'],
  ['Fibrous root', 'Cluster of thin roots from the stem base (monocots)'],
  ['Cotyledon', 'Seed leaf — fleshy part inside a seed that feeds the baby plant'],
  ['Monocot', 'Flowering plant with 1 cotyledon, parallel veins, fibrous roots'],
  ['Dicot', 'Flowering plant with 2 cotyledons, reticulate veins, taproot'],
  ['Habitat', 'The natural home that gives food, water, air, shelter, and space'],
  ['Adaptation', 'A special feature or behaviour that helps survival in a habitat'],
  ['Terrestrial', 'Living on land'],
  ['Aquatic', 'Living in water'],
  ['Sacred Groves', 'Community-protected forest patches — no cutting, no harming'],
];
document.getElementById('termsBody').innerHTML = TERMS.map(
  ([t, m]) => `<tr><td><strong>${t}</strong></td><td>${m}</td></tr>`
).join('');

// 8 End-of-Chapter Exercises
const EXERCISES = [
  ['Q1. Wheat vs Kidney Beans — roots and leaf venation?', '<strong>Wheat</strong> (monocot) → Fibrous roots &amp; Parallel venation. <strong>Kidney beans</strong> (dicot) → Taproot &amp; Reticulate venation.'],
  ['Q2. Group by habitat: Horse, Dolphin, Frog, Sheep, Crocodile, Squirrel, Whale, Earthworm, Pigeon, Tortoise', '<strong>Aquatic:</strong> Dolphin, Whale. <strong>Terrestrial:</strong> Horse, Sheep, Squirrel, Earthworm, Pigeon. <strong>Both (Amphibious):</strong> Frog, Crocodile, Tortoise.'],
  ['Q3. What type of root is radish? What venation do its leaves show?', '<strong>Taproot</strong> (swollen storage taproot) and <strong>reticulate venation</strong> — radish is a dicot.'],
  ['Q4. Mountain goat vs plains goat — similarities, differences, and reasons?', '<strong>Similar:</strong> both herbivores with horns and hooves. <strong>Different:</strong> mountain goat has thick fur (cold) + sturdy shorter legs (steep rocks); plains goat has thinner fur + longer legs (flat ground) — adaptations to their habitats.'],
  ['Q5. Group by a feature NOT in the chapter: Cow, Cockroach, Pigeon, Bat, Tortoise, Whale, Fish, Grasshopper, Lizard', 'Example — <strong>Can fly:</strong> Pigeon, Bat, Cockroach, Grasshopper. <strong>Cannot fly:</strong> Cow, Tortoise, Whale, Fish, Lizard.'],
  ['Q6. Forests are being cut down as population grows. Effects &amp; solutions?', '<strong>Effects:</strong> habitat loss → species vanish, soil erosion, higher CO₂, disrupted water cycles. <strong>Solutions:</strong> afforestation (<em>Van Mahotsav</em>), sanctuaries, reduce/recycle paper, sustainable living.'],
  ['Q7. Analyse the flowchart — examples of A and B?', 'Depends on the textbook diagram (typically sorting plants by stem type), e.g., A = Herbs (soft stem), B = Trees (thick woody trunk).'],
  ['Q8. Is Gudhal (Hibiscus) a shrub? Is Raj correct?', '<strong>Yes, Raj is correct.</strong> Hibiscus has medium height with hard woody stems branching near the base.'],
];
document.getElementById('exercisesList').innerHTML = EXERCISES.map(
  ([q, a]) => `<details class="qa"><summary>${q}</summary><div class="qa-body">${a}</div></details>`
).join('');

// Key Ideas Checklist (persisted)
const CHECKLIST = [
  'Explain biodiversity & why organisms depend on each other',
  'Name the 5 plant groups: herbs, shrubs, trees, climbers, creepers',
  'Distinguish herb vs shrub vs tree using stem & branching',
  'Apply the Golden Rule (Venation ↔ Root ↔ Cotyledon)',
  'Soak seeds & count cotyledons to confirm monocot/dicot',
  'Group animals consistently on one clear basis',
  'Define habitat vs adaptation with examples',
  'Explain cactus spines, deodar cone, camel hooves',
  'Compare mountain goat vs plains goat (and why)',
  'Explain Sacred Groves, Janaki Ammal & Salim Ali',
  'Explain why habitat loss destroys biodiversity',
];
const chkState = JSON.parse(localStorage.getItem('div6_chk_v1') || '{}');
const chkBox = document.getElementById('checklistBox');
chkBox.innerHTML = CHECKLIST.map(
  (t, i) => `<label class="chk-item"><input type="checkbox" data-chk="${i}" ${chkState[i] ? 'checked' : ''}/><span>${t}</span></label>`
).join('');
chkBox.addEventListener('change', (e) => {
  if (e.target.dataset.chk !== undefined) {
    chkState[e.target.dataset.chk] = e.target.checked;
    localStorage.setItem('div6_chk_v1', JSON.stringify(chkState));
  }
});

// Thinking-to-Answer Q&A Studio
const QA_STUDIO = [
  {
    q: 'A plant has broad leaves, yet its veins run straight side by side. Is it a monocot or dicot? What root system does it have?',
    tag: 'Golden Rule',
    ask: 'Whether you trust <strong>leaf shape</strong> (“broad”) or the <strong>actual vein pattern</strong> (“parallel”) to trigger the Golden Rule.',
    think: '1. Ignore the word “broad” — that’s a decoy.<br/>2. Lock onto the real clue: <em>straight side-by-side = parallel venation</em>.<br/>3. Run the chain: Parallel → Fibrous root → 1 cotyledon (monocot).',
    ans: 'It is a <strong>monocot</strong> (like banana!) with a <strong>fibrous root</strong> system and 1 cotyledon in its seed.',
    note: '<strong>Trap:</strong> Broad leaf ≠ dicot. Always check the vein pattern, never the leaf outline!',
  },
  {
    q: 'A mango sapling is only 30 cm tall right now. Should you group it as an herb, a shrub, or a tree?',
    tag: 'Classification',
    ask: 'Whether you classify plants by <strong>current height</strong> alone or by <strong>stem nature + branching position</strong>.',
    think: '1. Height varies with age — a baby tree is still a tree!<br/>2. Check stem: woody, single main trunk.<br/>3. Check where branches will form: high up (not near the base).',
    ans: 'It is a <strong>tree</strong> (specifically a young tree sapling), because it develops a single thick woody trunk branching high above the ground.',
    note: '<strong>Note:</strong> Never classify a plant using height alone — always check stem + branching.',
  },
  {
    q: 'If you plant a desert cactus inside a rainy pond habitat, what happens and why?',
    tag: 'Habitat → Adaptation',
    ask: 'Whether you understand that adaptations are <strong>matched to one habitat</strong> — turning a superpower into a weakness somewhere else.',
    think: '1. Identify cactus adaptations: fleshy water-storing stem + spines.<br/>2. Change constraint: desert (no water) → pond (excess water + low air in roots).<br/>3. Result: roots rot and stored-water stem decays.',
    ans: 'The cactus will <strong>rot and die</strong> because its features are adapted to save water in dry soil — it cannot handle waterlogged roots or constant moisture.',
    note: '<strong>Model:</strong> Always ask <em>“Which habitat constraint did this feature solve?”</em> before predicting.',
  },
  {
    q: 'Why do both a dolphin and a fish look streamlined, even though a dolphin is a mammal?',
    tag: 'Problem → Design',
    ask: 'How <strong>identical physical constraints</strong> (moving through dense water) push different animals toward similar body shapes.',
    think: '1. What problem does water create? Strong drag / resistance.<br/>2. What shape cuts through water with least resistance? Tapered streamlined body.<br/>3. Note the difference: fish uses <em>gills</em>; dolphin breathes air via a <em>blowhole</em>.',
    ans: 'Both have a <strong>streamlined body</strong> to reduce water resistance and swim smoothly. However, fish breathe dissolved oxygen via gills while dolphins breathe air via blowholes.',
    note: '<strong>Rule:</strong> Same habitat constraint → similar outer shape (even in different animal groups).',
  },
  {
    q: 'Radish looks like a single thick white root. How can you prove without guessing whether it is a taproot or fibrous root?',
    tag: 'Test & Verify',
    ask: 'How to apply the <strong>Golden Rule backward</strong> when an unusual modified root tricks your eye.',
    think: '1. Radish is swollen to store food — looks different from a normal root.<br/>2. Notice it is ONE central tapering root with tiny side rootlets → taproot!<br/>3. Cross-check above ground: radish leaves have <em>reticulate (net-like) veins</em> → confirms dicot taproot!',
    ans: 'Radish is a <strong>modified taproot</strong> (one main central root storing food). Its <strong>reticulate leaf venation</strong> confirms it is a dicot.',
    note: '<strong>Habit:</strong> When one clue looks weird, cross-check a second clue from the Golden Rule!',
  },
];
document.getElementById('qaStudioList').innerHTML = QA_STUDIO.map(
  (it, i) => `
  <details class="q-card">
    <summary><span>Q${i + 1}. ${it.q}</span><span class="q-pill">${it.tag}</span></summary>
    <div class="q-grid">
      <div class="q-box ask"><div class="q-box-lbl">1. What it’s really asking</div>${it.ask}</div>
      <div class="q-box think"><div class="q-box-lbl">2. How to think it through</div>${it.think}</div>
      <div class="q-box ans"><div class="q-box-lbl">3. Clean answer to write</div>${it.ans}</div>
      <div class="q-box note"><div class="q-box-lbl">4. Note &amp; trap to guard</div>${it.note}</div>
    </div>
  </details>`
).join('');

// Expand/Collapse all Q&A
let allOpen = false;
document.getElementById('expandAllBtn').addEventListener('click', (e) => {
  allOpen = !allOpen;
  document.querySelectorAll('details.qa, details.q-card').forEach((d) => { d.open = allOpen; });
  e.target.textContent = allOpen ? 'Collapse All Q&A' : 'Expand All Q&A';
});
document.getElementById('printBtn').addEventListener('click', () => window.print());
