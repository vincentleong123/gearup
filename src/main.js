import './style.css';
import { gear, categories, creators, testimonials } from './data.js';

function h(s) { return String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m]); }

function roiColor(score) {
  if (score >= 88) return 'green';
  if (score >= 78) return 'yellow';
  return 'red';
}

function renderGear(v) {
  const rc = roiColor(v.roiScore);
  return `<div class="gear-card" data-category="${h(v.category)}">
    <img class="gear-img" src="${h(v.image)}" alt="${h(v.name)}" loading="lazy">
    <div class="gear-body">
      <div class="gear-top">
        <div class="gear-name">${h(v.name)}</div>
        <div class="gear-type">${h(v.type)}</div>
      </div>
      <div class="gear-tags">
        <span class="gear-tag">${h(v.sensor)}</span>
        <span class="gear-tag">🎥 ${h(v.video)}</span>
        <span class="gear-tag">⚖️ ${h(v.weight)}</span>
      </div>
      <div class="gear-price">RM ${v.priceMyr.toLocaleString()} <span class="gear-price-currency">MYR</span></div>
      <div class="roi-bar-wrap">
        <div class="roi-bar-label">
          <span>ROI Score</span>
          <span class="${rc}">${v.roiScore}/100</span>
        </div>
        <div class="roi-bar">
          <div class="roi-bar-fill ${rc}" style="width:${v.roiScore}%"></div>
        </div>
      </div>
      <div class="roi-desc">💰 ${h(v.roiDesc)}</div>
      <div class="gear-proscons">
        <div class="gear-pros">
          <h4>Pros</h4>
          <ul>${v.pros.map(p => `<li>${h(p)}</li>`).join('')}</ul>
        </div>
        <div class="gear-cons">
          <h4>Cons</h4>
          <ul>${v.cons.map(c => `<li>${h(c)}</li>`).join('')}</ul>
        </div>
      </div>
    </div>
  </div>`;
}

function renderCreator(c) {
  return `<div class="creator-card">
    <div class="creator-header">
      <img class="creator-avatar" src="${h(c.avatar)}" alt="${h(c.name)}" loading="lazy">
      <div>
        <div class="creator-name">${h(c.name)}</div>
        <div class="creator-handle">${h(c.handle)}</div>
      </div>
    </div>
    <div class="creator-niche">${h(c.niche)}</div>
    <div class="creator-gear">${c.gear.map(g => `<span class="creator-gear-tag">${h(g)}</span>`).join('')}</div>
    <div class="creator-story">${h(c.story)}</div>
    <div class="creator-stats">
      <div class="creator-stat">
        <span class="creator-stat-val green">RM ${c.monthlyEarningsMyr.toLocaleString()}</span>
        <span class="creator-stat-label">Monthly</span>
      </div>
      <div class="creator-stat">
        <span class="creator-stat-val green">${c.roiMonths} mo</span>
        <span class="creator-stat-label">Breakeven</span>
      </div>
    </div>
  </div>`;
}

function renderTestimonial(t) {
  return `<div class="testimonial-card">
    <div class="testimonial-text">${h(t.text)}</div>
    <div class="testimonial-author">— ${h(t.name)}</div>
    <div class="testimonial-roi">${h(t.roi)}</div>
  </div>`;
}

// Category filter
let activeCategory = 'all';

function filterGear() {
  document.querySelectorAll('.gear-card').forEach(card => {
    const cat = card.dataset.category;
    card.classList.toggle('hidden', activeCategory !== 'all' && cat !== activeCategory);
  });
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.category === activeCategory);
  });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  // Render gear
  const gearGrid = document.getElementById('gearGrid');
  gearGrid.innerHTML = gear.map(renderGear).join('');

  // Render creators
  document.getElementById('creatorsGrid').innerHTML = creators.map(renderCreator).join('');

  // Render testimonials
  document.getElementById('testimonials').innerHTML = testimonials.map(renderTestimonial).join('');

  // Filters
  document.getElementById('filterBar').addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    activeCategory = btn.dataset.category;
    filterGear();
  });

  // ROI Calculator
  const calcPrice = document.getElementById('calcPrice');
  const calcRate = document.getElementById('calcRate');
  const calcGigs = document.getElementById('calcGigs');
  const calcMonths = document.getElementById('calcMonths');
  const calcMonthlyRev = document.getElementById('calcMonthlyRev');
  const calcBreakEven = document.getElementById('calcBreakEven');
  const calcAnnual = document.getElementById('calcAnnual');

  function updateCalc() {
    const price = parseFloat(calcPrice.value) || 0;
    const rate = parseFloat(calcRate.value) || 0;
    const gigs = parseFloat(calcGigs.value) || 1;
    const monthly = rate * gigs;
    const months = monthly > 0 ? (price / monthly) : 0;
    calcMonths.textContent = months.toFixed(1);
    calcMonthlyRev.textContent = 'RM ' + monthly.toLocaleString();
    calcBreakEven.textContent = 'RM ' + price.toLocaleString();
    calcAnnual.textContent = 'RM ' + (monthly * 12).toLocaleString();
  }

  calcPrice.addEventListener('input', updateCalc);
  calcRate.addEventListener('input', updateCalc);
  calcGigs.addEventListener('input', updateCalc);
  document.getElementById('calcBtn').addEventListener('click', updateCalc);
  updateCalc();
});
