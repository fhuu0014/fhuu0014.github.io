import {readFileSync} from 'node:fs'
const photos=JSON.parse(readFileSync('src/album.json','utf8'))
import {preview} from 'vite'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const prefix='/preview/'
const server=await preview({base:prefix,preview:{port:4187,host:'127.0.0.1',open:false}})
try{
  const browser=await chromium.launch({channel:'chrome'})
  try{
    const page=await browser.newPage({viewport:{width:1440,height:960},reducedMotion:'reduce'})
    const errors=[]
    page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
    page.setDefaultTimeout(4500)
    await page.goto('http://127.0.0.1:4187'+prefix+'#life')
    await page.waitForSelector('.front img')
    await page.locator('.deckNav').getByLabel('下一张照片').click()
    assert.match(await page.locator('.deckNav span').innerText(),/02/)
    await page.locator('.deckNav').getByLabel('上一张照片').click()
    await page.evaluate(()=>scrollTo(0,0))
    await page.screenshot({path:'output/playwright/full.png',fullPage:true})
    assert.equal(photos.length,21)
    assert.equal(new Set(photos.map(([id])=>id)).size,21)
    for(let i=1;i<=photos.length;i++){
      const [id,title,alt]=photos[i-1]
      assert.equal(await page.locator('.front figcaption').innerText(),title)
      assert.equal(await page.locator('.front img').getAttribute('alt'),alt)
      assert((await page.locator('.front img').getAttribute('src')).includes('/'+id+'-'))
      await page.locator('.front img').evaluate(image=>image.decode())
      assert.equal(await page.locator('.deckNav span').innerText(),String(i).padStart(2,'0')+' / 21')
      await page.locator('.deckNav').getByLabel('下一张照片').click()
    }
    assert.match(await page.locator('.deckNav span').innerText(),/^01/)
    await page.locator('.front').click()
    for(let i=0;i<photos.length;i++){
      await page.locator('.viewer img').evaluate(image=>image.decode())
      assert.equal(await page.locator('.viewerBar > span').innerText(),photos[i][1])
      await page.keyboard.press('ArrowRight')
    }
    await page.keyboard.press('Escape')
    console.log('Verified all 21 titles, file IDs, and full-size views')
    await page.locator('nav a[href$="#writing"]').click()
    await page.locator('.entry').nth(2).click()
    await page.reload()
    await page.waitForSelector('.article h1')
    assert.equal(new URL(page.url()).pathname,prefix+'notes/a-place-to-begin/')
    assert.equal(await page.locator('h1').innerText(),'从一个想法，到一个自己的博客')
    await page.locator('.next').click()
    await page.waitForSelector('.article h1')
    assert.equal(new URL(page.url()).pathname,prefix+'notes/leave-a-little-space/')
    await page.locator('.article>a').first().click()
    await page.waitForSelector('.entry')
    assert.equal(new URL(page.url()).pathname,prefix)
    assert.deepEqual(errors,[])
    console.log('Subpath, legacy navigation and reduced motion OK')
  } finally {await browser.close()}
} finally {await server.close()}
