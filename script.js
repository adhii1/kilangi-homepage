// Product card hover
const cards = document.querySelectorAll('.product-card');
cards.forEach(card=>{
  card.addEventListener('mouseenter',()=>card.style.transform='translateY(-6px)');
  card.addEventListener('mouseleave',()=>card.style.transform='translateY(0)');
});

// Collections hover
const collectionCards = document.querySelectorAll('.collection-card');
collectionCards.forEach(card=>{
  const title = card.dataset.title;
  const img = card.dataset.img;
  const span = document.createElement('span');
  span.textContent = title;
  card.appendChild(span);
  card.addEventListener('mouseenter',()=>{
    card.style.setProperty('--hover-img', `url(${img})`);
    card.style.backgroundImage = `url(${img})`;
    card.style.transform='scale(1.05)';
  });
  card.addEventListener('mouseleave',()=>{
    card.style.transform='scale(1)';
  });
});

// Testimonials hover
const quoteCards = document.querySelectorAll('.quote-card');
quoteCards.forEach(card=>{
  const title = card.dataset.title;
  const img = card.dataset.img;
  const span = document.createElement('span');
  span.textContent = title;
  card.appendChild(span);
  card.addEventListener('mouseenter',()=>{
    card.style.setProperty('--hover-img', `url(${img})`);
    card.style.backgroundImage = `url(${img})`;
    card.style.transform='scale(1.05)';
  });
  card.addEventListener('mouseleave',()=>{
    card.style.transform='scale(1)';
  });
});
