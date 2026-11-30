import {test,expect} from '@playwright/test';
test('desktop scenes dissolve with scroll and restore normal flow for reduced motion',async({page})=>{
  await page.setViewportSize({width:1440,height:900});await page.goto('/');
  const scene=page.locator('.scene').first();
  await expect(scene).toHaveAttribute('data-scene','');
  await page.evaluate(()=>scrollTo({top:innerHeight*.9,behavior:'instant'}));
  await expect(scene.locator('.hero')).toHaveCSS('opacity','0');
  await expect(scene.locator('#playstyle')).toHaveCSS('opacity','1');
  await expect(scene.locator('#playstyle')).not.toHaveAttribute('inert');
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(page.locator('[data-scene]')).toHaveCount(0);
  await expect(scene.locator('.hero')).toHaveCSS('opacity','1');
});
test('section fades reveal once and honor reduced motion',async({page})=>{
  await page.goto('/');
  const portrait=page.locator('.portrait');
  await expect(portrait).toHaveAttribute('data-reveal','pending');
  await portrait.scrollIntoViewIfNeeded();
  await expect(portrait).toHaveAttribute('data-reveal','visible');
  await expect(portrait).toHaveCSS('opacity','1');
  await page.evaluate(()=>window.scrollTo(0,0));
  await expect(portrait).toHaveAttribute('data-reveal','visible');
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(page.locator('[data-reveal]')).toHaveCount(0);
  await expect(portrait).toHaveCSS('opacity','1');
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
