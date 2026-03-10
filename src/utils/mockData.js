// ============================================================
// MOCK DATA – usato come fallback quando il backend non risponde
// Le immagini sono in public/images/
// ============================================================

export const mockProducts = [
  // ─── VIDEOGIOCHI ───────────────────────────────────────────
  {
    id: 1,
    slug: "chrono-trigger-snes",
    name: "Chrono Trigger",
    description: "Capolavoro RPG per Super Nintendo. Viaggia nel tempo con Crono e i suoi amici per salvare il mondo da Lavos.",
    price: 89.99,
    discounted_price: null,
    stock: 3,
    category: "Videogiochi",
    platform: "SNES",
    brand: "Square",
    cover_image: "chrono_trigger_snes_cover.jpg",
  },
  {
    id: 2,
    slug: "crash-bandicoot-ps1",
    name: "Crash Bandicoot",
    description: "Il marsupiale più folle di sempre torna su PS1. Spin, salti e casse da distruggere in 3D.",
    price: 34.99,
    discounted_price: 5.00,
    stock: 7,
    category: "Videogiochi",
    platform: "PlayStation",
    brand: "Sony",
    cover_image: "crash_bandicoot_ps1_cover.jpg",
  },
  {
    id: 3,
    slug: "final-fantasy-vii-ps1",
    name: "Final Fantasy VII",
    description: "Il leggendario JRPG che ha cambiato la storia dei videogiochi. Cloud, Sephiroth e Midgar ti aspettano.",
    price: 59.99,
    discounted_price: null,
    stock: 2,
    category: "Videogiochi",
    platform: "PlayStation",
    brand: "Square",
    cover_image: "final_fantasy_vii_ps1_cover.jpg",
  },
  {
    id: 4,
    slug: "metal-gear-solid-ps1",
    name: "Metal Gear Solid",
    description: "Snake deve infiltrarsi a Shadow Moses per neutralizzare i FOXHOUND. Azione stealth al massimo livello.",
    price: 44.99,
    discounted_price: null,
    stock: 5,
    category: "Videogiochi",
    platform: "PlayStation",
    brand: "Konami",
    cover_image: "metal_gear_solid_ps1_cover.jpg",
  },
  {
    id: 5,
    slug: "mario-kart-ds",
    name: "Mario Kart DS",
    description: "Sfida i tuoi amici in multiplayer wireless. Piste classiche e nuove in un mix esplosivo su Nintendo DS.",
    price: 29.99,
    discounted_price: 4.99,
    stock: 10,
    category: "Videogiochi",
    platform: "Nintendo DS",
    brand: "Nintendo",
    cover_image: "mario_kart_ds_cover.jpg",
  },
  {
    id: 6,
    slug: "new-super-mario-bros-ds",
    name: "New Super Mario Bros",
    description: "Il classico platform di Mario rivisitato per Nintendo DS. Mondi, boss e segreti da scoprire in 2D.",
    price: 24.99,
    discounted_price: null,
    stock: 8,
    category: "Videogiochi",
    platform: "Nintendo DS",
    brand: "Nintendo",
    cover_image: "new_super_mario_bros_ds_cover.jpg",
  },
  {
    id: 7,
    slug: "super-mario-3d-land-3ds",
    name: "Super Mario 3D Land",
    description: "Mario in 3D su Nintendo 3DS! Raccolta di stelle, tanooki suit e livelli creativi in abbondanza.",
    price: 27.99,
    discounted_price: null,
    stock: 6,
    category: "Videogiochi",
    platform: "Nintendo 3DS",
    brand: "Nintendo",
    cover_image: "super_mario_3d_land_3ds_cover.jpg",
  },
  {
    id: 8,
    slug: "zelda-link-past-snes",
    name: "The Legend of Zelda: A Link to the Past",
    description: "Uno degli Zelda più amati di sempre. Esplora Hyrule in 2D e sconfiggi Ganon nel Dark World.",
    price: 79.99,
    discounted_price: 10.00,
    stock: 4,
    category: "Videogiochi",
    platform: "SNES",
    brand: "Nintendo",
    cover_image: "zelda_link_past_snes_cover.jpg",
  },
  {
    id: 9,
    slug: "zelda-ocarina-time-3d",
    name: "Zelda: Ocarina of Time 3D",
    description: "La versione rimasterizzata del capolavoro N64 su Nintendo 3DS. Grafica migliorata, gameplay intatto.",
    price: 32.99,
    discounted_price: null,
    stock: 5,
    category: "Videogiochi",
    platform: "Nintendo 3DS",
    brand: "Nintendo",
    cover_image: "zelda_ocarina_time_3d_cover.jpg",
  },
  {
    id: 10,
    slug: "space-invaders-gb",
    name: "Space Invaders",
    description: "Il classico arcade degli alieni in versione Game Boy. Difendi la Terra dagli invasori dallo spazio.",
    price: 19.99,
    discounted_price: null,
    stock: 12,
    category: "Videogiochi",
    platform: "Game Boy",
    brand: "Taito",
    cover_image: "space_invaders_gb_cover.jpg",
  },
  // ─── POKÉMON ────────────────────────────────────────────────
  {
    id: 11,
    slug: "pokemon-rosso-gb",
    name: "Pokémon Rosso",
    description: "Cattura, allena e combatti con i tuoi Pokémon preferiti. L'edizione originale per Game Boy.",
    price: 49.99,
    discounted_price: null,
    stock: 3,
    category: "Videogiochi",
    platform: "Game Boy",
    brand: "Nintendo",
    cover_image: "pokemon_rosso_gb_cover.jpg",
  },
  {
    id: 12,
    slug: "pokemon-blu-gb",
    name: "Pokémon Blu",
    description: "La versione alternativa al Rosso con Pokémon esclusivi. Inizia la tua avventura a Biancavilla.",
    price: 49.99,
    discounted_price: null,
    stock: 4,
    category: "Videogiochi",
    platform: "Game Boy",
    brand: "Nintendo",
    cover_image: "pokemon_blu_gb_cover.jpg",
  },
  {
    id: 13,
    slug: "pokemon-oro-gbc",
    name: "Pokémon Oro",
    description: "Esplora Johto e Kanto con Pokémon di seconda generazione. Include il ciclo giorno/notte.",
    price: 54.99,
    discounted_price: 5.00,
    stock: 5,
    category: "Videogiochi",
    platform: "Game Boy Color",
    brand: "Nintendo",
    cover_image: "pokemon_oro_gbc.jpg",
  },
  {
    id: 14,
    slug: "pokemon-argento-gbc",
    name: "Pokémon Argento",
    description: "Gemella dell'edizione Oro con Pokémon esclusivi. Il leggendario Lugia ti aspetta.",
    price: 54.99,
    discounted_price: null,
    stock: 3,
    category: "Videogiochi",
    platform: "Game Boy Color",
    brand: "Nintendo",
    cover_image: "pokemon_argento_gbc_cover.jpg",
  },
  {
    id: 15,
    slug: "pokemon-cristallo-gbc",
    name: "Pokémon Cristallo",
    description: "La versione definitiva della seconda generazione con la protagonista femmina e animazioni migliorate.",
    price: 69.99,
    discounted_price: null,
    stock: 2,
    category: "Videogiochi",
    platform: "Game Boy Color",
    brand: "Nintendo",
    cover_image: "pokemon_cristallo_gbc_cover.jpg",
  },
  {
    id: 16,
    slug: "pokemon-rubino-gba",
    name: "Pokémon Rubino",
    description: "Benvenuti a Hoenn! Terza generazione con nuove meccaniche, abilità e Pokémon da scoprire.",
    price: 44.99,
    discounted_price: 4.99,
    stock: 6,
    category: "Videogiochi",
    platform: "Game Boy Advance",
    brand: "Nintendo",
    cover_image: "pokemon_rubini_gba_cover.jpg",
  },
  {
    id: 17,
    slug: "pokemon-zaffiro-gba",
    name: "Pokémon Zaffiro",
    description: "L'edizione gemella di Rubino con Kyogre come leggendario. Salva gli oceani di Hoenn.",
    price: 44.99,
    discounted_price: null,
    stock: 5,
    category: "Videogiochi",
    platform: "Game Boy Advance",
    brand: "Nintendo",
    cover_image: "pokemon_zaffiro_gba_cover.jpg",
  },
  {
    id: 18,
    slug: "pokemon-smeraldo-gba",
    name: "Pokémon Smeraldo",
    description: "La versione definitiva di Hoenn con la Battle Frontier e Rayquaza come leggendario.",
    price: 59.99,
    discounted_price: null,
    stock: 2,
    category: "Videogiochi",
    platform: "Game Boy Advance",
    brand: "Nintendo",
    cover_image: "pokemon_smeraldo_gba_cover.jpg",
  },
  {
    id: 19,
    slug: "pokemon-diamante-ds",
    name: "Pokémon Diamante",
    description: "Quarta generazione in Sinnoh. Online battles, Pokétch e un nuovo cast di Pokémon su DS.",
    price: 39.99,
    discounted_price: null,
    stock: 7,
    category: "Videogiochi",
    platform: "Nintendo DS",
    brand: "Nintendo",
    cover_image: "pokemon_diamante_ds_cover.jpg",
  },
  {
    id: 20,
    slug: "pokemon-perla-ds",
    name: "Pokémon Perla",
    description: "L'edizione gemella con Palkia come leggendario. Esplora Sinnoh e cattura tutti i Pokémon.",
    price: 39.99,
    discounted_price: null,
    stock: 6,
    category: "Videogiochi",
    platform: "Nintendo DS",
    brand: "Nintendo",
    cover_image: "pokemon_perla_gb_ds_cover.jpg",
  },
  {
    id: 21,
    slug: "pokemon-verde-gb",
    name: "Pokémon Verde",
    description: "La rarissima edizione giapponese originale di Pokémon. Un pezzo da collezionisti.",
    price: 99.99,
    discounted_price: null,
    stock: 1,
    category: "Videogiochi",
    platform: "Game Boy",
    brand: "Nintendo",
    cover_image: "pokemon_verde_gb_cover.jpg",
  },
  {
    id: 22,
    slug: "pokemon-x-3ds",
    name: "Pokémon X",
    description: "Prima generazione in 3D su Nintendo 3DS. Esplora Kalos e scopri la Megaevoluzione.",
    price: 34.99,
    discounted_price: 5.00,
    stock: 8,
    category: "Videogiochi",
    platform: "Nintendo 3DS",
    brand: "Nintendo",
    cover_image: "pokemon_x_3ds_cover.jpg",
  },
];

// ─── HELPERS ────────────────────────────────────────────────

/** Restituisce tutti i prodotti */
export function getAllProducts() {
  return mockProducts;
}

/** Filtra per categoria */
export function getProductsByCategory(category) {
  return mockProducts.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );
}

/** Cerca un prodotto per slug */
export function getProductBySlug(slug) {
  return mockProducts.find((p) => p.slug === slug) || null;
}

/** Restituisce i prodotti scontati */
export function getDiscountedProducts() {
  return mockProducts.filter(
    (p) => p.discounted_price !== null && p.discounted_price > 0
  );
}

/** Restituisce le piattaforme uniche */
export function getAvailablePlatforms() {
  const platforms = [...new Set(mockProducts.map((p) => p.platform))];
  return platforms.map((name) => ({ name }));
}

/** Restituisce i brand unici */
export function getAvailableBrands() {
  const brands = [...new Set(mockProducts.map((p) => p.brand))];
  return brands.map((brand) => ({ brand }));
}
