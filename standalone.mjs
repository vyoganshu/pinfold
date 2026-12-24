import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
const read = p => readFileSync(p,'utf8')
const files = readdirSync('dist/assets')
const bundle = ext => read('dist/assets/'+files.find(name=>name.endsWith(ext)))
const data = (f,type) => 'data:'+type+';base64,'+readFileSync('dist/'+f).toString('base64')
const css = bundle('.css')
  .replaceAll('../geist.woff2',data('geist.woff2','font/woff2'))
  .replaceAll('../sola.jpg',data('sola.jpg','image/jpeg'))
const js = bundle('.js')
  .replace(/<\/script/gi, '<\\/script')
  .replaceAll('./hero-twilight.jpg', data('hero-twilight.jpg', 'image/jpeg'))
  .replaceAll('./footer-twilight.jpg', data('footer-twilight.jpg', 'image/jpeg'))
const packages = ['react','react-dom','scheduler','framer-motion','motion-dom','motion-utils','lucide-react',
  '@radix-ui/react-slot','@radix-ui/react-compose-refs','class-variance-authority','clsx','tslib','tailwindcss']
const notes = [read('LICENSE'),read('public/OFL.txt'),read('shadcn-LICENSE.txt')]
for (const name of packages) {
  const path = 'node_modules/'+name+'/'
  const license = readdirSync(path).find(n=>/^licen[sc]e(?:\.md|\.txt)?$/i.test(n))
  if (license) notes.push(name+'\n'+read(path+license))
}
const output=read('dist/index.html')
  .replace('./mark.svg', data('mark.svg','image/svg+xml'))
  .replace(/<link rel="preload"[^>]+>/,'')
  .replace(/<link rel="stylesheet"[^>]+>/,()=>'<style>'+css+'</style>')
  .replace(/<script type="module"[^>]+><\/script>/,()=>'<script type="module">'+js+'</script>')
  .replace('</body>',()=>'<script type="text/plain" id="licenses">'+notes.join('\n\n')+'</script></body>')
if(!css.includes('data:font') || !css.includes('data:image') || output.includes('src="./assets/')) throw Error('Incomplete asset bundle')
writeFileSync('dist/Pinfold.html',output)
console.log('Self-contained preview ready')
