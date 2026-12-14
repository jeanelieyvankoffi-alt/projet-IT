/* =========================================
   KOFFY PROFESSIONAL IT SERVICES — Document.js
   ========================================= */

// BOUTON RETOUR EN HAUT
const scrollTopBtn = document.getElementById('scrollTop');
if (scrollTopBtn) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) scrollTopBtn.classList.add('show');
    else scrollTopBtn.classList.remove('show');
  }, { passive: true });
  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0 }));
}

// MENU MOBILE
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
  document.addEventListener('click', (e) => {
    if (navbar && !navbar.contains(e.target)) {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    }
  });
}

/* =========================================
   FORMULAIRE MULTI-ÉTAPES
   ========================================= */

function nextStep(from) {
  if (!validateStep(from)) return;
  const current = document.getElementById(`step${from}`);
  const next = document.getElementById(`step${from + 1}`);
  if (current && next) {
    current.classList.remove('active');
    next.classList.add('active');
  }
}

function prevStep(from) {
  const current = document.getElementById(`step${from}`);
  const prev = document.getElementById(`step${from - 1}`);
  if (current && prev) {
    current.classList.remove('active');
    prev.classList.add('active');
  }
}

function validateStep(step) {
  let valid = true;
  if (step === 1) {
    const nom = document.getElementById('nom');
    const email = document.getElementById('email');
    const tel = document.getElementById('tel');
    if (!nom?.value.trim()) { showError(nom, 'Veuillez saisir votre nom.'); valid = false; }
    if (erreurEmail(email?.value)) { showError(email, erreurEmail(email?.value)); valid = false; }
    if (erreurTel(tel?.value)) { showError(tel, erreurTel(tel?.value)); valid = false; }
  }
  if (step === 2) {
    const service = document.getElementById('selectedService');
    if (!service?.value) {
      const grid = document.querySelector('.service-select-grid');
      if (grid) {
        grid.style.outline = '2px solid rgba(244,63,110,0.6)';
        grid.style.outlineOffset = '4px';
        grid.style.borderRadius = '16px';
        setTimeout(() => { grid.style.outline = ''; }, 2000);
      }
      valid = false;
    }
  }
  if (step === 3) {
    const msg = document.getElementById('message');
    if (!msg?.value.trim()) { showError(msg, 'Veuillez décrire votre besoin.'); valid = false; }
  }
  return valid;
}

function showError(el, message) {
  if (!el) return;
  const wrap = el.closest('.input-wrap') || el.closest('.textarea-wrap') || el.parentElement;
  if (!wrap) return;
  el.style.borderColor = '#F43F6E';
  setTimeout(() => { el.style.borderColor = ''; }, 2500);
  wrap.parentElement.querySelectorAll('.error-tip').forEach(e => e.remove());
  const tip = document.createElement('span');
  tip.className = 'error-tip';
  tip.style.cssText = 'display:block;color:#F43F6E;font-size:0.75rem;margin-top:4px;padding-left:4px;';
  tip.textContent = message;
  wrap.parentElement.appendChild(tip);
  setTimeout(() => tip.remove(), 3000);
}

function selectService(el, name) {
  document.querySelectorAll('.service-option').forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
  const input = document.getElementById('selectedService');
  if (input) input.value = name;
}

function setUrgency(el, value) {
  document.querySelectorAll('.urgency-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  const input = document.getElementById('urgence');
  if (input) input.value = value;
}

function submitForm() {
  if (!validateStep(3)) return;
  const nom     = document.getElementById('nom')?.value || '';
  const email   = document.getElementById('email')?.value || '';
  const tel     = document.getElementById('tel')?.value || '';
  const service = document.getElementById('selectedService')?.value || '';
  const urgence = document.getElementById('urgence')?.value || 'Normal';
  const budget  = document.getElementById('budget')?.value || 'Non précisé';
  const message = document.getElementById('message')?.value || '';

  const waMsg = encodeURIComponent(
    `🔵 *KOFFY PROFESSIONAL IT SERVICES*\n` +
    `━━━━━━━━━━━━━━━━━━━\n` +
    `📋 *Nouvelle Demande de Prestation*\n\n` +
    `👤 *Nom :* ${nom}\n` +
    `📧 *Email :* ${email}\n` +
    `📞 *Téléphone :* ${tel}\n\n` +
    `🛠️ *Service demandé :* ${service}\n` +
    `⚡ *Urgence :* ${urgence}\n` +
    `💰 *Budget :* ${budget}\n\n` +
    `💬 *Message :*\n${message}\n\n` +
    `━━━━━━━━━━━━━━━━━━━\n` +
    `_Envoyé depuis le site Koffy IT_`
  );

  const formContent = document.getElementById('formContent');
  const successMsg  = document.getElementById('successMsg');
  if (formContent && successMsg) {
    formContent.style.display = 'none';
    successMsg.style.display = 'block';
  }

  setTimeout(() => {
    window.open(`https://wa.me/2250172258803?text=${waMsg}`, '_blank');
  }, 1200);
}

// Initialisation du formulaire
document.addEventListener('DOMContentLoaded', () => {
  const firstUrgency = document.querySelector('.urgency-btn');
  if (firstUrgency) firstUrgency.classList.add('active');
});


/* =========================================
   CONTRÔLE DU TÉLÉPHONE ET DE L'E-MAIL
   ========================================= */
function erreurTel(valeur = '') {
  const num = valeur.replace(/[\s.-]/g, '');
  if (!num) return 'Veuillez saisir votre téléphone.';
  if (num.replace(/\D/g, '').length > 10) return 'Numéro inconnu';
  if (!/^\d+$/.test(num)) return 'Saisissez uniquement des chiffres.';
  if (num.length < 10) return 'Le numéro doit contenir 10 chiffres.';
  return '';
}

function erreurEmail(valeur = '') {
  const email = valeur.trim().toLowerCase();
  const format = /^[a-z0-9_%+-]+(\.[a-z0-9_%+-]+)*@([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/;
  // Fautes de frappe courantes dans le nom de domaine
  const fautes = ['gmial.com', 'gmai.com', 'gmil.com', 'gmal.com', 'gmail.co', 'gmail.fr', 'gmail.con',
                  'yaho.com', 'yahoo.con', 'hotmial.com', 'hotmail.con', 'outlok.com'];
  if (!format.test(email) || fautes.includes(email.split('@')[1])) return 'Veuillez entrer un e-mail valide.';
  return '';
}

// Message d'erreur affiché pendant la saisie
function controleEnDirect(id, controle, immediat) {
  const champ = document.getElementById(id);
  if (!champ) return;
  champ.removeAttribute('maxlength');
  const verifier = (fini) => {
    const erreur = champ.value ? controle(champ.value) : '';
    const zone = (champ.closest('.input-wrap') || champ).parentElement;
    zone.querySelectorAll('.error-tip').forEach(e => e.remove());
    champ.style.borderColor = '';
    if (!erreur || !(fini || immediat(erreur))) return;
    champ.style.borderColor = '#F43F6E';
    const tip = document.createElement('span');
    tip.className = 'error-tip';
    tip.style.cssText = 'display:block;color:#F43F6E;font-size:0.75rem;margin-top:4px;';
    tip.textContent = erreur;
    zone.appendChild(tip);
  };
  champ.addEventListener('input', () => verifier(false));
  champ.addEventListener('blur', () => verifier(true));
}
controleEnDirect('tel', erreurTel, e => e === 'Numéro inconnu');
controleEnDirect('email', erreurEmail, () => false);

/* =========================================
   BARRE D'ICÔNES EN BAS (mobile)
   ========================================= */
(function () {
  const page = location.pathname.toLowerCase().includes('formulaire') ? 'form' : 'home';
  const liens = [
    ['index.html', 'fas fa-home', 'Accueil', page === 'home'],
    ['index.html#services', 'fas fa-cogs', 'Services', false],
    ['Formulaire.html', 'fas fa-paper-plane', 'Formulaire', page === 'form'],
    ['https://wa.me/2250172258803', 'fab fa-whatsapp', 'WhatsApp', false],
    ['tel:+2250172258803', 'fas fa-phone', 'Appeler', false]
  ];
  const barre = document.createElement('nav');
  barre.className = 'bottom-bar';
  barre.innerHTML = liens.map(([href, icone, nom, actif]) =>
    `<a href="${href}"${actif ? ' class="active"' : ''}><i class="${icone}"></i><span>${nom}</span></a>`
  ).join('');
  document.body.appendChild(barre);
})();

/* PAIEMENT WAVE : copier le numéro */
function copierWave(bouton) {
  const numero = '0172258803';
  const texte = bouton.querySelector('span');
  const fini = (ok) => {
    texte.textContent = ok ? 'Numéro copié' : 'Copiez : ' + numero;
    setTimeout(() => { texte.textContent = 'Copier le numéro'; }, 3000);
  };
  const secours = () => {
    const zone = document.createElement('textarea');
    zone.value = numero;
    document.body.appendChild(zone);
    zone.select();
    const ok = document.execCommand('copy');
    zone.remove();
    fini(ok);
  };
  if (navigator.clipboard) navigator.clipboard.writeText(numero).then(() => fini(true), secours);
  else secours();
}
