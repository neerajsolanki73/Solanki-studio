# Copyright, licensing and IP audit: LUMORA Studio

Audited on 13 December 2026. Covers `ID-Frontend/`, including `public/`, `src/`, `scripts/`, `archive/`, `dist/` and `node_modules/`. `ID-Backend/` is empty. Nothing in the project was changed except for adding this file.

> This is a preliminary technical audit, not legal advice or a guarantee. Have a lawyer clear the brand name and any High item before commercial use.

## Result

| Use | Ready? | Why |
| --- | --- | --- |
| Freelance portfolio | **After five fixes** | Wrong contact email, stock faces with invented names, photo sets credited to other professionals, no clear "concept project" label, missing licence notices |
| Commercial client website | **No** | Also needs a cleared name, and the client's own photos, team and reviews |

The code libraries and fonts are in good shape: all have licences that permit commercial use. The risk is in the **name**, the **people** and some of the **photos**.

### Main findings

| # | Finding | Risk |
| --- | --- | --- |
| 1 | The site's contact address, `hello@lumorastudio.com`, uses a domain that is registered, is set up to receive mail and hosts another business called "Lumora Studio" (wedding photo and video). Unless you own it, visitors' enquiries go to them | **High** |
| 2 | Other businesses already use the name LUMORA, and several unrelated owners have filed or registered it as a trademark | **High** |
| 3 | Ten stock portraits of real people appear as invented staff and reviewers. The Unsplash terms do not cover recognisable people | **High** |
| 4 | 18 photos, making up "Ironbark House", "Saltbox Villa" and one kitchen, come from sets that credit an outside photographer or practice. The site presents them as LUMORA's own work | **High** |
| 5 | The built site contains no third-party licence notices. The MIT, ISC and font licences require them | **Medium** |
| 6 | Ten photos show prominent artworks, family photos or readable brand names | **Medium** |
| 7 | The social and WhatsApp icons are redrawn and recoloured, which several of the brands' rules forbid | **Medium** |

### What to do, in order

1. Change the email in `src/data/site.js` to an address you control. For a demo, `hello@example.com` is safe because that domain is reserved.
2. Replace the ten portraits with initials.
3. Replace the Ironbark, Saltbox and `marble-kitchen` photos, and `studio-table`.
4. Add a visible line such as "Concept project. Studio, people, projects and reviews are fictional. Photography: Unsplash contributors."
5. Ship the licence notices (see [section 2](#2-libraries-and-tools)).
6. Replace or crop the Medium photos, and use official brand icons.
7. Before any commercial launch, choose and clear a distinctive name.

### Risk levels

- **Low:** a licence permitting commercial use was found, and nothing concerning is visible.
- **Medium:** usable, but there is a condition to meet or third-party content to remove.
- **High:** a real conflict, or rights that the licence does not give you.
- **Unknown:** the project and public sources do not settle it.

## Assets by category

| Category | Assets |
| --- | --- |
| Clear commercial-use permission | All 22 shipped libraries, the build tools, Inter, Playfair Display, the Lucide icons, and the 39 photos rated Low (under the Unsplash License, with the limits in section 1) |
| Attribution or notice required | Libraries (MIT, ISC) and fonts (OFL) need their notices shipped. Unsplash photos need no credit, though it is appreciated |
| Restrictive or unclear licence | Portraits and other recognisable people, 10 photos with a credit that could not be matched to the uploader, brand icons, code authorship |
| Copyright or trademark conflicts | LUMORA name and email domain, Ironbark and Saltbox photo sets, artworks and logos visible in photos |
| Replace with safer alternatives | All High items, then the Medium photos. See [section 8](#8-safe-replacements) |

## 1. Photos

### Licence

All 88 photos have an Unsplash ID in `scripts/fetch-images.mjs`, and every ID still resolves at Unsplash. None comes from the paid Unsplash+ address. The [Unsplash License](https://unsplash.com/license) allows commercial use with "No permission needed (though attribution is appreciated!)". It does not allow selling images "without significant modification" or building a competing service.

Three limits matter here:

- **Content is not cleared.** The [Unsplash terms](https://unsplash.com/terms) exclude "Trademarks, logos, or brands that appear in Images", "People's images if they are recognizable in the Images" and "Works of art or authorship that appear in Images".
- **There is no guarantee.** Unsplash relies on uploaders having the rights and provides the service "as is". On model releases, it [says](https://help.unsplash.com/en/articles/2612329-releases-and-trademarks) there is "no reasonable way for us to monitor all images".
- **The licence does not make the work yours.** Showing another architect's house as your own project can mislead clients even when the photo itself is licensed.

### The two credited sets

- **Saltbox (7 photos) and `marble-kitchen`:** the originals name "TATJANA PLITT" as author. Search results list a [Melbourne architecture photographer](https://lunchboxarchitect.com/photographers/tatjana-plitt) by that name.
- **Ironbark (10 photos):** six originals carry the copyright text "Aspect 11". Search results list a [Melbourne architecture practice](https://homeadore.com/2018/06/26/modern-house-melbourne-aspect-11/) by that name. The other four photos show the same house and carry no credit.

The uploader may well have had permission. I could not confirm who uploaded them, so the right to license them is unproven.

### All photos

Each name stands for three files, `public/images/<name>-640.webp`, `-1280.webp` and `-2000.webp`, with identical copies in `dist/images/`. The licence for every row is the Unsplash License, as described above. "Credit" is the author or copyright text in Unsplash's original. The downloaded copies no longer contain it.

"Keep for demo only" means fine in a portfolio concept that is labelled as one. For a real client, replace every project photo with pictures of that client's work.

Totals: **29 High, 10 Medium, 10 Unknown, 39 Low.**

| Name | Unsplash photo ID | Credit in original | What is visible | Risk | Action |
| --- | --- | --- | --- | --- | --- |
| `terra-living` | `1618221195710-dd6b41faaea6` | None | Arc lamp resembling a well-known design | Low | Keep for demo only |
| `terra-entry` | `1618219908412-a29a1bb7b86e` | None | Nothing of note | Low | Keep for demo only |
| `terra-reading` | `1618220179428-22790b461013` | None | Nothing of note | Low | Keep for demo only |
| `terra-lounge` | `1616047006789-b7af5afb8c20` | None | Small framed picture | Low | Keep for demo only |
| `terra-evening` | `1615529182904-14819c35db37` | None | Three carved panels | Low | Keep for demo only |
| `ironbark-noon` | `1600607688969-a5bfcd646154` | "Aspect 11" | Distinctive real house presented as LUMORA's own new build | **High** | Replace |
| `ironbark-dusk` | `1600585154340-be6161a56a0c` | "Aspect 11" | Distinctive real house presented as LUMORA's own new build | **High** | Replace |
| `ironbark-living` | `1600607687939-ce8a6c25118c` | "Aspect 11" | Same house. Abstract painting visible | **High** | Replace |
| `ironbark-dining` | `1600607687920-4e2a09cf159d` | None | Same house. Abstract painting visible | **High** | Replace |
| `ironbark-kitchen` | `1600585152220-90363fe7e115` | None | Same house. Miele oven | **High** | Replace |
| `ironbark-bath` | `1600607688066-890987f18a86` | None | Same house | **High** | Replace |
| `ironbark-bedroom` | `1600607687644-c7171b42498f` | "Aspect 11" | Same house | **High** | Replace |
| `ironbark-terrace` | `1604014237800-1c9102c219da` | "Aspect 11" | Same house. Abstract painting visible | **High** | Replace |
| `ironbark-entry` | `1600585154526-990dced4db0d` | None | Same house | **High** | Replace |
| `ironbark-lounge` | `1600585152915-d208bec867a1` | "Aspect 11" | Same house. Abstract painting visible | **High** | Replace |
| `saltbox-street` | `1600566753190-17f0baa2a6c3` | "TATJANA PLITT" | Distinctive real house presented as LUMORA's own new build. Distant figure | **High** | Replace |
| `saltbox-night` | `1600566753376-12c8ab7fb75b` | "TATJANA PLITT" | Distinctive real house presented as LUMORA's own new build | **High** | Replace |
| `saltbox-living` | `1600566753086-00f18fb6b3ea` | "TATJANA PLITT" | Same credited set. Framed artworks | **High** | Replace |
| `saltbox-poolroom` | `1600566753151-384129cf4e3e` | "TATJANA PLITT" | Same credited set | **High** | Replace |
| `saltbox-bath` | `1600566752355-35792bedcfea` | "TATJANA PLITT" | Same credited set | **High** | Replace |
| `saltbox-pool` | `1600573472592-401b489a3cdc` | "TATJANA PLITT" | Same credited set | **High** | Replace |
| `saltbox-stair` | `1600573472550-8090b5e0745e` | "TATJANA PLITT" | Same credited set | **High** | Replace |
| `alabastra-pool` | `1613490493576-7fde63acd811` | "© Avi Werde" | Private villa | Unknown | Confirm the uploader, or replace |
| `alabastra-living` | `1613545325278-f24b0cae1224` | None | Nothing of note | Low | Keep for demo only |
| `alabastra-salon` | `1598928506311-c55ded91a20c` | None | Painting visible | Low | Keep for demo only |
| `alabastra-bath` | `1584622650111-993a426fbf0a` | None | Nothing of note | Low | Keep for demo only |
| `cala-exterior` | `1523217582562-09d0def993a6` | "Copyright 2018. All rights reserved." | Private house | Unknown | Confirm the uploader, or replace |
| `cala-breakfast` | `1519710164239-da123dc03ef4` | "HUTOMO ABRIANTO", (an email address) | Arc lamp resembling a well-known design | Unknown | Confirm the uploader, or replace |
| `cala-bedroom` | `1595526114035-0d45ed16cfbf` | None | Framed animal photo | Low | Keep for demo only |
| `cala-bath` | `1620626011761-996317b8d101` | None | Nothing of note | Low | Keep for demo only |
| `obsidian-arch` | `1606744824163-985d376605aa` | None | Distinctive designer-style chair | Low | Keep for demo only |
| `obsidian-bedroom` | `1617104678098-de229db51175` | None | Nothing of note | Low | Keep for demo only |
| `obsidian-guest` | `1616594039964-ae9021a400a0` | None | Two abstract panels | Low | Keep for demo only |
| `obsidian-stair` | `1638541420159-cadd0634f08f` | None | Book cover with a person's name and photo. Landscape painting | Medium | Replace, or crop |
| `ivoire-salon` | `1631679706909-1844bbd07221` | None | Book spine reads "Newton" | Low | Keep for demo only |
| `ivoire-hearth` | `1600210491892-03d54c0aaf87` | None | Framed panel above the fireplace | Low | Keep for demo only |
| `ivoire-family` | `1616486338812-3dadae4b4ace` | None | Wall of small decorative pieces | Low | Keep for demo only |
| `ivoire-bedroom` | `1616486029423-aaa4789e8c9a` | None | Wall of small decorative pieces, line drawing | Low | Keep for demo only |
| `kontor-meeting` | `1497366811353-6870744d04b2` | "©2016 Nastuh" | Office interior | Unknown | Confirm the uploader, or replace |
| `kontor-hall` | `1497366216548-37526070297c` | "©2016 nastuh.com" | Office interior | Unknown | Confirm the uploader, or replace |
| `kontor-corridor` | `1497366754035-f200968a6e72` | "©2016 nastuh.com" | Office interior | Unknown | Confirm the uploader, or replace |
| `kontor-board` | `1571624436279-b272aff752b5` | None | Large abstract painting is prominent | Medium | Replace, or crop |
| `norr-lounge` | `1524758631624-e2822e304c36` | None | Distinctive designer-style chairs | Low | Keep for demo only |
| `norr-floor` | `1604328698692-f76ea9498e76` | "Gabriele Zanon Fotografo Frelance", "www.gaberielezanon.com" | Small group of people in the distance | Unknown | Confirm the uploader, or replace |
| `norr-window` | `1497215728101-856f4ea42174` | None | Laptop, no readable logo | Low | Keep for demo only |
| `nocturne-dining` | `1517248135467-4c7edcad34c4` | None | Restaurant interior | Low | Keep for demo only |
| `nocturne-bar` | `1514933651103-005eec06c04b` | "Copyright 2018. All right reserved." | Readable beer and brewery names on the menu board, plus bottle labels | Medium | Replace |
| `nocturne-brasserie` | `1552566626-52f8b828add9` | None | Wall artwork, distant staff | Low | Keep for demo only |
| `sila-deck` | `1566073771259-6a8506099945` | "© Edvin Johansson" | Resort, two distant people | Unknown | Confirm the uploader, or replace |
| `sila-suite` | `1611892440504-42a792e24d32` | None | Name embroidered on the robe. Decorative wall panel | Medium | Replace, or crop |
| `sila-morning` | `1582719478250-c89cae4dc85b` | None | Resort-style room | Low | Keep for demo only |
| `sila-garden` | `1520250497591-112f2f40a3f4` | None | Resort | Low | Keep for demo only |
| `selene-court` | `1551882547-ff40c63fe5fa` | None | Hotel courtyard, distant people | Low | Keep for demo only |
| `selene-suite` | `1578683010236-d716f9a3f461` | "Roberto_Nickson" | Furnished suite | Unknown | Confirm the uploader, or replace |
| `selene-roof` | `1445019980597-93fa8acb246c` | None | Landscape with buildings | Low | Keep for demo only |
| `loft-living` | `1600210492486-724fe5c67fb0` | None | Grid of framed family photos showing adults and children | Medium | Replace |
| `loft-window` | `1600210492493-0946911123ea` | None | Small framed print | Low | Keep for demo only |
| `gallery-wall` | `1600210491369-e753d80a41f3` | None | Six framed artworks are prominent | Medium | Replace, or crop the artworks out |
| `marble-kitchen` | `1600566752229-250ed79470f8` | "TATJANA PLITT" | Same photographer credit as Saltbox. Miele logo is readable | **High** | Replace |
| `oak-corridor` | `1581858726788-75bc0f6a952d` | "Copyright 2020. All rights reserved." | Small print in the background | Unknown | Confirm the uploader, or replace |
| `drawing-board` | `1503387762-592deb58ef4e` | None | Readable "KRA" logo on the shirt. Part of a face | Medium | Replace, or crop the logo out |
| `armchair` | `1586023492125-27b2c045efd7` | None | Framed print is prominent. Readable book spine | Medium | Replace, or crop |
| `studio-table` | `1521737604893-d14cc237f11d` | None | Five people, some recognisable, shown as the studio's team. Laptops and a smartwatch | **High** | Replace with your own photo or the 3D render |
| `facade-light` | `1488972685288-c3fd157d7c7a` | None | Building facade. Not used on any page, but offered in the admin photo picker | Low | Keep for demo only |
| `pavilion-pool` | `1582268611958-ebfd161ef9cf` | None | Private house. Not used on any page, but offered in the admin photo picker | Low | Keep for demo only |
| `mumbai-living` | `1611048267451-e6ed903d4a38` | None | Nothing of note | Low | Keep for demo only |
| `mumbai-bedroom` | `1617098900591-3f90928e8c54` | None | Two decorative artworks | Low | Keep for demo only |
| `mumbai-dining` | `1604578762246-41134e37f9cc` | None | Small framed item | Low | Keep for demo only |
| `mumbai-stair` | `1602872030219-ad2b9a54315c` | None | Nothing of note | Low | Keep for demo only |
| `hotel-lobby` | `1621293954908-907159247fc8` | None | Hotel-style interior | Low | Keep for demo only |
| `hotel-suite` | `1566665797739-1674de7a421a` | None | Nothing of note | Low | Keep for demo only |
| `hotel-room` | `1591088398332-8a7791972843` | None | Illustrated city mural covers one wall | Medium | Replace |
| `hotel-salon` | `1590490360182-c33d57733427` | None | Magazine cover, partly visible | Low | Keep for demo only |
| `london-before` | `1630699144867-37acec97df5a` | None | Nothing of note | Low | Keep for demo only |
| `london-after` | `1567767292278-a4f21aa2d36e` | None | Large abstract painting is prominent | Medium | Replace, or crop |
| `london-kitchen` | `1600489000022-c2086d79f9d4` | None | Nothing of note | Low | Keep for demo only |
| `london-corner` | `1605774337664-7a846e9cdf17` | None | Nothing of note | Low | Keep for demo only |
| `villa-courtyard` | `1613553507747-5f8d62ad5904` | None | Nothing of note | Low | Keep for demo only |
| `client-1` | `1580489944761-15a19d654956` | None | Recognisable person shown as an invented, named reviewer | **High** | Replace with initials, or a real client with written consent |
| `client-2` | `1507003211169-0a1dd7228f2d` | None | Recognisable person shown as an invented, named reviewer | **High** | Replace with initials, or a real client with written consent |
| `client-3` | `1494790108377-be9c29b29330` | None | Recognisable person shown as an invented, named reviewer | **High** | Replace with initials, or a real client with written consent |
| `client-4` | `1472099645785-5658abf4ff4e` | None | Recognisable person shown as an invented, named reviewer | **High** | Replace with initials, or a real client with written consent |
| `client-5` | `1438761681033-6461ffad8d80` | None | Recognisable person shown as an invented, named reviewer. If under age, a guardian would have to sign a release | **High** | Replace with initials, or a real client with written consent |
| `client-6` | `1506794778202-cad84cf45f1d` | None | Recognisable person shown as an invented, named reviewer | **High** | Replace with initials, or a real client with written consent |
| `team-1` | `1573496359142-b8d87734a5a2` | "© Mike Ngo Photography. All Rights Reserved." | Recognisable person shown as an invented staff member | **High** | Replace with initials, or real staff with signed releases |
| `team-2` | `1500648767791-00dcc994a43e` | None | Recognisable person shown as an invented staff member | **High** | Replace with initials, or real staff with signed releases |
| `team-3` | `1531123897727-8f129e1688ce` | None | Recognisable person shown as an invented staff member | **High** | Replace with initials, or real staff with signed releases |
| `team-4` | `1560250097-0b93528c311a` | None | Recognisable person shown as an invented staff member | **High** | Replace with initials, or real staff with signed releases |

### Other images

| File | Asset | Licence | Risk | Action |
| --- | --- | --- | --- | --- |
| `public/images/room-render-*.webp` | Picture of the site's own 3D room | Project's own. Matches `RoomScene.jsx`, which uses only basic shapes and no outside models or textures | Low | Keep |
| 264 of the 267 `.webp` files | Embedded "Copyright (c) 1998 Hewlett-Packard Company" | Belongs to the standard sRGB colour profile, not to the photo | Low | None |
| Hero, showreel, page headers | Reuse the photos above. There is no video or audio | As above | As above | As above |
| `src/components/dashboard/PhotoPicker.jsx` | Lets an admin use any image by web address | Depends on what is entered | Medium | Add a hint: "Only use images you have the rights to" |

## 2. Libraries and tools

The lock file lists 155 packages, 119 of them installed. There are no GPL, AGPL, LGPL, non-commercial or "source available" licences.

### Missing notices

MIT and ISC allow commercial use on one condition: the copyright and permission notice must be included with copies of the software. The build removes every such notice from `dist/assets/`. Many sites do this, but it does not meet the licence condition, and it is easy to put right.

**Fix:** the installed Vite 8.4.2 has a built-in option. In `vite.config.js`, set `build.license` to `{ fileName: 'licenses.md' }`, then link that file from the footer or Terms page. I have not tested it on this project. Check that the output also covers the two fonts and the Feather section of the Lucide licence, and add them by hand if not.

### Shipped to visitors

Found by analysing a build made in memory, without touching `dist/`.

| Path | Package | Used | Licence | Risk | Action |
| --- | --- | --- | --- | --- | --- |
| `node_modules/@hookform/resolvers` | @hookform/resolvers 7.0.15 | Directly | MIT | Medium until its notice ships, then Low | Keep. Ship the notice |
| `node_modules/@react-three/drei` | @react-three/drei 10.7.9 | Directly | MIT | Medium until its notice ships, then Low | Keep. Ship the notice |
| `node_modules/@react-three/fiber` | @react-three/fiber 9.8.2 | Directly | MIT | Medium until its notice ships, then Low | Keep. Ship the notice |
| `node_modules/framer-motion` | framer-motion 15.0.2 | Directly | MIT | Medium until its notice ships, then Low | Keep. Ship the notice |
| `node_modules/lucide-react` | lucide-react 1.91.0 | Directly | ISC | Medium until its notice ships, then Low | Keep. Ship the notice |
| `node_modules/react` | react 19.3.1 | Directly | MIT | Medium until its notice ships, then Low | Keep. Ship the notice |
| `node_modules/react-dom` | react-dom 19.3.1 | Directly | MIT | Medium until its notice ships, then Low | Keep. Ship the notice |
| `node_modules/react-hook-form` | react-hook-form 7.93.0 | Directly | MIT | Medium until its notice ships, then Low | Keep. Ship the notice |
| `node_modules/react-router-dom` | react-router-dom 7.18.7 | Directly | MIT | Medium until its notice ships, then Low | Keep. Ship the notice |
| `node_modules/three` | three 0.181.2 | Directly | MIT | Medium until its notice ships, then Low | Keep. Ship the notice |
| `node_modules/zod` | zod 4.6.7 | Directly | MIT | Medium until its notice ships, then Low | Keep. Ship the notice |
| `node_modules/@babel/runtime` | @babel/runtime 7.29.19 | Through another package | MIT | Medium until its notice ships, then Low | Keep. Ship the notice |
| `node_modules/its-fine` | its-fine 2.1.1 | Through another package | MIT | Medium until its notice ships, then Low | Keep. Ship the notice |
| `node_modules/motion-dom` | motion-dom 15.0.2 | Through another package | MIT | Medium until its notice ships, then Low | Keep. Ship the notice |
| `node_modules/motion-utils` | motion-utils 15.0.0 | Through another package | MIT | Medium until its notice ships, then Low | Keep. Ship the notice |
| `node_modules/react-router` | react-router 7.18.7 | Through another package | MIT | Medium until its notice ships, then Low | Keep. Ship the notice |
| `node_modules/react-use-measure` | react-use-measure 2.1.7 | Through another package | MIT | Medium until its notice ships, then Low | Keep. Ship the notice |
| `node_modules/scheduler` | scheduler 0.28.0 | Through another package | MIT | Medium until its notice ships, then Low | Keep. Ship the notice |
| `node_modules/suspend-react` | suspend-react 0.1.3 | Through another package | MIT | Medium until its notice ships, then Low | Keep. Ship the notice |
| `node_modules/three-stdlib` | three-stdlib 2.36.1 | Through another package | MIT | Medium until its notice ships, then Low | Keep. Ship the notice |
| `node_modules/use-sync-external-store` | use-sync-external-store 1.7.0 | Through another package | MIT | Medium until its notice ships, then Low | Keep. Ship the notice |
| `node_modules/zustand` | zustand 5.1.0 | Through another package | MIT | Medium until its notice ships, then Low | Keep. Ship the notice |

### Build tools, not shipped

| Path | Package | Licence | Risk | Action |
| --- | --- | --- | --- | --- |
| `node_modules/@tailwindcss/vite` | @tailwindcss/vite 4.3.5 | MIT | Low | Keep |
| `node_modules/@vitejs/plugin-react` | @vitejs/plugin-react 6.3.1 | MIT | Low | Keep |
| `node_modules/tailwindcss` | tailwindcss 4.3.5 | MIT | Low | Keep |
| `node_modules/vite` | vite 8.4.2 | MIT | Low | Keep |

Tailwind CSS is the free MIT framework. I found no sign of the paid Tailwind Plus components.

Indirect packages worth knowing about, none of which reaches visitors:

| Package | Licence | Risk | Note |
| --- | --- | --- | --- |
| lightningcss 1.33.0 | MPL-2.0 | Low | Build tool. Its sharing duty applies only if you distribute it or a modified copy |
| @mediapipe/tasks-vision, draco3d, hls.js and others | Apache-2.0 | Low | Not in the build. If one is used later, ship its licence |
| webgl-constants 1.1.1 | MIT | Low | `package.json` states no licence. Its `LICENSE` file is MIT |

The full list is in the [appendix](#appendix-remaining-packages).

## 3. Fonts

| Path | Font | Licence | Risk | Action |
| --- | --- | --- | --- | --- |
| `node_modules/@fontsource-variable/inter`, `dist/assets/inter-*.woff2` | Inter 4.001 | SIL OFL 1.1, confirmed in the package licence file | Low | Keep. Ship the OFL text |
| `node_modules/@fontsource-variable/playfair-display`, `dist/assets/playfair-display-*.woff2` | Playfair Display 1.203 | SIL OFL 1.1, with the reserved name "Playfair Display" | Low | Keep. Ship the OFL text |

- Commercial use is allowed and no visible credit is needed. You may not sell the fonts on their own.
- The licence files are not in `dist/`. Include both with the notices above.
- **Reserved name:** the [OFL FAQ](https://openfontlicense.org/ofl-faq/) counts removing unused glyphs as a modification, and modified fonts should not normally keep a reserved name. The shipped files are such subsets, made by the Fontsource package rather than by you. I rate the practical risk as low. To avoid the question, Playfair (version 2) declares no reserved name in [Google's copy of its licence](https://raw.githubusercontent.com/google/fonts/main/ofl/playfair/OFL.txt).

## 4. Icons, SVGs and logo

| File | Asset | Licence | Risk | Action |
| --- | --- | --- | --- | --- |
| `node_modules/lucide-react`, used throughout | Interface icons | ISC. Some icons come from Feather, whose notice is in the same file | Low | Keep. Ship the notice |
| `src/components/common/SocialIcons.jsx` | Facebook, Instagram, LinkedIn, Pinterest and YouTube marks, redrawn by hand in gold | Trademarks of their owners. No licence in the project | Medium | Use official files in permitted colours, or text links |
| `src/components/common/WhatsAppIcon.jsx` | WhatsApp mark, redrawn | Trademark of its owner. No licence in the project | Medium | Use the official file, or a plain chat icon from Lucide |
| `src/components/layout/Logo.jsx`, `public/favicon.svg` | House outline and "LUMORA Studio" | Drawn in code. No source or licence noted | Unknown | House outlines are common in property and design. Include the logo in the name clearance |
| `FloorPlan.jsx`, `MapPanel.jsx`, `Layout.jsx`, `ClientsBand.jsx` in `src/components/` | Floor plan, map drawing, decorative lines | Simple shapes drawn in code. No sign of an outside source | Low | Keep |

What the brand rules say:

- [WhatsApp](https://www.meta.com/brand/resources/whatsapp/whatsapp-brand/): "you may not modify the WhatsApp Brand Resources in any way".
- [LinkedIn](https://brand.linkedin.com/policies): do not "Modify the color or the shape of the [in] Logo". Linking to your own page is allowed.
- [Pinterest](https://business.pinterest.com/brand-guidelines/): "Do not alter the logo colour". Using the badge without linking to your own account wrongly implies a partnership.
- [Instagram](https://www.meta.com/brand/resources/instagram/instagram-brand/): use only the files from its brand site. I could not read the detailed Facebook, Instagram icon or YouTube rules.

The links in `src/data/site.js` open each network's home page, not a LUMORA profile. Remove the icons until real profiles exist.

## 5. Brand name, contacts and other text

### LUMORA

| Who | Where | Relevance | How well checked |
| --- | --- | --- | --- |
| "Lumora Studio", wedding photo and video | Live at [lumorastudio.com](https://www.lumorastudio.com/). Registered 24 November 2024, runs until November 2027 | Same full name, creative services | Site title and domain record read |
| Granito Interiors Ltd | UK filing for [mirrors, class 20](https://www.ipo.gov.uk/t-tmj/tm-journals/2025-023/UK00004172200.html) | Interior products | Search result only |
| Applicant not seen | UK filing for [lighting](https://www.ipo.gov.uk/t-tmj/tm-journals/2026-007/UK00004330208.html) | Interior products | Search result only |
| A sole proprietor in India | Application [8108870](https://www.registerkaro.in/trademark-search/lumora-8108870): rugs, carpets and wall hangings, class 27 | Interior products | Search result only, unofficial site |
| Rwazi Inc. | US registration 8220687, class 42 | The class that also covers interior design, but for AI technology | Search result only |
| Lumora Wealth Management LLC | US registration [8115985](https://gleanmark.com/trademark/uspto-99238076), class 36 | Finance, unrelated field | Record read, unofficial site |
| Framer website templates | Listed as "Lumora Studios" and "Lumora Interior" | Interior studio websites with the same name | Search result only. The pages now say "Template unavailable" |

**Risk: High for a real business, Medium for a labelled portfolio concept.** I found no LUMORA registration specifically for interior design, but this was a web search, not a clearance search.

**Action:** for a real client, use the client's own name. For your own brand, pick something more distinctive and search IP India, USPTO, UKIPO, EUIPO and WIPO before buying a domain.

### Other text

| File | Content | Risk | Action |
| --- | --- | --- | --- |
| `src/data/site.js`, shown in the footer, menu, booking, contact and legal pages | `hello@lumorastudio.com` | **High** | Replace now, unless you own the domain |
| `src/data/site.js` | `+91 98765 43210` | Medium | Looks like a placeholder but has the format of a real mobile number. Use your own, or hide it |
| `src/data/site.js` | WhatsApp `+44 7700 900142` | Low | From the UK range set aside for fiction |
| `src/data/projects.js` | 15 invented projects with real cities, such as "Nocturne" in London and "Casa Cala" in Menorca | Unknown | Names were not searched one by one. Label them as concepts |
| `src/data/testimonials.js`, `src/data/studio.js`, `ClientsBand.jsx` | Invented reviews, "10K+ clients", "Trusted by Thousands", "4.9/5" | **High** if presented as real | Not a copyright issue, but invented reviews can break advertising law. Keep the "sample" notes until the content is real |
| `index.html` | Search-engine data describing a real business founded in 2011 | Medium | Remove from the demo, or correct for a client |
| `src/components/layout/Footer.jsx` | "© LUMORA Studio. All rights reserved" | Medium | Can read as a claim over the stock photos too. Add a photography credit |
| `src/pages/Legal.jsx` | "Photos come from Unsplash and are used under the Unsplash License" | Low | Accurate for the 88 photos. Add libraries and fonts |
| `src/components/common/MapPanel.jsx` | "Open in Google Maps" link | Low | Fine as a plain reference. If you turn on the embedded map, Google's terms apply |

## 6. Templates, copied code and AI-generated content

| Item | What I found | Risk | Action |
| --- | --- | --- | --- |
| Live code, `src/` | No template headers, author tags, outside copyright notices or links to code-sharing sites | Unknown | There is no Git history, so the files cannot prove authorship. Start a repository and note who wrote what |
| Old versions, `archive/v1-src/` | Same result. Not part of the build | Low | Do not include it in a client delivery |
| AI-generated code or text | The files cannot show this either way | Unknown | If you used AI tools, check what your client contract says about disclosure and ownership |
| AI-generated images | None identified. The newest photo ID dates from 3 December 2021, before public AI image tools became common | Low | None |
| Project licence | No `LICENSE` file. `package.json` is marked private | Medium | State who owns the code and what a client receives |

## 7. What I could not verify

- **Who uploaded each photo.** The project stores image IDs, not page links, so I could not confirm the 88 uploaders or save proof of each licence.
- **Releases.** The project holds no model or property release for any photo.
- **Official trademark registers.** Several record pages refused automated access. Entries marked "Search result only" need checking at the source.
- **Logo similarity.** No image search was run on the logo.
- **Copied code.** I searched for telltale signs, not for matches against public code.
- **Identities.** I did not try to identify people, buildings or furniture. Names come only from embedded credits or readable text.

To run these checks I read the photo data from Unsplash, looked up the `lumorastudio.com` domain and searched the web for "Lumora" and the two photo credits. No project files were uploaded.

## 8. Safe replacements

| Replace | With | Why it is safer |
| --- | --- | --- |
| Project photos, for a client | The client's own photos, with a written licence from the photographer | The only option that shows real work. Paying for photos does not always transfer the rights |
| Project photos, for your portfolio | Renders from your own 3D room in `RoomScene.jsx`, with other layouts and finishes | No outside photo, person or property is involved |
| Textures, lighting and 3D models | [Poly Haven](https://polyhaven.com/license) | CC0: "any purpose, including commercial work", no credit needed |
| Stock photos you still need | [Unsplash+](https://unsplash.com/plus/license), or another paid library that supplies releases | Includes a warranty of up to US$10,000 per photo. It bars use in digital templates, so avoid it in a site you resell as one |
| Free stock photos | Unsplash photos without people, artworks or logos | Save the page link, uploader, date and a screenshot for each one |
| Portraits | Initials in a coloured circle | No person involved. [Pexels](https://www.pexels.com/license/) is not a fix: it also forbids implying endorsement |
| Artworks in photos | Crop them out | Removes the third-party work |
| Social and WhatsApp icons | Official files from each brand's site, or text links | Follows the brand rules. [Simple Icons](https://github.com/simple-icons/simple-icons/blob/develop/DISCLAIMER.md) asks users to seek the brands' permission themselves |
| Email and phone | Your own details, or `hello@example.com` | Reaches nobody by mistake |
| LUMORA | The client's name, or a cleared new one | Avoids the conflicts in section 5 |

## 9. Checklist before a client launch

- [ ] Name and logo cleared by a trademark professional
- [ ] Email, phone, address and social links belong to the client
- [ ] Every photo has a written licence, and every recognisable person a signed release
- [ ] Projects, team, reviews and figures are real, and only then is `sampleContent` set to `false`
- [ ] A licence notices file ships with the site and includes both fonts
- [ ] Official brand icons, or text links
- [ ] Privacy policy and terms reviewed by a lawyer
- [ ] Contract states who owns the code, design and content

## Appendix: remaining packages

Packages in the lock file that are not shipped to visitors, beyond the build tools in section 2. All are rated Low and need no action. Each sits at `node_modules/<name>`. Licences come from each package's `package.json`, or from the lock file for optional packages that are not installed.

- **MIT (99):** @emnapi/core 1.11.3, @emnapi/runtime 1.11.3, @emnapi/wasi-threads 1.2.3, @jridgewell/gen-mapping 0.3.13, @jridgewell/remapping 2.3.5, @jridgewell/resolve-uri 3.1.3, @jridgewell/sourcemap-codec 1.6.0, @jridgewell/trace-mapping 0.3.31, @monogrid/gainmap-js 3.7.5, @napi-rs/wasm-runtime 1.2.2, @oxc-project/types 0.161.0, @rolldown/binding-android-arm-eabi 1.4.0, @rolldown/binding-android-arm64 1.4.0, @rolldown/binding-darwin-arm64 1.4.0, @rolldown/binding-darwin-x64 1.4.0, @rolldown/binding-freebsd-x64 1.4.0, @rolldown/binding-linux-arm-gnueabihf 1.4.0, @rolldown/binding-linux-arm64-gnu 1.4.0, @rolldown/binding-linux-arm64-musl 1.4.0, @rolldown/binding-linux-ppc64-gnu 1.4.0, @rolldown/binding-linux-s390x-gnu 1.4.0, @rolldown/binding-linux-x64-gnu 1.4.0, @rolldown/binding-linux-x64-musl 1.4.0, @rolldown/binding-openharmony-arm64 1.4.0, @rolldown/binding-wasm32-wasi 1.4.0, @rolldown/binding-win32-arm64-msvc 1.4.0, @rolldown/binding-win32-x64-msvc 1.4.0, @rolldown/pluginutils 1.1.2, @standard-schema/utils 0.3.0, @tailwindcss/node 4.3.5, @tailwindcss/oxide 4.3.5, @tailwindcss/oxide-android-arm64 4.3.5, @tailwindcss/oxide-darwin-arm64 4.3.5, @tailwindcss/oxide-darwin-x64 4.3.5, @tailwindcss/oxide-freebsd-x64 4.3.5, @tailwindcss/oxide-linux-arm-gnueabihf 4.3.5, @tailwindcss/oxide-linux-arm64-gnu 4.3.5, @tailwindcss/oxide-linux-arm64-musl 4.3.5, @tailwindcss/oxide-linux-x64-gnu 4.3.5, @tailwindcss/oxide-linux-x64-musl 4.3.5, @tailwindcss/oxide-wasm32-wasi 4.3.5, @tailwindcss/oxide-win32-arm64-msvc 4.3.5, @tailwindcss/oxide-win32-x64-msvc 4.3.5, @tweenjs/tween.js 23.1.3, @tybys/wasm-util 0.10.3, @types/draco3d 1.4.10, @types/offscreencanvas 2019.7.3, @types/react 19.3.3, @types/react-reconciler 0.28.9, @types/stats.js 0.17.4, @types/three 0.187.0, @types/webxr 0.5.24, @use-gesture/core 10.3.1, @use-gesture/react 10.3.1, base64-js 1.5.1, bidi-js 1.1.0, buffer 6.0.3, camera-controls 3.1.2, cookie 1.1.1, cross-env 7.0.3, cross-spawn 7.1.2, csstype 3.2.4, detect-gpu 5.0.70, enhanced-resolve 5.27.2, fdir 6.5.0, fflate 0.6.11, fflate 0.8.4, fsevents 2.3.3, glsl-noise 0.0.0, immediate 3.0.6, is-promise 2.2.2, jiti 2.7.0, lie 3.3.0, maath 0.10.8, magic-string 1.4.5, meshline 3.3.1, meshoptimizer 1.1.1, nanoid 3.3.20, napi-windows-process-start-time 0.1.0, path-key 3.1.1, picomatch 4.0.7, postcss 8.5.35, require-from-string 2.0.2, rolldown 1.4.0, set-cookie-parser 2.7.3, shebang-command 2.0.0, shebang-regex 3.0.0, stats-gl 2.4.2, stats.js 0.17.0, tapable 2.3.6, three-mesh-bvh 0.8.3, tinyglobby 0.2.17, troika-three-text 0.52.5, troika-three-utils 0.52.5, troika-worker-utils 0.52.0, tunnel-rat 0.1.2, utility-types 3.11.0, webgl-constants 1.1.1, webgl-sdf-generator 1.1.1
- **MPL-2.0 (12):** lightningcss 1.33.0, lightningcss-android-arm64 1.33.0, lightningcss-darwin-arm64 1.33.0, lightningcss-darwin-x64 1.33.0, lightningcss-freebsd-x64 1.33.0, lightningcss-linux-arm-gnueabihf 1.33.0, lightningcss-linux-arm64-gnu 1.33.0, lightningcss-linux-arm64-musl 1.33.0, lightningcss-linux-x64-gnu 1.33.0, lightningcss-linux-x64-musl 1.33.0, lightningcss-win32-arm64-msvc 1.33.0, lightningcss-win32-x64-msvc 1.33.0
- **Apache-2.0 (6):** @dimforge/rapier3d-compat 0.12.0, @mediapipe/tasks-vision 0.10.17, detect-libc 2.1.2, draco3d 1.5.9, hls.js 1.7.5, promise-worker-transferable 1.0.4
- **ISC (4):** isexe 2.0.0, picocolors 1.1.1, potpack 1.0.2, which 2.0.2
- **BSD-3-Clause (2):** ieee754 1.2.1, source-map-js 1.3.0
- **0BSD (1):** tslib 2.8.1
- **BlueOak-1.0.0 (1):** graceful-fs 4.2.12
