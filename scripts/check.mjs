import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const base='http://127.0.0.1:4173/'
const {posts,site}=JSON.parse(fs.readFileSync('content.json'))
if(fs.existsSync('.legacy/content.json')){
  for (const old of JSON.parse(fs.readFileSync('.legacy/content.json')).posts)
    assert.deepEqual(posts.find(p=>p.slug===old.slug),old)
}
const browser=await chromium.launch({channel:'chrome'})
try{
for(const [width,height] of [[1440,960],[390,844],[768,1024],[320,720]]){
  const page=await browser.newPage({viewport:{width,height},hasTouch:width<760,permissions:['clipboard-read','clipboard-write']})
  page.setDefaultTimeout(3500)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.status()>=400) errors.push(r.url())})
  await page.goto(base)
  await page.waitForSelector('.front img')
  await page.waitForTimeout(1100)
  await page.screenshot({path:'output/playwright/home-'+width+'.png'})
  const fits=()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)
  assert(await fits(),'overflow '+width)
  const button=name=>page.getByRole('button',{name,exact:true})
  const stack=page.locator('.stack')
  assert(!/马来西亚|Malaysia|莫纳什|AI AGENT DEVELOPER/.test(await page.locator('body').innerText()))
  assert((await page.locator('h1').innerText()).includes('Fenglin Hu'))
  assert((await stack.boundingBox()).y>height)
  await stack.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
  const bounds=await stack.boundingBox()
  const x=bounds.x+bounds.width/2, y=bounds.y+bounds.height/2
  if(width<760){
    const client=await page.context().newCDPSession(page)
    const swipe=(type,delta)=>client.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:x+delta,y}]})
    await swipe('touchStart',0)
    for(let i=1;i<=8;i++)await swipe('touchMove',-i*bounds.width*.045)
    await swipe('touchEnd',0)
    await page.waitForFunction(()=>document.querySelector('.deckNav span').innerText.startsWith('02'))
    await button('上一张照片').click()
    await page.waitForFunction(()=>document.querySelector('.deckNav span').innerText.startsWith('01'))
    await page.waitForTimeout(350)
    console.log(width,'touch OK')
  }
  await page.mouse.move(x,y)
  await page.mouse.down()
  await page.mouse.move(x-bounds.width*.42,y+5,{steps:8})
  await page.mouse.up()
  await page.waitForFunction(()=>document.querySelector('.deckNav span').innerText.startsWith('02'))
  await stack.press('ArrowLeft')
  await page.waitForFunction(()=>document.querySelector('.deckNav span').innerText.startsWith('01'))
  await button('上一张照片').click()
  await page.waitForFunction(()=>document.querySelector('.deckNav span').innerText.startsWith('21'))
  await button('下一张照片').click()
  await page.waitForFunction(()=>document.querySelector('.deckNav span').innerText.startsWith('01'))
  assert(await page.locator('.front img').evaluate(img=>img.naturalWidth>0))
  await page.locator('.front').click()
  assert(await page.locator('.viewer').isVisible())
  await page.keyboard.press('ArrowRight')
  assert.equal(await page.locator('.viewerBar > span').innerText(),'双子塔的空中走廊')
  await page.keyboard.press('Escape')
  await button('联系我').first().click()
  for(const [label,value] of [['微信',site.wechat],['邮箱',site.email]]){
    await button('复制'+label).click()
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),value)
  }
  await page.keyboard.press('Escape')
  if(width<760)await button('导航菜单').click()
  await page.locator('nav a').nth(1).click()
  await page.waitForTimeout(850)
  for (const [i,phrase] of ['权限','98%','压缩','游标'].entries()){
    await page.locator('.job button').nth(i).click()
    const details=page.locator('.details:not([inert])')
    assert((await details.innerText()).includes(phrase))
    await page.locator('.job button').nth(i).click()
  }
  await page.locator('.entry').first().click()
  await page.waitForSelector('.article h1')
  if(width===1440)await page.screenshot({path:'output/playwright/article.png'})
  assert.equal(await page.locator('h1').innerText(),posts[0].title)
  for(const p of posts){
    await page.goto(base+'notes/'+p.slug+'/')
    await page.reload()
    await page.waitForSelector('.article h1')
    assert.equal(await page.locator('h1').innerText(),p.title)
    assert(await fits(),'article overflow')
    for(const s of p.sections) for(const paragraph of s.paragraphs) assert((await page.locator('article').innerText()).includes(paragraph))
  }
  await page.locator('.next').click()
  await page.waitForSelector('.article h1')
  assert.equal(await page.locator('h1').innerText(),posts[0].title)
  await page.locator('.article>a').first().click()
  await page.waitForSelector('.front img')
  assert.deepEqual(errors,[])
  console.log(width,'OK')
  await page.close()
}
} finally {await browser.close()}
