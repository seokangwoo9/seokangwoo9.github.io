/* Replace the content in this object to personalize the page. Use your own image URLs or local files. */
document.documentElement.dataset.motion = 'full';
const story = {
  year: '2027', heroKicker: '新年写给你的话',
  heroLede: '新的一年，愿我们把普通日子过成值得收藏的片段。<br />这一页，写给我最想一直并肩的人。',
  bandCopy: '如果时间是一条很长的路，我想把每一个新年都留在你身边。照片会换，故事会继续，但我喜欢你的这件事，年年有效。',
  signoff: '— 给你的名字', finaleCopy: '新年快乐，亲爱的。愿我们的故事，不急着抵达终点。', finaleSignoff: '— 给你',
  heroPhotos: [
    { src: 'asset/optimized/memory-heart-filter.jpg', alt: '爱心滤镜里的我们', caption: '把喜欢写在脸上' },
    { src: 'asset/optimized/memory-passport.jpg', alt: '一起准备出发的证件', caption: '旅程从这里开始' },
    { src: 'asset/optimized/memory-selfie-bed.jpg', alt: '被窝里的双人自拍', caption: '醒来先扮个鬼脸' }
  ],
  memories: [
    { src: 'asset/optimized/memory-passport.jpg', alt: '一起准备出发的证件', title: '一起出发的证件照', detail: '护照、证件和一只小玩偶，都是旅程的开场', tilt: '-2.5deg' },
    { src: 'asset/optimized/memory-selfie-bed.jpg', alt: '被窝里的双人自拍', title: '醒来先扮个鬼脸', detail: '在被窝里也要一起搞怪', tilt: '2deg' },
    { src: 'asset/optimized/memory-bunny-filter.jpg', alt: '兔耳滤镜里的合照', title: '今天也要可可爱爱', detail: '滤镜会消失，笑声会留下', tilt: '-1deg' },
    { src: 'asset/optimized/memory-heart-filter.jpg', alt: '爱心滤镜里的合照', title: '把喜欢写在脸上', detail: '把心动变成我们看得懂的暗号', tilt: '3deg' },
    { src: 'asset/optimized/memory-funny-filter.jpg', alt: '夸张表情滤镜里的合照', title: '只对你做的怪表情', detail: '最放松的样子，只留给彼此', tilt: '-2deg' },
    { src: 'asset/optimized/memory-floor-candid.jpg', alt: '一起坐着的随手合照', title: '并肩坐着也很浪漫', detail: '不用说话，靠在一起就很安心', tilt: '2.5deg' },
    { src: 'asset/optimized/memory-tart-box.jpg', alt: '一起分享的小甜点', title: '把甜点分成两份', detail: '每一种口味，都想和你一起试', tilt: '-1.5deg' },
    { src: 'asset/optimized/memory-tarts-close.jpg', alt: '一盒彩色的小甜点', title: '今天的甜是彩色的', detail: '挑选小甜点，也是一起完成的小事', tilt: '1deg' },
    { src: 'asset/optimized/memory-cream-drink.jpg', alt: '手里捧着的奶油饮品', title: '把喜欢装进杯子里', detail: '奶油、吸管和刚刚好的分享', tilt: '-2.5deg' }
  ],
  wishes: [
    { title: '去一个没有行程的地方', detail: '让风把我们带到一个没去过的地方。' },
    { title: '一起做一道新菜', detail: '厨房会乱，但我们可以一起笑。' },
    { title: '把家藏进每个小瞬间', detail: '把每一个普通周末，都过得像节日。' },
    { title: '继续选择彼此', detail: '这是我想反复实现的愿望。' }
  ],
  letter: {
    name: '你',
    paragraph1: '我想把这一年的第一句话留给你。谢谢你出现在我的日常里，把很多平淡的时刻变得有意义。和你在一起之后，我开始期待下一顿饭、下一次散步、下一次见面。',
    paragraph2: '新的一年，我没有很复杂的愿望。只希望我们继续诚实地分享小事，认真地拥抱彼此，在遇到不顺利的时候也记得站在同一边。',
    strong: '如果可以，我想把每一个“明年”都写成“我们”。', sign: '爱你的<br /><span>小徐</span>'
  }
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function hydrateStory() {
  $('#hero-year').textContent = story.year; $('#stamp-year').textContent = story.year;
  $('#hero-lede').innerHTML = story.heroLede; $('#band-copy').textContent = story.bandCopy; $('#signoff-name').textContent = story.signoff;
  $('#finale-copy').textContent = story.finaleCopy; $('#finale-signoff').textContent = story.finaleSignoff;
  story.heroPhotos.forEach((photo, index) => { const image = $(`#hero-photo-${index + 1}`); image.src = photo.src; image.alt = photo.alt; const caption = image.closest('figure').querySelector('figcaption'); if (index === 0) { $('#hero-photo-caption').textContent = photo.caption; } else { caption.textContent = photo.caption; } });
  $('#letter-name').textContent = story.letter.name; $('#letter-paragraph-1').textContent = story.letter.paragraph1; $('#letter-paragraph-2').textContent = story.letter.paragraph2; $('#letter-strong').textContent = story.letter.strong; $('#letter-sign').innerHTML = story.letter.sign;
}

function renderMemories() {
  $('#memory-rail').innerHTML = story.memories.map(memory => `<article class="memory-card" style="--tilt:${memory.tilt}"><img src="${memory.src}" alt="${memory.alt}" loading="lazy" /><div class="memory-meta"><div><h3>${memory.title}</h3><p>${memory.detail}</p></div></div></article>`).join('');
}

function renderWishes() {
  $('#wish-stack').innerHTML = story.wishes.map((wish, index) => `<article class="wish-item" data-wish-index="${index}"><span class="wish-number" aria-hidden="true"></span><div><h3 class="wish-title">${wish.title}</h3><p class="wish-detail">${wish.detail}</p></div><button class="wish-check" type="button" aria-pressed="false" aria-label="完成第 ${index + 1} 个愿望">✓</button></article>`).join('');
  $$('.wish-check').forEach(button => button.addEventListener('click', () => { const item = button.closest('.wish-item'); item.classList.toggle('is-done'); button.setAttribute('aria-pressed', item.classList.contains('is-done')); $('#wish-count').textContent = $$('.wish-item.is-done').length; }));
}

function setupRail() {
  const rail = $('#memory-rail'); let offset = 0; const step = () => Math.min(306, window.innerWidth < 680 ? 254 : 306);
  const move = direction => { const max = Math.max(0, rail.scrollWidth - window.innerWidth + 60); offset = Math.min(max, Math.max(0, offset + direction * step())); rail.style.transform = `translateX(${-offset}px)`; };
  $('#rail-prev').addEventListener('click', () => move(-1)); $('#rail-next').addEventListener('click', () => move(1));
  let dragging = false; let startX = 0; let startOffset = 0;
  rail.addEventListener('pointerdown', event => { dragging = true; startX = event.clientX; startOffset = offset; rail.classList.add('is-dragging'); rail.setPointerCapture(event.pointerId); rail.style.cursor = 'grabbing'; });
  rail.addEventListener('pointermove', event => { if (!dragging) return; const max = Math.max(0, rail.scrollWidth - window.innerWidth + 60); offset = Math.min(max, Math.max(0, startOffset - (event.clientX - startX))); rail.style.transform = `translateX(${-offset}px)`; });
  const stop = () => { dragging = false; rail.classList.remove('is-dragging'); rail.style.cursor = 'grab'; }; rail.addEventListener('pointerup', stop); rail.addEventListener('pointercancel', stop); rail.style.cursor = 'grab';
}

function setupLetter() { const card = $('#letter-card'); $('#letter-toggle').addEventListener('click', () => { const open = card.classList.toggle('is-open'); $('#letter-toggle span:first-child').textContent = open ? '收起这封信' : '打开完整的信'; }); }

function setupLuxuryMotion() {
  const stage = $('.hero-stage');
  const heroCopy = $('.hero-copy');
  const animatedItems = $$('.memory-card, .wish-item');
  animatedItems.forEach((item, index) => { item.dataset.animate = 'true'; item.style.setProperty('--stagger', `${Math.min(index * 70, 280)}ms`); });
  requestAnimationFrame(() => { heroCopy.classList.add('is-visible', 'is-ready'); });

  let pointerFrame = 0;
  stage.addEventListener('pointermove', event => {
    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    cancelAnimationFrame(pointerFrame);
    pointerFrame = requestAnimationFrame(() => {
      stage.style.setProperty('--pointer-r', `${(x * 2.2 + y * -.8).toFixed(2)}deg`);
      stage.style.setProperty('--scroll-y', `${(rect.top / window.innerHeight * 100).toFixed(1)}px`);
    });
  });
  stage.addEventListener('pointerleave', () => { stage.style.setProperty('--pointer-r', '0deg'); });

  let scrollFrame = 0;
  window.addEventListener('scroll', () => {
    cancelAnimationFrame(scrollFrame);
    scrollFrame = requestAnimationFrame(() => {
      const rect = stage.getBoundingClientRect();
      stage.style.setProperty('--scroll-y', `${(rect.top / window.innerHeight * 100).toFixed(1)}px`);
    });
  }, { passive: true });
}

function setupReveal() {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: .12, rootMargin: '0px 0px -8% 0px' });
  $$('.reveal, [data-animate]').forEach(el => observer.observe(el));
}
function setupReplay() { $('#replay-button').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' })); }

hydrateStory(); renderMemories(); renderWishes(); setupRail(); setupLetter(); setupLuxuryMotion(); setupReveal(); setupReplay();
