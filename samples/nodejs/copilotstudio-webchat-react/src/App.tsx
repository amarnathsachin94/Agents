import React, { useEffect, useMemo, useState } from 'react'
import galleryData from './data/gallery.json'

type DecisionConfidence = 'Decisive' | 'Exploring' | 'Not sure'

type UploadTag = 'love' | 'maybe' | 'no'

type UploadedImage = {
  id: string
  name: string
  url: string
  tag: UploadTag
}

type FormState = {
  projectType: string
  homeType: string
  city: string
  decisionConfidence: DecisionConfidence
  styleVision: string[]
  inspirationNotes: string
  wellnessConcerns: string[]
  lightingQuality: string[]
  roomRelationships: string[]
  centralizedAc: string
  timelineNotes: string
  smartSecurity: string
  meetingAvailability: string[]
  samplePreference: string
  styleLikes: string[]
  styleDislikes: string[]
  linesPreference: string
  materialPreferences: string[]
  colorEnergy: string
  lightingMood: string
  planningApproach: string
  storagePreference: string
  officeNeed: string
  flexibleSpaces: string
  roomRequirements: Record<string, string>
  roomTvSizes: Record<string, string>
  kitchenTypology: string
  kitchenCookingIntensity: string
  kitchenVentilation: string
  utilityExtras: string
  poojaRoom: string
  civilChanges: string[]
  civilUploads: string
  balconyUse: string
  balconySafety: string[]
  retainFurniture: string
  retainDimensions: string
  artworkItems: string
  plannedFurniture: string
  colorPreference: string
  texturePreference: string
  bedroomPreferences: string[]
  bedroomLighting: string
  lockerSpecs: string
  ambiancePreference: string
  flooringPreference: string[]
  artifactScale: string
  pets: string
  budgetRange: string
  timelineUrgency: string
  involvement: string
  priorityRanking: string[]
  nonNegotiables: string
  dealBreakers: string
  weekdaySchedule: string[]
  weekendSchedule: string[]
  extraNotes: string
  uploads: UploadedImage[]
}

const defaultFormState: FormState = {
  projectType: '',
  homeType: '',
  city: '',
  decisionConfidence: 'Exploring',
  styleVision: [],
  inspirationNotes: '',
  wellnessConcerns: [],
  lightingQuality: [],
  roomRelationships: [],
  centralizedAc: '',
  timelineNotes: '',
  smartSecurity: '',
  meetingAvailability: [],
  samplePreference: '',
  styleLikes: [],
  styleDislikes: [],
  linesPreference: '',
  materialPreferences: [],
  colorEnergy: '',
  lightingMood: '',
  planningApproach: '',
  storagePreference: '',
  officeNeed: '',
  flexibleSpaces: '',
  roomRequirements: {
    entranceLobby: '',
    formalLiving: '',
    dining: '',
    bedroom1: '',
    familyRoom: '',
    masterBedroom: '',
    bedroom2: '',
    bedroom3: '',
  },
  roomTvSizes: {
    formalLiving: '',
    familyRoom: '',
  },
  kitchenTypology: '',
  kitchenCookingIntensity: '',
  kitchenVentilation: '',
  utilityExtras: '',
  poojaRoom: '',
  civilChanges: [],
  civilUploads: '',
  balconyUse: '',
  balconySafety: [],
  retainFurniture: '',
  retainDimensions: '',
  artworkItems: '',
  plannedFurniture: '',
  colorPreference: '',
  texturePreference: '',
  bedroomPreferences: [],
  bedroomLighting: '',
  lockerSpecs: '',
  ambiancePreference: '',
  flooringPreference: [],
  artifactScale: '',
  pets: '',
  budgetRange: '',
  timelineUrgency: '',
  involvement: '',
  priorityRanking: ['Aesthetics', 'Durability', 'Speed', 'Budget', 'Uniqueness', 'Maintenance'],
  nonNegotiables: '',
  dealBreakers: '',
  weekdaySchedule: [],
  weekendSchedule: [],
  extraNotes: '',
  uploads: [],
}

const sections = [
  { id: 'welcome', title: 'Welcome', est: 1 },
  { id: 'lifestyle', title: 'Lifestyle & Vision', est: 3 },
  { id: 'philosophy', title: 'Design Philosophy Explorer', est: 4 },
  { id: 'space', title: 'Space Planning & Function', est: 5 },
  { id: 'materials', title: 'Materials, Finishes & Preferences', est: 4 },
  { id: 'process', title: 'Budget, Timeline & Availability', est: 3 },
  { id: 'review', title: 'Your Design DNA', est: 1 },
]

const styleCards = [
  'Minimal',
  'Japandi',
  'Scandinavian',
  'Contemporary',
  'Modern Luxury',
  'Mid-century',
  'Industrial',
  'Classic / Neo-classical',
  'Art Deco',
  'Boho',
  'Rustic',
  'Wabi-sabi',
  'Coastal',
  'Eclectic',
]

const materialOptions = [
  'Natural wood',
  'Stone / marble',
  'Metal accents',
  'Fluted glass',
  'Cane / rattan',
  'Lacquer / high gloss',
  'Textured plaster',
]

const roomLabels: Record<string, string> = {
  entranceLobby: 'Entrance lobby',
  formalLiving: 'Formal living',
  dining: 'Dining',
  bedroom1: 'Bedroom 1',
  familyRoom: 'Family room',
  masterBedroom: 'Master bedroom',
  bedroom2: 'Bedroom 2',
  bedroom3: 'Bedroom 3',
}

const lightQualityOptions = [
  'Morning sun priority',
  'Soft ambient glow',
  'Dark, hotel-style bedrooms',
  'Layered mood lighting',
  'Bright task lighting',
]

const wellnessOptions = [
  'Allergy-safe materials',
  'Low-VOC paints',
  'Mold / moisture control',
  'Natural ventilation focus',
  'Future accessibility needs',
  'Child-safe finishes',
]

const relationshipsOptions = [
  'Kitchen connected to dining',
  'Parents can see kids play',
  'Private bedrooms away from entry',
  'Formal living separated from family space',
  'Study near living zones',
]

const civilChangeOptions = [
  'Wall removals',
  'New partitions',
  'Plumbing changes',
  'Electrical rewiring',
  'Ceiling changes',
  'Window / door shifts',
]

const balconySafetyOptions = ['Mosquito mesh', 'Child safety grills', 'Pet-safe railing', 'Privacy screens']

const bedroomPrefOptions = ['Soft furnishings focus', 'Minimal furniture', 'Extra storage', 'Bedside tables', 'Reading nook']

const flooringOptions = ['Marble', 'Vitrified tile', 'Handmade tile', 'Italian marble', 'Engineered wood', 'Natural stone']

const timeBlocks = ['Early morning', 'Morning', 'Afternoon', 'Evening', 'Late night']

const sectionCopy = {
  welcome: 'Let’s get the basics so we can tailor the rest. Expected time: ~15 minutes.',
  lifestyle: 'Lifestyle decisions drive layout + storage + lighting more than Pinterest.',
  philosophy: 'Select up to 2 styles that feel like you, and 2 that absolutely do not.',
  space: 'Quick room prompts now, deeper details only when needed. You can skip and come back.',
  materials: 'We’ll balance beauty with maintenance reality.',
  process: 'Set expectations early so design moves faster later.',
}

function toggleMulti(value: string, list: string[], setList: (items: string[]) => void) {
  if (list.includes(value)) {
    setList(list.filter((item) => item !== value))
  } else {
    setList([...list, value])
  }
}

function App () {
  const [stepIndex, setStepIndex] = useState(0)
  const [expandedLearn, setExpandedLearn] = useState<string | null>(null)
  const [formState, setFormState] = useState<FormState>(() => {
    const saved = window.localStorage.getItem('sayspace-questionnaire')
    return saved ? { ...defaultFormState, ...JSON.parse(saved) } : defaultFormState
  })
  const [resumeEmail, setResumeEmail] = useState('')

  useEffect(() => {
    window.localStorage.setItem('sayspace-questionnaire', JSON.stringify(formState))
  }, [formState])

  const totalTime = sections.reduce((sum, section) => sum + section.est, 0)
  const timeRemaining = sections.slice(stepIndex).reduce((sum, section) => sum + section.est, 0)
  const progress = Math.min(((stepIndex + 1) / sections.length) * 100, 100)

  const riskFlags = useMemo(() => {
    const flags: string[] = []
    const hasKidsOrPets = formState.pets.toLowerCase().includes('yes') || formState.pets.toLowerCase().includes('planning')
    if (formState.colorPreference === 'Strong' && hasKidsOrPets && formState.ambiancePreference === 'Bright white') {
      flags.push('All-white or bold color plans with kids/pets might need performance finishes and warmer lighting.')
    }
    if (formState.flooringPreference.includes('Italian marble') && formState.budgetRange.includes('Tight')) {
      flags.push('Italian marble with a tight budget may require value engineering or phased execution.')
    }
    if (formState.kitchenTypology === 'Open' && formState.kitchenCookingIntensity === 'Heavy cooking') {
      flags.push('Open kitchen + heavy cooking suggests semi-open with strong ventilation.')
    }
    return flags
  }, [formState])

  const designerSummary = useMemo(() => {
    return [
      `Primary style: ${formState.styleLikes[0] || 'TBD'}`,
      `Secondary style: ${formState.styleLikes[1] || 'TBD'}`,
      `Avoid: ${formState.styleDislikes.join(', ') || 'TBD'}`,
      `Color energy: ${formState.colorEnergy || 'TBD'}`,
      `Lighting mood: ${formState.lightingMood || 'TBD'}`,
      `Planning approach: ${formState.planningApproach || 'TBD'}`,
      `Storage: ${formState.storagePreference || 'TBD'}`,
      `Kitchen: ${formState.kitchenTypology || 'TBD'}`,
      `Budget: ${formState.budgetRange || 'TBD'}`,
      `Timeline: ${formState.timelineUrgency || 'TBD'}`,
    ]
  }, [formState])

  const exportJson = useMemo(() => {
    return {
      client_profile: {
        household: formState.projectType,
        lifestyle: formState.roomRelationships,
        vibe_words: [formState.colorEnergy, formState.lightingMood, formState.texturePreference].filter(Boolean),
        decision_confidence: formState.decisionConfidence,
      },
      style_direction: {
        primary_style: formState.styleLikes[0] || '',
        secondary_style: formState.styleLikes[1] || '',
        anti_styles: formState.styleDislikes,
        element_preferences: {
          lines: formState.linesPreference,
          materials: formState.materialPreferences,
          color_energy: formState.colorEnergy,
          lighting_mood: formState.lightingMood,
        },
      },
      space_requirements: {
        room_by_room_needs: formState.roomRequirements,
        storage: formState.storagePreference,
        kitchen: {
          typology: formState.kitchenTypology,
          cooking_intensity: formState.kitchenCookingIntensity,
          ventilation: formState.kitchenVentilation,
        },
        living: {
          tv_size: formState.roomTvSizes.formalLiving,
        },
        bedrooms: {
          master: formState.roomRequirements.masterBedroom,
          bedroom2: formState.roomRequirements.bedroom2,
          bedroom3: formState.roomRequirements.bedroom3,
        },
        balcony: {
          use: formState.balconyUse,
          safety_additions: formState.balconySafety,
        },
        office: formState.officeNeed,
        flexibility: formState.flexibleSpaces,
        civil_changes: formState.civilChanges,
      },
      furniture_art: {
        retain_items: formState.retainFurniture,
        planned_items: formState.plannedFurniture,
        artworks: formState.artworkItems,
        dimension_notes: formState.retainDimensions,
      },
      preferences: {
        colors: formState.colorPreference,
        textures: formState.texturePreference,
        lighting_ambiance: formState.ambiancePreference,
        flooring: formState.flooringPreference,
        bedroom_prefs: formState.bedroomPreferences,
        locker_specs: formState.lockerSpecs,
        artifacts_scale: formState.artifactScale,
        pets: formState.pets,
      },
      constraints: {
        keep_existing: Boolean(formState.retainFurniture),
        timeline: formState.timelineUrgency,
        budget_range: formState.budgetRange,
        process_preferences: formState.involvement,
        availability: {
          weekdays: formState.weekdaySchedule,
          weekends: formState.weekendSchedule,
          meeting_modes: formState.meetingAvailability,
          sample_preference: formState.samplePreference,
        },
      },
      references: {
        selected_gallery_images: formState.styleVision,
        uploaded_images: formState.uploads,
      },
      notes: {
        non_negotiables: formState.nonNegotiables,
        deal_breakers: formState.dealBreakers,
        extra_notes: formState.extraNotes,
      },
      risk_flags: {
        contradictions_detected: riskFlags,
        suggested_nudges: riskFlags.map((flag) => `Quick note: ${flag}`),
      },
    }
  }, [formState, riskFlags])

  const galleryTiles = galleryData.slice(0, 12)

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []).slice(0, 12 - formState.uploads.length)
    const newUploads = files.map((file) => ({
      id: `${file.name}-${Date.now()}`,
      name: file.name,
      url: URL.createObjectURL(file),
      tag: 'love' as UploadTag,
    }))
    setFormState({ ...formState, uploads: [...formState.uploads, ...newUploads] })
  }

  const handlePriorityMove = (index: number, direction: 'up' | 'down') => {
    const updated = [...formState.priorityRanking]
    const swapIndex = direction === 'up' ? index - 1 : index + 1
    if (swapIndex < 0 || swapIndex >= updated.length) return
    const temp = updated[index]
    updated[index] = updated[swapIndex]
    updated[swapIndex] = temp
    setFormState({ ...formState, priorityRanking: updated })
  }

  const handleResumeLink = () => {
    if (!resumeEmail) return
    const payload = encodeURIComponent(JSON.stringify({ email: resumeEmail, savedAt: new Date().toISOString() }))
    window.alert(`We’ll send a resume link to ${resumeEmail} (demo). Token: ${payload.slice(0, 20)}...`)
    setResumeEmail('')
  }

  return (
    <div className='app'>
      <header className='hero'>
        <div>
          <p className='eyebrow'>SaySpace · Client Design Expectations Questionnaire</p>
          <h1>Let’s shape your home’s Design DNA.</h1>
          <p className='subtitle'>A guided, premium experience that turns your preferences into moodboard + layout-ready direction.</p>
        </div>
        <div className='progress-card'>
          <div className='progress-header'>
            <span>{sections[stepIndex].title}</span>
            <span>{Math.max(timeRemaining, 1)} min left</span>
          </div>
          <div className='progress-bar'>
            <div className='progress-fill' style={{ width: `${progress}%` }} />
          </div>
          <p className='progress-note'>Estimated total time: {totalTime} minutes</p>
        </div>
      </header>

      <main>
        <section className='section-card'>
          <div className='section-header'>
            <h2>{sections[stepIndex].title}</h2>
            <p>{sectionCopy[sections[stepIndex].id as keyof typeof sectionCopy]}</p>
          </div>

          {sections[stepIndex].id === 'welcome' && (
            <div className='grid two'>
              <div className='card'>
                <h3>Project snapshot</h3>
                <div className='field'>
                  <label>Project type</label>
                  <div className='chips'>
                    {['New home', 'Renovation', 'Part of home', 'Full home'].map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.projectType === item ? 'active' : ''}`}
                        onClick={() => setFormState({ ...formState, projectType: item })}
                        aria-label={`Project type ${item}`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
                <div className='field'>
                  <label>Home type</label>
                  <div className='chips'>
                    {['Apartment', 'Villa', 'Penthouse'].map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.homeType === item ? 'active' : ''}`}
                        onClick={() => setFormState({ ...formState, homeType: item })}
                        aria-label={`Home type ${item}`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
                <div className='field'>
                  <label htmlFor='city'>City</label>
                  <input
                    id='city'
                    value={formState.city}
                    onChange={(event) => setFormState({ ...formState, city: event.target.value })}
                    placeholder='Bengaluru, Mumbai, Delhi...'
                  />
                </div>
              </div>
              <div className='card'>
                <h3>How decisive are you today?</h3>
                <p className='helper'>We’ll adjust how much education we show.</p>
                <div className='chips'>
                  {(['Decisive', 'Exploring', 'Not sure'] as DecisionConfidence[]).map((item) => (
                    <button
                      key={item}
                      className={`chip ${formState.decisionConfidence === item ? 'active' : ''}`}
                      onClick={() => setFormState({ ...formState, decisionConfidence: item })}
                      aria-label={`Decision confidence ${item}`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <div className='learn-card'>
                  <button
                    className='learn-toggle'
                    onClick={() => setExpandedLearn(expandedLearn === 'journey' ? null : 'journey')}
                    aria-expanded={expandedLearn === 'journey'}
                  >
                    The SaySpace journey
                  </button>
                  <div className={`learn-body ${expandedLearn === 'journey' ? 'open' : ''}`}>
                    <p>Questionnaire → Moodboard direction → Layout concept → 3D/renders → Materials & BOQ rationalisation → Execution support.</p>
                  </div>
                </div>
                <div className='resume-card'>
                  <label htmlFor='resume-email'>Save & resume via email link (optional)</label>
                  <div className='resume-row'>
                    <input
                      id='resume-email'
                      type='email'
                      placeholder='you@example.com'
                      value={resumeEmail}
                      onChange={(event) => setResumeEmail(event.target.value)}
                    />
                    <button className='primary' onClick={handleResumeLink}>Send link</button>
                  </div>
                  <p className='helper'>Auto-saves locally on this device too.</p>
                </div>
              </div>
            </div>
          )}

          {sections[stepIndex].id === 'lifestyle' && (
            <div className='stack'>
              <div className='card'>
                <h3>Overall theme & inspiration</h3>
                <p className='helper'>What this means: the moodboard we build will anchor on these references.</p>
                <p className='helper'>Trade-off: very specific references can limit layout flexibility.</p>
                <p className='helper'>Designer tip: mix one aspirational reference with one practical living photo.</p>
                <div className='chips'>
                  {styleCards.slice(0, 6).map((item) => (
                    <button
                      key={item}
                      className={`chip ${formState.styleVision.includes(item) ? 'active' : ''}`}
                      onClick={() => toggleMulti(item, formState.styleVision, (items) => setFormState({ ...formState, styleVision: items }))}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <textarea
                  value={formState.inspirationNotes}
                  onChange={(event) => setFormState({ ...formState, inspirationNotes: event.target.value })}
                  placeholder='Share links, references, or what you love (lighting, materials, vibe).'
                />
              </div>
              <div className='card'>
                <h3>Health & wellness concerns</h3>
                <p className='helper'>What this means: we’ll prioritize materials and ventilation accordingly.</p>
                <p className='helper'>Trade-off: low-toxicity finishes can raise costs slightly.</p>
                <p className='helper'>Designer tip: if you have allergies, mention fabric sensitivities.</p>
                <div className='chips'>
                  {wellnessOptions.map((item) => (
                    <button
                      key={item}
                      className={`chip ${formState.wellnessConcerns.includes(item) ? 'active' : ''}`}
                      onClick={() => toggleMulti(item, formState.wellnessConcerns, (items) => setFormState({ ...formState, wellnessConcerns: items }))}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div className='card'>
                <h3>Quality of light desired</h3>
                <p className='helper'>What this means: lighting layering will define the home’s mood.</p>
                <p className='helper'>Trade-off: darker rooms feel luxurious but need more task lights.</p>
                <p className='helper'>Designer tip: pick one space for dramatic lighting; keep others easy.</p>
                <div className='chips'>
                  {lightQualityOptions.map((item) => (
                    <button
                      key={item}
                      className={`chip ${formState.lightingQuality.includes(item) ? 'active' : ''}`}
                      onClick={() => toggleMulti(item, formState.lightingQuality, (items) => setFormState({ ...formState, lightingQuality: items }))}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div className='card'>
                <h3>Key relationships between rooms</h3>
                <p className='helper'>What this means: adjacency decisions shape the plan.</p>
                <p className='helper'>Trade-off: privacy reduces open, social flow.</p>
                <p className='helper'>Designer tip: prioritize only the top 2 relationships.</p>
                <div className='chips'>
                  {relationshipsOptions.map((item) => (
                    <button
                      key={item}
                      className={`chip ${formState.roomRelationships.includes(item) ? 'active' : ''}`}
                      onClick={() => toggleMulti(item, formState.roomRelationships, (items) => setFormState({ ...formState, roomRelationships: items }))}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div className='grid two'>
                <div className='card'>
                  <h3>Centralised AC preference</h3>
                  <p className='helper'>What this means: impacts ceiling depth and duct layout.</p>
                  <p className='helper'>Trade-off: centralised systems require more planning upfront.</p>
                  <p className='helper'>Designer tip: decide early to align with lighting zones.</p>
                  <div className='chips'>
                    {['Yes', 'No', 'Open to suggestion'].map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.centralizedAc === item ? 'active' : ''}`}
                        onClick={() => setFormState({ ...formState, centralizedAc: item })}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
                <div className='card'>
                  <h3>Smart home automation for security</h3>
                  <p className='helper'>What this means: wiring + device planning will be embedded.</p>
                  <p className='helper'>Trade-off: extra hardware might need maintenance.</p>
                  <p className='helper'>Designer tip: choose 2-3 critical zones for automation.</p>
                  <div className='chips'>
                    {['Essential', 'Nice to have', 'Not needed'].map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.smartSecurity === item ? 'active' : ''}`}
                        onClick={() => setFormState({ ...formState, smartSecurity: item })}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className='grid two'>
                <div className='card'>
                  <h3>Timeline constraints</h3>
                  <p className='helper'>What this means: drives how custom vs ready-made we get.</p>
                  <p className='helper'>Trade-off: faster timelines reduce custom detailing.</p>
                  <p className='helper'>Designer tip: list immovable dates (move-in, events).</p>
                  <textarea
                    value={formState.timelineNotes}
                    onChange={(event) => setFormState({ ...formState, timelineNotes: event.target.value })}
                    placeholder='Share key dates or concerns.'
                  />
                </div>
                <div className='card'>
                  <h3>Availability for material selections / site visits</h3>
                  <p className='helper'>What this means: we’ll align meetings to your rhythm.</p>
                  <p className='helper'>Trade-off: fewer visits may limit custom samples.</p>
                  <p className='helper'>Designer tip: choose one key phase to be highly involved.</p>
                  <div className='chips'>
                    {['Weekdays', 'Weekends', 'Evenings', 'Virtual only'].map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.meetingAvailability.includes(item) ? 'active' : ''}`}
                        onClick={() => toggleMulti(item, formState.meetingAvailability, (items) => setFormState({ ...formState, meetingAvailability: items }))}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                  <label className='stack-label'>Sample preference</label>
                  <div className='chips'>
                    {['On-site samples', 'Factory visit', 'Showroom visit'].map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.samplePreference === item ? 'active' : ''}`}
                        onClick={() => setFormState({ ...formState, samplePreference: item })}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className='gallery-card'>
                <div>
                  <h3>Curated inspiration gallery</h3>
                  <p className='helper'>Tap any tile to shortlist. We’ll pre-load full boards in production.</p>
                </div>
                <div className='gallery-grid'>
                  {galleryTiles.map((tile) => (
                    <button
                      key={tile.id}
                      className={`gallery-tile ${formState.styleVision.includes(tile.style_tags[0]) ? 'active' : ''}`}
                      onClick={() => toggleMulti(tile.style_tags[0], formState.styleVision, (items) => setFormState({ ...formState, styleVision: items }))}
                    >
                      <span>{tile.style_tags[0]}</span>
                      <small>{tile.category}</small>
                    </button>
                  ))}
                </div>
              </div>
              <div className='card'>
                <h3>Upload your own references (up to 12)</h3>
                <input type='file' multiple onChange={handleUpload} aria-label='Upload reference images' />
                <div className='upload-grid'>
                  {formState.uploads.map((upload) => (
                    <div key={upload.id} className='upload-tile'>
                      <img src={upload.url} alt={upload.name} />
                      <div className='upload-tag'>
                        {(['love', 'maybe', 'no'] as UploadTag[]).map((tag) => (
                          <button
                            key={tag}
                            className={upload.tag === tag ? 'active' : ''}
                            onClick={() => setFormState({
                              ...formState,
                              uploads: formState.uploads.map((item) => item.id === upload.id ? { ...item, tag } : item),
                            })}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {sections[stepIndex].id === 'philosophy' && (
            <div className='stack'>
              <div className='card'>
                <h3>Styles that feel like you (pick up to 2)</h3>
                <p className='helper'>What this means: sets the core aesthetic language.</p>
                <p className='helper'>Trade-off: too many styles can dilute the moodboard.</p>
                <p className='helper'>Designer tip: choose one foundation + one accent style.</p>
                <div className='chips'>
                  {styleCards.map((item) => (
                    <button
                      key={item}
                      className={`chip ${formState.styleLikes.includes(item) ? 'active' : ''}`}
                      onClick={() => toggleMulti(item, formState.styleLikes, (items) => setFormState({ ...formState, styleLikes: items.slice(0, 2) }))}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div className='card'>
                <h3>Styles that are not you (pick up to 2)</h3>
                <p className='helper'>What this means: helps us avoid misalignment early.</p>
                <p className='helper'>Trade-off: strict anti-styles limit experimentation.</p>
                <p className='helper'>Designer tip: include styles you dislike for clarity.</p>
                <div className='chips'>
                  {styleCards.map((item) => (
                    <button
                      key={item}
                      className={`chip ${formState.styleDislikes.includes(item) ? 'active' : ''}`}
                      onClick={() => toggleMulti(item, formState.styleDislikes, (items) => setFormState({ ...formState, styleDislikes: items.slice(0, 2) }))}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div className='grid two'>
                <div className='card'>
                  <h3>Lines & detailing</h3>
                  <p className='helper'>What this means: impacts joinery profile and trim.</p>
                  <p className='helper'>Trade-off: ornate detailing raises fabrication time.</p>
                  <p className='helper'>Designer tip: choose crisp lines if you want easy maintenance.</p>
                  <div className='chips'>
                    {['Clean', 'Layered', 'Ornate'].map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.linesPreference === item ? 'active' : ''}`}
                        onClick={() => setFormState({ ...formState, linesPreference: item })}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
                <div className='card'>
                  <h3>Color energy</h3>
                  <p className='helper'>What this means: defines palette intensity.</p>
                  <p className='helper'>Trade-off: color-forward homes need more coordination.</p>
                  <p className='helper'>Designer tip: anchor with a neutral base, then layer accents.</p>
                  <div className='chips'>
                    {['Neutral base', 'Accent-driven', 'Color-forward'].map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.colorEnergy === item ? 'active' : ''}`}
                        onClick={() => setFormState({ ...formState, colorEnergy: item })}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className='card'>
                <h3>Material preferences</h3>
                <p className='helper'>What this means: we will bias toward these finishes.</p>
                <p className='helper'>Trade-off: specialty materials increase lead times.</p>
                <p className='helper'>Designer tip: balance one hero material with two supporting ones.</p>
                <div className='chips'>
                  {materialOptions.map((item) => (
                    <button
                      key={item}
                      className={`chip ${formState.materialPreferences.includes(item) ? 'active' : ''}`}
                      onClick={() => toggleMulti(item, formState.materialPreferences, (items) => setFormState({ ...formState, materialPreferences: items }))}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div className='card'>
                <h3>Lighting mood</h3>
                <p className='helper'>What this means: sets the emotional temperature of the home.</p>
                <p className='helper'>Trade-off: dramatic lighting needs more fixtures.</p>
                <p className='helper'>Designer tip: mix ambient, accent, and task layers.</p>
                <div className='chips'>
                  {['Warm ambient', 'Bright functional', 'Dramatic statement'].map((item) => (
                    <button
                      key={item}
                      className={`chip ${formState.lightingMood === item ? 'active' : ''}`}
                      onClick={() => setFormState({ ...formState, lightingMood: item })}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div className='learn-grid'>
                {['Minimalism', 'Japandi', 'Modern Luxury', 'Classic', 'Industrial'].map((topic) => (
                  <div key={topic} className='learn-card'>
                    <button
                      className='learn-toggle'
                      onClick={() => setExpandedLearn(expandedLearn === topic ? null : topic)}
                      aria-expanded={expandedLearn === topic}
                    >
                      {topic} · definitions & watch-outs
                    </button>
                    <div className={`learn-body ${expandedLearn === topic ? 'open' : ''}`}>
                      <p><strong>What this means:</strong> {topic} relies on proportion, material honesty, and a clear mood.</p>
                      <p><strong>Trade-off:</strong> more minimal styles show wear quickly; classic styles require craftsmanship.</p>
                      <p><strong>Designer tip:</strong> blend one supportive material to soften the look.</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className='gallery-card'>
                <h3>See example style boards</h3>
                <div className='gallery-grid'>
                  {galleryData.slice(12, 24).map((tile) => (
                    <div key={tile.id} className='gallery-tile'>
                      <span>{tile.style_tags[0]}</span>
                      <small>{tile.category}</small>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {sections[stepIndex].id === 'space' && (
            <div className='stack'>
              <div className='grid two'>
                <div className='card'>
                  <h3>How should the home flow?</h3>
                  <p className='helper'>What this means: affects zoning and partitions.</p>
                  <p className='helper'>Trade-off: open flow reduces quiet zones.</p>
                  <p className='helper'>Designer tip: choose balanced if you host often and need privacy.</p>
                  <div className='chips'>
                    {['Open & social', 'Zoned & private', 'Balanced'].map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.planningApproach === item ? 'active' : ''}`}
                        onClick={() => setFormState({ ...formState, planningApproach: item })}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
                <div className='card'>
                  <h3>Storage preference</h3>
                  <p className='helper'>What this means: visual calm depends on storage strategy.</p>
                  <p className='helper'>Trade-off: hidden storage can reduce display space.</p>
                  <p className='helper'>Designer tip: mix open + closed storage for balance.</p>
                  <div className='chips'>
                    {['Hidden', 'Display', 'Mixed'].map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.storagePreference === item ? 'active' : ''}`}
                        onClick={() => setFormState({ ...formState, storagePreference: item })}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className='grid two'>
                <div className='card'>
                  <h3>Home office / study / multi-purpose need</h3>
                  <p className='helper'>What this means: we’ll reserve focused work zones.</p>
                  <p className='helper'>Trade-off: dedicated office can reduce social space.</p>
                  <p className='helper'>Designer tip: consider a convertible desk if space is tight.</p>
                  <div className='chips'>
                    {['Dedicated room', 'Flexible corner', 'Not needed'].map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.officeNeed === item ? 'active' : ''}`}
                        onClick={() => setFormState({ ...formState, officeNeed: item })}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
                <div className='card'>
                  <h3>Flexible / convertible spaces</h3>
                  <p className='helper'>What this means: guest or play zones can flex over time.</p>
                  <p className='helper'>Trade-off: flexibility may limit built-in storage.</p>
                  <p className='helper'>Designer tip: use modular furniture and hidden beds.</p>
                  <div className='chips'>
                    {['Guest room conversion', 'Playroom flex', 'Home gym', 'Not needed'].map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.flexibleSpaces === item ? 'active' : ''}`}
                        onClick={() => setFormState({ ...formState, flexibleSpaces: item })}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className='card'>
                <h3>Room-by-room essentials</h3>
                <p className='helper'>What this means: core functional needs per room.</p>
                <p className='helper'>Trade-off: more requirements often reduce floor openness.</p>
                <p className='helper'>Designer tip: highlight only must-haves to keep options open.</p>
                <div className='room-grid'>
                  {Object.entries(roomLabels).map(([key, label]) => (
                    <div key={key} className='room-card'>
                      <h4>{label}</h4>
                      {(key === 'formalLiving' || key === 'familyRoom') && (
                        <div className='field'>
                          <label>TV required? Expected size</label>
                          <input
                            value={formState.roomTvSizes[key]}
                            onChange={(event) => setFormState({
                              ...formState,
                              roomTvSizes: { ...formState.roomTvSizes, [key]: event.target.value },
                            })}
                            placeholder='e.g., 55 inch, none'
                          />
                        </div>
                      )}
                      {key === 'entranceLobby' && (
                        <div className='chips'>
                          {['Shoe storage required', 'Can be a mural wall', 'Blend both'].map((item) => (
                            <button
                              key={item}
                              className={`chip ${formState.roomRequirements.entranceLobby === item ? 'active' : ''}`}
                              onClick={() => setFormState({
                                ...formState,
                                roomRequirements: { ...formState.roomRequirements, entranceLobby: item },
                              })}
                            >
                              {item}
                            </button>
                          ))}
                        </div>
                      )}
                      <textarea
                        value={formState.roomRequirements[key]}
                        onChange={(event) => setFormState({
                          ...formState,
                          roomRequirements: { ...formState.roomRequirements, [key]: event.target.value },
                        })}
                        placeholder={`Requirements for ${label}`}
                      />
                    </div>
                  ))}
                </div>
              </div>
              <div className='grid two'>
                <div className='card'>
                  <h3>Kitchen typology</h3>
                  <p className='helper'>What this means: affects sightlines and ventilation.</p>
                  <p className='helper'>Trade-off: open kitchens need more odor control.</p>
                  <p className='helper'>Designer tip: choose semi-open to balance privacy and flow.</p>
                  <div className='chips'>
                    {['Open', 'Semi-open', 'Closed'].map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.kitchenTypology === item ? 'active' : ''}`}
                        onClick={() => setFormState({ ...formState, kitchenTypology: item })}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                  <label className='stack-label'>Cooking intensity</label>
                  <div className='chips'>
                    {['Light cooking', 'Moderate cooking', 'Heavy cooking'].map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.kitchenCookingIntensity === item ? 'active' : ''}`}
                        onClick={() => setFormState({ ...formState, kitchenCookingIntensity: item })}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                  <label className='stack-label'>Ventilation expectations</label>
                  <div className='chips'>
                    {['Standard chimney', 'High suction + fresh air', 'Not sure'].map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.kitchenVentilation === item ? 'active' : ''}`}
                        onClick={() => setFormState({ ...formState, kitchenVentilation: item })}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
                <div className='card'>
                  <h3>Utility & Pooja room</h3>
                  <p className='helper'>What this means: small rooms define storage and flow.</p>
                  <p className='helper'>Trade-off: additional appliances need dedicated services.</p>
                  <p className='helper'>Designer tip: list appliances with sizes if possible.</p>
                  <label className='stack-label'>Utility extras beyond dishwasher + washing machine</label>
                  <textarea
                    value={formState.utilityExtras}
                    onChange={(event) => setFormState({ ...formState, utilityExtras: event.target.value })}
                    placeholder='Dryer, second fridge, ironing station, etc.'
                  />
                  <label className='stack-label'>Pooja room provision needed?</label>
                  <textarea
                    value={formState.poojaRoom}
                    onChange={(event) => setFormState({ ...formState, poojaRoom: event.target.value })}
                    placeholder='Dedicated room, niche, or none.'
                  />
                </div>
              </div>
              <div className='card'>
                <h3>Civil changes required</h3>
                <p className='helper'>What this means: informs feasibility and approvals.</p>
                <p className='helper'>Trade-off: civil work impacts timelines.</p>
                <p className='helper'>Designer tip: upload a marked plan if you have one.</p>
                <div className='chips'>
                  {civilChangeOptions.map((item) => (
                    <button
                      key={item}
                      className={`chip ${formState.civilChanges.includes(item) ? 'active' : ''}`}
                      onClick={() => toggleMulti(item, formState.civilChanges, (items) => setFormState({ ...formState, civilChanges: items }))}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <textarea
                  value={formState.civilUploads}
                  onChange={(event) => setFormState({ ...formState, civilUploads: event.target.value })}
                  placeholder='Link or note about plan uploads.'
                />
              </div>
              <div className='grid two'>
                <div className='card'>
                  <h3>Balcony use plans</h3>
                  <p className='helper'>What this means: impacts seating + flooring choices.</p>
                  <p className='helper'>Trade-off: active use needs durable finishes.</p>
                  <p className='helper'>Designer tip: mention if you want outdoor dining.</p>
                  <textarea
                    value={formState.balconyUse}
                    onChange={(event) => setFormState({ ...formState, balconyUse: event.target.value })}
                    placeholder='Morning coffee, herb garden, play area...'
                  />
                </div>
                <div className='card'>
                  <h3>Balcony/window safety additions</h3>
                  <p className='helper'>What this means: we’ll integrate grills or mesh seamlessly.</p>
                  <p className='helper'>Trade-off: safety features can change the facade look.</p>
                  <p className='helper'>Designer tip: pick a finish that matches window frames.</p>
                  <div className='chips'>
                    {balconySafetyOptions.map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.balconySafety.includes(item) ? 'active' : ''}`}
                        onClick={() => toggleMulti(item, formState.balconySafety, (items) => setFormState({ ...formState, balconySafety: items }))}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className='card'>
                <h3>Furniture & decor constraints</h3>
                <p className='helper'>What this means: we’ll design around key pieces you love.</p>
                <p className='helper'>Trade-off: existing pieces can limit palette choices.</p>
                <p className='helper'>Designer tip: share dimensions for large items.</p>
                <label className='stack-label'>Existing furniture to retain/reuse</label>
                <textarea
                  value={formState.retainFurniture}
                  onChange={(event) => setFormState({ ...formState, retainFurniture: event.target.value })}
                  placeholder='Sofa set, dining table, bed...' 
                />
                <label className='stack-label'>Dimensions (if known)</label>
                <input
                  value={formState.retainDimensions}
                  onChange={(event) => setFormState({ ...formState, retainDimensions: event.target.value })}
                  placeholder='e.g., sofa 220cm, dining 6-seater'
                />
                <label className='stack-label'>Artwork / sculptures / decor to incorporate</label>
                <textarea
                  value={formState.artworkItems}
                  onChange={(event) => setFormState({ ...formState, artworkItems: event.target.value })}
                  placeholder='Paintings, heirlooms, travel finds...'
                />
                <label className='stack-label'>Specific new furniture pieces planned</label>
                <textarea
                  value={formState.plannedFurniture}
                  onChange={(event) => setFormState({ ...formState, plannedFurniture: event.target.value })}
                  placeholder='Sectional sofa, swing, bar cabinet...'
                />
              </div>
            </div>
          )}

          {sections[stepIndex].id === 'materials' && (
            <div className='stack'>
              <div className='grid two'>
                <div className='card'>
                  <h3>Color preference</h3>
                  <p className='helper'>What this means: palette intensity and contrast.</p>
                  <p className='helper'>Trade-off: strong colors may need more maintenance.</p>
                  <p className='helper'>Designer tip: use bold colors in controlled zones.</p>
                  <div className='chips'>
                    {['Strong', 'Subtle', 'Sober'].map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.colorPreference === item ? 'active' : ''}`}
                        onClick={() => setFormState({ ...formState, colorPreference: item })}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
                <div className='card'>
                  <h3>Texture choice</h3>
                  <p className='helper'>What this means: how tactile the space feels.</p>
                  <p className='helper'>Trade-off: heavy texture can trap dust.</p>
                  <p className='helper'>Designer tip: mix smooth + tactile finishes for balance.</p>
                  <div className='chips'>
                    {['Light', 'Heavy'].map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.texturePreference === item ? 'active' : ''}`}
                        onClick={() => setFormState({ ...formState, texturePreference: item })}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className='card'>
                <h3>Bedroom preferences + reading lights</h3>
                <p className='helper'>What this means: influences wardrobe placement and soft furnishings.</p>
                <p className='helper'>Trade-off: more soft furnishings require extra upkeep.</p>
                <p className='helper'>Designer tip: add layered lighting near the bed.</p>
                <div className='chips'>
                  {bedroomPrefOptions.map((item) => (
                    <button
                      key={item}
                      className={`chip ${formState.bedroomPreferences.includes(item) ? 'active' : ''}`}
                      onClick={() => toggleMulti(item, formState.bedroomPreferences, (items) => setFormState({ ...formState, bedroomPreferences: items }))}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <label className='stack-label'>Reading light preference</label>
                <div className='chips'>
                  {['Warm bedside glow', 'Focused task lights', 'No preference'].map((item) => (
                    <button
                      key={item}
                      className={`chip ${formState.bedroomLighting === item ? 'active' : ''}`}
                      onClick={() => setFormState({ ...formState, bedroomLighting: item })}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div className='grid two'>
                <div className='card'>
                  <h3>Locker / secure storage specifications</h3>
                  <p className='helper'>What this means: security requirements inform cabinetry.</p>
                  <p className='helper'>Trade-off: secure storage can add depth to wardrobes.</p>
                  <p className='helper'>Designer tip: specify approximate valuables or needs.</p>
                  <textarea
                    value={formState.lockerSpecs}
                    onChange={(event) => setFormState({ ...formState, lockerSpecs: event.target.value })}
                    placeholder='Jewelry safe, document locker, hidden safe...'
                  />
                </div>
                <div className='card'>
                  <h3>Ambiance preference</h3>
                  <p className='helper'>What this means: lighting temperature decisions.</p>
                  <p className='helper'>Trade-off: warm lighting can reduce perceived brightness.</p>
                  <p className='helper'>Designer tip: combine warm ambient + neutral task lights.</p>
                  <div className='chips'>
                    {['Warm', 'Bright white', 'Dim / moody'].map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.ambiancePreference === item ? 'active' : ''}`}
                        onClick={() => setFormState({ ...formState, ambiancePreference: item })}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className='grid two'>
                <div className='card'>
                  <h3>Flooring preference</h3>
                  <p className='helper'>What this means: sets the base tone for the entire home.</p>
                  <p className='helper'>Trade-off: natural stones need more care.</p>
                  <p className='helper'>Designer tip: choose a finish that suits cleaning comfort.</p>
                  <div className='chips'>
                    {flooringOptions.map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.flooringPreference.includes(item) ? 'active' : ''}`}
                        onClick={() => toggleMulti(item, formState.flooringPreference, (items) => setFormState({ ...formState, flooringPreference: items }))}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
                <div className='card'>
                  <h3>Human-scale artifacts preference</h3>
                  <p className='helper'>What this means: do you like large statement pieces or many small items?</p>
                  <p className='helper'>Trade-off: oversized artifacts need more clear space.</p>
                  <p className='helper'>Designer tip: mix one hero piece with supporting accents.</p>
                  <div className='chips'>
                    {['Large statement pieces', 'Medium balanced', 'Many small accents'].map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.artifactScale === item ? 'active' : ''}`}
                        onClick={() => setFormState({ ...formState, artifactScale: item })}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className='card'>
                <h3>Pets currently / planning</h3>
                <p className='helper'>What this means: we’ll lean into scratch-resistant finishes.</p>
                <p className='helper'>Trade-off: pet-friendly materials may limit gloss.</p>
                <p className='helper'>Designer tip: choose wipeable upholstery if pets are active.</p>
                <div className='chips'>
                  {['No pets', 'Yes, currently', 'Planning to get a pet'].map((item) => (
                    <button
                      key={item}
                      className={`chip ${formState.pets === item ? 'active' : ''}`}
                      onClick={() => setFormState({ ...formState, pets: item })}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div className='micro-grid'>
                {[
                  {
                    title: 'Veneer vs laminate vs PU vs acrylic',
                    body: 'Veneer feels natural, laminate is durable, PU is luxe, acrylic is glossy and easy to wipe.',
                  },
                  {
                    title: 'White / light colors & dirt myths',
                    body: 'Light colors are possible with performance finishes and proper lighting balance.',
                  },
                  {
                    title: 'Gloss vs matte maintenance',
                    body: 'Gloss shows fingerprints; matte hides imperfections but needs gentle cleaning.',
                  },
                ].map((item) => (
                  <div key={item.title} className='learn-card'>
                    <button
                      className='learn-toggle'
                      onClick={() => setExpandedLearn(expandedLearn === item.title ? null : item.title)}
                      aria-expanded={expandedLearn === item.title}
                    >
                      {item.title}
                    </button>
                    <div className={`learn-body ${expandedLearn === item.title ? 'open' : ''}`}>
                      <p>{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {sections[stepIndex].id === 'process' && (
            <div className='stack'>
              <div className='grid two'>
                <div className='card'>
                  <h3>Budget range</h3>
                  <p className='helper'>What this means: helps us suggest realistic finishes.</p>
                  <p className='helper'>Trade-off: higher budget unlocks custom detailing.</p>
                  <p className='helper'>Designer tip: share per sq ft range if unsure.</p>
                  <div className='chips'>
                    {['Tight', 'Balanced', 'Comfortable', 'Premium'].map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.budgetRange === item ? 'active' : ''}`}
                        onClick={() => setFormState({ ...formState, budgetRange: item })}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
                <div className='card'>
                  <h3>Timeline urgency</h3>
                  <p className='helper'>What this means: influences material availability.</p>
                  <p className='helper'>Trade-off: faster delivery reduces custom touches.</p>
                  <p className='helper'>Designer tip: specify any fixed move-in dates.</p>
                  <div className='chips'>
                    {['Flexible', 'Need within 3 months', 'Need within 6 months', 'Event-driven deadline'].map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.timelineUrgency === item ? 'active' : ''}`}
                        onClick={() => setFormState({ ...formState, timelineUrgency: item })}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className='grid two'>
                <div className='card'>
                  <h3>Client involvement preference</h3>
                  <p className='helper'>What this means: how we structure checkpoints.</p>
                  <p className='helper'>Trade-off: hands-on involvement may slow approvals.</p>
                  <p className='helper'>Designer tip: pick a stage for deep collaboration.</p>
                  <div className='chips'>
                    {['Hands-on', 'Balanced', 'Hands-off'].map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.involvement === item ? 'active' : ''}`}
                        onClick={() => setFormState({ ...formState, involvement: item })}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
                <div className='card'>
                  <h3>Priority ranking</h3>
                  <p className='helper'>Drag-order priority (top is most important).</p>
                  <div className='priority-list'>
                    {formState.priorityRanking.map((item, index) => (
                      <div key={item} className='priority-item'>
                        <span>{index + 1}. {item}</span>
                        <div className='priority-actions'>
                          <button onClick={() => handlePriorityMove(index, 'up')} aria-label={`Move ${item} up`}>
                            ↑
                          </button>
                          <button onClick={() => handlePriorityMove(index, 'down')} aria-label={`Move ${item} down`}>
                            ↓
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className='grid two'>
                <div className='card'>
                  <h3>Non-negotiables & deal breakers</h3>
                  <p className='helper'>What this means: prevents misaligned proposals.</p>
                  <p className='helper'>Trade-off: strict constraints limit exploration.</p>
                  <p className='helper'>Designer tip: list 1-2 critical must-haves.</p>
                  <label className='stack-label'>Non-negotiables</label>
                  <textarea
                    value={formState.nonNegotiables}
                    onChange={(event) => setFormState({ ...formState, nonNegotiables: event.target.value })}
                    placeholder='Must have: dedicated pooja, cat-safe fabrics...'
                  />
                  <label className='stack-label'>Deal breakers</label>
                  <textarea
                    value={formState.dealBreakers}
                    onChange={(event) => setFormState({ ...formState, dealBreakers: event.target.value })}
                    placeholder='No glossy finishes, no open kitchen...'
                  />
                </div>
                <div className='card'>
                  <h3>Availability schedule</h3>
                  <p className='helper'>What this means: guides design reviews and site visits.</p>
                  <p className='helper'>Trade-off: limited windows may slow approvals.</p>
                  <p className='helper'>Designer tip: select 2-3 consistent blocks.</p>
                  <label className='stack-label'>Weekdays</label>
                  <div className='chips'>
                    {timeBlocks.map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.weekdaySchedule.includes(item) ? 'active' : ''}`}
                        onClick={() => toggleMulti(item, formState.weekdaySchedule, (items) => setFormState({ ...formState, weekdaySchedule: items }))}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                  <label className='stack-label'>Weekends</label>
                  <div className='chips'>
                    {timeBlocks.map((item) => (
                      <button
                        key={item}
                        className={`chip ${formState.weekendSchedule.includes(item) ? 'active' : ''}`}
                        onClick={() => toggleMulti(item, formState.weekendSchedule, (items) => setFormState({ ...formState, weekendSchedule: items }))}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className='card'>
                <h3>Extra notes</h3>
                <textarea
                  value={formState.extraNotes}
                  onChange={(event) => setFormState({ ...formState, extraNotes: event.target.value })}
                  placeholder='Anything else we should know?'
                />
              </div>
            </div>
          )}

          {sections[stepIndex].id === 'review' && (
            <div className='stack'>
              <div className='celebration'>
                <div className='confetti' aria-hidden='true'>
                  {Array.from({ length: 24 }).map((_, index) => (
                    <span key={index} style={{ animationDelay: `${index * 0.1}s` }} />
                  ))}
                </div>
                <h3>Your Design DNA is ready</h3>
                <p>We’ll use this to craft your moodboard, layout concept, and execution plan.</p>
              </div>
              <div className='grid two'>
                <div className='card'>
                  <h3>Design DNA summary</h3>
                  <ul>
                    {designerSummary.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className='card'>
                  <h3>Style mix map</h3>
                  <div className='chips'>
                    {formState.styleLikes.map((item) => (
                      <span key={item} className='chip active'>{item}</span>
                    ))}
                    {formState.styleDislikes.map((item) => (
                      <span key={item} className='chip muted'>{item}</span>
                    ))}
                  </div>
                  <h4>Palette suggestions</h4>
                  <div className='chips'>
                    {['Warm neutrals', 'Earthy textures', 'Soft contrast'].map((item) => (
                      <span key={item} className='chip'>{item}</span>
                    ))}
                  </div>
                </div>
              </div>
              {riskFlags.length > 0 && (
                <div className='card risk-card'>
                  <h3>Quick notes based on your choices</h3>
                  <ul>
                    {riskFlags.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className='card'>
                <h3>Designer CRM JSON output</h3>
                <pre>{JSON.stringify(exportJson, null, 2)}</pre>
              </div>
              <div className='card client-summary'>
                <h3>Your client-facing summary</h3>
                <p><strong>Your Design DNA:</strong> {formState.styleLikes.join(' + ') || 'Classic + Modern balance'}</p>
                <p><strong>Your top priorities:</strong> {formState.priorityRanking.slice(0, 3).join(', ')}</p>
                <p><strong>Your style direction:</strong> {formState.colorEnergy || 'Neutral base'} with {formState.materialPreferences.slice(0, 3).join(', ') || 'layered textures'}.</p>
                <p><strong>Your space needs:</strong> {formState.planningApproach || 'Balanced'} flow with {formState.storagePreference || 'mixed'} storage.</p>
                <p><strong>Next steps with SaySpace:</strong> Moodboard direction → Layout concept → 3D/renders → Materials & BOQ rationalisation → Execution support.</p>
              </div>
            </div>
          )}

          <div className='nav-actions'>
            <button
              className='secondary'
              onClick={() => setStepIndex(Math.max(stepIndex - 1, 0))}
              disabled={stepIndex === 0}
            >
              Back
            </button>
            <button
              className='primary'
              onClick={() => setStepIndex(Math.min(stepIndex + 1, sections.length - 1))}
            >
              {stepIndex === sections.length - 1 ? 'Finish' : 'Continue'}
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
