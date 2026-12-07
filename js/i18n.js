// Bilingual support: Arabic text lives in index.html, English text lives here.
// Each element with data-i18n="key" is swapped when the language changes.
const I18N_EN = {
  "nav.story": "Our Story",
  "nav.products": "Products",
  "nav.benefits": "Benefits",
  "nav.howto": "How to Brew",
  "nav.order": "Order Now",

  "hero.tagline": "From the mountain heights... to the clarity of your cup",
  "hero.lead": "Mountain sage leaves hand-picked from the hillsides of Palestine, the land of prophets and olive trees, carefully dried to bring the scent of the blessed land and the warmth of old family homes to every cup of tea.",
  "hero.cta1": "Discover Our Products",
  "hero.cta2": "The Story of the Name",

  "strip.1": "Not just sage... not just tea",
  "strip.2": "Tea with Mountain Sage",
  "strip.3": "A cup of tea that lifts your mood in a minute",

  "story.eyebrow": "A tale from our grandparents",
  "story.title": "Why is it called “Maramiya”?",
  "story.p1": "In the villages of Palestine, our elders tell a story passed down by grandmothers from generation to generation: that the name <strong>Maramiya</strong> (sage) comes from <strong>the Virgin Mary</strong> (Maryam), mother of Jesus Christ (Isa), peace be upon him.",
  "story.quote": "It is said that when Mary was giving birth to Christ, she held this gentle plant and wiped her brow with its leaves, finding in it comfort and calm… She blessed it, and from that day on it carried her name: <span>Maramiya</span>.",
  "story.p2": "Ever since, sage has been a companion of the Palestinian home: picked from the mountains, hung to dry in the shade of the house, added to a cup of tea after lunch and on long winter evenings, and offered to guests as a sign of generosity and warmth.",
  "story.note": "At <strong>Maramiya Al Ola</strong> we carry this story forward and share it with you just as our grandparents knew it: authentic mountain sage from the Holy Land, with a pure flavour and an aroma that takes you back home.",

  "products.title": "Choose Your Favourite Cup",
  "products.sub": "Two products, one origin: carefully selected Palestinian mountain sage.",

  "p1.badge": "Tea Bags",
  "p1.title": "Tea with Mountain Sage",
  "p1.sub": "شاي مع مرمية جبلية",
  "p1.desc": "A balanced blend of premium black tea and mountain sage leaves, packed in ready-to-use tea bags. An authentic Palestinian cup of tea with no effort — “not just sage, not just tea”.",
  "p1.l1": "Black tea + mountain sage in one bag",
  "p1.l2": "Ready in 3–4 minutes",
  "p1.l3": "Perfect for home, office and travel",

  "p2.badge": "40 g",
  "p2.title": "Maramiya Al Ola — Mountain Sage",
  "p2.sub": "مرمية العُلا — مرمية جبلية ٤٠ غم",
  "p2.desc": "Naturally dried mountain sage leaves, 100% with no additives. Add it to your tea the way you like it, or brew it on its own as a warm herbal infusion. From the mountain heights... to the clarity of your cup.",
  "p2.l1": "Whole, naturally dried sage leaves",
  "p2.l2": "Net weight: 40 grams",
  "p2.l3": "For tea, or as a herbal infusion on its own",

  "benefits.eyebrow": "Wisdom of our ancestors",
  "benefits.title": "Benefits of Sage",
  "benefits.sub": "Sage has been part of Palestinian folk remedies for hundreds of years. These are its best-known traditional uses:",
  "b1.t": "Soothes the Stomach",
  "b1.d": "Traditionally enjoyed after meals to help digestion and ease bloating.",
  "b2.t": "Rich in Antioxidants",
  "b2.d": "Its leaves contain natural antioxidant compounds such as rosmarinic acid.",
  "b3.t": "Calms the Throat",
  "b3.d": "A warm infusion is a winter companion, and is used as a gargle to soothe the throat.",
  "b4.t": "Lifts the Mood",
  "b4.d": "Its aroma and the warmth of the cup bring a feeling of comfort and relaxation.",
  "b5.t": "Fresh Breath",
  "b5.d": "Used since ancient times to freshen breath and care for the gums, thanks to its aromatic oils.",
  "b6.t": "Clear Mind",
  "b6.d": "Its scientific name <em>Salvia</em> comes from the Latin for “to heal”, and it has long been linked with focus and memory.",
  "benefits.disclaimer": "* The information above is based on traditional and folk uses and is not a substitute for medical advice. Enjoy in moderation; pregnant or breastfeeding women and anyone taking medication should consult a doctor before use.",

  "howto.eyebrow": "How to Brew",
  "howto.title": "How to Make a Cup of Sage Tea",
  "tab.bags": "Tea with Sage (Bags)",
  "tab.leaves": "Sage with Tea (Teapot)",
  "tab.pure": "Sage Infusion Only",

  "s.bags.1t": "Boil the water",
  "s.bags.1d": "Bring fresh water to the boil.",
  "s.bags.2t": "Add the bag",
  "s.bags.2d": "Place one “Tea with Mountain Sage” bag in your glass and pour the hot water over it.",
  "s.bags.3t": "Wait 3–4 minutes",
  "s.bags.3d": "Cover the glass to keep the sage’s aromatic oils in, then remove the bag.",
  "s.bags.4t": "Sweeten & enjoy",
  "s.bags.4d": "Add sugar to taste… and let the cup lift your mood in a minute.",

  "s.leaves.1t": "Make the tea",
  "s.leaves.1d": "Boil water in the teapot and add black tea as usual (one teaspoon per cup).",
  "s.leaves.2t": "Turn off the heat",
  "s.leaves.2d": "Once the tea has boiled, turn off the heat — sage should never be boiled, or it turns bitter.",
  "s.leaves.3t": "Add the sage",
  "s.leaves.3d": "Add 3–4 leaves of Maramiya Al Ola to the teapot (or two leaves per cup).",
  "s.leaves.4t": "Cover for 3–5 minutes",
  "s.leaves.4d": "Cover the teapot to let the sage steep, then pour and sweeten to taste.",

  "s.pure.1t": "Boil the water",
  "s.pure.1d": "Boil a cup of water, then let it rest for a minute.",
  "s.pure.2t": "Add the sage",
  "s.pure.2d": "Put a teaspoon of sage leaves (4–5 leaves) in the cup.",
  "s.pure.3t": "Steep 5 minutes",
  "s.pure.3d": "Cover the cup, let it steep for 5 minutes, then strain.",
  "s.pure.4t": "Your way",
  "s.pure.4d": "Sweeten with honey and add a slice of lemon for a refreshing twist.",

  "howto.tip": "<strong>Grandma’s secret:</strong> never boil sage leaves in the water — add them after boiling and cover the pot, so they keep their aroma and pure flavour without bitterness.",

  "land.title": "From the Holy Land to Your Home",
  "land.text": "From the mountains where the prophets walked, under the Palestinian sun and breeze, sage grows wild on the hillsides among the rocks and olive trees. We pick it in its season and dry it the traditional way, so it reaches you as pure as nature made it.",
  "land.s1": "100%",
  "land.s1d": "Natural sage",
  "land.s2": "Mountain",
  "land.s2d": "From the hills of Palestine",
  "land.s3": "Traditional",
  "land.s3d": "Shade-dried",

  "contact.title": "Let Sage Be a Guest in Your Home",
  "contact.text": "For orders, wholesale, or to find where to buy — contact us directly.",
  "contact.whatsapp": "WhatsApp",
  "contact.instagram": "Instagram",
  "form.name": "Name",
  "form.phone": "Phone number",
  "form.product": "Product",
  "form.opt1": "Tea with Mountain Sage (bags)",
  "form.opt2": "Maramiya Al Ola — Mountain Sage 40 g",
  "form.opt3": "Both",
  "form.qty": "Quantity",
  "form.submit": "Send Order via WhatsApp",

  "footer.copy": "Maramiya Al Ola. All rights reserved."
};

const I18N_AR = {};
document.querySelectorAll("[data-i18n]").forEach((el) => {
  I18N_AR[el.dataset.i18n] = el.innerHTML;
});

function setLanguage(lang) {
  const dict = lang === "en" ? I18N_EN : I18N_AR;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = dict[el.dataset.i18n];
    if (v !== undefined) el.innerHTML = v;
  });
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
  document.querySelectorAll("[data-lang-label]").forEach((s) =>
    s.classList.toggle("is-active", s.dataset.langLabel === lang)
  );
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

function currentLanguage() {
  return document.documentElement.lang === "en" ? "en" : "ar";
}

(function initLanguage() {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  setLanguage(fromUrl === "en" || fromUrl === "ar" ? fromUrl : saved || "ar");
  document.querySelector(".lang-switch").addEventListener("click", () =>
    setLanguage(currentLanguage() === "en" ? "ar" : "en")
  );
})();
