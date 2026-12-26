import {preview} from 'vite'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const prefix='/hufenglin385-sketch.github.io/'
const server=await preview({base:prefix,preview:{port:4187,host:'127.0.0.1',open:false}})
try{
  const browser=await chromium.launch({channel:'chrome'})
  try{
    const page=await browser.newPage({viewport:{width:1440,height:960},reducedMotion:'reduce'})
    const errors=[]
    page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
    page.setDefaultTimeout(4500)
    await page.goto('http://127.0.0.1:4187'+prefix)
    await page.waitForSelector('.front img')
    await page.getByLabel('下一张照片').click()
    assert.match(await page.locator('.deckNav span').innerText(),/02/)
    await page.getByLabel('上一张照片').click()
    await page.evaluate(()=>scrollTo(0,0))
    await page.screenshot({path:'output/playwright/full.png',fullPage:true})
    for(let i=1;i<=8;i++){
      await page.locator('.front img').evaluate(image=>image.decode())
      assert.match(await page.locator('.deckNav span').innerText(),new RegExp('^0'+i))
      await page.getByLabel('下一张照片').click()
    }
    assert.match(await page.locator('.deckNav span').innerText(),/^01/)
    await page.locator('.entry').nth(2).click()
    await page.reload()
    await page.waitForSelector('.article h1')
    assert.equal(new URL(page.url()).pathname,prefix+'notes/a-place-to-begin/')
    assert.equal(await page.locator('h1').innerText(),'从一个想法，到一个自己的博客')
    await page.locator('.next').click()
    await page.waitForSelector('.article h1')
    assert.equal(new URL(page.url()).pathname,prefix+'notes/leave-a-little-space/')
    await page.locator('.article>a').first().click()
    await page.waitForSelector('.front img')
    assert.equal(new URL(page.url()).pathname,prefix)
    assert.deepEqual(errors,[])
    console.log('Subpath, legacy navigation and reduced motion OK')
  } finally {await browser.close()}
} finally {await server.close()}
