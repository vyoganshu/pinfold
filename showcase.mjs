import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'

const browser = await chromium.launch({channel:'chrome'})
try {
  const page = await browser.newPage({viewport:{width:1440,height:900},recordVideo:{dir:'clips',size:{width:1440,height:900}}})
  await page.goto(pathToFileURL(resolve('dist/Pinfold.html')).href)
  await page.locator('.pf-stage').waitFor()
  await page.evaluate(()=>document.fonts.ready)
  await page.waitForTimeout(1200)
  await page.evaluate(()=>new Promise(resolve=>{
    const y = document.querySelector('.pf-stage').getBoundingClientRect().top - 106
    const start = performance.now()
    function step(time) {
      const t = Math.min(1, (time-start)/2300)
      window.scrollTo({top:y*(1-Math.cos(t*Math.PI))/2,behavior:'instant'})
      if(t<1) requestAnimationFrame(step)
      else resolve()
    }
    requestAnimationFrame(step)
  }))
  const pin = page.getByRole('button',{name:/^Pin 2,/})
  await pin.click({timeout:16000})
  await page.waitForTimeout(2200)
  await page.close()
  await page.video().saveAs('pinfold.webm')
} finally {
  await browser.close()
}
