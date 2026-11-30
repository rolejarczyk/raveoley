import {test,expect} from '@playwright/test';
test('native timelines settle content without hiding it and reduced motion stays static',async({page})=>{
  await page.setViewportSize({width:1440,height:900});await page.goto('/');
  const card=page.locator('.capabilities article').first();
  await expect(card).toHaveCSS('animation-timeline','view()');
  expect(Number(await card.evaluate(e=>getComputedStyle(e).opacity))).toBeGreaterThanOrEqual(.82);
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveCSS('opacity','1');
  await expect(page.locator('.hero-scrim')).toHaveCSS('pointer-events','none');
  await expect(page.locator('.portrait > img')).not.toHaveCSS('mask-image','none');
  await page.emulateMedia({reducedMotion:'reduce'});
  expect(await page.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running').length)).toBe(0);
  await expect(card).toHaveCSS('opacity','1');
  await expect(card).toHaveCSS('translate','none');
  await expect(page.locator('.hero-content')).toHaveCSS('animation-name','none');
});
test('live landing page loads its artwork and sends clip actions to Medal',async({page})=>{
  const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('heading',{level:1})).toContainText('He mains it.');
  for(const image of await page.locator('main img').all()) {await image.scrollIntoViewIfNeeded();await expect.poll(()=>image.evaluate((img:HTMLImageElement)=>img.complete&&img.naturalWidth>0)).toBeTruthy();}
  const links=page.locator('a[href="https://medal.tv/u/raveoley"]');expect(await links.count()).toBeGreaterThan(5);
  await page.getByRole('button',{name:'EFFECTS ON'}).click();await expect(page.locator('.embers')).toHaveCount(0);
  expect(errors).toEqual([]);
});
test('mobile navigation works without horizontal overflow',async({page})=>{
  await page.setViewportSize({width:390,height:844});await page.goto('/');
  await page.getByRole('button',{name:'Toggle navigation'}).click();
  await page.getByRole('navigation').getByRole('link',{name:'The heat'}).click();
  await expect(page).toHaveURL(/#clips$/);await expect(page.getByRole('button',{name:'Toggle navigation'})).toHaveAttribute('aria-expanded','false');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
