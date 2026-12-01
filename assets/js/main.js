/*
 * Sillwood Candle Co. — shop settings
 *
 * Edit the products below to change names, prices, descriptions or photos.
 *
 * To take payments: create a Stripe Payment Link for each candle
 * (dashboard.stripe.com → Payment Links), then paste its URL into
 * `buyLink`. While `buyLink` is empty, the button opens an email order instead.
 */
const SHOP_EMAIL = 'hi@sillwoodcandles.co.uk';

const PRODUCTS = [
  {
    name: 'Rock Salt & Driftwood',
    price: 18.00,
    notes: 'Sea salt, driftwood, a little sage',
    description: 'Fresh and airy, like a walk along Brighton beach on a bright winter morning.',
    image: 'assets/img/rock-salt-driftwood.jpg',
    buyLink: ''
  },
  {
    name: 'Spiced Orange',
    price: 18.00,
    notes: 'Sweet orange, clove, cinnamon',
    description: 'Warm and bright, with zesty orange and a gentle hug of winter spice.',
    image: 'assets/img/spiced-orange.jpg',
    buyLink: ''
  },
  {
    name: 'Dark Honey & Tobacco',
    price: 18.00,
    notes: 'Honey, tobacco leaf, amber',
    description: 'Rich and smoky-sweet. Made for low lamps, old books and long evenings.',
    image: 'assets/img/dark-honey-tobacco.jpg',
    buyLink: ''
  }
];

/* ---------------------------------------------------------------------- */

const money = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });

function orderLink(product) {
  if (product.buyLink) return product.buyLink;
  const subject = `Order: ${product.name} candle`;
  const body = `Hello,\n\nI'd like to order:\n\n1 x ${product.name} (145g) at ${money.format(product.price)}\n\nName:\nDelivery address:\n\nThanks!`;
  return `mailto:${SHOP_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') node.className = v;
    else node.setAttribute(k, v);
  }
  node.append(...children);
  return node;
}

function renderProducts() {
  const grid = document.getElementById('products');
  if (!grid) return;
  grid.replaceChildren(...PRODUCTS.map(p => {
    const buy = el('a', { class: 'btn', href: orderLink(p) }, p.buyLink ? 'Buy now' : 'Order by email');
    if (p.buyLink) { buy.target = '_blank'; buy.rel = 'noopener'; }
    return el('article', { class: 'product' },
      el('div', { class: 'product-img' },
        el('img', { src: p.image, alt: `${p.name} soy candle in an amber glass jar with a gold lid`, loading: 'lazy', width: '900', height: '1125' })
      ),
      el('div', { class: 'product-body' },
        el('h3', {}, p.name),
        el('p', { class: 'notes' }, p.notes),
        el('p', { class: 'desc' }, p.description),
        el('div', { class: 'product-foot' },
          el('span', { class: 'price' }, money.format(p.price), el('small', {}, ' · 145g')),
          buy
        )
      )
    );
  }));
}

renderProducts();

const email = document.getElementById('contact-email');
if (email) { email.href = `mailto:${SHOP_EMAIL}`; email.textContent = SHOP_EMAIL; }
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
