/**
 * Downloads the site photography from Unsplash into public/images (three widths
 * per photo, WebP) and writes src/data/images.json with each photo's dimensions.
 *
 * To swap a photo: change its ID below, delete the old files, run `npm run images`.
 * Photos are used under the Unsplash License (https://unsplash.com/license).
 */
import { access, mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const WIDTHS = [640, 1280, 2000]

const PHOTOS = {
  // Terra Residence
  'terra-living': '1618221195710-dd6b41faaea6',
  'terra-entry': '1618219908412-a29a1bb7b86e',
  'terra-reading': '1618220179428-22790b461013',
  'terra-lounge': '1616047006789-b7af5afb8c20',
  'terra-evening': '1615529182904-14819c35db37',
  // Ironbark House
  'ironbark-noon': '1600607688969-a5bfcd646154',
  'ironbark-dusk': '1600585154340-be6161a56a0c',
  'ironbark-living': '1600607687939-ce8a6c25118c',
  'ironbark-dining': '1600607687920-4e2a09cf159d',
  'ironbark-kitchen': '1600585152220-90363fe7e115',
  'ironbark-bath': '1600607688066-890987f18a86',
  'ironbark-bedroom': '1600607687644-c7171b42498f',
  'ironbark-terrace': '1604014237800-1c9102c219da',
  'ironbark-entry': '1600585154526-990dced4db0d',
  'ironbark-lounge': '1600585152915-d208bec867a1',
  // Saltbox Villa
  'saltbox-street': '1600566753190-17f0baa2a6c3',
  'saltbox-night': '1600566753376-12c8ab7fb75b',
  'saltbox-living': '1600566753086-00f18fb6b3ea',
  'saltbox-poolroom': '1600566753151-384129cf4e3e',
  'saltbox-bath': '1600566752355-35792bedcfea',
  'saltbox-pool': '1600573472592-401b489a3cdc',
  'saltbox-stair': '1600573472550-8090b5e0745e',
  // Villa Alabastra
  'alabastra-pool': '1613490493576-7fde63acd811',
  'alabastra-living': '1613545325278-f24b0cae1224',
  'alabastra-salon': '1598928506311-c55ded91a20c',
  'alabastra-bath': '1584622650111-993a426fbf0a',
  // Casa Cala
  'cala-exterior': '1523217582562-09d0def993a6',
  'cala-breakfast': '1519710164239-da123dc03ef4',
  'cala-bedroom': '1595526114035-0d45ed16cfbf',
  'cala-bath': '1620626011761-996317b8d101',
  // Obsidian Penthouse
  'obsidian-arch': '1606744824163-985d376605aa',
  'obsidian-bedroom': '1617104678098-de229db51175',
  'obsidian-guest': '1616594039964-ae9021a400a0',
  'obsidian-stair': '1638541420159-cadd0634f08f',
  // Maison Ivoire
  'ivoire-salon': '1631679706909-1844bbd07221',
  'ivoire-hearth': '1600210491892-03d54c0aaf87',
  'ivoire-family': '1616486338812-3dadae4b4ace',
  'ivoire-bedroom': '1616486029423-aaa4789e8c9a',
  // Kontor Eleven
  'kontor-meeting': '1497366811353-6870744d04b2',
  'kontor-hall': '1497366216548-37526070297c',
  'kontor-corridor': '1497366754035-f200968a6e72',
  'kontor-board': '1571624436279-b272aff752b5',
  // Atelier Norr
  'norr-lounge': '1524758631624-e2822e304c36',
  'norr-floor': '1604328698692-f76ea9498e76',
  'norr-window': '1497215728101-856f4ea42174',
  // Nocturne
  'nocturne-dining': '1517248135467-4c7edcad34c4',
  'nocturne-bar': '1514933651103-005eec06c04b',
  'nocturne-brasserie': '1552566626-52f8b828add9',
  // Sila Retreat
  'sila-deck': '1566073771259-6a8506099945',
  'sila-suite': '1611892440504-42a792e24d32',
  'sila-morning': '1582719478250-c89cae4dc85b',
  'sila-garden': '1520250497591-112f2f40a3f4',
  // Dar Selene
  'selene-court': '1551882547-ff40c63fe5fa',
  'selene-suite': '1578683010236-d716f9a3f461',
  'selene-roof': '1445019980597-93fa8acb246c',
  // Services, studio and general
  'loft-living': '1600210492486-724fe5c67fb0',
  'loft-window': '1600210492493-0946911123ea',
  'gallery-wall': '1600210491369-e753d80a41f3',
  'marble-kitchen': '1600566752229-250ed79470f8',
  'oak-corridor': '1581858726788-75bc0f6a952d',
  'drawing-board': '1503387762-592deb58ef4e',
  'armchair': '1586023492125-27b2c045efd7',
  'studio-table': '1521737604893-d14cc237f11d',
  'facade-light': '1488972685288-c3fd157d7c7a',
  'pavilion-pool': '1582268611958-ebfd161ef9cf',
  // Luxury Apartment, Mumbai
  'mumbai-living': '1611048267451-e6ed903d4a38',
  'mumbai-bedroom': '1617098900591-3f90928e8c54',
  'mumbai-dining': '1604578762246-41134e37f9cc',
  'mumbai-stair': '1602872030219-ad2b9a54315c',
  // Boutique Hotel, Paris
  'hotel-lobby': '1621293954908-907159247fc8',
  'hotel-suite': '1566665797739-1674de7a421a',
  'hotel-room': '1591088398332-8a7791972843',
  'hotel-salon': '1590490360182-c33d57733427',
  // Contemporary Residence, London
  'london-before': '1630699144867-37acec97df5a',
  'london-after': '1567767292278-a4f21aa2d36e',
  'london-kitchen': '1600489000022-c2086d79f9d4',
  'london-corner': '1605774337664-7a846e9cdf17',
  'villa-courtyard': '1613553507747-5f8d62ad5904',
  // Sample reviewers
  'client-1': '1580489944761-15a19d654956',
  'client-2': '1507003211169-0a1dd7228f2d',
  'client-3': '1494790108377-be9c29b29330',
  'client-4': '1472099645785-5658abf4ff4e',
  'client-5': '1438761681033-6461ffad8d80',
  'client-6': '1506794778202-cad84cf45f1d',
  // Team
  'team-1': '1573496359142-b8d87734a5a2',
  'team-2': '1500648767791-00dcc994a43e',
  'team-3': '1531123897727-8f129e1688ce',
  'team-4': '1560250097-0b93528c311a',
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'public', 'images')
const exists = (p) => access(p).then(() => true, () => false)

async function get(url) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return res
    } catch (err) {
      if (attempt === 4) throw new Error(`${url}: ${err.message}`)
      await new Promise((r) => setTimeout(r, attempt * 800))
    }
  }
}

await mkdir(outDir, { recursive: true })
const manifest = {}
const queue = Object.entries(PHOTOS)

async function worker() {
  for (let job = queue.shift(); job; job = queue.shift()) {
    const [name, id] = job
    const base = `https://images.unsplash.com/photo-${id}`
    const info = await (await get(`${base}?fm=json`)).json()
    manifest[name] = { w: info.PixelWidth, h: info.PixelHeight }
    for (const width of WIDTHS) {
      const file = path.join(outDir, `${name}-${width}.webp`)
      if (await exists(file)) continue
      const q = width === 2000 ? 68 : 72
      const res = await get(`${base}?w=${width}&fit=max&fm=webp&q=${q}&cs=srgb`)
      await writeFile(file, Buffer.from(await res.arrayBuffer()))
    }
  }
}

await Promise.all(Array.from({ length: 8 }, worker))
// Keep entries that are not photos from the list above, such as the 3D render.
const previous = JSON.parse(await readFile(path.join(root, 'src', 'data', 'images.json'), 'utf8').catch(() => '{}'))
const sorted = { ...previous, ...Object.fromEntries(Object.keys(PHOTOS).map((k) => [k, manifest[k]])) }
await writeFile(path.join(root, 'src', 'data', 'images.json'), JSON.stringify(sorted, null, 2) + '\n')
console.log(`${Object.keys(sorted).length} photos ready in public/images`)
