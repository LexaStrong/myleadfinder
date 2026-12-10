(() => {
  const CATS = [
    // Trades & Home Services
    { id: 'hvac', group: 'Trades & Home Services', label: 'HVAC', key: 'craft', value: 'hvac', q: 'HVAC contractors', alt: [['shop', 'hvac'], ['shop', 'appliance']], nameRx: 'hvac|air.?cond|cooling|refrigerat' },
    { id: 'plumber', group: 'Trades & Home Services', label: 'Plumbers', key: 'craft', value: 'plumber', q: 'plumbers', alt: [['shop', 'plumbing']], nameRx: 'plumb' },
    { id: 'electrician', group: 'Trades & Home Services', label: 'Electricians', key: 'craft', value: 'electrician', q: 'electricians', alt: [['shop', 'electrical']], nameRx: 'electric' },
    { id: 'roofer', group: 'Trades & Home Services', label: 'Roofers', key: 'craft', value: 'roofer', q: 'roofing contractors', alt: [['shop', 'roofing']], nameRx: 'roof' },
    { id: 'carpenter', group: 'Trades & Home Services', label: 'Carpenters', key: 'craft', value: 'carpenter', q: 'carpenters', alt: [['craft', 'joiner']], nameRx: 'carpent|woodwork|joinery' },
    { id: 'painter', group: 'Trades & Home Services', label: 'Painters', key: 'craft', value: 'painter', q: 'painting contractors', alt: [['shop', 'paint']], nameRx: 'paint' },
    { id: 'locksmith', group: 'Trades & Home Services', label: 'Locksmiths', key: 'shop', value: 'locksmith', q: 'locksmiths', alt: [['craft', 'locksmith']], nameRx: 'locksmith|key' },
    { id: 'solar', group: 'Trades & Home Services', label: 'Solar Installers', key: 'craft', value: 'solar', q: 'solar panel installers', alt: [['shop', 'energy'], ['shop', 'solar']], nameRx: 'solar' },
    { id: 'gardener', group: 'Trades & Home Services', label: 'Landscaping & Gardeners', key: 'craft', value: 'gardener', q: 'landscaping companies', alt: [['shop', 'garden_centre']], nameRx: 'landscap|garden' },
    { id: 'cleaning', group: 'Trades & Home Services', label: 'Cleaning Services', key: 'craft', value: 'cleaning', q: 'cleaning services', alt: [['shop', 'cleaning']], nameRx: 'clean|janitor' },
    { id: 'pest', group: 'Trades & Home Services', label: 'Pest Control', key: 'craft', value: 'pest_control', q: 'pest control services', nameRx: 'pest|fumigat' },
    { id: 'tiler', group: 'Trades & Home Services', label: 'Flooring & Tilers', key: 'craft', value: 'tiler', q: 'flooring contractors', alt: [['shop', 'tiles'], ['shop', 'flooring']], nameRx: 'tile|flooring' },
    { id: 'glaziery', group: 'Trades & Home Services', label: 'Glaziers & Glass', key: 'craft', value: 'glaziery', q: 'glass repair shops', alt: [['shop', 'glaziery']], nameRx: 'glass|glazier' },
    { id: 'masonry', group: 'Trades & Home Services', label: 'Masons & Bricklayers', key: 'craft', value: 'masonry', q: 'masonry contractors', nameRx: 'masonry|concrete|block' },
    { id: 'welder', group: 'Trades & Home Services', label: 'Welders & Metalwork', key: 'craft', value: 'welder', q: 'welding services', alt: [['craft', 'metal_construction']], nameRx: 'weld|metal|steel' },
    { id: 'windows', group: 'Trades & Home Services', label: 'Window & Door Installers', key: 'craft', value: 'window_construction', q: 'window installation', alt: [['shop', 'doors'], ['shop', 'windows']], nameRx: 'window|door' },
    { id: 'handyman', group: 'Trades & Home Services', label: 'Handymen', key: 'craft', value: 'handyman', q: 'handyman services', nameRx: 'handyman|maintenance' },
    { id: 'moving', group: 'Trades & Home Services', label: 'Moving & Removals', key: 'craft', value: 'moving', q: 'moving companies', alt: [['office', 'moving_company']], nameRx: 'moving|movers|relocation|haulage' },

    // Medical & Wellness
    { id: 'dentist', group: 'Medical & Wellness', label: 'Dental Clinics', key: 'amenity', value: 'dentist', q: 'dental clinics', alt: [['healthcare', 'dentist']], nameRx: 'dental|dentist' },
    { id: 'clinic', group: 'Medical & Wellness', label: 'Medical Clinics', key: 'amenity', value: 'clinic', q: 'medical clinics', alt: [['healthcare', 'clinic'], ['amenity', 'hospital']], nameRx: 'clinic|medical' },
    { id: 'doctors', group: 'Medical & Wellness', label: 'Doctors & Physicians', key: 'amenity', value: 'doctors', q: 'doctor offices', alt: [['healthcare', 'doctor']], nameRx: 'doctor|physician' },
    { id: 'pharmacy', group: 'Medical & Wellness', label: 'Pharmacies', key: 'amenity', value: 'pharmacy', q: 'pharmacies', alt: [['shop', 'chemist'], ['healthcare', 'pharmacy']], nameRx: 'pharmac|chemist' },
    { id: 'physio', group: 'Medical & Wellness', label: 'Physiotherapists', key: 'healthcare', value: 'physiotherapist', q: 'physiotherapists', nameRx: 'physio' },
    { id: 'chiro', group: 'Medical & Wellness', label: 'Chiropractors', key: 'healthcare', value: 'chiropractor', q: 'chiropractors', nameRx: 'chiropract' },
    { id: 'optician', group: 'Medical & Wellness', label: 'Opticians', key: 'shop', value: 'optician', q: 'opticians', alt: [['healthcare', 'optometrist']], nameRx: 'optic|eye care|optometr' },
    { id: 'psych', group: 'Medical & Wellness', label: 'Psychotherapists', key: 'healthcare', value: 'psychotherapist', q: 'therapists', nameRx: 'therapy|psycholog|counsel' },
    { id: 'podiatrist', group: 'Medical & Wellness', label: 'Podiatrists', key: 'healthcare', value: 'podiatrist', q: 'podiatrists', nameRx: 'podiatr|foot' },
    { id: 'vet', group: 'Medical & Wellness', label: 'Veterinarians', key: 'amenity', value: 'veterinary', q: 'veterinary clinics', alt: [['healthcare', 'veterinary']], nameRx: 'vet|animal clinic' },

    // Professional & B2B
    { id: 'lawyer', group: 'Professional & B2B', label: 'Law Firms', key: 'office', value: 'lawyer', q: 'law firms', alt: [['office', 'legal']], nameRx: 'law firm|legal|attorney|advocate|chambers|solicitor' },
    { id: 'accountant', group: 'Professional & B2B', label: 'Accountants', key: 'office', value: 'accountant', q: 'accountants', alt: [['office', 'financial']], nameRx: 'account|audit|bookkeep' },
    { id: 'tax', group: 'Professional & B2B', label: 'Tax Advisors', key: 'office', value: 'tax_advisor', q: 'tax advisors', nameRx: 'tax' },
    { id: 'realestate', group: 'Professional & B2B', label: 'Real Estate Agents', key: 'office', value: 'estate_agent', q: 'real estate agents', alt: [['office', 'property_management']], nameRx: 'real estate|realt|propert|homes' },
    { id: 'insurance', group: 'Professional & B2B', label: 'Insurance Agents', key: 'office', value: 'insurance', q: 'insurance agents', nameRx: 'insur' },
    { id: 'architect', group: 'Professional & B2B', label: 'Architects', key: 'office', value: 'architect', q: 'architects', nameRx: 'architect' },
    { id: 'notary', group: 'Professional & B2B', label: 'Notaries', key: 'office', value: 'notary', q: 'notary public', nameRx: 'notar' },
    { id: 'consulting', group: 'Professional & B2B', label: 'Consultants', key: 'office', value: 'consulting', q: 'business consultants', nameRx: 'consult' },
    { id: 'marketing', group: 'Professional & B2B', label: 'Marketing & Advertising', key: 'office', value: 'advertising_agency', q: 'marketing agencies', nameRx: 'market|advertis|media|branding' },
    { id: 'it', group: 'Professional & B2B', label: 'IT & Software Services', key: 'office', value: 'it', q: 'IT support companies', alt: [['office', 'telecommunication']], nameRx: 'software|tech|digital|systems' },
    { id: 'travel', group: 'Professional & B2B', label: 'Travel Agencies', key: 'shop', value: 'travel_agency', q: 'travel agencies', alt: [['office', 'travel_agent']], nameRx: 'travel|tours' },
    { id: 'ngo', group: 'Professional & B2B', label: 'NGOs', key: 'office', value: 'ngo', q: 'nonprofit organizations', alt: [['office', 'association']], nameRx: 'foundation|ngo|charity' },

    // Beauty, Fitness & Pets
    { id: 'hair', group: 'Beauty, Fitness & Pets', label: 'Hair Salons', key: 'shop', value: 'hairdresser', q: 'hair salons', alt: [['shop', 'barber']], nameRx: 'salon|barber|hair' },
    { id: 'beauty', group: 'Beauty, Fitness & Pets', label: 'Beauty Salons', key: 'shop', value: 'beauty', q: 'beauty salons', alt: [['shop', 'cosmetics']], nameRx: 'beauty|nails|lashes|makeup' },
    { id: 'massage', group: 'Beauty, Fitness & Pets', label: 'Massage & Spas', key: 'shop', value: 'massage', q: 'massage spas', alt: [['leisure', 'spa']], nameRx: 'spa|massage' },
    { id: 'tattoo', group: 'Beauty, Fitness & Pets', label: 'Tattoo & Piercing', key: 'shop', value: 'tattoo', q: 'tattoo studios', nameRx: 'tattoo' },
    { id: 'gym', group: 'Beauty, Fitness & Pets', label: 'Gyms & Fitness', key: 'leisure', value: 'fitness_centre', q: 'gyms', alt: [['amenity', 'gym']], nameRx: 'gym|fitness' },
    { id: 'sports', group: 'Beauty, Fitness & Pets', label: 'Sports & Yoga Studios', key: 'leisure', value: 'sports_centre', q: 'yoga and fitness studios', nameRx: 'yoga|pilates|sports' },
    { id: 'pet', group: 'Beauty, Fitness & Pets', label: 'Pet Grooming', key: 'shop', value: 'pet_grooming', q: 'pet grooming', alt: [['shop', 'pet']], nameRx: 'pet' },

    // Automotive & Transport
    { id: 'auto', group: 'Automotive & Transport', label: 'Auto Repair', key: 'shop', value: 'car_repair', q: 'auto repair shops', alt: [['craft', 'car_repair'], ['amenity', 'car_repair']], nameRx: 'auto|mechanic|garage|motors' },
    { id: 'carwash', group: 'Automotive & Transport', label: 'Car Washes', key: 'amenity', value: 'car_wash', q: 'car washes', nameRx: 'car wash|detailing' },
    { id: 'tyres', group: 'Automotive & Transport', label: 'Tyre Shops', key: 'shop', value: 'tyres', q: 'tyre shops', nameRx: 'tyre|tire|vulcaniz' },
    { id: 'cardealer', group: 'Automotive & Transport', label: 'Car Dealers', key: 'shop', value: 'car', q: 'car dealers', nameRx: 'motors|autos' },
    { id: 'autoparts', group: 'Automotive & Transport', label: 'Auto Parts', key: 'shop', value: 'car_parts', q: 'auto parts stores', nameRx: 'auto parts|spare parts' },
    { id: 'motorcycle', group: 'Automotive & Transport', label: 'Motorcycle Shops', key: 'shop', value: 'motorcycle', q: 'motorcycle repair shops', nameRx: 'motor|bike' },
    { id: 'bicycle', group: 'Automotive & Transport', label: 'Bicycle Repair & Sales', key: 'shop', value: 'bicycle', q: 'bicycle repair shops', nameRx: 'bicycle|cycle' },
    { id: 'drivingsch', group: 'Automotive & Transport', label: 'Driving Schools', key: 'amenity', value: 'driving_school', q: 'driving schools', nameRx: 'driving school' },

    // Food, Hospitality & Events
    { id: 'restaurant', group: 'Food, Hospitality & Events', label: 'Restaurants', key: 'amenity', value: 'restaurant', q: 'restaurants', alt: [['amenity', 'fast_food']] },
    { id: 'cafe', group: 'Food, Hospitality & Events', label: 'Cafés', key: 'amenity', value: 'cafe', q: 'cafes', alt: [['shop', 'coffee']] },
    { id: 'bakery', group: 'Food, Hospitality & Events', label: 'Bakeries', key: 'shop', value: 'bakery', q: 'bakeries', nameRx: 'baker|bread' },
    { id: 'pastry', group: 'Food, Hospitality & Events', label: 'Pastry & Dessert Shops', key: 'shop', value: 'pastry', q: 'pastry shops', alt: [['shop', 'confectionery']], nameRx: 'pastry|cake' },
    { id: 'butcher', group: 'Food, Hospitality & Events', label: 'Butchers', key: 'shop', value: 'butcher', q: 'butcher shops', nameRx: 'butcher|meat' },
    { id: 'fastfood', group: 'Food, Hospitality & Events', label: 'Fast Food & Takeaway', key: 'amenity', value: 'fast_food', q: 'takeaway restaurants' },
    { id: 'hotel', group: 'Food, Hospitality & Events', label: 'Hotels & Motels', key: 'tourism', value: 'hotel', q: 'hotels', alt: [['tourism', 'motel'], ['tourism', 'resort']], nameRx: 'hotel|lodge|inn' },
    { id: 'guesthouse', group: 'Food, Hospitality & Events', label: 'Guest Houses', key: 'tourism', value: 'guest_house', q: 'guest houses', alt: [['tourism', 'hostel'], ['tourism', 'apartment']], nameRx: 'guest house|guesthouse|apartments' },
    { id: 'events', group: 'Food, Hospitality & Events', label: 'Event Venues', key: 'amenity', value: 'events_venue', q: 'event venues', alt: [['amenity', 'conference_centre']], nameRx: 'event|banquet|hall' },

    // Retail & Local Services
    { id: 'florist', group: 'Retail & Local Services', label: 'Florists', key: 'shop', value: 'florist', q: 'florists', nameRx: 'florist|flower' },
    { id: 'tailor', group: 'Retail & Local Services', label: 'Tailors', key: 'shop', value: 'tailor', q: 'tailors', alt: [['craft', 'tailor']], nameRx: 'tailor|fashion|bespoke' },
    { id: 'drycleaner', group: 'Retail & Local Services', label: 'Dry Cleaners', key: 'shop', value: 'dry_cleaning', q: 'dry cleaners', alt: [['shop', 'laundry']], nameRx: 'dry clean|laundry' },
    { id: 'laundry', group: 'Retail & Local Services', label: 'Laundromats', key: 'shop', value: 'laundry', q: 'laundromats', nameRx: 'laundr' },
    { id: 'jewelry', group: 'Retail & Local Services', label: 'Jewellery Stores', key: 'shop', value: 'jewelry', q: 'jewelry stores', nameRx: 'jewel' },
    { id: 'furniture', group: 'Retail & Local Services', label: 'Furniture Stores', key: 'shop', value: 'furniture', q: 'furniture stores', nameRx: 'furniture' },
    { id: 'hardware', group: 'Retail & Local Services', label: 'Hardware Stores', key: 'shop', value: 'hardware', q: 'hardware stores', alt: [['shop', 'doityourself'], ['shop', 'trade']], nameRx: 'hardware|building supplies' },
    { id: 'phone', group: 'Retail & Local Services', label: 'Phone & Electronics Repair', key: 'shop', value: 'mobile_phone', q: 'phone repair shops', alt: [['craft', 'electronics_repair'], ['shop', 'electronics']], nameRx: 'phone|gadget' },
    { id: 'appliance', group: 'Retail & Local Services', label: 'Appliance Repair', key: 'craft', value: 'electronics_repair', q: 'appliance repair', alt: [['shop', 'appliance']], nameRx: 'appliance|repair' },
    { id: 'photo', group: 'Retail & Local Services', label: 'Photography Studios', key: 'craft', value: 'photographer', q: 'photography studios', alt: [['shop', 'photo']], nameRx: 'photo|studio' },
    { id: 'print', group: 'Retail & Local Services', label: 'Print & Copy Shops', key: 'shop', value: 'copyshop', q: 'print shops', alt: [['craft', 'printer'], ['shop', 'stationery']], nameRx: 'print|press' },
    { id: 'shoemaker', group: 'Retail & Local Services', label: 'Shoe Repair', key: 'craft', value: 'shoemaker', q: 'shoe repair', nameRx: 'shoe' },
    { id: 'childcare', group: 'Retail & Local Services', label: 'Childcare & Kindergartens', key: 'amenity', value: 'kindergarten', q: 'daycare centers', alt: [['amenity', 'childcare']], nameRx: 'daycare|montessori|nursery|creche' },
    { id: 'church', group: 'Retail & Local Services', label: 'Churches', key: 'amenity', value: 'place_of_worship', q: 'churches' }
  ];

  const STATUSES = ['New', 'Contacted', 'Replied', 'Not interested', 'Won'];
  const STORE_KEY = 'leadfinder:v1';
  const GEO_CACHE_KEY = 'leadfinder:geo:v2';
  const GEO_TTL_MS = 7 * 24 * 60 * 60 * 1000;
  const CUSTOM_NICHE = '__custom_niche';
  const PITCH_ANGLES = {
    whatsapp: "Hi {name}, I noticed your business doesn't have a website yet. Customers searching for {category} in {location} often can't find a site to call, book, or see your work{reviews}. I build fast, mobile-friendly websites quickly and affordably—open to a quick chat this week?",
    social: "Hi {name}, I saw your {category} page on social, and noticed you don't have a dedicated website yet. A clean site helps local customers in {location} find you on Google and book directly{reviews}. Would you be open to seeing a quick mockup this week?",
    call: "Hi, is this {name}? I'm a local web designer—I noticed when people search for {category} in {location}, you don't have a website listed yet. I help businesses get a simple, mobile-ready site live in a few days. Would you like me to send over a quick example?",
    followup: "Hi {name}, just following up on my note earlier this week. I'd still love to put together a simple, mobile-friendly site for your {category} business in {location} so local customers can find and contact you easily. Let me know if you'd like to take a look."
  };

  const CUSTOM = '__custom';
  const GEO = {
    'North America': {
      'United States': ['Houston, Texas, USA', 'Atlanta, Georgia, USA', 'Dallas, Texas, USA', 'Los Angeles, California, USA', 'New York, New York, USA', 'Chicago, Illinois, USA', 'Miami, Florida, USA', 'Phoenix, Arizona, USA'],
      'Canada': ['Toronto, Ontario, Canada', 'Vancouver, British Columbia, Canada', 'Montreal, Quebec, Canada', 'Calgary, Alberta, Canada'],
      'Mexico': ['Mexico City, Mexico', 'Guadalajara, Jalisco, Mexico', 'Monterrey, Nuevo León, Mexico']
    },
    'Europe': {
      'Germany': ['Berlin, Germany', 'Munich, Germany', 'Hamburg, Germany', 'Frankfurt, Germany'],
      'United Kingdom': ['London, United Kingdom', 'Manchester, United Kingdom', 'Birmingham, United Kingdom', 'Leeds, United Kingdom', 'Glasgow, Scotland, United Kingdom'],
      'Ireland': ['Dublin, Ireland', 'Cork, Ireland'],
      'France': ['Paris, France', 'Lyon, France', 'Marseille, France'],
      'Spain': ['Madrid, Spain', 'Barcelona, Spain', 'Valencia, Spain'],
      'Italy': ['Rome, Italy', 'Milan, Italy', 'Naples, Italy'],
      'Netherlands': ['Amsterdam, Netherlands', 'Rotterdam, Netherlands'],
      'Poland': ['Warsaw, Poland', 'Kraków, Poland'],
      'Sweden': ['Stockholm, Sweden', 'Gothenburg, Sweden']
    },
    'Asia': {
      'Qatar': ['Doha, Qatar', 'Al Wakrah, Qatar', 'Al Khor, Qatar'],
      'Kuwait': ['Kuwait City, Kuwait', 'Hawalli, Kuwait', 'Salmiya, Kuwait'],
      'United Arab Emirates': ['Dubai, United Arab Emirates', 'Abu Dhabi, United Arab Emirates', 'Sharjah, United Arab Emirates'],
      'Saudi Arabia': ['Riyadh, Saudi Arabia', 'Jeddah, Saudi Arabia', 'Dammam, Saudi Arabia'],
      'Bahrain': ['Manama, Bahrain'],
      'Oman': ['Muscat, Oman'],
      'India': ['Mumbai, India', 'Delhi, India', 'Bengaluru, India', 'Chennai, India']
    },
    'Africa': {
      'Ghana': ['Accra, Ghana', 'Kumasi, Ghana', 'Takoradi, Ghana', 'Tamale, Ghana'],
      'Nigeria': ['Lagos, Nigeria', 'Abuja, Nigeria', 'Port Harcourt, Nigeria'],
      'Kenya': ['Nairobi, Kenya', 'Mombasa, Kenya'],
      'South Africa': ['Johannesburg, South Africa', 'Cape Town, South Africa', 'Durban, South Africa'],
      'Egypt': ['Cairo, Egypt', 'Alexandria, Egypt']
    },
    'South America': {
      'Brazil': ['São Paulo, Brazil', 'Rio de Janeiro, Brazil', 'Belo Horizonte, Brazil'],
      'Argentina': ['Buenos Aires, Argentina', 'Córdoba, Argentina'],
      'Colombia': ['Bogotá, Colombia', 'Medellín, Colombia'],
      'Chile': ['Santiago, Chile', 'Valparaíso, Chile']
    },
    'Oceania': {
      'Australia': ['Sydney, Australia', 'Melbourne, Australia', 'Brisbane, Australia', 'Perth, Australia'],
      'New Zealand': ['Auckland, New Zealand', 'Wellington, New Zealand']
    }
  };

  const $ = id => document.getElementById(id);
  const RECENT_KEY = 'leadfinder:recent:v1';
  const GKEY_SESSION = 'leadfinder:gkey';
  let leads = [];
  let queuedCities = [];
  let activeFilter = 'without';
  let activeAngle = 'whatsapp';
  let templates = { ...PITCH_ANGLES };
  let activeSearchCtrl = null;

  // ---------- Niche dropdown ----------

  function initNiches() {
    const sel = $('niche');
    sel.replaceChildren();
    const groups = new Map();
    CATS.forEach(c => {
      if (!groups.has(c.group)) groups.set(c.group, []);
      groups.get(c.group).push(c);
    });
    groups.forEach((items, label) => {
      const og = document.createElement('optgroup');
      og.label = label;
      items.forEach(c => og.append(new Option(c.label, c.id)));
      sel.append(og);
    });
    sel.append(new Option('All niches (slower)', '__all'));
    sel.append(new Option('Other niche (type below)', CUSTOM_NICHE));
    sel.value = 'hvac';
    sel.addEventListener('change', syncNicheUI);
    $('customNiche').addEventListener('input', updateQueryPreview);
    syncNicheUI();
  }

  function syncNicheUI() {
    const isCustom = $('niche').value === CUSTOM_NICHE;
    $('customNiche').hidden = !isCustom;
    $('customNiche').disabled = !isCustom;
    if (isCustom) $('customNiche').focus();
    updateQueryPreview();
  }

  function selectedCats() {
    const val = $('niche').value;
    if (val === '__all') return CATS;
    if (val === CUSTOM_NICHE) {
      const custom = $('customNiche').value.trim();
      if (!custom) return [];
      const match = CATS.find(c =>
        c.label.toLowerCase() === custom.toLowerCase() ||
        c.q.toLowerCase() === custom.toLowerCase()
      );
      return match ? [match] : [{ id: CUSTOM_NICHE, label: custom, key: '', value: '', q: custom }];
    }
    const match = CATS.find(c => c.id === val);
    return match ? [match] : [];
  }

  function targetLocations() {
    if (queuedCities.length) return [...queuedCities];
    const single = $('loc').value.trim();
    return single ? [single] : [];
  }

  function currentMapsQuery() {
    const cats = selectedCats();
    const locs = targetLocations();
    const loc = locs[0] || '';
    const nicheText = cats.length === 1 ? cats[0].q : 'local businesses';
    return loc ? `${nicheText} in ${loc}` : nicheText;
  }

  function renderCityQueue() {
    const box = $('cityQueue');
    box.replaceChildren();
    box.hidden = !queuedCities.length;
    queuedCities.forEach(cityName => {
      const chip = document.createElement('span');
      chip.className = 'queue-chip';
      chip.append(document.createTextNode(cityName));
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.setAttribute('aria-label', `Remove ${cityName}`);
      rm.textContent = '×';
      rm.addEventListener('click', () => {
        queuedCities = queuedCities.filter(c => c !== cityName);
        renderCityQueue();
        updateQueryPreview();
      });
      chip.append(rm);
      box.append(chip);
    });
  }

  function updateQueryPreview() {
    const el = $('queryPreview');
    if (el) el.textContent = `Maps query: "${currentMapsQuery()}"`;
  }

  // ---------- Location dropdowns ----------

  function fillSelect(sel, options, placeholder) {
    sel.replaceChildren(new Option(placeholder, ''));
    options.forEach(([value, text]) => sel.append(new Option(text, value)));
  }

  function setLoc(value) {
    $('loc').value = value;
    updateQueryPreview();
  }

  function onContinent() {
    const c = $('continent').value;
    fillSelect($('country'), c ? Object.keys(GEO[c]).map(n => [n, n]) : [], 'Select a country');
    $('country').disabled = !c;
    fillSelect($('city'), [], 'Select a city');
    $('city').disabled = true;
    $('customCity').hidden = true;
    $('customCity').disabled = true;
    setLoc('');
  }

  function onCountry() {
    const c = $('continent').value;
    const k = $('country').value;
    const cities = k ? GEO[c][k].map(name => [name, name]) : [];
    fillSelect($('city'), [...cities, [CUSTOM, 'Other town (type it below)']], 'Select a city');
    $('city').disabled = !k;
    $('customCity').hidden = true;
    $('customCity').disabled = true;
    setLoc('');
  }

  function setCustomLoc() {
    if ($('city').value !== CUSTOM) return;
    const town = $('customCity').value.trim();
    const country = $('country').value;
    setLoc(town && country ? `${town}, ${country}` : '');
  }

  function onCity() {
    const v = $('city').value;
    const isCustom = v === CUSTOM;
    $('customCity').hidden = !isCustom;
    $('customCity').disabled = !isCustom;
    if (isCustom) {
      setCustomLoc();
      $('customCity').focus();
    } else {
      setLoc(v);
    }
  }

  function initGeo() {
    const cont = $('continent');
    cont.replaceChildren(new Option('Select a continent', ''));
    Object.keys(GEO).forEach(c => cont.append(new Option(c, c)));
    cont.addEventListener('change', onContinent);
    $('country').addEventListener('change', onCountry);
    $('city').addEventListener('change', onCity);
    $('customCity').addEventListener('input', setCustomLoc);
    cont.value = 'North America';
    onContinent();
    $('country').value = 'United States';
    onCountry();
    $('city').value = 'Houston, Texas, USA';
    onCity();
  }

  // ---------- Status & Source toggles ----------

  function setStatus(msg, isErr = false) {
    const s = $('status');
    s.textContent = msg;
    s.className = isErr ? 'err' : '';
  }

  function syncSourceUI() {
    const src = $('source').value;
    $('keyWrap').hidden = src !== 'google';
    $('gkey').disabled = src !== 'google';
    $('csvImportWrap').hidden = src !== 'csv';
    $('go').textContent = src === 'csv' ? 'Filter CSV (website = empty)' : 'Search leads';
  }

  $('source').addEventListener('change', syncSourceUI);

  // ---------- OpenStreetMap ----------

  function addressOf(t) {
    const street = [t['addr:housenumber'], t['addr:street']].filter(Boolean).join(' ');
    const line = [street, t['addr:city'], t['addr:state'], t['addr:postcode']].filter(Boolean).join(', ');
    return line || t['addr:full'] || '';
  }

  function fromOSM(el, cats) {
    const t = el.tags || {};
    const cat = cats.find(c => t[c.key] === c.value || (c.alt && c.alt.some(([k, v]) => t[k] === v))) || (cats.length === 1 ? cats[0] : null);
    return {
      name: t.name || '',
      category: cat ? cat.label : (t.craft || t.shop || t.amenity || t.office || t.healthcare || ''),
      address: addressOf(t),
      phone: t.phone || t['contact:phone'] || t['contact:mobile'] || t.mobile || t['contact:whatsapp'] || '',
      website: t.website || t['contact:website'] || t.url || '',
      instagram: t.instagram || t['contact:instagram'] || '',
      source: 'OpenStreetMap',
      reviews: '',
      mapsUrl: `https://www.openstreetmap.org/${el.type}/${el.id}`
    };
  }

  const OVERPASS_ENDPOINTS = [
    'https://overpass-api.de/api/interpreter',
    'https://overpass.private.coffee/api/interpreter'
  ];

  const sleep = (ms, signal) => new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(Object.assign(new Error('Search cancelled.'), { name: 'AbortError', cancelled: true }));
    const id = setTimeout(resolve, ms);
    if (signal) {
      signal.addEventListener('abort', () => {
        clearTimeout(id);
        reject(Object.assign(new Error('Search cancelled.'), { name: 'AbortError', cancelled: true }));
      }, { once: true });
    }
  });

  function extractXmlError(text) {
    const m = text.match(/<remark>([\s\S]*?)<\/remark>/i) ||
      text.match(/<error>([\s\S]*?)<\/error>/i) ||
      text.match(/<p>([\s\S]*?)<\/p>/i);
    if (!m) return '';
    return m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function parseOsmXml(text) {
    if (typeof DOMParser === 'undefined' || !/<(node|way|relation)\b/i.test(text)) return null;
    const doc = new DOMParser().parseFromString(text, 'text/xml');
    if (doc.querySelector('parsererror')) return null;
    const elements = [];
    doc.querySelectorAll('osm > node, osm > way, osm > relation').forEach(el => {
      const tags = {};
      el.querySelectorAll(':scope > tag').forEach(t => {
        const k = t.getAttribute('k');
        if (k) tags[k] = t.getAttribute('v') || '';
      });
      elements.push({ type: el.tagName, id: el.getAttribute('id') || '', tags });
    });
    return elements;
  }

  let hasApiProxy = typeof location !== 'undefined' && /^https?:$/i.test(location.protocol);

  function ensureMinBBox(bbox, minSpan = 0.18) {
    let { south, north, west, east } = bbox;
    if (north - south < minSpan) {
      const mid = (south + north) / 2;
      south = mid - minSpan / 2;
      north = mid + minSpan / 2;
    }
    if (east - west < minSpan) {
      const mid = (west + east) / 2;
      west = mid - minSpan / 2;
      east = mid + minSpan / 2;
    }
    return { south, north, west, east, area: (north - south) * (east - west) };
  }

  function parsePhotonFeatures(features) {
    for (const f of features || []) {
      const ext = f.properties?.extent;
      if (Array.isArray(ext) && ext.length === 4) {
        const [west, north, east, south] = ext.map(Number);
        if ([south, north, west, east].every(Number.isFinite)) {
          return ensureMinBBox({ south, north, west, east });
        }
      }
      const coords = f.geometry?.coordinates;
      if (Array.isArray(coords) && coords.length >= 2) {
        const [lon, lat] = coords.map(Number);
        if (Number.isFinite(lat) && Number.isFinite(lon)) {
          return ensureMinBBox({ south: lat, north: lat, west: lon, east: lon }, 0.22);
        }
      }
    }
    return null;
  }

  async function geocodeViaProxy(query) {
    const r = await fetch(`/api/geocode?q=${encodeURIComponent(query)}`);
    const ct = r.headers.get('content-type') || '';
    const text = await r.text();
    if (!ct.includes('application/json')) {
      hasApiProxy = false;
      return null;
    }
    let data;
    try { data = JSON.parse(text); } catch { hasApiProxy = false; return null; }
    if (r.ok && Number.isFinite(data?.south)) return data;
    if (r.status === 404 && data?.error?.startsWith("Couldn't find")) throw new Error(data.error);
    if (r.status === 404 || r.status === 405) hasApiProxy = false;
    return null;
  }

  function readGeoCache(query) {
    try {
      const all = JSON.parse(localStorage.getItem(GEO_CACHE_KEY)) || {};
      const entry = all[query.toLowerCase()];
      if (entry && Date.now() - entry.ts < GEO_TTL_MS && Number.isFinite(entry.bbox?.south)) {
        return entry.bbox;
      }
    } catch { /* ignore */ }
    return null;
  }

  function writeGeoCache(query, bbox) {
    try {
      const all = JSON.parse(localStorage.getItem(GEO_CACHE_KEY)) || {};
      all[query.toLowerCase()] = { bbox, ts: Date.now() };
      localStorage.setItem(GEO_CACHE_KEY, JSON.stringify(all));
    } catch { /* ignore */ }
  }

  async function geocode(query) {
    const cached = readGeoCache(query);
    if (cached) return cached;

    if (hasApiProxy) {
      try {
        const proxied = await geocodeViaProxy(query);
        if (proxied) {
          writeGeoCache(query, proxied);
          return proxied;
        }
      } catch (err) {
        if (err.message.startsWith("Couldn't find")) throw err;
      }
    }

    try {
      const r = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=5&q=${encodeURIComponent(query)}`);
      const text = await r.text();
      if (r.ok) {
        const data = JSON.parse(text);
        if (Array.isArray(data) && data.length) {
          const candidates = data.filter(d => d.class === 'boundary' || d.class === 'place');
          const pool = candidates.length ? candidates : data;
          let best = null;
          let bestArea = -1;
          for (const d of pool) {
            const [south, north, west, east] = d.boundingbox.map(Number);
            const area = (north - south) * (east - west);
            if (area > bestArea) {
              bestArea = area;
              best = { south, north, west, east };
            }
          }
          if (best) {
            const bbox = ensureMinBBox(best);
            writeGeoCache(query, bbox);
            return bbox;
          }
        }
      }
    } catch {
      // Fallback to Photon when Nominatim blocks browser CORS/Referer (e.g. shared hosting)
    }

    const pr = await fetch(`https://photon.komoot.io/api?q=${encodeURIComponent(query)}&limit=5`);
    if (!pr.ok) throw new Error('Location lookup failed. Try again shortly.');
    const pData = await pr.json();
    const bbox = parsePhotonFeatures(pData.features);
    if (!bbox) throw new Error(`Couldn't find "${query}". Add a state or country.`);
    writeGeoCache(query, bbox);
    return bbox;
  }

  function splitBBox(bbox, maxSpan = 0.22, maxGrid = 5) {
    const latSpan = Math.max(0.001, bbox.north - bbox.south);
    const lonSpan = Math.max(0.001, bbox.east - bbox.west);
    const ny = Math.min(maxGrid, Math.max(1, Math.ceil(latSpan / maxSpan)));
    const nx = Math.min(maxGrid, Math.max(1, Math.ceil(lonSpan / maxSpan)));
    const tiles = [];
    for (let iy = 0; iy < ny; iy++) {
      const south = bbox.south + (latSpan * iy) / ny;
      const north = bbox.south + (latSpan * (iy + 1)) / ny;
      for (let ix = 0; ix < nx; ix++) {
        const west = bbox.west + (lonSpan * ix) / nx;
        const east = bbox.west + (lonSpan * (ix + 1)) / nx;
        tiles.push({ south, north, west, east });
      }
    }
    return tiles;
  }

  function chunkCats(cats, maxPerBatch = 12) {
    if (cats.length <= maxPerBatch) return [cats];
    const batches = [];
    for (let i = 0; i < cats.length; i += maxPerBatch) {
      batches.push(cats.slice(i, i + maxPerBatch));
    }
    return batches;
  }

  function buildOverpassQuery(bbox, cats) {
    const b = `(${bbox.south.toFixed(5)},${bbox.west.toFixed(5)},${bbox.north.toFixed(5)},${bbox.east.toFixed(5)})`;
    const byKey = new Map();
    const addTag = (k, v) => {
      if (!byKey.has(k)) byKey.set(k, new Set());
      byKey.get(k).add(v);
    };
    cats.forEach(c => {
      addTag(c.key, c.value);
      if (c.alt) c.alt.forEach(([ak, av]) => addTag(ak, av));
    });
    const clauses = [];
    byKey.forEach((valsSet, key) => {
      const vals = [...valsSet];
      if (vals.length === 1) {
        clauses.push(`nwr["${key}"="${vals[0]}"]["name"]${b};`);
      } else {
        clauses.push(`nwr["${key}"~"^(${vals.join('|')})$"]["name"]${b};`);
      }
    });
    if (cats.length >= 1 && cats.length <= 4) {
      const rxParts = cats.map(c => c.nameRx).filter(Boolean);
      if (rxParts.length) {
        clauses.push(`nwr[~"^(shop|amenity|office|craft|healthcare|tourism)$"~"."]["name"~"${rxParts.join('|')}",i]${b};`);
      }
    }
    return `[out:json][timeout:45];\n(\n${clauses.join('\n')}\n);\nout center tags;`;
  }

  function linkAbort(parentSignal, timeoutMs) {
    if (typeof AbortController === 'undefined') return { signal: undefined, cleanup: () => { } };
    const ctrl = new AbortController();
    const onParent = () => ctrl.abort('cancelled');
    if (parentSignal) {
      if (parentSignal.aborted) ctrl.abort('cancelled');
      else parentSignal.addEventListener('abort', onParent, { once: true });
    }
    const timer = setTimeout(() => ctrl.abort('timeout'), timeoutMs);
    return {
      signal: ctrl.signal,
      cleanup: () => {
        clearTimeout(timer);
        if (parentSignal) parentSignal.removeEventListener('abort', onParent);
      }
    };
  }

  async function postOverpass(endpoint, query, parentSignal) {
    const { signal, cleanup } = linkAbort(parentSignal, 48000);
    try {
      const r = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'data=' + encodeURIComponent(query),
        signal
      });
      const text = await r.text();
      if (!r.ok) {
        const detail = extractXmlError(text);
        const err = new Error(detail ? `OpenStreetMap error (${r.status}): ${detail}` : `OpenStreetMap query failed (${r.status}).`);
        err.status = r.status;
        err.retryable = r.status === 429 || r.status >= 500;
        throw err;
      }

      let data;
      try {
        data = JSON.parse(text);
      } catch {
        const detail = extractXmlError(text);
        if (!detail) {
          const xmlElements = parseOsmXml(text);
          if (xmlElements) return xmlElements;
        }
        const err = new Error(detail ? `OpenStreetMap server message: ${detail}` : 'OpenStreetMap returned XML instead of JSON.');
        err.status = 504;
        err.retryable = true;
        throw err;
      }

      if (data.remark && /timed out|memory|out of|rate|busy|slot/i.test(data.remark) && !(data.elements && data.elements.length)) {
        const err = new Error(`OpenStreetMap overloaded: ${data.remark}`);
        err.status = 504;
        err.retryable = true;
        throw err;
      }
      return data.elements || [];
    } catch (err) {
      if (parentSignal?.aborted || err.cancelled) {
        const cErr = new Error('Search cancelled.');
        cErr.name = 'AbortError';
        cErr.cancelled = true;
        cErr.retryable = false;
        throw cErr;
      }
      if (err.name === 'AbortError') {
        const tErr = new Error('OpenStreetMap request timed out.');
        tErr.status = 504;
        tErr.retryable = true;
        throw tErr;
      }
      if (err.retryable === undefined) err.retryable = true;
      throw err;
    } finally {
      cleanup();
    }
  }

  async function postOverpassProxy(query, parentSignal) {
    const { signal, cleanup } = linkAbort(parentSignal, 11000);
    try {
      const r = await fetch('/api/overpass', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
        signal
      });
      const ct = r.headers.get('content-type') || '';
      if (r.status === 404 || r.status === 405 || !ct.includes('application/json')) {
        hasApiProxy = false;
        return null;
      }
      const data = await r.json();
      if (r.ok && Array.isArray(data?.elements)) return data.elements;
      const err = new Error(data?.error || `OpenStreetMap proxy failed (${r.status}).`);
      err.status = r.status;
      err.retryable = r.status === 429 || r.status >= 500;
      throw err;
    } catch (err) {
      if (parentSignal?.aborted) {
        err.cancelled = true;
        err.retryable = false;
      }
      throw err;
    } finally {
      cleanup();
    }
  }

  async function queryOverpassAdaptive(bbox, cats, depth = 0, mirrorOffset = 0, signal = null) {
    if (signal?.aborted) throw Object.assign(new Error('Search cancelled.'), { name: 'AbortError', cancelled: true, retryable: false });
    const query = buildOverpassQuery(bbox, cats);
    let lastErr = null;

    if (hasApiProxy) {
      try {
        const proxied = await postOverpassProxy(query, signal);
        if (proxied) return proxied;
      } catch (err) {
        lastErr = err;
        if (err.cancelled || err.retryable === false) throw err;
      }
    }

    for (let i = 0; i < OVERPASS_ENDPOINTS.length; i++) {
      const endpoint = OVERPASS_ENDPOINTS[(mirrorOffset + i) % OVERPASS_ENDPOINTS.length];
      try {
        return await postOverpass(endpoint, query, signal);
      } catch (err) {
        lastErr = err;
        if (err.cancelled || !err.retryable) throw err;
        if (i + 1 < OVERPASS_ENDPOINTS.length) await sleep(1200, signal);
      }
    }

    if (cats.length > 1) {
      const mid = Math.ceil(cats.length / 2);
      const left = await queryOverpassAdaptive(bbox, cats.slice(0, mid), depth, mirrorOffset + 1, signal);
      await sleep(500, signal);
      const right = await queryOverpassAdaptive(bbox, cats.slice(mid), depth, mirrorOffset + 1, signal);
      return [...left, ...right];
    }

    if (depth < 2 && (bbox.north - bbox.south > 0.01 || bbox.east - bbox.west > 0.01)) {
      const midLat = (bbox.south + bbox.north) / 2;
      const midLon = (bbox.west + bbox.east) / 2;
      const subTiles = [
        { south: bbox.south, north: midLat, west: bbox.west, east: midLon },
        { south: bbox.south, north: midLat, west: midLon, east: bbox.east },
        { south: midLat, north: bbox.north, west: bbox.west, east: midLon },
        { south: midLat, north: bbox.north, west: midLon, east: bbox.east }
      ];
      const combined = [];
      for (const sub of subTiles) {
        await sleep(500, signal);
        combined.push(...await queryOverpassAdaptive(sub, cats, depth + 1, mirrorOffset + 1, signal));
      }
      return combined;
    }

    throw lastErr || new Error('OpenStreetMap query failed. Try again shortly.');
  }

  async function searchOSM(bbox, cats, onProgress, signal) {
    const tiles = cats.length <= 4 ? splitBBox(bbox, 0.45, 3) : splitBBox(bbox, 0.28, 4);
    const batches = chunkCats(cats, 10);
    const total = tiles.length * batches.length;
    const seenIds = new Set();
    const results = [];
    const tileErrors = [];
    let step = 0;

    for (let tIdx = 0; tIdx < tiles.length; tIdx++) {
      for (let bIdx = 0; bIdx < batches.length; bIdx++) {
        if (signal?.aborted) break;
        step++;
        if (onProgress) onProgress(step, total, results.length);
        try {
          const elements = await queryOverpassAdaptive(tiles[tIdx], batches[bIdx], 0, step - 1, signal);
          for (const el of elements) {
            const uid = `${el.type}/${el.id}`;
            if (seenIds.has(uid)) continue;
            seenIds.add(uid);
            results.push(fromOSM(el, batches[bIdx]));
          }
        } catch (err) {
          if (err.cancelled || signal?.aborted) throw err;
          tileErrors.push(err.message);
        }
        if (step < total && !signal?.aborted) await sleep(650, signal);
      }
    }
    if (!results.length && tileErrors.length) throw new Error(tileErrors[0]);
    return { results, partialErrors: tileErrors };
  }

  // ---------- Google Places (New) ----------

  async function searchGoogle(cat, location, key, onPage, signal) {
    const out = [];
    let pageToken = '';
    for (let page = 0; page < 3; page++) {
      if (signal?.aborted) break;
      if (page > 0) {
        if (onPage) onPage(page + 1);
        await sleep(1800, signal);
      }
      const payload = { textQuery: `${cat.q} in ${location}`, maxResultCount: 20 };
      if (pageToken) payload.pageToken = pageToken;
      const r = await fetch('https://places.googleapis.com/v1/places:searchText', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': key,
          'X-Goog-FieldMask': 'places.displayName,places.formattedAddress,places.internationalPhoneNumber,places.nationalPhoneNumber,places.websiteUri,places.googleMapsUri,places.userRatingCount,nextPageToken'
        },
        body: JSON.stringify(payload),
        signal
      });
      if (!r.ok) {
        const text = await r.text();
        throw new Error(`Google Places error ${r.status}: ${text.slice(0, 160)}`);
      }
      const data = await r.json();
      (data.places || []).forEach(p => {
        out.push({
          name: p.displayName?.text || '',
          category: cat.label,
          address: p.formattedAddress || '',
          phone: p.internationalPhoneNumber || p.nationalPhoneNumber || '',
          website: p.websiteUri || '',
          instagram: '',
          source: 'Google Places',
          reviews: p.userRatingCount ?? '',
          mapsUrl: p.googleMapsUri || ''
        });
      });
      if (!data.nextPageToken) break;
      pageToken = data.nextPageToken;
    }
    return out;
  }

  // ---------- CSV Import (Outscraper / PhantomBuster) ----------

  function detectCsvDelimiter(text) {
    const firstLine = (text.split(/\r?\n/)[0] || '');
    const counts = {
      ',': (firstLine.match(/,/g) || []).length,
      ';': (firstLine.match(/;/g) || []).length,
      '\t': (firstLine.match(/\t/g) || []).length
    };
    if (counts['\t'] > counts[','] && counts['\t'] >= counts[';']) return '\t';
    if (counts[';'] > counts[',']) return ';';
    return ',';
  }

  function parseCSV(text) {
    const clean = text.replace(/^\uFEFF/, '');
    const delim = detectCsvDelimiter(clean);
    const rows = [];
    let row = [];
    let field = '';
    let inQuotes = false;

    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      const next = clean[i + 1];
      if (inQuotes) {
        if (ch === '"' && next === '"') {
          field += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          field += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === delim) {
        row.push(field);
        field = '';
      } else if (ch === '\r' && next === '\n') {
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
    if (field.length || row.length) {
      row.push(field);
      rows.push(row);
    }
    return rows.filter(r => r.some(cell => cell.trim() !== ''));
  }

  function normalizeWebsite(val) {
    const s = (val || '').trim();
    if (!s) return '';
    if (/^(n\/a|na|none|null|-|no website)$/i.test(s)) return '';
    return s;
  }

  function importCSVText(text) {
    const table = parseCSV(text);
    if (table.length < 2) throw new Error('CSV needs a header row and at least one business row.');

    const headers = table[0].map(h => h.trim().toLowerCase().replace(/\s+/g, '_'));
    const idxOf = (...names) => headers.findIndex(h => names.includes(h));

    const iName = idxOf('name', 'title', 'business_name', 'place_name', 'query_name', 'company');
    const iCat = idxOf('category', 'type', 'main_type', 'subtypes', 'niche');
    const iAddr = idxOf('full_address', 'address', 'street', 'location', 'city');
    const iPhone = idxOf('phone', 'phone_number', 'telephone', 'international_phone_number');
    const iSite = idxOf('site', 'website', 'website_url', 'domain', 'company_website');
    const iIg = idxOf('instagram', 'instagram_url', 'ig', 'social_instagram');
    const iRev = idxOf('reviews', 'reviews_count', 'rating_count', 'user_ratings_total');
    const iMaps = idxOf('location_link', 'google_maps_url', 'maps_url', 'place_url', 'url');

    if (iName === -1) throw new Error('Could not find a "name" or "title" column in this CSV.');

    const fallbackCat = selectedCats()[0]?.label || '';
    const out = [];
    for (let r = 1; r < table.length; r++) {
      const cols = table[r];
      const name = (cols[iName] || '').trim();
      if (!name) continue;

      const rawSite = iSite >= 0 ? normalizeWebsite(cols[iSite]) : '';
      let instagram = iIg >= 0 ? (cols[iIg] || '').trim() : '';
      let website = rawSite;
      if (!instagram && /instagram\.com/i.test(rawSite)) {
        instagram = rawSite;
      }

      out.push({
        name,
        category: iCat >= 0 && cols[iCat]?.trim() ? cols[iCat].trim() : fallbackCat,
        address: iAddr >= 0 ? (cols[iAddr] || '').trim() : '',
        phone: iPhone >= 0 ? (cols[iPhone] || '').trim() : '',
        website,
        instagram,
        source: 'CSV Import',
        reviews: iRev >= 0 ? (cols[iRev] || '').trim() : '',
        mapsUrl: iMaps >= 0 ? (cols[iMaps] || '').trim() : ''
      });
    }
    return out;
  }

  async function loadCsvFile(file) {
    if (!file) return;
    $('csvPaste').value = await file.text();
    setStatus(`Loaded ${file.name}. Click "Filter CSV (website = empty)" to process.`);
  }

  $('csvFile').addEventListener('change', e => loadCsvFile(e.target.files?.[0]));

  const csvWrap = $('csvImportWrap');
  csvWrap.addEventListener('dragover', e => {
    e.preventDefault();
    csvWrap.classList.add('dragover');
  });
  csvWrap.addEventListener('dragleave', () => csvWrap.classList.remove('dragover'));
  csvWrap.addEventListener('drop', e => {
    e.preventDefault();
    csvWrap.classList.remove('dragover');
    const file = e.dataTransfer?.files?.[0];
    if (file) loadCsvFile(file);
  });

  // ---------- Recent Searches ----------

  function loadRecentSearches() {
    try { return JSON.parse(localStorage.getItem(RECENT_KEY)) || []; }
    catch { return []; }
  }

  function saveRecentSearch(entry) {
    if (!entry.locs.length || entry.source === 'csv') return;
    const list = loadRecentSearches().filter(item =>
      !(item.niche === entry.niche && item.customNiche === entry.customNiche && item.locs.join('|') === entry.locs.join('|') && item.source === entry.source)
    );
    list.unshift(entry);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 5))); }
    catch { /* ignore */ }
    renderRecentSearches();
  }

  function renderRecentSearches() {
    const box = $('recentSearches');
    const list = loadRecentSearches();
    box.replaceChildren();
    box.hidden = !list.length;
    if (!list.length) return;
    const lbl = document.createElement('span');
    lbl.className = 'recent-label';
    lbl.textContent = 'Recent:';
    box.append(lbl);
    list.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'recent-chip';
      const nicheName = item.niche === CUSTOM_NICHE
        ? item.customNiche
        : (item.niche === '__all' ? 'All niches' : (CATS.find(c => c.id === item.niche)?.label || item.niche));
      const locLabel = item.locs.length > 1 ? `${item.locs[0].split(',')[0]} +${item.locs.length - 1}` : item.locs[0].split(',')[0];
      btn.textContent = `${nicheName} · ${locLabel}`;
      btn.addEventListener('click', () => {
        $('niche').value = item.niche;
        syncNicheUI();
        if (item.niche === CUSTOM_NICHE) $('customNiche').value = item.customNiche || '';
        $('source').value = item.source;
        syncSourceUI();
        queuedCities = item.locs.length > 1 ? [...item.locs] : [];
        if (item.locs.length === 1) setLoc(item.locs[0]);
        renderCityQueue();
        updateQueryPreview();
      });
      box.append(btn);
    });
  }

  // ---------- Search & Filter Flow ----------

  function dedupe(list) {
    const seen = new Map();
    list.forEach(l => {
      if (!l.name) return;
      const key = (l.name + '|' + l.address).toLowerCase();
      if (!seen.has(key)) seen.set(key, { ...l, status: l.status || 'New', notes: l.notes || '' });
    });
    return [...seen.values()];
  }

  $('cancelBtn').addEventListener('click', () => {
    if (activeSearchCtrl) activeSearchCtrl.abort();
  });

  $('f').addEventListener('submit', async e => {
    e.preventDefault();
    const cats = selectedCats();
    const locs = targetLocations();
    const source = $('source').value;
    const key = $('gkey').value.trim();

    if (source !== 'csv') {
      if (!cats.length) return setStatus('Pick or type a business niche first.', true);
      if (!locs.length) return setStatus('Choose a continent, country, and city first.', true);
      if (source === 'osm' && cats.some(c => c.id === CUSTOM_NICHE)) {
        return setStatus('Custom niches require Google Places or CSV Import (OpenStreetMap needs a preset niche).', true);
      }
      if (source === 'google' && !key) return setStatus('Enter your Google API key.', true);
    }

    const btn = $('go');
    const cancelBtn = $('cancelBtn');
    btn.disabled = true;
    cancelBtn.hidden = false;
    $('csv').hidden = true;
    $('selBtn').hidden = true;
    activeSearchCtrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const signal = activeSearchCtrl ? activeSearchCtrl.signal : null;

    let found = [];
    const errors = [];
    let cancelled = false;

    try {
      if (source === 'csv') {
        const raw = $('csvPaste').value.trim();
        if (!raw) throw new Error('Upload or paste an Outscraper / PhantomBuster CSV first.');
        found = importCSVText(raw);
      } else if (source === 'osm') {
        saveRecentSearch({ niche: $('niche').value, customNiche: $('customNiche').value.trim(), locs, source });
        for (let idx = 0; idx < locs.length; idx++) {
          if (signal?.aborted) { cancelled = true; break; }
          const loc = locs[idx];
          setStatus(locs.length > 1 ? `Looking up ${loc} (${idx + 1}/${locs.length})…` : 'Looking up location…');
          try {
            const bbox = await geocode(loc);
            const res = await searchOSM(bbox, cats, (done, total, count) => {
              const prefix = locs.length > 1 ? `${loc} · ` : '';
              setStatus(total > 1
                ? `Querying OpenStreetMap (${prefix}${done}/${total} regions · ${found.length + count} found)…`
                : `Querying OpenStreetMap${locs.length > 1 ? ` (${loc})` : ''}…`);
            }, signal);
            found.push(...res.results);
            if (res.partialErrors.length) errors.push(`${loc}: ${res.partialErrors[0]}`);
          } catch (err) {
            if (err.cancelled || signal?.aborted) { cancelled = true; break; }
            errors.push(`${loc}: ${err.message}`);
          }
        }
        if (!found.length && errors.length && !cancelled) throw new Error(errors[0]);
      } else {
        saveRecentSearch({ niche: $('niche').value, customNiche: $('customNiche').value.trim(), locs, source });
        for (const loc of locs) {
          for (const c of cats) {
            if (signal?.aborted) { cancelled = true; break; }
            setStatus(`Searching Google Places: ${c.label} in ${loc}…`);
            try {
              found.push(...await searchGoogle(c, loc, key, p => setStatus(`Searching Google Places: ${c.label} in ${loc} (page ${p})…`), signal));
            } catch (err) {
              if (err.cancelled || signal?.aborted) { cancelled = true; break; }
              errors.push(err.message);
            }
          }
        }
        if (!found.length && errors.length && !cancelled) throw new Error(errors[0]);
      }

      const merge = $('mergeMode').checked;
      leads = dedupe(merge ? [...leads, ...found] : found);
      applySaved();
      saveState();
      render();
      const noRealSite = leads.filter(l => !hasRealWebsite(l)).length;
      const topCount = leads.filter(isTopPick).length;
      if (cancelled) {
        setStatus(`Search cancelled · kept ${leads.length} businesses (${topCount} top picks).`);
      } else if (errors.length) {
        setStatus(`${leads.length} businesses loaded · ${noRealSite} without real website (partial warning: ${errors[0]})`, true);
      } else {
        setStatus(`${leads.length} businesses loaded · ${noRealSite} without real website · ${topCount} top picks.`);
      }
    } catch (err) {
      if (err.cancelled) setStatus('Search cancelled.');
      else setStatus(err.message, true);
    } finally {
      activeSearchCtrl = null;
      btn.disabled = false;
      cancelBtn.hidden = true;
    }
  });

  // ---------- Scoring & Rendering ----------

  const SOCIAL_HOSTS = /(?:^|\.)(instagram\.com|facebook\.com|fb\.com|m\.facebook\.com|tiktok\.com|linktr\.ee|wa\.me|whatsapp\.com|yelp\.com|yellowpages\.com|twitter\.com|x\.com|linkedin\.com|youtube\.com)$/i;

  function safeUrl(s) {
    return /^https?:\/\//i.test(s) ? s : 'https://' + s;
  }

  function isSocialOnlyUrl(url) {
    if (!url) return false;
    try {
      const host = new URL(safeUrl(url)).hostname;
      return SOCIAL_HOSTS.test(host);
    } catch {
      return false;
    }
  }

  function hasRealWebsite(lead) {
    return Boolean(lead.website) && !isSocialOnlyUrl(lead.website);
  }

  function isReachable(lead) {
    return Boolean((lead.phone || '').trim() || (lead.instagram || '').trim());
  }

  function scoreLead(lead) {
    let score = 0;
    if (!lead.website) score += 35;
    else if (isSocialOnlyUrl(lead.website)) score += 30;
    const digits = (lead.phone || '').replace(/\D+/g, '');
    if (digits.length >= 7) score += 25;
    else if (lead.phone) score += 15;
    if (lead.instagram) score += 10;
    const rev = Number(lead.reviews) || 0;
    if (rev >= 20) score += 20;
    else if (rev >= 5) score += 15;
    else if (rev >= 1) score += 8;
    if (lead.address && lead.address.length > 8) score += 10;
    return Math.min(100, score);
  }

  function isTopPick(lead) {
    return !hasRealWebsite(lead) && isReachable(lead) && scoreLead(lead) >= 65;
  }

  function matchesResultFilter(l) {
    if (activeFilter === 'with') return hasRealWebsite(l);
    if (activeFilter === 'without') return !hasRealWebsite(l);
    if (activeFilter === 'new') return l.status === 'New';
    if (activeFilter === 'top') return isTopPick(l);
    return true;
  }

  function visibleLeads() {
    const q = $('q').value.trim().toLowerCase();
    const st = $('fStatus').value;
    const reachOnly = $('reachableOnly').checked;
    const sortBy = $('sortBy').value;

    const list = leads.filter(l =>
      matchesResultFilter(l) &&
      (!reachOnly || isReachable(l)) &&
      (!st || l.status === st) &&
      (!q || `${l.name} ${l.category} ${l.address}`.toLowerCase().includes(q))
    );

    list.sort((a, b) => {
      if (sortBy === 'reviews') return (Number(b.reviews) || 0) - (Number(a.reviews) || 0);
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      const sd = scoreLead(b) - scoreLead(a);
      return sd !== 0 ? sd : (Number(b.reviews) || 0) - (Number(a.reviews) || 0);
    });
    return list;
  }

  function whatsappUrl(lead) {
    const digits = (lead.phone || '').replace(/\D+/g, '');
    if (digits.length < 7) return '';
    return `https://wa.me/${digits}?text=${encodeURIComponent(fillTemplate(lead))}`;
  }

  function instagramUrl(lead) {
    if (lead.instagram) {
      if (/^https?:\/\//i.test(lead.instagram)) return lead.instagram;
      const handle = lead.instagram.replace(/^@/, '').trim();
      if (handle) return `https://www.instagram.com/${encodeURIComponent(handle)}/`;
    }
    const area = lead.source === 'CSV Import' && lead.address ? lead.address : ($('loc').value.trim() || lead.address);
    return 'https://www.google.com/search?q=' + encodeURIComponent(`site:instagram.com "${lead.name}" ${area}`);
  }

  function cell(text, cls = '') {
    const td = document.createElement('td');
    if (cls) td.className = cls;
    td.textContent = text || '—';
    return td;
  }

  function chipLink(href, label, extraClass = '') {
    const a = document.createElement('a');
    a.className = extraClass ? `contact-chip ${extraClass}` : 'contact-chip';
    a.href = href;
    a.textContent = label;
    if (!href.startsWith('tel:')) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    return a;
  }

  function rowFor(lead) {
    const tr = document.createElement('tr');

    const nameTd = cell(lead.name, 'name');
    const score = scoreLead(lead);
    const badge = document.createElement('span');
    badge.className = isTopPick(lead) ? 'pick-badge top' : 'pick-badge';
    badge.title = 'Pick quality score (0–100)';
    badge.textContent = isTopPick(lead) ? `Top · ${score}` : String(score);
    nameTd.append(badge);

    const typeText = lead.category + (lead.reviews !== '' ? ` · ${lead.reviews} reviews` : '');
    const typeTd = cell(typeText, 'subcell');
    typeTd.dataset.label = 'Niche';
    const addrTd = cell(lead.address, 'subcell');
    addrTd.dataset.label = 'Address';

    const webTd = document.createElement('td');
    webTd.dataset.label = 'Website';
    if (hasRealWebsite(lead)) {
      const a = document.createElement('a');
      a.href = safeUrl(lead.website);
      a.textContent = lead.website;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.style.color = 'var(--ink)';
      webTd.append(a);
    } else if (isSocialOnlyUrl(lead.website)) {
      const a = document.createElement('a');
      a.className = 'badge social-site';
      a.href = safeUrl(lead.website);
      a.textContent = 'Social only';
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      webTd.append(a);
    } else {
      const sBadge = document.createElement('span');
      sBadge.className = 'badge empty-site';
      sBadge.textContent = 'None listed';
      webTd.append(sBadge);
    }

    const contactTd = document.createElement('td');
    contactTd.dataset.label = 'Contact';
    const links = document.createElement('div');
    links.className = 'contact-links';
    if (lead.phone) {
      links.append(chipLink(`tel:${lead.phone.replace(/\s+/g, '')}`, lead.phone));
      const wa = whatsappUrl(lead);
      if (wa) links.append(chipLink(wa, 'WhatsApp', 'wa'));
    }
    links.append(chipLink(instagramUrl(lead), lead.instagram ? 'Instagram' : 'Find IG'));
    const checkHref = 'https://www.google.com/search?q=' + encodeURIComponent(`${lead.name} ${lead.address || $('loc').value}`);
    links.append(chipLink(checkHref, 'Check'));
    contactTd.append(links);

    const statusTd = document.createElement('td');
    statusTd.dataset.label = 'Status';
    const select = document.createElement('select');
    select.className = 'row-status';
    select.setAttribute('aria-label', `Outreach status for ${lead.name}`);
    STATUSES.forEach(s => select.append(new Option(s, s)));
    select.value = lead.status;
    select.addEventListener('change', () => {
      lead.status = select.value;
      saveState();
      updateStats();
      if (activeFilter === 'new') render();
    });
    statusTd.append(select);

    const notesTd = document.createElement('td');
    notesTd.dataset.label = 'Notes';
    const note = document.createElement('textarea');
    note.className = 'note';
    note.rows = 2;
    note.value = lead.notes || '';
    note.setAttribute('aria-label', `Notes for ${lead.name}`);
    note.addEventListener('input', () => {
      lead.notes = note.value;
      saveState();
    });
    notesTd.append(note);

    const pitchTd = document.createElement('td');
    pitchTd.dataset.label = 'Actions';
    const pitchWrap = document.createElement('div');
    pitchWrap.className = 'pitch-cell';
    const pitch = document.createElement('button');
    pitch.type = 'button';
    pitch.className = 'mini-btn';
    pitch.textContent = 'Copy pitch';
    pitch.addEventListener('click', () => copyText(fillTemplate(lead), `Pitch copied for ${lead.name}.`));
    const dismiss = document.createElement('button');
    dismiss.type = 'button';
    dismiss.className = 'dismiss-btn';
    dismiss.title = 'Remove from list';
    dismiss.setAttribute('aria-label', `Remove ${lead.name}`);
    dismiss.textContent = '×';
    dismiss.addEventListener('click', () => {
      leads = leads.filter(x => x !== lead);
      saveState();
      updateStats();
      render();
    });
    pitchWrap.append(pitch, dismiss);
    pitchTd.append(pitchWrap);

    tr.append(nameTd, typeTd, addrTd, webTd, contactTd, statusTd, notesTd, pitchTd);
    return tr;
  }

  function render() {
    const tbody = $('rows');
    tbody.replaceChildren();
    const rows = visibleLeads();
    rows.forEach(l => tbody.append(rowFor(l)));

    $('clearLeadsBtn').hidden = !leads.length;

    const empty = $('empty');
    if (!leads.length) {
      empty.textContent = 'No leads loaded yet. Search a niche and city above, or import an Outscraper / PhantomBuster CSV.';
      empty.hidden = false;
    } else if (!rows.length) {
      empty.textContent = 'No businesses match the current filter. Switch to "All" or adjust your search/status filter.';
      empty.hidden = false;
    } else {
      empty.hidden = true;
    }
  }

  // ---------- Persistence & Helpers ----------

  function loadState() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || { items: {} }; }
    catch { return { items: {} }; }
  }

  function leadKey(l) {
    return (l.name + '|' + l.address).toLowerCase();
  }

  function saveState() {
    const state = loadState();
    state.items = state.items || {};
    leads.forEach(l => { state.items[leadKey(l)] = { status: l.status, notes: l.notes || '' }; });
    state.leads = leads.slice(0, 1500);
    templates[activeAngle] = $('tpl').value;
    state.templates = templates;
    state.activeAngle = activeAngle;
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
    catch { /* storage blocked: keep working in memory */ }
  }

  function restoreSavedState() {
    const state = loadState();
    if (state.templates && typeof state.templates === 'object') {
      templates = { ...PITCH_ANGLES, ...state.templates };
    } else if (state.template) {
      templates.whatsapp = state.template;
    }
    if (state.activeAngle && templates[state.activeAngle]) {
      activeAngle = state.activeAngle;
    }
    setPitchAngle(activeAngle, false);
    if (Array.isArray(state.leads) && state.leads.length) {
      leads = state.leads;
      applySaved();
    }
  }

  function applySaved() {
    const items = loadState().items || {};
    leads.forEach(l => {
      const s = items[leadKey(l)];
      if (s) {
        l.status = s.status || 'New';
        l.notes = s.notes || '';
      }
    });
    updateStats();
  }

  function fillTemplate(l) {
    const area = l.source === 'CSV Import' && l.address ? l.address : ($('loc').value.trim() || l.address || 'your area');
    const revNote = Number(l.reviews) > 0 ? ` (especially with ${l.reviews} reviews)` : '';
    return $('tpl').value
      .replaceAll('{name}', l.name)
      .replaceAll('{category}', (l.category || 'business').toLowerCase())
      .replaceAll('{location}', area)
      .replaceAll('{reviews}', revNote);
  }

  function copyText(text, okMsg) {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(
        () => setStatus(okMsg),
        () => fallbackCopy(text, okMsg)
      );
      return;
    }
    fallbackCopy(text, okMsg);
  }

  function fallbackCopy(text, okMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.append(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    ta.remove();
    setStatus(ok ? okMsg : 'Copy blocked here. Select the text and copy it manually.', !ok);
  }

  function updateStats() {
    const count = s => leads.filter(l => l.status === s).length;
    const withSite = leads.filter(hasRealWebsite).length;
    const withoutSite = leads.length - withSite;
    const newCount = count('New');
    const topCount = leads.filter(isTopPick).length;

    const counts = {
      all: leads.length,
      with: withSite,
      without: withoutSite,
      new: newCount,
      top: topCount
    };
    document.querySelectorAll('#resultFilter .count').forEach(el => {
      const key = el.dataset.count;
      if (key in counts) el.textContent = counts[key];
    });

    const items = [
      ['Loaded', leads.length],
      ['No real site', withoutSite],
      ['Top picks', topCount],
      ['Contacted', count('Contacted')],
      ['Replied / Won', count('Replied') + count('Won')]
    ];
    const box = $('stats');
    box.replaceChildren();
    items.forEach(([label, value]) => {
      const d = document.createElement('div');
      d.className = 'stat';
      const b = document.createElement('b');
      b.textContent = value;
      const s = document.createElement('span');
      s.textContent = label;
      d.append(b, s);
      box.append(d);
    });
  }

  function setResultFilter(mode) {
    activeFilter = mode;
    if (mode === 'new') $('fStatus').value = '';
    $('resultFilter').querySelectorAll('.filter-pill').forEach(btn => {
      const on = btn.dataset.filter === mode;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    render();
  }

  function setPitchAngle(angle, persist = true) {
    if (!templates[angle]) return;
    activeAngle = angle;
    $('tpl').value = templates[angle];
    $('pitchAngles').querySelectorAll('.filter-pill').forEach(btn => {
      const on = btn.dataset.angle === angle;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    if (persist) {
      saveState();
      render();
    }
  }

  function buildCsvString() {
    const esc = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const header = ['Name', 'Score', 'Niche', 'Address', 'Phone', 'Website', 'Instagram', 'Outreach status', 'Notes', 'Source', 'Reviews', 'Link'];
    const lines = visibleLeads().map(l =>
      [l.name, scoreLead(l), l.category, l.address, l.phone, l.website, l.instagram, l.status, l.notes, l.source, l.reviews, l.mapsUrl].map(esc).join(',')
    );
    return [header.map(esc).join(','), ...lines].join('\n');
  }

  // ---------- Events & Export ----------

  $('addCityBtn').addEventListener('click', () => {
    const city = $('loc').value.trim();
    if (!city) return setStatus('Select or type a city before adding it to the queue.', true);
    if (!queuedCities.includes(city)) {
      queuedCities.push(city);
      renderCityQueue();
      updateQueryPreview();
      setStatus(`Queued ${city} (${queuedCities.length} ${queuedCities.length === 1 ? 'city' : 'cities'} in queue).`);
    }
  });

  $('copyQueryBtn').addEventListener('click', () => {
    const q = currentMapsQuery();
    copyText(q, `Copied Maps query: "${q}"`);
  });

  $('resultFilter').addEventListener('click', e => {
    const btn = e.target.closest('.filter-pill');
    if (btn?.dataset.filter) setResultFilter(btn.dataset.filter);
  });

  $('pitchAngles').addEventListener('click', e => {
    const btn = e.target.closest('.filter-pill');
    if (btn?.dataset.angle) setPitchAngle(btn.dataset.angle);
  });

  $('reachableOnly').addEventListener('change', render);
  $('sortBy').addEventListener('change', render);
  $('q').addEventListener('input', render);
  $('fStatus').addEventListener('change', () => {
    if ($('fStatus').value && activeFilter === 'new' && $('fStatus').value !== 'New') {
      setResultFilter('all');
      return;
    }
    render();
  });
  $('tpl').addEventListener('input', () => {
    saveState();
    render();
  });

  $('downloadCsvBtn').addEventListener('click', () => {
    const csv = buildCsvString();
    const nicheSlug = ($('niche').value || 'leads').replace(/[^a-z0-9]+/gi, '-').toLowerCase();
    const locSlug = (targetLocations()[0] || 'export').split(',')[0].trim().replace(/[^a-z0-9]+/gi, '-').toLowerCase();
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `leads-${nicheSlug}-${locSlug}.csv`;
    document.body.append(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setStatus('Downloaded filtered CSV.');
  });

  $('csvBtn').addEventListener('click', () => {
    const ta = $('csv');
    ta.value = buildCsvString();
    ta.hidden = false;
    $('selBtn').hidden = false;
    ta.focus();
    ta.select();
  });

  $('selBtn').addEventListener('click', () => {
    copyText($('csv').value, 'Filtered CSV copied to clipboard.');
  });

  $('clearLeadsBtn').addEventListener('click', () => {
    leads = [];
    saveState();
    updateStats();
    render();
    setStatus('Cleared lead list.');
  });

  try {
    const savedKey = sessionStorage.getItem(GKEY_SESSION);
    if (savedKey) $('gkey').value = savedKey;
  } catch { /* ignore */ }
  $('gkey').addEventListener('input', () => {
    try { sessionStorage.setItem(GKEY_SESSION, $('gkey').value); }
    catch { /* ignore */ }
  });

  initNiches();
  initGeo();
  syncSourceUI();
  restoreSavedState();
  renderRecentSearches();
  updateStats();
  render();
})();
