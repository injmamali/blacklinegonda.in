const servicesData = [
  {
    id: 'foam-wash',
    category: 'wash',
    badge: 'Signature Wash',
    icon: 'droplets',
    title: 'Premium Snow Foam Wash',
    desc: 'Thick pH-neutral snow foam that safely encapsulates dirt, safe for ceramic-coated cars, finished with microfiber drying & tyre polish.',
    serviceValue: 'Premium Snow Foam Wash'
  },
  {
    id: 'elite-wash',
    category: 'wash',
    badge: 'Most Popular',
    icon: 'sparkles',
    title: 'Full Detailed Elite Wash',
    desc: 'Complete exterior & interior refresh including alloy wheel & engine bay cleaning, cabin vacuuming, dashboard shine, and spray wax.',
    serviceValue: 'Full Detailed Elite Wash'
  },
  {
    id: 'ceramic-coating',
    category: 'protection',
    badge: 'Flagship Shield',
    icon: 'shield-check',
    title: 'Ceramic Coating',
    desc: 'Long-lasting hydrophobic paint armor that delivers deep mirror gloss, UV protection, and effortless cleaning against dust & water.',
    serviceValue: 'Ceramic Coating'
  },
  {
    id: 'ppf',
    category: 'protection',
    badge: 'Max Defense',
    icon: 'layers',
    title: 'Paint Protection Film (PPF)',
    desc: 'High-impact physical barrier against stone chips, road debris, and scratches — Protect Today, Preserve Tomorrow.',
    serviceValue: 'Paint Protection Film (PPF)'
  },
  {
    id: 'paint-correction',
    category: 'protection',
    badge: '3-Stage Studio',
    icon: 'disc',
    title: 'Paint Correction (Rubbing & Polish)',
    desc: 'Inspect, Correct & Refine workflow using dual-action machine polishing to remove swirl marks, haze, and oxidation.',
    serviceValue: 'Paint Correction (Inspect-Correct-Refine)'
  },
  {
    id: 'ceramic-wax',
    category: 'protection',
    badge: 'Gloss Boost',
    icon: 'sun',
    title: 'Ceramic Wax & Instant Gloss',
    desc: 'Quick hydrophobic top-coat for deeper gloss, richer dark reflections, and longer-lasting shine between full coatings.',
    serviceValue: 'Ceramic Wax & Instant Gloss'
  },
  {
    id: 'interior-exterior',
    category: 'wash',
    badge: 'Cabin Refresh',
    icon: 'armchair',
    title: 'Interior & Exterior Detailing',
    desc: 'Spotless cabin deep-cleaning, dry vacuuming, dashboard & trim conditioning, seat care, and fresh studio fragrance.',
    serviceValue: 'Interior & Exterior Detailing'
  },
  {
    id: 'denting-painting',
    category: 'body',
    badge: 'Bodyshop',
    icon: 'paintbrush',
    title: 'Denting & Painting',
    desc: 'Precision dent removal and spray-booth colour matching to bring damaged panels back to showroom life.',
    serviceValue: 'Denting & Painting'
  },
  {
    id: 'bike-detailing',
    category: 'body',
    badge: '2-Wheeler Care',
    icon: 'bike',
    title: 'Bike Foam Wash, Rubbing & Polish',
    desc: 'Dedicated two-wheeler detailing for street bikes & cruisers (TVS Raider, Royal Enfield & more) with tank polish & chain-safe wash.',
    serviceValue: 'Two-Wheeler / Bike Detailing'
  },
  {
    id: 'pick-drop',
    category: 'body',
    badge: 'Gonda City',
    icon: 'truck',
    title: 'Doorstep Pick & Drop Facility',
    desc: 'Zero-hassle pickup & drop within 5 km in Gonda City — convenience right at your doorstep.',
    serviceValue: 'Pick & Drop Care (₹449 Offer)'
  }
];

const packagesData = [
  {
    name: 'Essential Wash',
    price: '₹199',
    tag: 'Quick Refresh',
    highlight: false,
    features: [
      'Snow Foam Wash',
      'Interior Dry Vacuum',
      'Exterior Microfiber Drying',
      'Tyre Polish'
    ],
    selectVal: 'Essential Wash (₹199 Offer)'
  },
  {
    name: 'Signature Wash',
    price: '₹299',
    tag: 'Daily Care',
    highlight: false,
    features: [
      'Snow Foam Wash',
      'Interior Vacuum & Dusting',
      'Dashboard & Trim Shine',
      'Exterior Microfiber Drying & Tyre Polish'
    ],
    selectVal: 'Signature Wash (₹299 Offer)'
  },
  {
    name: 'Elite Wash',
    price: '₹399',
    tag: 'Best Value',
    highlight: true,
    features: [
      'Snow Foam Wash',
      'Interior Vacuum & Dashboard Shine',
      'Alloy Wheel & Engine Bay Cleaning',
      'Instant Gloss Wax / Spray Wax',
      'Tyre Polish & Exterior Drying'
    ],
    selectVal: 'Elite Wash (₹399 Offer)'
  },
  {
    name: 'Pick & Drop Care',
    price: '₹449',
    tag: 'Doorstep 5 KM',
    highlight: false,
    features: [
      'Pick & Drop Facility (up to 5 km Gonda)',
      'Premium Foam Wash',
      'Interior Dry Vacuuming',
      'Dashboard, Tyre Shine & Car Fragrance'
    ],
    selectVal: 'Pick & Drop Care (₹449 Offer)'
  }
];

const lineupData = [
  { model: 'Toyota Fortuner', service: 'Full Detailed Elite Wash & Cabin Makeover' },
  { model: 'Mahindra Scorpio-N', service: 'Premium Snow Foam Wash & Trim Care' },
  { model: 'Tata Sierra', service: 'Ceramic Coating & Gloss Protection' },
  { model: 'Ford EcoSport', service: 'Ceramic Wax & Deep Shine' },
  { model: 'Hyundai Venue & Creta', service: 'Interior & Exterior Detailing' },
  { model: 'Toyota Hyryder & Innova', service: 'Detailed Foam Wash & Interior Clean' },
  { model: 'Maruti Baleno & Ciaz', service: 'Paint Correction & Rubbing Polish' },
  { model: 'TVS Raider & Royal Enfield', service: '2-Wheeler Foam Wash & Polish' }
];

const loanTabsContent = {
  eligibility: `
    <div class="grid gap-4 sm:grid-cols-2">
      <div class="rounded-xl border border-white/10 bg-[#0c0c10] p-4">
        <div class="flex items-center gap-2 text-sm font-bold text-white">
          <i data-lucide="briefcase" class="h-4 w-4 text-red-500"></i>
          Salaried Individuals
        </div>
        <p class="mt-2 text-xs leading-relaxed text-zinc-400">Fast processing for salaried professionals with regular bank-credited income.</p>
      </div>
      <div class="rounded-xl border border-white/10 bg-[#0c0c10] p-4">
        <div class="flex items-center gap-2 text-sm font-bold text-white">
          <i data-lucide="building-2" class="h-4 w-4 text-red-500"></i>
          Self-Employed &amp; Business Owners
        </div>
        <p class="mt-2 text-xs leading-relaxed text-zinc-400">Tailored used car loan, refinance, and top-up options for entrepreneurs.</p>
      </div>
    </div>
    <ul class="mt-5 space-y-2.5 text-sm text-zinc-300">
      <li class="flex items-center gap-2.5"><i data-lucide="check-circle-2" class="h-4 w-4 shrink-0 text-red-500"></i> Verifiable income &amp; repayment capacity assessment</li>
      <li class="flex items-center gap-2.5"><i data-lucide="check-circle-2" class="h-4 w-4 shrink-0 text-red-500"></i> Vehicle age &amp; physical condition inspection</li>
      <li class="flex items-center gap-2.5"><i data-lucide="check-circle-2" class="h-4 w-4 shrink-0 text-red-500"></i> Credit history review for competitive terms</li>
    </ul>
  `,
  documents: `
    <div class="grid gap-4 sm:grid-cols-2">
      <div class="rounded-xl border border-white/10 bg-[#0c0c10] p-4">
        <div class="text-xs font-bold uppercase tracking-wider text-red-500">1. KYC Documents</div>
        <p class="mt-1.5 text-xs leading-relaxed text-zinc-300">PAN Card, Aadhaar / Address Proof, Passport-size Photo</p>
      </div>
      <div class="rounded-xl border border-white/10 bg-[#0c0c10] p-4">
        <div class="text-xs font-bold uppercase tracking-wider text-red-500">2. Income Proof</div>
        <p class="mt-1.5 text-xs leading-relaxed text-zinc-300">Salaried: Salary Slips &amp; Bank Statements • Self-Employed: 2–3 yrs ITR, Financials &amp; GST</p>
      </div>
      <div class="rounded-xl border border-white/10 bg-[#0c0c10] p-4">
        <div class="text-xs font-bold uppercase tracking-wider text-red-500">3. Vehicle Documents</div>
        <p class="mt-1.5 text-xs leading-relaxed text-zinc-300">Registration Certificate (RC), Valid Insurance, Vehicle Inspection &amp; Photos</p>
      </div>
      <div class="rounded-xl border border-white/10 bg-[#0c0c10] p-4">
        <div class="text-xs font-bold uppercase tracking-wider text-red-500">4. Valuation &amp; Loan</div>
        <p class="mt-1.5 text-xs leading-relaxed text-zinc-300">Valuation Report, Sale Agreement, Foreclosure / NOC (for transfer/refinance)</p>
      </div>
    </div>
  `
};

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('opacity-0', 'translate-y-4');
  toast.classList.add('opacity-100', 'translate-y-0');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-4');
    toast.classList.remove('opacity-100', 'translate-y-0');
  }, 3200);
}

function selectServiceAndScroll(serviceVal) {
  const sel = document.getElementById('serviceSelect');
  sel.value = serviceVal;
  if (serviceVal.includes('Pick & Drop')) {
    document.getElementById('pickDropCheck').checked = true;
  }
  document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
  showToast('Selected: ' + serviceVal);
}

function renderServices(filter) {
  const grid = document.getElementById('servicesGrid');
  const items = filter === 'all' ? servicesData : servicesData.filter(s => s.category === filter);
  grid.innerHTML = items.map(s => `
    <div class="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0c0c0f] p-6 transition red-border-glow">
      <div>
        <div class="flex items-center justify-between">
          <div class="flex h-11 w-11 items-center justify-center rounded-xl bg-red-600/15 text-red-500">
            <i data-lucide="${s.icon}" class="h-5 w-5"></i>
          </div>
          <span class="rounded-full border border-white/10 bg-zinc-900 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-zinc-300">
            ${s.badge}
          </span>
        </div>
        <h3 class="font-display mt-5 text-2xl font-bold uppercase text-white">${s.title}</h3>
        <p class="mt-2 text-sm leading-relaxed text-zinc-400">${s.desc}</p>
      </div>
      <button type="button" data-book-service="${s.serviceValue}"
              class="book-service-btn mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-500 transition hover:text-red-400">
        Book This Service <i data-lucide="arrow-right" class="h-4 w-4"></i>
      </button>
    </div>
  `).join('');
  if (window.lucide) lucide.createIcons();
}

function renderPackages() {
  const grid = document.getElementById('packagesGrid');
  grid.innerHTML = packagesData.map(p => `
    <div class="flex flex-col justify-between rounded-2xl border ${p.highlight ? 'border-red-600 bg-gradient-to-b from-red-950/35 to-[#0c0c0f] red-glow' : 'border-white/10 bg-[#0c0c0f]'} p-6 transition red-border-glow">
      <div>
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold uppercase tracking-wider ${p.highlight ? 'text-red-400' : 'text-zinc-400'}">${p.tag}</span>
          ${p.highlight ? '<span class="rounded bg-red-600 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Popular</span>' : ''}
        </div>
        <h3 class="font-display mt-2 text-2xl font-bold uppercase text-white">${p.name}</h3>
        <div class="mt-3 font-display text-4xl font-bold text-red-500">${p.price}</div>
        <ul class="mt-5 space-y-2.5 text-xs text-zinc-300">
          ${p.features.map(f => `
            <li class="flex items-start gap-2">
              <i data-lucide="check" class="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-500"></i>
              <span>${f}</span>
            </li>
          `).join('')}
        </ul>
      </div>
      <button type="button" data-book-service="${p.selectVal}"
              class="book-service-btn mt-6 w-full rounded-xl ${p.highlight ? 'bg-red-600 text-white hover:bg-red-500' : 'border border-white/15 bg-zinc-900 text-white hover:border-red-500'} py-3 text-xs font-bold uppercase tracking-wider transition">
        Choose ${p.name}
      </button>
    </div>
  `).join('');
}

function renderLineup() {
  const grid = document.getElementById('lineupGrid');
  grid.innerHTML = lineupData.map(v => `
    <div class="rounded-xl border border-white/10 bg-[#0c0c0f] p-4 transition red-border-glow">
      <div class="flex items-center justify-between">
        <span class="font-display text-lg font-bold uppercase text-white">${v.model}</span>
        <i data-lucide="car" class="h-4 w-4 text-red-500"></i>
      </div>
      <p class="mt-1.5 text-xs text-zinc-400">${v.service}</p>
    </div>
  `).join('');
}

function setLoanTab(tabKey) {
  document.querySelectorAll('.loan-tab-btn').forEach(btn => {
    if (btn.dataset.loanTab === tabKey) {
      btn.classList.add('tab-active');
      btn.classList.remove('bg-zinc-900', 'text-zinc-300');
    } else {
      btn.classList.remove('tab-active');
      btn.classList.add('bg-zinc-900', 'text-zinc-300');
    }
  });
  document.getElementById('loanTabContent').innerHTML = loanTabsContent[tabKey];
  if (window.lucide) lucide.createIcons();
}

function buildWhatsappMessage() {
  const name = document.getElementById('custName').value.trim() || 'Customer';
  const phone = document.getElementById('custPhone').value.trim() || 'Not provided';
  const model = document.getElementById('vehicleModel').value.trim() || 'Vehicle';
  const service = document.getElementById('serviceSelect').value;
  const date = document.getElementById('preferredDate').value || 'Flexible';
  const pickDrop = document.getElementById('pickDropCheck').checked ? 'Yes (within 5 km Gonda)' : 'No (Studio Visit)';
  const notes = document.getElementById('custNotes').value.trim();

  let text = `Hi Blackline Automotive! I want to book a service:%0A` +
    `• Name: ${encodeURIComponent(name)}%0A` +
    `• Phone: ${encodeURIComponent(phone)}%0A` +
    `• Vehicle: ${encodeURIComponent(model)}%0A` +
    `• Service/Package: ${encodeURIComponent(service)}%0A` +
    `• Preferred Date: ${encodeURIComponent(date)}%0A` +
    `• Pick & Drop: ${encodeURIComponent(pickDrop)}`;
  if (notes) {
    text += `%0A• Notes: ${encodeURIComponent(notes)}`;
  }
  return {
    url: `https://wa.me/919194230021?text=${text}`,
    plain: `Hi Blackline Automotive! Booking Details:\nName: ${name}\nPhone: ${phone}\nVehicle: ${model}\nService: ${service}\nDate: ${date}\nPick & Drop: ${pickDrop}${notes ? '\nNotes: ' + notes : ''}`
  };
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast('Booking details copied!');
  } catch (err) {
    showToast('Ready to send via WhatsApp!');
  }
  document.body.removeChild(ta);
}

document.addEventListener('DOMContentLoaded', () => {
  renderServices('all');
  renderPackages();
  renderLineup();
  setLoanTab('eligibility');
  if (window.lucide) lucide.createIcons();

  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  mobileBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
  });

  document.getElementById('serviceFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('.service-filter-btn');
    if (!btn) return;
    document.querySelectorAll('.service-filter-btn').forEach(b => {
      b.classList.remove('tab-active');
      b.classList.add('bg-zinc-900/80', 'text-zinc-300');
    });
    btn.classList.add('tab-active');
    btn.classList.remove('bg-zinc-900/80', 'text-zinc-300');
    renderServices(btn.dataset.filter);
  });

  document.body.addEventListener('click', (e) => {
    const btn = e.target.closest('.book-service-btn');
    if (!btn) return;
    selectServiceAndScroll(btn.dataset.bookService);
  });

  document.querySelectorAll('.loan-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => setLoanTab(btn.dataset.loanTab));
  });

  document.getElementById('loanWhatsappBtn').addEventListener('click', () => {
    selectServiceAndScroll('Used Car Loan Enquiry');
  });

  document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const { url } = buildWhatsappMessage();
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your booking details!');
  });

  document.getElementById('copyMsgBtn').addEventListener('click', () => {
    const { plain } = buildWhatsappMessage();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(plain).then(() => {
        showToast('Booking details copied to clipboard!');
      }).catch(() => fallbackCopy(plain));
    } else {
      fallbackCopy(plain);
    }
  });
});
