# SaySpace Client Design Expectations Questionnaire — Full Solution

## 1) Concise product spec (screens + components)

**Screen 0 — Welcome**
- Hero intro with SaySpace journey micro-accordion.
- Project snapshot cards: project type, home type, city.
- Decision confidence selector (Decisive / Exploring / Not sure).
- Save & resume module (auto-save local + email link trigger).

**Screen 1 — Lifestyle & Vision**
- Style inspirations chips + text area.
- Wellness concerns chips.
- Lighting quality chips (interactive lighting mood).
- Room relationship/adjacency chips.
- Centralized AC selector, smart security selector.
- Timeline constraints textarea.
- Availability chips + sample preference chips.
- Curated gallery tiles + upload zone (12 uploads with tag chips).

**Screen 2 — Design Philosophy Explorer**
- Style selection: up to 2 “Feels like me”, up to 2 “Not me”.
- Element preferences: lines, materials, color energy, lighting mood.
- Mini “Learn” cards for Minimalism, Japandi, Modern Luxury, Classic, Industrial.
- See examples gallery.

**Screen 3 — Space Planning & Function**
- Planning approach (Open/Zoned/Balanced).
- Storage strategy (hidden/display/mixed).
- Home office and flexible space selector.
- Room-by-room module with quick requirements + TV size input for living/family.
- Kitchen typology with cooking intensity + ventilation.
- Utility + pooja room text fields.
- Civil changes checklist + upload note.
- Balcony use + safety additions.
- Furniture, artwork, planned pieces + dimension notes.

**Screen 4 — Materials, Finishes & Preferences**
- Color preference, texture choice.
- Bedroom preferences + reading light preference.
- Locker/secure storage notes.
- Ambiance preference.
- Flooring preference.
- Human-scale artifact preference.
- Pets (triggers pet-friendly advice).
- Reality check cards for veneer/laminate/PU/acrylic, light colors, gloss vs matte.

**Screen 5 — Budget, Timeline, Process & Availability**
- Budget range selector.
- Timeline urgency selector.
- Client involvement preference.
- Priority ranking list (reorderable).
- Non-negotiables & deal breakers.
- Weekday/weekend schedule chips.
- Extra notes.

**Screen 6 — Review / Design DNA**
- Celebration + confetti.
- Design DNA summary bullets.
- Style mix map + palette chips.
- Risk flags / contradiction nudges.
- Designer CRM JSON output.
- Client-friendly summary panel.

**Shared components**
- Progress indicator with time remaining.
- Section transition cards.
- Chips with spring-like scale hover.
- Learn cards with expand/collapse animation.
- Gallery tiles + upload tiles.
- Risk flag callouts.
- JSON export panel.

---

## 2) Information architecture (sections + branching rules)

**Section 0 — Welcome (30–45s)**
- Project type → required
- Home type → required
- City → optional
- Decision confidence → adjusts education density

**Section 1 — Lifestyle & Vision (2–3 min)**
- Style vision (B1)
- Inspirations/references + uploads (B2)
- Wellness concerns (B3)
- Lighting quality (B4)
- Room relationships/adjacency (B5)
- Centralized AC (B6)
- Timeline constraints (B7)
- Smart security automation (B8)
- Availability + sample preference (B9, B10)

**Branching**
- If Decision confidence = Decisive → collapse Learn cards by default.
- If Decision confidence = Not sure → expand Learn cards by default.

**Section 2 — Design Philosophy Explorer (3–4 min)**
- Primary/secondary styles + anti-styles
- Element preferences: lines, materials, color energy, lighting mood
- Educational inserts + example galleries

**Section 3 — Space Planning & Function (4–5 min)**
- Planning approach + storage strategy
- Home office + flexible spaces
- Room-by-room module (legacy A)
- Kitchen details with cooking intensity + ventilation
- Utility + pooja
- Civil changes + upload
- Balcony use + safety
- Furniture/art constraints (legacy C)

**Branching**
- If “Open kitchen” + “Heavy cooking” → nudge to consider semi-open ventilation.
- If “Existing furniture” → show dimension field.

**Section 4 — Materials, Finishes & Preferences (3–4 min)**
- Colors, textures, bedroom preferences, locker specs
- Lighting ambiance, flooring preferences, artifact scale
- Pets and pet-friendly tips
- Reality check mini cards

**Branching**
- If pets present → highlight scratch-resistant materials.

**Section 5 — Budget, Timeline, Process & Availability (2–3 min)**
- Budget + timeline urgency
- Client involvement + priority ranking
- Non-negotiables + deal breakers
- Weekday/weekend schedule + notes

**Section 6 — Review (30–45s)**
- Design DNA summary
- Risk flags & nudges
- JSON export
- Client summary

---

## 3) Complete question bank with microcopy

### Section 0 — Welcome
1) **Project type** (New home / Renovation / Part of home / Full home)
- What this means: sets scope and effort.
- Trade-off: larger scope can extend timeline.
- Designer tip: list any fixed rooms or spaces.

2) **Home type** (Apartment / Villa / Penthouse)
- What this means: affects building constraints.
- Trade-off: villas allow more civil changes.
- Designer tip: mention any society restrictions.

3) **City** (text)
- What this means: guides supplier options.
- Trade-off: certain finishes vary by region.
- Designer tip: include multiple locations if relocating.

4) **Decision confidence** (Decisive / Exploring / Not sure)
- What this means: adjusts education density.
- Trade-off: exploring takes more review rounds.
- Designer tip: share where you want guidance.

---

### Section 1 — Lifestyle & Vision (Legacy B)
1) **Overall theme/design style envisioned**
- What this means: anchors the moodboard.
- Trade-off: precise themes can reduce flexibility.
- Designer tip: pick one dominant theme.

2) **Inspirations/references/styles drawn to**
- What this means: fuels the reference board.
- Trade-off: too many references can dilute clarity.
- Designer tip: share 3–5 strongest references.

3) **Health/wellness concerns**
- What this means: impacts materials + ventilation.
- Trade-off: low-VOC options can be pricier.
- Designer tip: mention sensitivities (dust, mold, allergens).

4) **Quality of light desired**
- What this means: sets lighting layers + fixture plan.
- Trade-off: moody rooms need more task lights.
- Designer tip: pick one hero “mood” room.

5) **Room relationships & adjacency**
- What this means: directs the layout flow.
- Trade-off: privacy reduces open social zones.
- Designer tip: choose top 2 adjacency priorities.

6) **Centralised AC preference**
- What this means: affects ceiling + duct planning.
- Trade-off: more planning needed for hidden services.
- Designer tip: decide early to align with lighting.

7) **Timeline constraints/concerns**
- What this means: determines level of custom work.
- Trade-off: fast timelines limit bespoke joinery.
- Designer tip: list immovable dates.

8) **Smart home automation for security**
- What this means: influences wiring and device selection.
- Trade-off: additional hardware needs upkeep.
- Designer tip: choose the most critical zones first.

9) **Availability for selections/meetings/site visits**
- What this means: sets the project cadence.
- Trade-off: fewer visits = fewer custom samples.
- Designer tip: pick one key phase for deep involvement.

10) **Preference: on-site vs factory vs showroom**
- What this means: determines sample workflows.
- Trade-off: showroom visits can take more time.
- Designer tip: choose the mode that reduces decision fatigue.

---

### Section 2 — Design Philosophy Explorer
1) **Styles that feel like me (select up to 2)**
- What this means: establishes primary aesthetic.
- Trade-off: multiple styles require stronger curation.
- Designer tip: pick one core style + one accent.

2) **Styles that are not me (select up to 2)**
- What this means: avoids misalignment.
- Trade-off: strict exclusions can limit exploration.
- Designer tip: include a “hard no” for clarity.

3) **Lines & detailing (clean/layered/ornate)**
- What this means: affects joinery profile.
- Trade-off: ornate detailing raises craftsmanship time.
- Designer tip: clean lines reduce maintenance.

4) **Material preferences (multi-select)**
- What this means: guides surface selection.
- Trade-off: specialty materials add lead time.
- Designer tip: balance one hero with two supporting materials.

5) **Color energy (neutral/accent/color-forward)**
- What this means: drives palette intensity.
- Trade-off: color-forward schemes require more coordination.
- Designer tip: anchor with neutrals for longevity.

6) **Lighting mood (warm/bright/dramatic)**
- What this means: sets emotional tone.
- Trade-off: dramatic lighting needs more fixtures.
- Designer tip: layer ambient + task + accent.

---

### Section 3 — Space Planning & Function (Legacy A + D + C)
**3.1 High-level planning**
1) **Open vs zoned vs balanced plan**
- What this means: impacts flow and privacy.
- Trade-off: open layouts reduce acoustic privacy.
- Designer tip: choose balanced if you host and need quiet.

2) **Storage preference**
- What this means: determines visual calm.
- Trade-off: hidden storage reduces open display.
- Designer tip: mix open and closed for personality.

3) **Home office/study/multi-purpose** (D1)
- What this means: reserves a focused work zone.
- Trade-off: dedicated office reduces social space.
- Designer tip: consider convertible work zones.

4) **Flexible/convertible spaces** (D2)
- What this means: allows guest/playroom flexibility.
- Trade-off: flexibility can limit built-ins.
- Designer tip: modular furniture helps.

**3.2 Room-by-room basic requirements (Legacy A)**
1) Entrance lobby: shoe storage vs mural wall
- What this means: sets entry experience.
- Trade-off: shoe storage reduces open wall art.
- Designer tip: combine hidden storage + art niche.

2) Formal living: TV required + size
- What this means: anchors viewing layout.
- Trade-off: TV placement affects wall finish.
- Designer tip: consider concealed TV panels.

3) Dining: requirements
- What this means: guides table sizing + circulation.
- Trade-off: larger tables reduce open space.
- Designer tip: clarify seating count.

4) Kitchen: Open/Semi-open/Closed + cooking intensity + ventilation
- What this means: sets layout, smell control, privacy.
- Trade-off: open kitchens need stronger ventilation.
- Designer tip: semi-open balances social + practical.

5) Utility: extras beyond dishwasher + washing machine
- What this means: informs storage and service lines.
- Trade-off: more appliances require more utility space.
- Designer tip: share appliance dimensions.

6) Pooja room: any provision needed?
- What this means: dictates niche vs dedicated room.
- Trade-off: dedicated rooms require more space.
- Designer tip: mention preferred direction if any.

7) Bedroom 1: requirements
- What this means: captures guest/child needs.
- Trade-off: more built-ins reduce floor area.
- Designer tip: note usage (guest, child, parent).

8) Family room: TV size + swing/diwan etc.
- What this means: defines seating and activity zone.
- Trade-off: swings need ceiling support.
- Designer tip: note if you want a multipurpose lounge.

9) Master bedroom: requirements
- What this means: sets storage + ambiance.
- Trade-off: larger wardrobes require more wall space.
- Designer tip: identify must-have storage categories.

10) Bedroom 2: requirements
- What this means: supports flexibility in layout.
- Trade-off: extra storage reduces openness.
- Designer tip: mention future needs.

11) Bedroom 3: requirements
- What this means: plans for guest/child/study use.
- Trade-off: multi-use rooms need adaptable layouts.
- Designer tip: choose convertible furniture.

12) Civil changes needed
- What this means: indicates feasibility, approvals.
- Trade-off: civil work extends timeline.
- Designer tip: upload marked plan if available.

**3.3 Balcony & openings (Legacy D3, D4)**
1) Balcony use plans
- What this means: guides finishes + seating.
- Trade-off: heavy use needs durable materials.
- Designer tip: mention weather exposure.

2) Mosquito mesh / safety additions
- What this means: informs window/balcony detailing.
- Trade-off: safety grills affect facade aesthetics.
- Designer tip: choose finishes matching frames.

**3.4 Furniture & decor constraints (Legacy C)**
1) Existing furniture to retain/reuse
- What this means: design around key pieces.
- Trade-off: limits palette & layout.
- Designer tip: share dimensions.

2) Artwork/sculptures/decor to incorporate
- What this means: influences scale + lighting.
- Trade-off: large art needs clear walls.
- Designer tip: note lighting needs.

3) Specific furniture pieces planning to include
- What this means: informs layout anchors.
- Trade-off: fixed furniture reduces flexibility.
- Designer tip: share sizes or brand references.

---

### Section 4 — Materials, Finishes & Preferences (Legacy E)
1) Color preference: strong/subtle/sober
- What this means: sets palette intensity.
- Trade-off: strong colors show wear sooner.
- Designer tip: keep bold colors in low-touch zones.

2) Texture choice: light/heavy
- What this means: defines tactile feel.
- Trade-off: heavy textures can trap dust.
- Designer tip: pair textured walls with smooth floors.

3) Bedroom preferences + reading lights
- What this means: impacts wardrobe + bedside layout.
- Trade-off: soft furnishings need upkeep.
- Designer tip: plan layered lighting.

4) Locker/secure storage specifications
- What this means: influences cabinetry depth.
- Trade-off: secure storage adds cost.
- Designer tip: list valuables by category.

5) Ambiance preference: warm/white/dim
- What this means: lighting temperature strategy.
- Trade-off: warm light may feel less bright.
- Designer tip: blend warm ambient + neutral task lights.

6) Flooring preference
- What this means: base material for home.
- Trade-off: stones require more maintenance.
- Designer tip: choose texture for slip resistance.

7) Human-scale artifacts preference
- What this means: scale of decor elements.
- Trade-off: oversized art needs clear walls.
- Designer tip: mix one hero piece + smaller accents.

8) Pets currently/planning
- What this means: guides scratch-resistant finishes.
- Trade-off: some materials are less pet-friendly.
- Designer tip: use performance fabrics.

---

### Section 5 — Budget, Timeline, Process & Availability (Legacy B7, B9, B10, F)
1) Budget range
- What this means: informs finish selection.
- Trade-off: tight budgets reduce custom work.
- Designer tip: share per sq ft range if unsure.

2) Timeline urgency
- What this means: sets procurement strategy.
- Trade-off: fast timelines reduce bespoke detailing.
- Designer tip: share immovable dates.

3) Client involvement
- What this means: establishes collaboration cadence.
- Trade-off: more involvement can extend approval time.
- Designer tip: choose one deep-collaboration milestone.

4) Priority ranking (drag/drop)
- What this means: aligns decision hierarchy.
- Trade-off: prioritizing speed can affect custom options.
- Designer tip: keep top 2 priorities clear.

5) Non-negotiables + deal breakers
- What this means: protects against misalignment.
- Trade-off: strict constraints narrow options.
- Designer tip: list 1–2 essentials.

6) Availability schedule (weekday/weekend blocks)
- What this means: guides meeting planning.
- Trade-off: limited windows slow approvals.
- Designer tip: choose consistent time blocks.

7) Extra notes
- What this means: captures anything missed.
- Trade-off: none.
- Designer tip: include partner preferences.

---

## 4) JSON schema + sample filled JSON output

**Schema (simplified)**
```json
{
  "client_profile": {
    "household": "string",
    "lifestyle": ["string"],
    "vibe_words": ["string"],
    "decision_confidence": "Decisive|Exploring|Not sure"
  },
  "style_direction": {
    "primary_style": "string",
    "secondary_style": "string",
    "anti_styles": ["string"],
    "element_preferences": {
      "lines": "string",
      "materials": ["string"],
      "color_energy": "string",
      "lighting_mood": "string"
    }
  },
  "space_requirements": {
    "room_by_room_needs": {"room": "string"},
    "storage": "string",
    "kitchen": {
      "typology": "string",
      "cooking_intensity": "string",
      "ventilation": "string"
    },
    "living": {"tv_size": "string"},
    "bedrooms": {
      "master": "string",
      "bedroom2": "string",
      "bedroom3": "string"
    },
    "balcony": {"use": "string", "safety_additions": ["string"]},
    "office": "string",
    "flexibility": "string",
    "civil_changes": ["string"]
  },
  "furniture_art": {
    "retain_items": "string",
    "planned_items": "string",
    "artworks": "string",
    "dimension_notes": "string"
  },
  "preferences": {
    "colors": "string",
    "textures": "string",
    "lighting_ambiance": "string",
    "flooring": ["string"],
    "bedroom_prefs": ["string"],
    "locker_specs": "string",
    "artifacts_scale": "string",
    "pets": "string"
  },
  "constraints": {
    "keep_existing": true,
    "timeline": "string",
    "budget_range": "string",
    "process_preferences": "string",
    "availability": {
      "weekdays": ["string"],
      "weekends": ["string"],
      "meeting_modes": ["string"],
      "sample_preference": "string"
    }
  },
  "references": {
    "selected_gallery_images": ["string"],
    "uploaded_images": [{"id": "string", "url": "string", "tag": "love|maybe|no"}]
  },
  "notes": {
    "non_negotiables": "string",
    "deal_breakers": "string",
    "extra_notes": "string"
  },
  "risk_flags": {
    "contradictions_detected": ["string"],
    "suggested_nudges": ["string"]
  }
}
```

**Sample output (abridged)**
```json
{
  "client_profile": {
    "household": "Renovation",
    "lifestyle": ["Kitchen connected to dining", "Parents can see kids play"],
    "vibe_words": ["Neutral base", "Warm ambient", "Light"],
    "decision_confidence": "Exploring"
  },
  "style_direction": {
    "primary_style": "Japandi",
    "secondary_style": "Modern Luxury",
    "anti_styles": ["Industrial"],
    "element_preferences": {
      "lines": "Clean",
      "materials": ["Natural wood", "Stone / marble"],
      "color_energy": "Neutral base",
      "lighting_mood": "Warm ambient"
    }
  },
  "space_requirements": {
    "room_by_room_needs": {
      "entranceLobby": "Shoe storage + niche art",
      "formalLiving": "TV wall + lounge seating"
    },
    "storage": "Mixed",
    "kitchen": {
      "typology": "Semi-open",
      "cooking_intensity": "Heavy cooking",
      "ventilation": "High suction + fresh air"
    },
    "balcony": {"use": "Morning coffee", "safety_additions": ["Mosquito mesh"]}
  },
  "preferences": {
    "colors": "Subtle",
    "textures": "Light",
    "lighting_ambiance": "Warm",
    "flooring": ["Engineered wood"],
    "pets": "No pets"
  },
  "constraints": {
    "keep_existing": true,
    "timeline": "Need within 6 months",
    "budget_range": "Balanced",
    "process_preferences": "Balanced"
  },
  "risk_flags": {
    "contradictions_detected": ["Open kitchen + heavy cooking suggests semi-open with strong ventilation."],
    "suggested_nudges": ["Quick note: Open kitchen + heavy cooking suggests semi-open with strong ventilation."]
  }
}
```

---

## 5) Prototype code
- React single-page wizard with progress indicator, time estimate, auto-save to localStorage.
- Animated chips, learn cards with expand/collapse, and completion confetti.
- Conflict detection with friendly nudge callouts.
- JSON export panel and client-facing summary.
- Upload UI (up to 12 images) with tagging.

---

## 6) Placeholder gallery dataset JSON
- Included as `src/data/gallery.json` with `{ id, category, style_tags, color_tags, room_tags, url_placeholder }` entries.

---

## 7) Notes on plugging in real images later
- Replace `url_placeholder` with actual asset URLs (CDN or S3).
- Add real image metadata (photographer/source, rights).
- Expand gallery entries to include `thumbnail_url` and `dominant_colors`.
- Integrate tagging filters (style, room, palette) using the `style_tags`, `room_tags`, and `color_tags` arrays.
- If using Pinterest, store source links and enforce attribution policies.
