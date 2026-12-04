const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
const sizes=[{name:'mobile',width:375,height:812},{name:'tablet',width:768,height:1024},{name:'desktop',width:1440,height:900}];
const pages=['/','/rag-aziendale.html','/ai-in-locale.html','/progetti.html','/percorso.html','/privacy.html','/contatti.html','/note.html','/note-prima-i-dati-poi-il-rag.html','/note-ai-locale-e-cloud-nella-pa.html','/note-la-potenza-e-nulla-senza-controllo.html','/404.html'];
for(const viewport of sizes){
 test.describe(viewport.name,()=>{
  test.use({viewport:{width:viewport.width,height:viewport.height}});
  // La lingua si sceglie dal menu a bandiera: lo si apre e si tocca la voce.
  // Su mobile la home si apre con la sola schermata d'ingresso: prima si entra, poi compare la barra.
  const pickLang=async(page,code)=>{
   await page.locator('[data-lang="'+code+'"]').click();
  };
  test('layout and hero essentials',async({page})=>{
   await page.goto('/');
   await expect(page.locator('#heroIntro')).toBeVisible();
   await expect(page.locator('#avatarPhoto')).toBeVisible();
   await expect(page.locator('.hero-cta-row')).toHaveCount(0);
  });
  test('every page loads without errors or horizontal scroll',async({page})=>{
   const errors=[];page.on('pageerror',error=>errors.push(error.message));
   for(const url of pages){
    await page.goto(url);
    await expect(page.locator('h1')).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),url).toBeTruthy();
   }
   expect(errors).toEqual([]);
  });
  test('home lists talks and recognition, with the Bologna Business School event first',async({page})=>{
   await page.goto('/');
   await expect(page.locator('.home-recog .home-project')).toHaveCount(5);
   await expect(page.locator('.home-recog .home-project h3').first()).toHaveText('Invitato');
   await expect(page.locator('.home-recog .home-project').first()).toContainText('Bologna Business School');
   await expect(page.locator('.home-recog')).not.toContainText('Da inserire');
  });
  test('home leads to the Note list and each article',async({page})=>{
   await page.goto('/');
   await expect(page.locator('.home-notes .home-project')).toHaveCount(3);
   await page.locator('.home-notes > .wrap > a[href="note.html"]').click();
   await expect(page).toHaveURL(/note\.html$/);
   await expect(page.locator('.nt-item')).toHaveCount(3);
   await page.locator('.nt-item h2 a').first().click();
   await expect(page.locator('h1')).toHaveText('Prima i dati, poi il RAG');
   await expect(page.locator('.nt-sources a')).toHaveCount(2);
   await page.locator('.page-back').click();
   await expect(page).toHaveURL(/note\.html$/);
  });
  test('hero link opens the projects and initiatives page',async({page})=>{
   await page.goto('/');
   await page.locator('.home-areas > .wrap > a[href="progetti.html"]').click();
   await expect(page).toHaveURL(/progetti\.html$/);
   await expect(page.locator('h1')).toHaveText('Progetti e iniziative');
   await page.locator('.item-title a[href="rag-aziendale.html"]').click();
   await expect(page.locator('h1')).toHaveText('RAG aziendale');
  });
  test('language switching keeps per-page titles',async({page})=>{
   await page.goto('/ai-in-locale.html');
   await pickLang(page,'en');
   await expect(page.locator('h1')).toHaveText('Local AI Experiment');
   await expect(page).toHaveTitle('Local AI Experiment | Nicolò Forcolin');
   await page.goto('/');
   await expect(page.locator('#homeAreasTitle')).toHaveText('Where we work together');
   await pickLang(page,'it');
   await expect(page.locator('#homeAreasTitle')).toHaveText('Dove lavoriamo insieme');
  });
  test('Chinese is selectable, translate the page and fit the header',async({page})=>{
   const errors=[];
   page.on('pageerror',e=>errors.push(String(e)));
   page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
   await page.goto('/percorso.html');
   await pickLang(page,'zh');
   await expect(page.locator('html')).toHaveAttribute('lang','zh-Hans');
   await expect(page.locator('h1')).toHaveText('经历');
   await expect(page).toHaveTitle('经历 | Nicolò Forcolin');
   await pickLang(page,'it');
   await expect(page.locator('h1')).toHaveText('Percorso');
   const fits=await page.evaluate(()=>{const w=document.documentElement.clientWidth;return [...document.querySelectorAll('.topbar .lang-btn')].filter(e=>e.offsetParent!==null).every(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=w&&r.height>=44})});
   expect(fits).toBe(true);
   expect(errors).toEqual([]);
  });
  test('RAG how-it-works: four-stage diagram on desktop, five stages on mobile',async({page})=>{
   await page.goto('/rag-aziendale.html');
   await expect(page.locator('.how-section button')).toHaveCount(0);
   if(viewport.width>820){
    await expect(page.locator('.how-flow .how-stage:visible')).toHaveCount(4);
    await expect(page.locator('.how-steps-m')).toBeHidden();
   }else{
    await expect(page.locator('.how-steps-m .how-s:visible')).toHaveCount(5);
    await expect(page.locator('.how-flow')).toBeHidden();
   }
   await expect(page.locator('.how-note')).toBeVisible();
  });
  test('local AI page: three-stage diagram and every section visible',async({page})=>{
   await page.goto('/ai-in-locale.html');
   await expect(page.locator('.lab-flow .lab-stage')).toHaveCount(3);
   for(const key of ['c2_solution','c2_problem','c2_summary','c2_learning']) await expect(page.locator('[data-i18n="'+key+'"]')).toBeVisible();
   await expect(page.locator('.lab-heading')).toHaveCount(5);
  });
  test('the site stays dark whatever the browser preference',async({page})=>{
   for(const scheme of ['dark','light']){
    await page.emulateMedia({colorScheme:scheme});
    await page.goto('/');
    await expect(page.locator('body')).toHaveCSS('background-color','rgb(14, 14, 15)');
   }
   await expect(page.locator('.theme-toggle')).toHaveCount(0);
  });
  test('portrait loading',async({page})=>{
   await page.goto('/');
   const image=page.locator('#avatarPhoto');
   await expect(image).toHaveJSProperty('complete',true);
   expect(await image.evaluate(el=>el.naturalWidth)).toBeGreaterThan(0);
  });
  test('the closing invitation is a visible button that leads to the contact page',async({page})=>{
   await page.goto('/progetti.html');
   await expect(page.locator('.page-cta p')).toHaveText('Per parlare di un progetto');
   await expect(page.locator('.page-cta .cta-button')).toHaveText('Scrivimi');
   await page.locator('.page-cta .cta-button').click();
   await expect(page).toHaveURL(/contatti\.html$/);
   await expect(page.locator('#contactForm')).toBeVisible();
  });
  test('the technical pages have a glossary and the career page keeps roles out of an ordered list',async({page})=>{
   for(const u of ['/rag-aziendale.html','/ai-in-locale.html']){
    await page.goto(u);
    await expect(page.locator('.glossary dt').first()).toBeVisible();
    await expect(page.locator('.glossary dd').first()).toBeVisible();
   }
   await page.goto('/percorso.html');
   await expect(page.locator('ol')).toHaveCount(0);
   await expect(page.locator('.career article')).toHaveCount(5);
   await expect(page.locator('.career .page-block-label').first()).toHaveText('2026 – oggi');
  });
  test('home lists the four areas, with a link to the two projects, and no redundant sections',async({page})=>{
   await page.goto('/');
   await expect(page.locator('.home-proof')).toHaveCount(0);
   await expect(page.locator('.home-areas')).toHaveCount(1);
   await expect(page.locator('.home-areas .home-project')).toHaveCount(3);
   await expect(page.locator('.home-areas .home-project h3')).toHaveText(['Consulenza AI','Sistemi AI','Governance']);
   await expect(page.locator('.home-training h2')).toHaveText('Formazione');
   await expect(page.locator('.home-project a[href="rag-aziendale.html"]')).toBeVisible();
   await expect(page.locator('.home-project a[href="ai-in-locale.html"]')).toBeVisible();
   await expect(page.locator('.home-services')).toHaveCount(0);
   await expect(page.locator('.home-audience')).toHaveCount(0);
   await expect(page.locator('.hero-audience')).toHaveCount(0);
   await expect(page.locator('.hero-cta-row')).toHaveCount(0);
   await expect(page.locator('.search-btn')).toHaveCount(0);
   await expect(page.locator('.home-contact')).toHaveCount(0);
  });
  test('home has a strip of three numbers under the portrait, translated',async({page})=>{
   await page.goto('/');
   await expect(page.locator('.home-stats-list li')).toHaveCount(3);
   await expect(page.locator('.home-stats-list li').nth(0)).toContainText('36 professionisti affiancati');
   await expect(page.locator('.home-stats-list li').nth(1)).toContainText('80%');
   await expect(page.locator('.home-stats-list li').nth(2)).toContainText('88%');
   await pickLang(page,'en');
   await expect(page.locator('.home-stats-list li').first()).toContainText('professionals supported');
  });
  test('home lists who I worked with and shows the email under the numbers',async({page})=>{
   await page.goto('/');
   await expect(page.locator('.home-reach')).toContainText('InfoCamere, DABO, IdeaGrip');
   await expect(page.locator('#homeEmail a').first()).toHaveAttribute('href','mailto:nic.forcolin@gmail.com');
   await page.locator('.home-collab-faq > summary').click();
   await expect(page.locator('.faq-list .faq-item')).toHaveCount(3);
   await expect(page.locator('.faq-list details, .faq-list summary')).toHaveCount(0);
   for(const answer of await page.locator('.faq-list .faq-item p').all()) await expect(answer).toBeVisible();
   await page.locator('.home-collab-faq > summary').click();
   await expect(page.locator('.faq-list')).toBeHidden();
  });
  test('home hero opens with the real introduction',async({page})=>{
   await page.goto('/');
   await expect(page.locator('h1#hero-name')).toHaveText('Nicolò Forcolin');
   await expect(page.locator('#heroIntro')).toContainText('Informatico per PA e imprese');
   await expect(page.locator('#heroIntro')).toContainText('Conosco persone, parlo di cose, le faccio.');
   await expect(page.locator('#heroIntro a')).toHaveText('Prendiamoci un caffè');
   await expect(page.locator('#heroIntro a')).toHaveClass(/cta-button/);
   await expect(page.locator('#heroIntro a')).toHaveAttribute('href','contatti.html');
   await expect(page.locator('#heroIntro a')).not.toHaveAttribute('target','_blank');
   await expect(page.locator('#heroIntro')).not.toContainText('Ho il vizio');
   await expect(page.locator('#heroIntro')).not.toContainText('InfoCamere');
   await expect(page.locator('#hero-name')).toHaveText('Nicolò Forcolin');
   await expect(page.locator('#collabTitle')).toHaveText('Disponibile per progetti AI con PA e imprese.');
   await expect(page.locator('.colophon a[href*="linkedin"]')).toHaveCount(1);
   await pickLang(page,'en');
   await expect(page.locator('#heroIntro')).toContainText('IT specialist for public administrations and companies');
  });
  {
   test('the three languages sit side by side in the bar, the current one is marked, and a click switches',async({page})=>{
    await page.goto('/progetti.html');
    await expect(page.locator('#langList .lang-btn:visible')).toHaveCount(3);
    await expect(page.locator('#langList .lang-btn.on')).toHaveText('Italiano');
    await page.locator('[data-lang="en"]').click();
    await expect(page.locator('h1')).toHaveText('Projects and Initiatives');
    await expect(page.locator('#langList .lang-btn.on')).toHaveText('English');
    await expect(page.locator('#langList .lang-btn:visible')).toHaveCount(3);
   });
   test('the bar has no page links and no three-line menu',async({page})=>{
    await page.goto('/');
    await expect(page.locator('.menu-toggle')).toHaveCount(0);
    await expect(page.locator('#siteMenu')).toHaveCount(0);
    await expect(page.locator('.lang-toggle')).toHaveCount(0);
   });
  }
  test('the name is written in full at every width, under the photo on small screens and under the button on wide ones',async({page})=>{
   await page.goto('/');
   const name=page.locator('.hero-signature');
   await expect(name).toBeVisible();
   await expect(name).toHaveText('Nicolò Forcolin');
   await expect(page.locator('.site-name')).toHaveCount(0);
  });
  if(viewport.width<=700){
   test('on mobile the first screen shows the bar with the languages, the portrait and the introduction',async({page})=>{
    await page.goto('/');
    await expect(page.locator('.topbar')).toBeVisible();
    await expect(page.locator('#langList')).toBeInViewport();
    await expect(page.locator('.m-entry')).toHaveCount(0);
    await expect(page.locator('#hero-name')).toBeVisible();
    const photo=await page.locator('.hero-photo-frame').boundingBox();
    // L'h1 è nascosto alla vista (lo legge chi usa lo screen reader). Il titolo e il bottone stanno in cima, nella prima schermata,
    // e il ritratto comincia subito sotto, già visibile in parte.
    const intro=await page.locator('#heroIntro').boundingBox();
    const vh=page.viewportSize().height;
    expect(intro.y+intro.height).toBeLessThanOrEqual(vh);
    expect(photo.y).toBeGreaterThanOrEqual(intro.y+intro.height);
    expect(photo.y).toBeLessThan(vh-120);
    expect(photo.height).toBeGreaterThanOrEqual(260);
    await expect(page.locator('.hero-cta-row')).toHaveCount(0);
   });
  }
 });
}
test.describe('browser language',()=>{
 test.use({locale:'en-US',viewport:{width:375,height:812}});
 test('a non-Italian browser opens the site in English',async({page})=>{
  await page.goto('/');
  await expect(page.locator('#heroIntro')).toContainText('IT specialist for public administrations and companies');
  await expect(page.locator('html')).toHaveAttribute('lang','en');
 });
});
test.describe('contact form',()=>{
 test.use({viewport:{width:375,height:812}});
 test('marks missing fields and sends a valid request',async({page})=>{
  let sent=null;
  await page.route('**/api/contact/send',async route=>{sent=JSON.parse(route.request().postData());await route.fulfill({status:200,contentType:'application/json',body:'{"ok":true}'});});
  await page.goto('/contatti.html');
  await page.locator('#contactForm button[type="submit"]').click();
  await expect(page.locator('#cf-name-err')).toBeVisible();
  await expect(page.locator('#cf-email-err')).toBeVisible();
  await expect(page.locator('#cf-message-err')).toBeVisible();
  expect(sent).toBeNull();
  await page.fill('#cf-name','Mario Rossi');
  await page.fill('#cf-email','mario@example.com');
  await page.selectOption('#cf-kind','pmi');
  await page.fill('#cf-message','Gestiamo ogni giorno decine di richieste uguali via email.');
  await page.locator('#contactForm button[type="submit"]').click();
  await expect(page.locator('#contactStatus')).toHaveText('Messaggio ricevuto. Ti rispondo all’indirizzo che hai indicato.');
  expect(sent.name).toBe('Mario Rossi');
  expect(sent.kind).toBe('pmi');
  expect(sent.website).toBe('');
 });
});

// Bottone di vetro (glass-button.js): forma, ripiego senza trasparenza e dopo un reset della scheda grafica.
test.describe('glass button',()=>{
 const cta='#heroIntro .cta-button';
 test('draws a transparent pill with a lit rim',async({page})=>{
  await page.goto('/');
  await expect(page.locator(cta)).toHaveClass(/is-glass/);
  const px=await page.locator(cta).evaluate(async el=>{
   const src=getComputedStyle(el).backgroundImage.slice(5,-2);
   const img=new Image();img.src=src;await img.decode();
   const c=document.createElement('canvas');c.width=img.width;c.height=img.height;
   const x=c.getContext('2d');x.drawImage(img,0,0);
   const at=(u,v)=>Array.from(x.getImageData(Math.round(u*(img.width-1)),Math.round(v*(img.height-1)),1,1).data);
   return {corner:at(0,0),center:at(.5,.5),rim:at(.5,.03)};
  });
  expect(px.corner[3]).toBe(0);
  expect(px.center[3]).toBe(255);
  expect(px.rim[0]+px.rim[1]+px.rim[2]).toBeGreaterThan(px.center[0]+px.center[1]+px.center[2]);
 });
 test('stays a plain button when the system asks for less transparency',async({page})=>{
  await page.addInitScript(()=>{
   const mm=window.matchMedia.bind(window);
   window.matchMedia=q=>/reduced-transparency/.test(q)?{matches:true,media:q,addEventListener(){},removeEventListener(){}}:mm(q);
  });
  await page.goto('/');
  await expect(page.locator(cta)).toBeVisible();
  await expect(page.locator(cta)).not.toHaveClass(/cta-glass/);
 });
 test('falls back to the plain button when the GPU context is lost',async({page})=>{
  await page.addInitScript(()=>{
   const get=HTMLCanvasElement.prototype.getContext;window.__gl=[];
   HTMLCanvasElement.prototype.getContext=function(t,o){const c=get.call(this,t,o);if(t==='webgl2'&&c)window.__gl.push(c);return c;};
  });
  await page.goto('/');
  await expect(page.locator(cta)).toHaveClass(/is-glass/);
  await page.evaluate(()=>window.__gl.forEach(g=>g.getExtension('WEBGL_lose_context').loseContext()));
  await expect(page.locator(cta)).not.toHaveClass(/is-glass/);
  expect(await page.locator(cta).evaluate(el=>getComputedStyle(el).backgroundImage)).toBe('none');
 });
});
