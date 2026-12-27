// Foreground Ded Moroz and Akshakar. Every 12-18 s one or both of them show up.
// Solo scenes: run off · lean in from a side · hang from the top · rise from the bottom ·
//   eat a chocolate strawberry · fill the sack (Ded Moroz) · snow magic (staff / wand).
// Together: walk across · peek from both sides · hang side by side · eat strawberries ·
//   fill the sack together · dance.
// Random order (never one of the last two again), random sides, positions, facing, timing.
// Original drawings with moving parts. Clicks pass through them.
import { getLang } from "/js/i18n.js";

const SVG = { m: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 320" aria-hidden="true">
  <defs>
    <radialGradient id="fCoat" cx="38%" cy="28%" r="80%"><stop offset="0" stop-color="#ff5a5f"/><stop offset=".55" stop-color="#cf1d2a"/><stop offset="1" stop-color="#860d17"/></radialGradient>
    <linearGradient id="fSleeve" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0404a"/><stop offset="1" stop-color="#a3141f"/></linearGradient>
    <linearGradient id="fFur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dde4ec"/></linearGradient>
    <radialGradient id="fSkin" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#ffe6d4"/><stop offset="1" stop-color="#f2b996"/></radialGradient>
    <radialGradient id="fNose" cx="35%" cy="35%" r="70%"><stop offset="0" stop-color="#ffb3a3"/><stop offset="1" stop-color="#e0705f"/></radialGradient>
    <linearGradient id="fBoot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c1620"/><stop offset="1" stop-color="#4e0a10"/></linearGradient>
    <linearGradient id="fGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a0"/><stop offset=".5" stop-color="#e3b12c"/><stop offset="1" stop-color="#9c6d0e"/></linearGradient>
    <linearGradient id="fSilver" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9aa6b4"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#8592a1"/></linearGradient>
    <radialGradient id="fMitt" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ff6a6f"/><stop offset="1" stop-color="#a3141f"/></radialGradient>
    <radialGradient id="fGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".4" stop-color="#bfe6ff" stop-opacity=".6"/><stop offset="1" stop-color="#bfe6ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="bRed" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#ff6b6b"/><stop offset=".6" stop-color="#d81e2c"/><stop offset="1" stop-color="#8a0d16"/></radialGradient>
    <linearGradient id="bChoc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a4a2b"/><stop offset=".5" stop-color="#4a2a17"/><stop offset="1" stop-color="#2a170c"/></linearGradient>
    <clipPath id="bClip"><path d="M0 -19 C17 -19 22 -4 17 9 C13 21 5 28 0 30 C-5 28 -13 21 -17 9 C-22 -4 -17 -19 0 -19 Z"/></clipPath>
    <mask id="bBite2" maskUnits="userSpaceOnUse" x="-40" y="-40" width="80" height="80">
      <rect x="-40" y="-40" width="80" height="80" fill="#fff"/>
      <circle cx="-9" cy="26" r="12" fill="#000"/><circle cx="2" cy="31" r="12" fill="#000"/><circle cx="9" cy="24" r="10" fill="#000"/><circle cx="-2" cy="19" r="10" fill="#000"/>
    </mask>
    <mask id="bBite" maskUnits="userSpaceOnUse" x="-40" y="-40" width="80" height="80">
      <rect x="-40" y="-40" width="80" height="80" fill="#fff"/>
      <circle cx="-9" cy="26" r="9" fill="#000"/><circle cx="2" cy="31" r="9" fill="#000"/><circle cx="9" cy="24" r="7" fill="#000"/><circle cx="-2" cy="19" r="7" fill="#000"/>
    </mask>
    <clipPath id="fCoatClip"><path d="M58 152 C44 200 42 258 52 284 L168 284 C178 258 176 200 162 152 C150 126 70 126 58 152 Z"/></clipPath>
  </defs>
  <g class="sf-leg sf-legL" style="transform-box: view-box; transform-origin: 92px 236px">
    <path d="M74 280 L104 280 Q108 280 108 288 L108 298 Q108 304 100 304 L68 304 Q60 304 62 296 Q64 286 74 280 Z" fill="url(#fBoot)"/>
    <path d="M70 292 Q76 288 84 289" stroke="#fff" stroke-opacity=".3" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  </g>
  <g class="sf-leg sf-legR" style="transform-box: view-box; transform-origin: 128px 236px">
    <path d="M116 280 L146 280 Q156 286 158 296 Q160 304 152 304 L120 304 Q112 304 112 298 L112 288 Q112 280 116 280 Z" fill="url(#fBoot)"/>
    <path d="M136 289 Q144 288 150 292" stroke="#fff" stroke-opacity=".3" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  </g><path d="M58 152 C44 200 42 258 52 284 L168 284 C178 258 176 200 162 152 C150 126 70 126 58 152 Z" fill="url(#fCoat)"/><g clip-path="url(#fCoatClip)"><rect x="101" y="140" width="18" height="150" fill="url(#fFur)"/><rect x="40" y="203" width="140" height="13" fill="#f6f8fb"/><rect x="40" y="203" width="140" height="2.2" fill="url(#fGold)"/><rect x="40" y="214" width="140" height="2.2" fill="url(#fGold)"/><g stroke="#eef3f8" stroke-width="1.6" stroke-linecap="round"><line x1="70.0" y1="240.0" x2="86.0" y2="240.0"/><line x1="83.0" y1="240.0" x2="84.6" y2="241.7"/><line x1="83.0" y1="240.0" x2="84.6" y2="238.3"/><line x1="73.0" y1="240.0" x2="71.4" y2="238.3"/><line x1="73.0" y1="240.0" x2="71.4" y2="241.7"/><line x1="74.0" y1="233.1" x2="82.0" y2="246.9"/><line x1="80.5" y1="244.3" x2="79.8" y2="246.6"/><line x1="80.5" y1="244.3" x2="82.8" y2="244.9"/><line x1="75.5" y1="235.7" x2="76.2" y2="233.4"/><line x1="75.5" y1="235.7" x2="73.2" y2="235.1"/><line x1="82.0" y1="233.1" x2="74.0" y2="246.9"/><line x1="75.5" y1="244.3" x2="73.2" y2="244.9"/><line x1="75.5" y1="244.3" x2="76.2" y2="246.6"/><line x1="80.5" y1="235.7" x2="82.8" y2="235.1"/><line x1="80.5" y1="235.7" x2="79.8" y2="233.4"/></g><g stroke="#eef3f8" stroke-width="1.6" stroke-linecap="round"><line x1="134.0" y1="240.0" x2="150.0" y2="240.0"/><line x1="147.0" y1="240.0" x2="148.6" y2="241.7"/><line x1="147.0" y1="240.0" x2="148.6" y2="238.3"/><line x1="137.0" y1="240.0" x2="135.4" y2="238.3"/><line x1="137.0" y1="240.0" x2="135.4" y2="241.7"/><line x1="138.0" y1="233.1" x2="146.0" y2="246.9"/><line x1="144.5" y1="244.3" x2="143.8" y2="246.6"/><line x1="144.5" y1="244.3" x2="146.8" y2="244.9"/><line x1="139.5" y1="235.7" x2="140.2" y2="233.4"/><line x1="139.5" y1="235.7" x2="137.2" y2="235.1"/><line x1="146.0" y1="233.1" x2="138.0" y2="246.9"/><line x1="139.5" y1="244.3" x2="137.2" y2="244.9"/><line x1="139.5" y1="244.3" x2="140.2" y2="246.6"/><line x1="144.5" y1="235.7" x2="146.8" y2="235.1"/><line x1="144.5" y1="235.7" x2="143.8" y2="233.4"/></g><g stroke="#eef3f8" stroke-width="1.6" stroke-linecap="round"><line x1="64.0" y1="178.0" x2="76.0" y2="178.0"/><line x1="73.7" y1="178.0" x2="75.0" y2="179.3"/><line x1="73.7" y1="178.0" x2="75.0" y2="176.7"/><line x1="66.3" y1="178.0" x2="65.0" y2="176.7"/><line x1="66.3" y1="178.0" x2="65.0" y2="179.3"/><line x1="67.0" y1="172.8" x2="73.0" y2="183.2"/><line x1="71.9" y1="181.2" x2="71.4" y2="183.0"/><line x1="71.9" y1="181.2" x2="73.6" y2="181.7"/><line x1="68.1" y1="174.8" x2="68.6" y2="173.0"/><line x1="68.1" y1="174.8" x2="66.4" y2="174.3"/><line x1="73.0" y1="172.8" x2="67.0" y2="183.2"/><line x1="68.1" y1="181.2" x2="66.4" y2="181.7"/><line x1="68.1" y1="181.2" x2="68.6" y2="183.0"/><line x1="71.9" y1="174.8" x2="73.6" y2="174.3"/><line x1="71.9" y1="174.8" x2="71.4" y2="173.0"/></g><g stroke="#eef3f8" stroke-width="1.6" stroke-linecap="round"><line x1="144.0" y1="178.0" x2="156.0" y2="178.0"/><line x1="153.7" y1="178.0" x2="155.0" y2="179.3"/><line x1="153.7" y1="178.0" x2="155.0" y2="176.7"/><line x1="146.3" y1="178.0" x2="145.0" y2="176.7"/><line x1="146.3" y1="178.0" x2="145.0" y2="179.3"/><line x1="147.0" y1="172.8" x2="153.0" y2="183.2"/><line x1="151.9" y1="181.2" x2="151.4" y2="183.0"/><line x1="151.9" y1="181.2" x2="153.6" y2="181.7"/><line x1="148.1" y1="174.8" x2="148.6" y2="173.0"/><line x1="148.1" y1="174.8" x2="146.4" y2="174.3"/><line x1="153.0" y1="172.8" x2="147.0" y2="183.2"/><line x1="148.1" y1="181.2" x2="146.4" y2="181.7"/><line x1="148.1" y1="181.2" x2="148.6" y2="183.0"/><line x1="151.9" y1="174.8" x2="153.6" y2="174.3"/><line x1="151.9" y1="174.8" x2="151.4" y2="173.0"/></g><g stroke="#eef3f8" stroke-width="1.6" stroke-linecap="round"><line x1="83.0" y1="262.0" x2="93.0" y2="262.0"/><line x1="91.1" y1="262.0" x2="92.1" y2="263.1"/><line x1="91.1" y1="262.0" x2="92.1" y2="260.9"/><line x1="84.9" y1="262.0" x2="83.9" y2="260.9"/><line x1="84.9" y1="262.0" x2="83.9" y2="263.1"/><line x1="85.5" y1="257.7" x2="90.5" y2="266.3"/><line x1="89.5" y1="264.7" x2="89.1" y2="266.1"/><line x1="89.5" y1="264.7" x2="91.0" y2="265.1"/><line x1="86.5" y1="259.3" x2="86.9" y2="257.9"/><line x1="86.5" y1="259.3" x2="85.0" y2="258.9"/><line x1="90.5" y1="257.7" x2="85.5" y2="266.3"/><line x1="86.5" y1="264.7" x2="85.0" y2="265.1"/><line x1="86.5" y1="264.7" x2="86.9" y2="266.1"/><line x1="89.5" y1="259.3" x2="91.0" y2="258.9"/><line x1="89.5" y1="259.3" x2="89.1" y2="257.9"/></g><g stroke="#eef3f8" stroke-width="1.6" stroke-linecap="round"><line x1="127.0" y1="262.0" x2="137.0" y2="262.0"/><line x1="135.1" y1="262.0" x2="136.1" y2="263.1"/><line x1="135.1" y1="262.0" x2="136.1" y2="260.9"/><line x1="128.9" y1="262.0" x2="127.9" y2="260.9"/><line x1="128.9" y1="262.0" x2="127.9" y2="263.1"/><line x1="129.5" y1="257.7" x2="134.5" y2="266.3"/><line x1="133.6" y1="264.7" x2="133.1" y2="266.1"/><line x1="133.6" y1="264.7" x2="135.0" y2="265.1"/><line x1="130.4" y1="259.3" x2="130.9" y2="257.9"/><line x1="130.4" y1="259.3" x2="129.0" y2="258.9"/><line x1="134.5" y1="257.7" x2="129.5" y2="266.3"/><line x1="130.4" y1="264.7" x2="129.0" y2="265.1"/><line x1="130.4" y1="264.7" x2="130.9" y2="266.1"/><line x1="133.6" y1="259.3" x2="135.0" y2="258.9"/><line x1="133.6" y1="259.3" x2="133.1" y2="257.9"/></g></g><g><circle cx="138" cy="210" r="6" fill="#f6f8fb" stroke="url(#fGold)" stroke-width="1.5"/><path d="M135 215 L131 236 M141 215 L145 234" stroke="#f6f8fb" stroke-width="4" stroke-linecap="round"/><path d="M128 236 L134 236 M142 234 L148 234" stroke="url(#fGold)" stroke-width="3" stroke-linecap="round"/></g><path d="M52 274 Q58 266 66 272 Q74 264 84 271 Q94 264 104 271 Q114 264 124 271 Q134 264 144 271 Q154 264 162 272 Q170 268 172 276 Q174 286 166 290 Q158 296 150 290 Q140 298 130 292 Q120 298 110 292 Q100 298 90 292 Q80 298 70 292 Q60 296 54 290 Q46 284 52 274 Z" fill="url(#fFur)"/>
  <g class="sf-staff">
    <rect x="48.5" y="118" width="6" height="186" rx="3" fill="url(#fSilver)"/>
    <path d="M48 150 L55 146 M48 170 L55 166 M48 250 L55 246" stroke="#7f8b99" stroke-width="1.2"/>
    <circle class="sf-glow" cx="51.5" cy="106" r="22" fill="url(#fGlow)"/>
    <g stroke="#ffffff" stroke-width="3" stroke-linecap="round"><line x1="38.5" y1="106.0" x2="64.5" y2="106.0"/><line x1="59.6" y1="106.0" x2="62.3" y2="108.8"/><line x1="59.6" y1="106.0" x2="62.3" y2="103.2"/><line x1="43.4" y1="106.0" x2="40.7" y2="103.2"/><line x1="43.4" y1="106.0" x2="40.7" y2="108.8"/><line x1="45.0" y1="94.7" x2="58.0" y2="117.3"/><line x1="55.5" y1="113.0" x2="54.5" y2="116.7"/><line x1="55.5" y1="113.0" x2="59.3" y2="113.9"/><line x1="47.5" y1="99.0" x2="48.5" y2="95.3"/><line x1="47.5" y1="99.0" x2="43.7" y2="98.1"/><line x1="58.0" y1="94.7" x2="45.0" y2="117.3"/><line x1="47.5" y1="113.0" x2="43.7" y2="113.9"/><line x1="47.5" y1="113.0" x2="48.5" y2="116.7"/><line x1="55.5" y1="99.0" x2="59.3" y2="98.1"/><line x1="55.5" y1="99.0" x2="54.5" y2="95.3"/></g><g stroke="#8fd0ff" stroke-width="1.2" stroke-linecap="round"><line x1="38.5" y1="106.0" x2="64.5" y2="106.0"/><line x1="59.6" y1="106.0" x2="62.3" y2="108.8"/><line x1="59.6" y1="106.0" x2="62.3" y2="103.2"/><line x1="43.4" y1="106.0" x2="40.7" y2="103.2"/><line x1="43.4" y1="106.0" x2="40.7" y2="108.8"/><line x1="45.0" y1="94.7" x2="58.0" y2="117.3"/><line x1="55.5" y1="113.0" x2="54.5" y2="116.7"/><line x1="55.5" y1="113.0" x2="59.3" y2="113.9"/><line x1="47.5" y1="99.0" x2="48.5" y2="95.3"/><line x1="47.5" y1="99.0" x2="43.7" y2="98.1"/><line x1="58.0" y1="94.7" x2="45.0" y2="117.3"/><line x1="47.5" y1="113.0" x2="43.7" y2="113.9"/><line x1="47.5" y1="113.0" x2="48.5" y2="116.7"/><line x1="55.5" y1="99.0" x2="59.3" y2="98.1"/><line x1="55.5" y1="99.0" x2="54.5" y2="95.3"/></g>
    <circle cx="51.5" cy="106" r="3.5" fill="url(#fGold)"/>
  </g><path d="M66 156 Q46 180 54 214" stroke="url(#fSleeve)" stroke-width="20" fill="none" stroke-linecap="round"/><ellipse cx="55" cy="214" rx="13" ry="8" fill="url(#fFur)" transform="rotate(-8 55 214)"/><circle cx="55" cy="226" r="10" fill="url(#fMitt)"/><circle cx="62" cy="221" r="4.5" fill="url(#fMitt)"/>
  <g class="sf-arm" style="transform-box: view-box; transform-origin: 154px 158px">
    <path d="M152 158 Q178 140 186 108" stroke="url(#fSleeve)" stroke-width="20" fill="none" stroke-linecap="round"/>
    <ellipse cx="187" cy="104" rx="13" ry="8" fill="url(#fFur)" transform="rotate(-70 187 104)"/>
    <ellipse cx="191" cy="88" rx="11" ry="13" fill="url(#fMitt)"/>
    <ellipse cx="181" cy="92" rx="4.5" ry="7" fill="url(#fMitt)" transform="rotate(-30 181 92)"/>
    <path d="M186 80 Q192 77 197 81" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none" stroke-linecap="round"/>
  </g><g class="sf-head" style="transform-box: view-box; transform-origin: 110px 150px">
    <g class="sf-beard" style="transform-box: view-box; transform-origin: 110px 128px">
      <path d="M72 104 Q64 130 72 150 Q66 172 80 184 Q82 202 98 206 Q104 220 110 218 Q116 220 122 206 Q138 202 140 184 Q154 172 148 150 Q156 130 148 104 Q130 128 110 128 Q90 128 72 104 Z" fill="url(#fFur)"/>
      <path d="M86 150 Q92 166 100 172 M120 172 Q128 166 134 150 M108 162 Q110 184 112 200 M96 182 Q100 194 104 200 M124 182 Q120 194 116 200" stroke="#c6cfda" stroke-width="2" fill="none" stroke-linecap="round"/>
    </g>
    <ellipse cx="110" cy="104" rx="31" ry="29" fill="url(#fSkin)"/>
    <g class="sf-cheeks" style="transform-box: view-box; transform-origin: 110px 114px">
      <ellipse cx="87" cy="114" rx="8" ry="6" fill="#ff8f8f" opacity=".55"/>
      <ellipse cx="133" cy="114" rx="8" ry="6" fill="#ff8f8f" opacity=".55"/>
    </g>
    <g class="sf-eyes" style="transform-box: view-box; transform-origin: 110px 99px">
      <ellipse cx="98" cy="99" rx="3.6" ry="4.6" fill="#2a1a12"/><ellipse cx="122" cy="99" rx="3.6" ry="4.6" fill="#2a1a12"/>
      <circle cx="99.3" cy="97.4" r="1.3" fill="#fff"/><circle cx="123.3" cy="97.4" r="1.3" fill="#fff"/>
    </g>
    <path d="M88 90 Q94 82 104 88 Q100 86 96 88 Q92 86 88 90 Z" fill="#fff" stroke="#e1e7ee" stroke-width="1"/>
    <path d="M116 88 Q126 82 132 90 Q128 86 124 88 Q120 86 116 88 Z" fill="#fff" stroke="#e1e7ee" stroke-width="1"/>
    <path class="sf-mouth" style="transform-box: view-box; transform-origin: 110px 130px" d="M100 130 Q110 141 120 130 Q110 134 100 130 Z" fill="#8c2a2a"/>
    <g class="sf-stache" style="transform-box: view-box; transform-origin: 110px 124px">
      <path d="M110 118 Q98 112 88 118 Q80 124 76 120 Q78 132 92 132 Q104 132 110 124 Q116 132 128 132 Q142 132 144 120 Q140 124 132 118 Q122 112 110 118 Z" fill="url(#fFur)"/>
    </g>
    <ellipse cx="110" cy="113" rx="8" ry="7" fill="url(#fNose)"/>
    <ellipse cx="107" cy="110" rx="2.6" ry="1.8" fill="#fff" opacity=".6"/>
    <g class="sf-hat" style="transform-box: view-box; transform-origin: 110px 82px">
      <path d="M78 86 Q76 44 110 40 Q144 44 142 86 Z" fill="url(#fCoat)"/>
      <path d="M92 52 Q100 46 108 47" stroke="#fff" stroke-opacity=".3" stroke-width="3" fill="none" stroke-linecap="round"/>
      <g stroke="#eef3f8" stroke-width="1.6" stroke-linecap="round"><line x1="101.0" y1="60.0" x2="119.0" y2="60.0"/><line x1="115.6" y1="60.0" x2="117.5" y2="61.9"/><line x1="115.6" y1="60.0" x2="117.5" y2="58.1"/><line x1="104.4" y1="60.0" x2="102.5" y2="58.1"/><line x1="104.4" y1="60.0" x2="102.5" y2="61.9"/><line x1="105.5" y1="52.2" x2="114.5" y2="67.8"/><line x1="112.8" y1="64.8" x2="112.1" y2="67.4"/><line x1="112.8" y1="64.8" x2="115.4" y2="65.5"/><line x1="107.2" y1="55.2" x2="107.9" y2="52.6"/><line x1="107.2" y1="55.2" x2="104.6" y2="54.5"/><line x1="114.5" y1="52.2" x2="105.5" y2="67.8"/><line x1="107.2" y1="64.8" x2="104.6" y2="65.5"/><line x1="107.2" y1="64.8" x2="107.9" y2="67.4"/><line x1="112.8" y1="55.2" x2="115.4" y2="54.5"/><line x1="112.8" y1="55.2" x2="112.1" y2="52.6"/></g>
      <rect x="70" y="74" width="80" height="20" rx="10" fill="url(#fFur)"/>
      <path d="M78 84 Q88 79 98 84 Q110 79 122 84 Q132 79 142 84" stroke="#cfd7e0" stroke-width="1.5" fill="none"/>
    </g></g>
  <g class="sf-eat" style="display:none; transform-box: view-box; transform-origin: 154px 158px">
    <path d="M152 158 L176 176 L144 144" stroke="url(#fSleeve)" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="148" cy="148" rx="12" ry="8" fill="url(#fFur)" transform="rotate(45 148 148)"/>
    <g transform="translate(126 126) rotate(58) scale(1.18)">
      <g class="sf-berry-whole">
  <path d="M-3 -22 L0 -30 L3 -22 M-4 -21 L-14 -26 L-8 -18 M4 -21 L14 -26 L8 -18 M-2 -20 L-9 -14 M2 -20 L9 -14" stroke="#2f8a3e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M0 -19 C17 -19 22 -4 17 9 C13 21 5 28 0 30 C-5 28 -13 21 -17 9 C-22 -4 -17 -19 0 -19 Z" fill="url(#bRed)"/>
  <g fill="#ffe08a"><ellipse cx="-8" cy="-10" rx="1" ry="1.6"/><ellipse cx="0" cy="-13" rx="1" ry="1.6"/><ellipse cx="8" cy="-10" rx="1" ry="1.6"/><ellipse cx="-11" cy="-3" rx="1" ry="1.6"/><ellipse cx="11" cy="-3" rx="1" ry="1.6"/></g>
  <path d="M-21 -1 Q-15 -7 -9 -1 Q-3 5 3 -1 Q9 -7 15 -1 Q19 3 22 -1 L22 34 L-22 34 Z" fill="url(#bChoc)" clip-path="url(#bClip)"/>
  <path d="M-15 8 L-8 13 L-1 7 L6 13 L13 7 M-11 19 L-4 23 L3 18 L9 22" stroke="#fff7ef" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" clip-path="url(#bClip)"/>
  <ellipse cx="-8" cy="-8" rx="3" ry="5" fill="#fff" opacity=".35" transform="rotate(25 -8 -8)"/></g>
      <g class="sf-berry-bitten" style="display:none">
        <g mask="url(#bBite)"><g clip-path="url(#bClip)" fill="#ffd0cc"><circle cx="-9" cy="26" r="12"/><circle cx="2" cy="31" r="12"/><circle cx="9" cy="24" r="10"/><circle cx="-2" cy="19" r="10"/></g>
        <g clip-path="url(#bClip)" fill="#fff2ef" opacity=".8"><circle cx="-9" cy="26" r="10.5"/><circle cx="2" cy="31" r="10.5"/><circle cx="9" cy="24" r="8.5"/><circle cx="-2" cy="19" r="8.5"/></g></g>
        <g mask="url(#bBite2)">
  <path d="M-3 -22 L0 -30 L3 -22 M-4 -21 L-14 -26 L-8 -18 M4 -21 L14 -26 L8 -18 M-2 -20 L-9 -14 M2 -20 L9 -14" stroke="#2f8a3e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M0 -19 C17 -19 22 -4 17 9 C13 21 5 28 0 30 C-5 28 -13 21 -17 9 C-22 -4 -17 -19 0 -19 Z" fill="url(#bRed)"/>
  <g fill="#ffe08a"><ellipse cx="-8" cy="-10" rx="1" ry="1.6"/><ellipse cx="0" cy="-13" rx="1" ry="1.6"/><ellipse cx="8" cy="-10" rx="1" ry="1.6"/><ellipse cx="-11" cy="-3" rx="1" ry="1.6"/><ellipse cx="11" cy="-3" rx="1" ry="1.6"/></g>
  <path d="M-21 -1 Q-15 -7 -9 -1 Q-3 5 3 -1 Q9 -7 15 -1 Q19 3 22 -1 L22 34 L-22 34 Z" fill="url(#bChoc)" clip-path="url(#bClip)"/>
  <path d="M-15 8 L-8 13 L-1 7 L6 13 L13 7 M-11 19 L-4 23 L3 18 L9 22" stroke="#fff7ef" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" clip-path="url(#bClip)"/>
  <ellipse cx="-8" cy="-8" rx="3" ry="5" fill="#fff" opacity=".35" transform="rotate(25 -8 -8)"/></g>
      </g>
    </g>
    <circle cx="140" cy="140" r="10" fill="url(#fMitt)"/>
    <ellipse cx="133" cy="137" rx="4.5" ry="6" fill="url(#fMitt)" transform="rotate(40 133 137)"/>
  </g></svg>`, a: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 320" aria-hidden="true">
  <defs>
    <radialGradient id="fCoat" cx="38%" cy="28%" r="80%"><stop offset="0" stop-color="#ff5a5f"/><stop offset=".55" stop-color="#cf1d2a"/><stop offset="1" stop-color="#860d17"/></radialGradient>
    <linearGradient id="fSleeve" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0404a"/><stop offset="1" stop-color="#a3141f"/></linearGradient>
    <linearGradient id="fFur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dde4ec"/></linearGradient>
    <radialGradient id="fSkin" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#ffe6d4"/><stop offset="1" stop-color="#f2b996"/></radialGradient>
    <radialGradient id="fNose" cx="35%" cy="35%" r="70%"><stop offset="0" stop-color="#ffb3a3"/><stop offset="1" stop-color="#e0705f"/></radialGradient>
    <linearGradient id="fBoot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c1620"/><stop offset="1" stop-color="#4e0a10"/></linearGradient>
    <linearGradient id="fGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a0"/><stop offset=".5" stop-color="#e3b12c"/><stop offset="1" stop-color="#9c6d0e"/></linearGradient>
    <linearGradient id="fSilver" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9aa6b4"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#8592a1"/></linearGradient>
    <radialGradient id="fMitt" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ff6a6f"/><stop offset="1" stop-color="#a3141f"/></radialGradient>
    <radialGradient id="fGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".4" stop-color="#bfe6ff" stop-opacity=".6"/><stop offset="1" stop-color="#bfe6ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="bRed" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#ff6b6b"/><stop offset=".6" stop-color="#d81e2c"/><stop offset="1" stop-color="#8a0d16"/></radialGradient>
    <linearGradient id="bChoc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a4a2b"/><stop offset=".5" stop-color="#4a2a17"/><stop offset="1" stop-color="#2a170c"/></linearGradient>
    <clipPath id="bClip"><path d="M0 -19 C17 -19 22 -4 17 9 C13 21 5 28 0 30 C-5 28 -13 21 -17 9 C-22 -4 -17 -19 0 -19 Z"/></clipPath>
    <mask id="bBite2" maskUnits="userSpaceOnUse" x="-40" y="-40" width="80" height="80">
      <rect x="-40" y="-40" width="80" height="80" fill="#fff"/>
      <circle cx="-9" cy="26" r="12" fill="#000"/><circle cx="2" cy="31" r="12" fill="#000"/><circle cx="9" cy="24" r="10" fill="#000"/><circle cx="-2" cy="19" r="10" fill="#000"/>
    </mask>
    <mask id="bBite" maskUnits="userSpaceOnUse" x="-40" y="-40" width="80" height="80">
      <rect x="-40" y="-40" width="80" height="80" fill="#fff"/>
      <circle cx="-9" cy="26" r="9" fill="#000"/><circle cx="2" cy="31" r="9" fill="#000"/><circle cx="9" cy="24" r="7" fill="#000"/><circle cx="-2" cy="19" r="7" fill="#000"/>
    </mask>
    <clipPath id="fCoatClip"><path d="M58 152 C44 200 42 258 52 284 L168 284 C178 258 176 200 162 152 C150 126 70 126 58 152 Z"/></clipPath>
  
  
    <radialGradient id="aCoat" cx="38%" cy="28%" r="80%"><stop offset="0" stop-color="#e3f3ff"/><stop offset=".5" stop-color="#7dbdf0"/><stop offset="1" stop-color="#2f6db3"/></radialGradient>
    <linearGradient id="aSleeve" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a9d6f7"/><stop offset="1" stop-color="#3a7cc4"/></linearGradient>
    <radialGradient id="aMitt" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#9cc6ec"/></radialGradient>
    <linearGradient id="aBoot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6f3ff"/><stop offset="1" stop-color="#7aa9d6"/></linearGradient>
    <linearGradient id="aHair" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b5"/><stop offset=".55" stop-color="#f0c95a"/><stop offset="1" stop-color="#c79a2a"/></linearGradient>
    <clipPath id="aCoatClip"><path d="M70 152 C56 200 48 258 54 284 L166 284 C172 258 164 200 150 152 C142 130 78 130 70 152 Z"/></clipPath>
  </defs>
  <g class="sf-leg sf-legL" style="transform-box: view-box; transform-origin: 94px 236px">
    <path d="M78 280 L104 280 Q108 280 108 288 L108 298 Q108 304 100 304 L72 304 Q64 304 66 296 Q68 286 78 280 Z" fill="url(#aBoot)"/>
  </g>
  <g class="sf-leg sf-legR" style="transform-box: view-box; transform-origin: 126px 236px">
    <path d="M116 280 L142 280 Q152 286 154 296 Q156 304 148 304 L120 304 Q112 304 112 298 L112 288 Q112 280 116 280 Z" fill="url(#aBoot)"/>
  </g>
  <path d="M70 152 C56 200 48 258 54 284 L166 284 C172 258 164 200 150 152 C142 130 78 130 70 152 Z" fill="url(#aCoat)"/>
  <g clip-path="url(#aCoatClip)">
    <rect x="102" y="140" width="16" height="150" fill="url(#fFur)"/>
    <path d="M50 206 Q110 214 170 206" stroke="#ffffff" stroke-width="4" fill="none"/>
    <g fill="#ffffff"><circle cx="60" cy="206.8" r="2.4"/><circle cx="69" cy="207.8" r="2.4"/><circle cx="78" cy="208.7" r="2.4"/><circle cx="87" cy="209.3" r="2.4"/><circle cx="96" cy="209.7" r="2.4"/><circle cx="105" cy="210.0" r="2.4"/><circle cx="114" cy="210.0" r="2.4"/><circle cx="123" cy="209.8" r="2.4"/><circle cx="132" cy="209.4" r="2.4"/><circle cx="141" cy="208.8" r="2.4"/><circle cx="150" cy="207.9" r="2.4"/><circle cx="159" cy="206.9" r="2.4"/></g>
    <g stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"><line x1="72.0" y1="244.0" x2="88.0" y2="244.0"/><line x1="85.0" y1="244.0" x2="86.6" y2="245.7"/><line x1="85.0" y1="244.0" x2="86.6" y2="242.3"/><line x1="75.0" y1="244.0" x2="73.4" y2="242.3"/><line x1="75.0" y1="244.0" x2="73.4" y2="245.7"/><line x1="76.0" y1="237.1" x2="84.0" y2="250.9"/><line x1="82.5" y1="248.3" x2="81.8" y2="250.6"/><line x1="82.5" y1="248.3" x2="84.8" y2="248.9"/><line x1="77.5" y1="239.7" x2="78.2" y2="237.4"/><line x1="77.5" y1="239.7" x2="75.2" y2="239.1"/><line x1="84.0" y1="237.1" x2="76.0" y2="250.9"/><line x1="77.5" y1="248.3" x2="75.2" y2="248.9"/><line x1="77.5" y1="248.3" x2="78.2" y2="250.6"/><line x1="82.5" y1="239.7" x2="84.8" y2="239.1"/><line x1="82.5" y1="239.7" x2="81.8" y2="237.4"/></g><g stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"><line x1="132.0" y1="244.0" x2="148.0" y2="244.0"/><line x1="145.0" y1="244.0" x2="146.6" y2="245.7"/><line x1="145.0" y1="244.0" x2="146.6" y2="242.3"/><line x1="135.0" y1="244.0" x2="133.4" y2="242.3"/><line x1="135.0" y1="244.0" x2="133.4" y2="245.7"/><line x1="136.0" y1="237.1" x2="144.0" y2="250.9"/><line x1="142.5" y1="248.3" x2="141.8" y2="250.6"/><line x1="142.5" y1="248.3" x2="144.8" y2="248.9"/><line x1="137.5" y1="239.7" x2="138.2" y2="237.4"/><line x1="137.5" y1="239.7" x2="135.2" y2="239.1"/><line x1="144.0" y1="237.1" x2="136.0" y2="250.9"/><line x1="137.5" y1="248.3" x2="135.2" y2="248.9"/><line x1="137.5" y1="248.3" x2="138.2" y2="250.6"/><line x1="142.5" y1="239.7" x2="144.8" y2="239.1"/><line x1="142.5" y1="239.7" x2="141.8" y2="237.4"/></g><g stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"><line x1="72.5" y1="180.0" x2="83.5" y2="180.0"/><line x1="81.4" y1="180.0" x2="82.6" y2="181.2"/><line x1="81.4" y1="180.0" x2="82.6" y2="178.8"/><line x1="74.6" y1="180.0" x2="73.4" y2="178.8"/><line x1="74.6" y1="180.0" x2="73.4" y2="181.2"/><line x1="75.2" y1="175.2" x2="80.8" y2="184.8"/><line x1="79.7" y1="183.0" x2="79.3" y2="184.5"/><line x1="79.7" y1="183.0" x2="81.3" y2="183.4"/><line x1="76.3" y1="177.0" x2="76.7" y2="175.5"/><line x1="76.3" y1="177.0" x2="74.7" y2="176.6"/><line x1="80.8" y1="175.2" x2="75.2" y2="184.8"/><line x1="76.3" y1="183.0" x2="74.7" y2="183.4"/><line x1="76.3" y1="183.0" x2="76.7" y2="184.5"/><line x1="79.7" y1="177.0" x2="81.3" y2="176.6"/><line x1="79.7" y1="177.0" x2="79.3" y2="175.5"/></g><g stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"><line x1="136.5" y1="180.0" x2="147.5" y2="180.0"/><line x1="145.4" y1="180.0" x2="146.6" y2="181.2"/><line x1="145.4" y1="180.0" x2="146.6" y2="178.8"/><line x1="138.6" y1="180.0" x2="137.4" y2="178.8"/><line x1="138.6" y1="180.0" x2="137.4" y2="181.2"/><line x1="139.2" y1="175.2" x2="144.8" y2="184.8"/><line x1="143.7" y1="183.0" x2="143.3" y2="184.5"/><line x1="143.7" y1="183.0" x2="145.3" y2="183.4"/><line x1="140.3" y1="177.0" x2="140.7" y2="175.5"/><line x1="140.3" y1="177.0" x2="138.7" y2="176.6"/><line x1="144.8" y1="175.2" x2="139.2" y2="184.8"/><line x1="140.3" y1="183.0" x2="138.7" y2="183.4"/><line x1="140.3" y1="183.0" x2="140.7" y2="184.5"/><line x1="143.7" y1="177.0" x2="145.3" y2="176.6"/><line x1="143.7" y1="177.0" x2="143.3" y2="175.5"/></g><g stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"><line x1="87.0" y1="266.0" x2="97.0" y2="266.0"/><line x1="95.1" y1="266.0" x2="96.1" y2="267.1"/><line x1="95.1" y1="266.0" x2="96.1" y2="264.9"/><line x1="88.9" y1="266.0" x2="87.9" y2="264.9"/><line x1="88.9" y1="266.0" x2="87.9" y2="267.1"/><line x1="89.5" y1="261.7" x2="94.5" y2="270.3"/><line x1="93.5" y1="268.7" x2="93.1" y2="270.1"/><line x1="93.5" y1="268.7" x2="95.0" y2="269.1"/><line x1="90.5" y1="263.3" x2="90.9" y2="261.9"/><line x1="90.5" y1="263.3" x2="89.0" y2="262.9"/><line x1="94.5" y1="261.7" x2="89.5" y2="270.3"/><line x1="90.5" y1="268.7" x2="89.0" y2="269.1"/><line x1="90.5" y1="268.7" x2="90.9" y2="270.1"/><line x1="93.5" y1="263.3" x2="95.0" y2="262.9"/><line x1="93.5" y1="263.3" x2="93.1" y2="261.9"/></g><g stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"><line x1="123.0" y1="266.0" x2="133.0" y2="266.0"/><line x1="131.1" y1="266.0" x2="132.1" y2="267.1"/><line x1="131.1" y1="266.0" x2="132.1" y2="264.9"/><line x1="124.9" y1="266.0" x2="123.9" y2="264.9"/><line x1="124.9" y1="266.0" x2="123.9" y2="267.1"/><line x1="125.5" y1="261.7" x2="130.5" y2="270.3"/><line x1="129.6" y1="268.7" x2="129.1" y2="270.1"/><line x1="129.6" y1="268.7" x2="131.0" y2="269.1"/><line x1="126.5" y1="263.3" x2="126.9" y2="261.9"/><line x1="126.5" y1="263.3" x2="125.0" y2="262.9"/><line x1="130.5" y1="261.7" x2="125.5" y2="270.3"/><line x1="126.5" y1="268.7" x2="125.0" y2="269.1"/><line x1="126.5" y1="268.7" x2="126.9" y2="270.1"/><line x1="129.6" y1="263.3" x2="131.0" y2="262.9"/><line x1="129.6" y1="263.3" x2="129.1" y2="261.9"/></g>
  </g>
  <path d="M54 274 Q60 266 68 272 Q76 264 86 271 Q96 264 106 271 Q114 264 124 271 Q134 264 144 271 Q152 264 160 272 Q168 268 170 276 Q172 286 164 290 Q156 296 148 290 Q138 298 128 292 Q118 298 110 292 Q100 298 90 292 Q80 298 70 292 Q60 296 56 290 Q48 284 54 274 Z" fill="url(#fFur)"/>
  <g class="sf-staff">
    <rect x="50" y="150" width="4" height="86" rx="2" fill="url(#fSilver)"/>
    <circle class="sf-glow" cx="52" cy="140" r="18" fill="url(#fGlow)"/>
    <g stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"><line x1="42.0" y1="140.0" x2="62.0" y2="140.0"/><line x1="58.2" y1="140.0" x2="60.3" y2="142.2"/><line x1="58.2" y1="140.0" x2="60.3" y2="137.8"/><line x1="45.8" y1="140.0" x2="43.7" y2="137.8"/><line x1="45.8" y1="140.0" x2="43.7" y2="142.2"/><line x1="47.0" y1="131.3" x2="57.0" y2="148.7"/><line x1="55.1" y1="145.4" x2="54.3" y2="148.3"/><line x1="55.1" y1="145.4" x2="58.0" y2="146.1"/><line x1="48.9" y1="134.6" x2="49.7" y2="131.7"/><line x1="48.9" y1="134.6" x2="46.0" y2="133.9"/><line x1="57.0" y1="131.3" x2="47.0" y2="148.7"/><line x1="48.9" y1="145.4" x2="46.0" y2="146.1"/><line x1="48.9" y1="145.4" x2="49.7" y2="148.3"/><line x1="55.1" y1="134.6" x2="58.0" y2="133.9"/><line x1="55.1" y1="134.6" x2="54.3" y2="131.7"/></g><g stroke="#8fd0ff" stroke-width="1" stroke-linecap="round"><line x1="42.0" y1="140.0" x2="62.0" y2="140.0"/><line x1="58.2" y1="140.0" x2="60.3" y2="142.2"/><line x1="58.2" y1="140.0" x2="60.3" y2="137.8"/><line x1="45.8" y1="140.0" x2="43.7" y2="137.8"/><line x1="45.8" y1="140.0" x2="43.7" y2="142.2"/><line x1="47.0" y1="131.3" x2="57.0" y2="148.7"/><line x1="55.1" y1="145.4" x2="54.3" y2="148.3"/><line x1="55.1" y1="145.4" x2="58.0" y2="146.1"/><line x1="48.9" y1="134.6" x2="49.7" y2="131.7"/><line x1="48.9" y1="134.6" x2="46.0" y2="133.9"/><line x1="57.0" y1="131.3" x2="47.0" y2="148.7"/><line x1="48.9" y1="145.4" x2="46.0" y2="146.1"/><line x1="48.9" y1="145.4" x2="49.7" y2="148.3"/><line x1="55.1" y1="134.6" x2="58.0" y2="133.9"/><line x1="55.1" y1="134.6" x2="54.3" y2="131.7"/></g>
  </g>
  <path d="M74 158 Q54 182 58 214" stroke="url(#aSleeve)" stroke-width="17" fill="none" stroke-linecap="round"/>
  <ellipse cx="58" cy="214" rx="12" ry="7" fill="url(#fFur)" transform="rotate(-8 58 214)"/>
  <circle cx="56" cy="225" r="9" fill="url(#aMitt)"/><circle cx="62" cy="220" r="4" fill="url(#aMitt)"/>
  <g class="sf-arm" style="transform-box: view-box; transform-origin: 148px 160px">
    <path d="M146 160 Q172 142 180 112" stroke="url(#aSleeve)" stroke-width="17" fill="none" stroke-linecap="round"/>
    <ellipse cx="181" cy="108" rx="12" ry="7" fill="url(#fFur)" transform="rotate(-70 181 108)"/>
    <ellipse cx="184" cy="93" rx="10" ry="12" fill="url(#aMitt)"/>
    <ellipse cx="175" cy="97" rx="4" ry="6.5" fill="url(#aMitt)" transform="rotate(-30 175 97)"/>
  </g>
  <g class="sf-head" style="transform-box: view-box; transform-origin: 110px 150px">
    <path d="M80 96 Q74 120 80 140 L140 140 Q146 120 140 96 Z" fill="url(#aHair)"/>
    <g class="sf-beard" style="transform-box: view-box; transform-origin: 84px 128px">
      <path d="M84 126 Q76 150 82 176 Q80 200 86 222" stroke="url(#aHair)" stroke-width="15" fill="none" stroke-linecap="round"/>
      <path d="M77 140 Q84 146 90 140 M76 156 Q83 162 90 156 M76 172 Q83 178 89 172 M78 188 Q85 194 91 188 M80 204 Q87 210 92 204" stroke="#c79a2a" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <path d="M78 222 L94 222 L90 230 L96 242 L86 234 L80 244 L82 230 Z" fill="#3a7cc4"/>
      <circle cx="86" cy="222" r="4" fill="#ffffff"/>
    </g>
    <ellipse cx="110" cy="106" rx="28" ry="28" fill="url(#fSkin)"/>
    <g class="sf-cheeks" style="transform-box: view-box; transform-origin: 110px 116px">
      <ellipse cx="91" cy="116" rx="7" ry="5" fill="#ff8f9f" opacity=".55"/>
      <ellipse cx="129" cy="116" rx="7" ry="5" fill="#ff8f9f" opacity=".55"/>
    </g>
    <g class="sf-eyes" style="transform-box: view-box; transform-origin: 110px 104px">
      <ellipse cx="100" cy="104" rx="3.6" ry="4.6" fill="#24304a"/><ellipse cx="120" cy="104" rx="3.6" ry="4.6" fill="#24304a"/>
      <circle cx="101.3" cy="102.4" r="1.4" fill="#fff"/><circle cx="121.3" cy="102.4" r="1.4" fill="#fff"/>
      <path d="M95 100 L93 98 M96.5 99 L95.5 96.5 M125 100 L127 98 M123.5 99 L124.5 96.5" stroke="#24304a" stroke-width="1.3" stroke-linecap="round"/>
    </g>
    <path d="M95 95 Q100 92 105 94 M115 94 Q120 92 125 95" stroke="#b88a2a" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <ellipse cx="110" cy="113" rx="3.4" ry="2.6" fill="#f2a58c"/>
    <path class="sf-mouth" style="transform-box: view-box; transform-origin: 110px 122px" d="M103 120 Q110 127 117 120 Q110 123 103 120 Z" fill="#d9536a"/>
    <g class="sf-stache"></g>
    <path d="M82 96 Q96 78 110 84 Q124 78 138 96 Q130 88 120 90 Q110 86 100 90 Q90 88 82 96 Z" fill="url(#aHair)"/>
    <g class="sf-hat" style="transform-box: view-box; transform-origin: 110px 84px">
      <path d="M78 90 Q74 44 110 28 Q146 44 142 90 Z" fill="url(#aCoat)"/>
      <path d="M84 84 Q82 50 110 36 Q138 50 136 84" stroke="#ffffff" stroke-width="2" fill="none" stroke-dasharray="0.1 6" stroke-linecap="round"/>
      <g stroke="#ffffff" stroke-width="2" stroke-linecap="round"><line x1="100.0" y1="58.0" x2="120.0" y2="58.0"/><line x1="116.2" y1="58.0" x2="118.3" y2="60.2"/><line x1="116.2" y1="58.0" x2="118.3" y2="55.8"/><line x1="103.8" y1="58.0" x2="101.7" y2="55.8"/><line x1="103.8" y1="58.0" x2="101.7" y2="60.2"/><line x1="105.0" y1="49.3" x2="115.0" y2="66.7"/><line x1="113.1" y1="63.4" x2="112.3" y2="66.3"/><line x1="113.1" y1="63.4" x2="116.0" y2="64.1"/><line x1="106.9" y1="52.6" x2="107.7" y2="49.7"/><line x1="106.9" y1="52.6" x2="104.0" y2="51.9"/><line x1="115.0" y1="49.3" x2="105.0" y2="66.7"/><line x1="106.9" y1="63.4" x2="104.0" y2="64.1"/><line x1="106.9" y1="63.4" x2="107.7" y2="66.3"/><line x1="113.1" y1="52.6" x2="116.0" y2="51.9"/><line x1="113.1" y1="52.6" x2="112.3" y2="49.7"/></g>
      <circle cx="110" cy="58" r="2.6" fill="url(#fGold)"/>
      <rect x="72" y="80" width="76" height="16" rx="8" fill="url(#fFur)"/>
    </g>
  </g><g class="sf-eat" style="display:none; transform-box: view-box; transform-origin: 154px 158px">
    <path d="M152 158 L176 176 L144 144" stroke="url(#aSleeve)" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="148" cy="148" rx="12" ry="8" fill="url(#fFur)" transform="rotate(45 148 148)"/>
    <g transform="translate(126 126) rotate(58) scale(1.18)">
      <g class="sf-berry-whole">
  <path d="M-3 -22 L0 -30 L3 -22 M-4 -21 L-14 -26 L-8 -18 M4 -21 L14 -26 L8 -18 M-2 -20 L-9 -14 M2 -20 L9 -14" stroke="#2f8a3e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M0 -19 C17 -19 22 -4 17 9 C13 21 5 28 0 30 C-5 28 -13 21 -17 9 C-22 -4 -17 -19 0 -19 Z" fill="url(#bRed)"/>
  <g fill="#ffe08a"><ellipse cx="-8" cy="-10" rx="1" ry="1.6"/><ellipse cx="0" cy="-13" rx="1" ry="1.6"/><ellipse cx="8" cy="-10" rx="1" ry="1.6"/><ellipse cx="-11" cy="-3" rx="1" ry="1.6"/><ellipse cx="11" cy="-3" rx="1" ry="1.6"/></g>
  <path d="M-21 -1 Q-15 -7 -9 -1 Q-3 5 3 -1 Q9 -7 15 -1 Q19 3 22 -1 L22 34 L-22 34 Z" fill="url(#bChoc)" clip-path="url(#bClip)"/>
  <path d="M-15 8 L-8 13 L-1 7 L6 13 L13 7 M-11 19 L-4 23 L3 18 L9 22" stroke="#fff7ef" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" clip-path="url(#bClip)"/>
  <ellipse cx="-8" cy="-8" rx="3" ry="5" fill="#fff" opacity=".35" transform="rotate(25 -8 -8)"/></g>
      <g class="sf-berry-bitten" style="display:none">
        <g mask="url(#bBite)"><g clip-path="url(#bClip)" fill="#ffd0cc"><circle cx="-9" cy="26" r="12"/><circle cx="2" cy="31" r="12"/><circle cx="9" cy="24" r="10"/><circle cx="-2" cy="19" r="10"/></g>
        <g clip-path="url(#bClip)" fill="#fff2ef" opacity=".8"><circle cx="-9" cy="26" r="10.5"/><circle cx="2" cy="31" r="10.5"/><circle cx="9" cy="24" r="8.5"/><circle cx="-2" cy="19" r="8.5"/></g></g>
        <g mask="url(#bBite2)">
  <path d="M-3 -22 L0 -30 L3 -22 M-4 -21 L-14 -26 L-8 -18 M4 -21 L14 -26 L8 -18 M-2 -20 L-9 -14 M2 -20 L9 -14" stroke="#2f8a3e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M0 -19 C17 -19 22 -4 17 9 C13 21 5 28 0 30 C-5 28 -13 21 -17 9 C-22 -4 -17 -19 0 -19 Z" fill="url(#bRed)"/>
  <g fill="#ffe08a"><ellipse cx="-8" cy="-10" rx="1" ry="1.6"/><ellipse cx="0" cy="-13" rx="1" ry="1.6"/><ellipse cx="8" cy="-10" rx="1" ry="1.6"/><ellipse cx="-11" cy="-3" rx="1" ry="1.6"/><ellipse cx="11" cy="-3" rx="1" ry="1.6"/></g>
  <path d="M-21 -1 Q-15 -7 -9 -1 Q-3 5 3 -1 Q9 -7 15 -1 Q19 3 22 -1 L22 34 L-22 34 Z" fill="url(#bChoc)" clip-path="url(#bClip)"/>
  <path d="M-15 8 L-8 13 L-1 7 L6 13 L13 7 M-11 19 L-4 23 L3 18 L9 22" stroke="#fff7ef" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" clip-path="url(#bClip)"/>
  <ellipse cx="-8" cy="-8" rx="3" ry="5" fill="#fff" opacity=".35" transform="rotate(25 -8 -8)"/></g>
      </g>
    </g>
    <circle cx="140" cy="140" r="10" fill="url(#aMitt)"/>
    <ellipse cx="133" cy="137" rx="4.5" ry="6" fill="url(#aMitt)" transform="rotate(40 133 137)"/>
  </g></svg>` };
const BERRY = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-26 -34 52 70" aria-hidden="true">
  <defs>
    <radialGradient id="xfCoat" cx="38%" cy="28%" r="80%"><stop offset="0" stop-color="#ff5a5f"/><stop offset=".55" stop-color="#cf1d2a"/><stop offset="1" stop-color="#860d17"/></radialGradient>
    <linearGradient id="xfSleeve" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0404a"/><stop offset="1" stop-color="#a3141f"/></linearGradient>
    <linearGradient id="xfFur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dde4ec"/></linearGradient>
    <radialGradient id="xfSkin" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#ffe6d4"/><stop offset="1" stop-color="#f2b996"/></radialGradient>
    <radialGradient id="xfNose" cx="35%" cy="35%" r="70%"><stop offset="0" stop-color="#ffb3a3"/><stop offset="1" stop-color="#e0705f"/></radialGradient>
    <linearGradient id="xfBoot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c1620"/><stop offset="1" stop-color="#4e0a10"/></linearGradient>
    <linearGradient id="xfGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a0"/><stop offset=".5" stop-color="#e3b12c"/><stop offset="1" stop-color="#9c6d0e"/></linearGradient>
    <linearGradient id="xfSilver" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9aa6b4"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#8592a1"/></linearGradient>
    <radialGradient id="xfMitt" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ff6a6f"/><stop offset="1" stop-color="#a3141f"/></radialGradient>
    <radialGradient id="xfGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".4" stop-color="#bfe6ff" stop-opacity=".6"/><stop offset="1" stop-color="#bfe6ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="xbRed" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#ff6b6b"/><stop offset=".6" stop-color="#d81e2c"/><stop offset="1" stop-color="#8a0d16"/></radialGradient>
    <linearGradient id="xbChoc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a4a2b"/><stop offset=".5" stop-color="#4a2a17"/><stop offset="1" stop-color="#2a170c"/></linearGradient>
    <clipPath id="xbClip"><path d="M0 -19 C17 -19 22 -4 17 9 C13 21 5 28 0 30 C-5 28 -13 21 -17 9 C-22 -4 -17 -19 0 -19 Z"/></clipPath>
    <mask id="xbBite2" maskUnits="userSpaceOnUse" x="-40" y="-40" width="80" height="80">
      <rect x="-40" y="-40" width="80" height="80" fill="#fff"/>
      <circle cx="-9" cy="26" r="12" fill="#000"/><circle cx="2" cy="31" r="12" fill="#000"/><circle cx="9" cy="24" r="10" fill="#000"/><circle cx="-2" cy="19" r="10" fill="#000"/>
    </mask>
    <mask id="xbBite" maskUnits="userSpaceOnUse" x="-40" y="-40" width="80" height="80">
      <rect x="-40" y="-40" width="80" height="80" fill="#fff"/>
      <circle cx="-9" cy="26" r="9" fill="#000"/><circle cx="2" cy="31" r="9" fill="#000"/><circle cx="9" cy="24" r="7" fill="#000"/><circle cx="-2" cy="19" r="7" fill="#000"/>
    </mask>
    <clipPath id="xfCoatClip"><path d="M58 152 C44 200 42 258 52 284 L168 284 C178 258 176 200 162 152 C150 126 70 126 58 152 Z"/></clipPath>
  </defs>
  <path d="M-3 -22 L0 -30 L3 -22 M-4 -21 L-14 -26 L-8 -18 M4 -21 L14 -26 L8 -18 M-2 -20 L-9 -14 M2 -20 L9 -14" stroke="#2f8a3e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M0 -19 C17 -19 22 -4 17 9 C13 21 5 28 0 30 C-5 28 -13 21 -17 9 C-22 -4 -17 -19 0 -19 Z" fill="url(#xbRed)"/>
  <g fill="#ffe08a"><ellipse cx="-8" cy="-10" rx="1" ry="1.6"/><ellipse cx="0" cy="-13" rx="1" ry="1.6"/><ellipse cx="8" cy="-10" rx="1" ry="1.6"/><ellipse cx="-11" cy="-3" rx="1" ry="1.6"/><ellipse cx="11" cy="-3" rx="1" ry="1.6"/></g>
  <path d="M-21 -1 Q-15 -7 -9 -1 Q-3 5 3 -1 Q9 -7 15 -1 Q19 3 22 -1 L22 34 L-22 34 Z" fill="url(#xbChoc)" clip-path="url(#xbClip)"/>
  <path d="M-15 8 L-8 13 L-1 7 L6 13 L13 7 M-11 19 L-4 23 L3 18 L9 22" stroke="#fff7ef" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" clip-path="url(#xbClip)"/>
  <ellipse cx="-8" cy="-8" rx="3" ry="5" fill="#fff" opacity=".35" transform="rotate(25 -8 -8)"/></svg>`;
const SACK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 150" aria-hidden="true">
  <defs>
    <radialGradient id="kS" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#e04650"/><stop offset=".6" stop-color="#b3151f"/><stop offset="1" stop-color="#6e0a12"/></radialGradient>
    <linearGradient id="kG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a0"/><stop offset=".5" stop-color="#e3b12c"/><stop offset="1" stop-color="#9c6d0e"/></linearGradient>
  </defs>
  <path d="M30 40 Q10 70 14 106 Q18 140 70 142 Q122 140 126 106 Q130 70 110 40 Z" fill="url(#kS)"/>
  <ellipse cx="70" cy="40" rx="42" ry="12" fill="#4a0a10"/>
  <ellipse cx="70" cy="40" rx="42" ry="12" fill="none" stroke="#e8bf52" stroke-width="3"/>
  <path d="M40 96 Q70 106 100 96" stroke="url(#kG)" stroke-width="3" fill="none"/>
  <g stroke="#ffe6a0" stroke-width="2" stroke-linecap="round"><line x1="59.0" y1="76.0" x2="81.0" y2="76.0"/><line x1="76.8" y1="76.0" x2="79.1" y2="78.4"/><line x1="76.8" y1="76.0" x2="79.1" y2="73.6"/><line x1="63.2" y1="76.0" x2="60.9" y2="73.6"/><line x1="63.2" y1="76.0" x2="60.9" y2="78.4"/><line x1="64.5" y1="66.5" x2="75.5" y2="85.5"/><line x1="73.4" y1="81.9" x2="72.5" y2="85.1"/><line x1="73.4" y1="81.9" x2="76.6" y2="82.7"/><line x1="66.6" y1="70.1" x2="67.5" y2="66.9"/><line x1="66.6" y1="70.1" x2="63.4" y2="69.3"/><line x1="75.5" y1="66.5" x2="64.5" y2="85.5"/><line x1="66.6" y1="81.9" x2="63.4" y2="82.7"/><line x1="66.6" y1="81.9" x2="67.5" y2="85.1"/><line x1="73.4" y1="70.1" x2="76.6" y2="69.3"/><line x1="73.4" y1="70.1" x2="72.5" y2="66.9"/></g>
  <path d="M38 52 Q34 80 40 112" stroke="#fff" stroke-opacity=".18" stroke-width="7" fill="none" stroke-linecap="round"/>
</svg>`;
const LINES = {
  hi_m:    { kk: ["Сәлем! 👋", "Хо-хо-хо! 🎄", "Жаңа жылыңызбен! ✨", "Сәлем, достар! 🎁"],
             ru: ["Привет! 👋", "Хо-хо-хо! 🎄", "С Новым годом! ✨", "Привет, друзья! 🎁"] },
  hi_a:    { kk: ["Сәлеметсіздер ме! 👋", "Ақшақар келді! ❄️", "Жаңа жылыңызбен! ✨", "Қуанышты мереке! 🎀"],
             ru: ["Здравствуйте! 👋", "Снегурочка пришла! ❄️", "С Новым годом! ✨", "Весёлого праздника! 🎀"] },
  eat_m:   { kk: ["Ммм, дәмді! 😋", "Керемет! 🍓", "Тағы біреу! 😋"], ru: ["Ммм, вкусно! 😋", "Объедение! 🍓", "Ещё одну! 😋"] },
  eat_a:   { kk: ["Қандай дәмді! 😋", "Сүйікті тәттім! 🍓", "Ммм! 💕"], ru: ["Как вкусно! 😋", "Моё любимое! 🍓", "Ммм! 💕"] },
  sack:    { kk: ["Бұлар сыйлыққа! 🎁", "Балаларға апарамын! 🎁", "Тамаша сыйлық! 🍓"],
             ru: ["Это в подарки! 🎁", "Отнесу детям! 🎁", "Лучший подарок! 🍓"] },
  throw:   { kk: ["Ұста, Аяз ата! 🍓", "Тағы біреуі! 🍓"], ru: ["Лови, Дедушка! 🍓", "Вот ещё! 🍓"] },
  magic_m: { kk: ["Жаңа жыл құтты болсын! ❄️", "Ғажайып басталды! ✨"], ru: ["С Новым годом! ❄️", "Да начнётся волшебство! ✨"] },
  magic_a: { kk: ["Сиқырлы мереке! ✨", "Ғажайып сәт! ❄️"], ru: ["Волшебного праздника! ✨", "Чудесного мгновения! ❄️"] },
  duo_m:   { kk: ["Жаңа жыл құтты болсын! 🎄", "Бәріңізге бақыт! 🎁"], ru: ["С Новым годом! 🎄", "Счастья всем! 🎁"] },
  duo_a:   { kk: ["Тілегіңіз орындалсын! ✨", "Мерекеңіз құтты болсын! ❄️"], ru: ["Пусть сбудутся мечты! ✨", "С праздником! ❄️"] },
};
const RATIO = 320 / 220;
let timer = 0, busy = false, stopped = true;
const pick = (a) => a[(Math.random() * a.length) | 0];
const rnd = (a, b) => a + Math.random() * (b - a);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const play = (el, frames, opts) => el.animate(frames, { fill: "forwards", ...opts }).finished.catch(() => {});
const line = (kind) => { const l = LINES[kind]; return pick(l[getLang()] || l.kk); };
const coin = (p = 0.5) => Math.random() < p;

function make(ch = "m", flip = coin()) {
  const W = Math.round(Math.max(135, Math.min(220, innerWidth * 0.3)) * (ch === "a" ? 0.94 : 1));
  const H = Math.round(W * RATIO);
  const el = document.createElement("div");
  el.className = "sf";
  el.setAttribute("aria-hidden", "true");
  el.style.width = W + "px";
  el.style.height = H + "px";
  el.innerHTML = `<div class="sf-flip" style="transform:scaleX(${flip ? -1 : 1})"><div class="sf-bob">${SVG[ch]}</div></div>`;
  document.body.append(el);
  const q = (s) => el.querySelector(s);
  return { ch, el, W, H, flip, bob: q(".sf-bob"), arm: q(".sf-arm"), eat: q(".sf-eat"), legL: q(".sf-legL"), legR: q(".sf-legR"),
    hat: q(".sf-hat"), beard: q(".sf-beard"), head: q(".sf-head"), mouth: q(".sf-mouth"), stache: q(".sf-stache"),
    cheeks: q(".sf-cheeks"), eyes: q(".sf-eyes"), glow: q(".sf-glow"), staff: q(".sf-staff"),
    whole: q(".sf-berry-whole"), bitten: q(".sf-berry-bitten") };
}

function wave(s, times = 8) {
  return s.arm.animate([{ transform: "rotate(-14deg)" }, { transform: "rotate(22deg)" }],
    { duration: rnd(230, 300), iterations: times, direction: "alternate", easing: "ease-in-out" });
}
function blink(s) {
  return play(s.eyes, [{ transform: "scaleY(1)" }, { transform: "scaleY(.1)" }, { transform: "scaleY(1)" }], { duration: 180 });
}
// damped sway of the beard / braid and a little hat wobble
function sway(s, rest, kick, ms = 1500) {
  const k = [0, 1, -0.6, 0.36, -0.2, 0.1, -0.04, 0];
  play(s.beard, k.map((v, i) => ({ transform: `rotate(${i ? rest + kick * v : 0}deg)` })), { duration: ms, easing: "ease-out" });
  play(s.hat, k.map((v) => ({ transform: `rotate(${kick * v * 0.25}deg)` })), { duration: ms, easing: "ease-out" });
}

async function say(s, side, kind = "hi") {
  const r = s.head.getBoundingClientRect();
  const b = document.createElement("div");
  b.className = `sf-bubble sf-bubble-${side}` + (s.ch === "a" ? " sf-bubble-a" : "");
  b.setAttribute("aria-hidden", "true");
  b.textContent = line(LINES[`${kind}_${s.ch}`] ? `${kind}_${s.ch}` : kind);
  document.body.append(b);
  const bw = b.offsetWidth, bh = b.offsetHeight;
  let x = r.left + r.width / 2 - bw / 2, y = r.top - bh - 6;
  if (side === "below") y = r.bottom + 6;
  if (side === "right") { x = r.right + 4; y = r.top + r.height * 0.15; }
  if (side === "left") { x = r.left - bw - 4; y = r.top + r.height * 0.15; }
  b.style.left = Math.max(6, Math.min(innerWidth - bw - 6, x)) + "px";
  b.style.top = Math.max(6, Math.min(innerHeight - bh - 6, y)) + "px";
  await play(b, [{ transform: "scale(.3)", opacity: 0 }, { transform: "scale(1.08)", opacity: 1, offset: .7 }, { transform: "scale(1)", opacity: 1 }],
    { duration: 320, easing: "ease-out" });
  return b;
}
const unsay = (b) => play(b, [{ opacity: 1 }, { opacity: 0, transform: "scale(.8)" }], { duration: 220 }).then(() => b.remove());
async function talk(s, side, kind, ms) { const b = await say(s, side, kind); await wait(ms); blink(s); await unsay(b); }

function walking(s, fast) {
  const d = fast ? 170 : 260;
  const legs = [s.legL, s.legR].map((l, i) => l.animate([{ transform: "rotate(-24deg)" }, { transform: "rotate(24deg)" }],
    { duration: d, iterations: Infinity, direction: "alternate", delay: i * d, easing: "ease-in-out" }));
  const bob = s.bob.animate([{ transform: "translateY(0)" }, { transform: "translateY(-7px)" }], { duration: d, iterations: Infinity, direction: "alternate" });
  const beard = s.beard.animate([{ transform: "rotate(-5deg)" }, { transform: "rotate(5deg)" }], { duration: d * 2, iterations: Infinity, direction: "alternate" });
  return () => [...legs, bob, beard].forEach((a) => a.cancel());
}

const ground = (s) => innerHeight - s.H * 0.97;
const at = (x, y, extra = "") => ({ transform: `translate(${x}px, ${y}px) ${extra}` });

// ---- reusable moves ------------------------------------------------------
function leanIn(s, left, y) {
  const hidden = left ? -s.W * 1.1 : innerWidth + s.W * 0.1;
  const shown = left ? -s.W * rnd(0.45, 0.58) : innerWidth - s.W * rnd(0.42, 0.55);
  const ang = (left ? 1 : -1) * rnd(22, 36);
  const p = (dx, a) => ({ transform: `translate(${dx}px, ${y}px) rotate(${a}deg)` });
  s.el.style.transformOrigin = "50% 85%";
  return {
    enter: () => { sway(s, -ang * 0.4, -ang * 0.6); return play(s.el, [p(hidden, 0), p(shown, ang * 1.15), p(shown, ang)], { duration: rnd(600, 800), easing: "ease-out" }); },
    leave: () => { sway(s, 0, ang * 0.4, 700); return play(s.el, [p(shown, ang), p(hidden, 0)], { duration: rnd(500, 700), easing: "ease-in" }); },
  };
}
function hangTop(s, x) {
  const hidden = -s.H - 20, shown = -s.H * rnd(0.4, 0.5);
  const p = (dy) => ({ transform: `translate(${x}px, ${dy}px) rotate(180deg)` });
  return {
    enter: () => { sway(s, rnd(-8, 8), rnd(20, 32), 1900); return play(s.el, [p(hidden), p(shown + 16), p(shown - 6), p(shown)], { duration: rnd(700, 900), easing: "ease-out" }); },
    leave: () => { sway(s, 0, -20, 700); return play(s.el, [p(shown), p(shown + 10), p(hidden)], { duration: rnd(550, 700), easing: "ease-in" }); },
  };
}
function riseBottom(s, x, part = rnd(0.5, 0.6)) {
  const shown = innerHeight - s.H * part, hidden = innerHeight + 10;
  const p = (dy, a = 0) => ({ transform: `translate(${x}px, ${dy}px) rotate(${a}deg)` });
  s.el.style.transformOrigin = "50% 100%";
  return {
    enter: () => { sway(s, 0, 12, 900); return play(s.el, [p(hidden), p(shown - 14, -4), p(shown + 4, 2), p(shown)], { duration: rnd(650, 850), easing: "ease-out" }); },
    leave: () => play(s.el, [p(shown), p(shown - 8), p(hidden)], { duration: rnd(450, 650), easing: "ease-in" }),
    shown,
  };
}
async function walkTo(list, ms, easing) {      // list: [s, fromX, toX]
  const stops = list.map(([s]) => walking(s, false));
  await Promise.all(list.map(([s, a, b]) => play(s.el, [at(a, ground(s)), at(b, ground(s))], { duration: ms, easing })));
  stops.forEach((f) => f());
}

// strawberry: hold out, bite, chew
async function eatBite(s, kind = "eat", side = "above") {
  s.arm.style.display = "none";
  s.eat.style.display = "";
  s.eat.style.transform = "rotate(26deg)";
  await wait(300);
  play(s.eyes, [{ transform: "scale(1)" }, { transform: "scale(1.25)" }, { transform: "scale(1.15)" }], { duration: 300 });
  play(s.mouth, [{ transform: "scaleY(1)" }, { transform: "scaleY(2)" }], { duration: 300 });
  await play(s.eat, [{ transform: "rotate(26deg)" }, { transform: "rotate(-3deg)" }, { transform: "rotate(0deg)" }], { duration: 450, easing: "ease-out" });
  s.whole.style.display = "none";
  s.bitten.style.display = "";
  play(s.mouth, [{ transform: "scaleY(2)" }, { transform: "scaleY(.3)" }], { duration: 120 });
  play(s.eyes, [{ transform: "scale(1.15)" }, { transform: "scaleY(.15)" }], { duration: 140 });
  await play(s.eat, [{ transform: "rotate(0deg)" }, { transform: "rotate(24deg)" }], { duration: 380, easing: "ease-out" });
  const chew = [
    s.cheeks.animate([{ transform: "scale(1.05)" }, { transform: "scale(1.45)" }], { duration: 190, iterations: 10, direction: "alternate" }),
    s.stache.animate([{ transform: "translateY(0)" }, { transform: "translateY(3px)" }], { duration: 190, iterations: 10, direction: "alternate" }),
    s.head.animate([{ transform: "rotate(-2deg)" }, { transform: "rotate(2deg)" }], { duration: 380, iterations: 5, direction: "alternate" }),
  ];
  crumbs(s);
  const b = await say(s, side, kind);
  await Promise.all(chew.map((a) => a.finished.catch(() => {})));
  play(s.eyes, [{ transform: "scaleY(.15)" }, { transform: "scale(1)" }], { duration: 200 });
  await wait(450);
  await unsay(b);
}

function crumbs(s) {
  const r = s.head.getBoundingClientRect();
  for (let i = 0; i < 6; i++) {
    const c = document.createElement("i");
    c.className = "sf-crumb";
    document.body.append(c);
    const x = r.left + r.width * rnd(0.4, 0.65), y = r.top + r.height * 0.62;
    c.animate([{ transform: `translate(${x}px, ${y}px)`, opacity: 1 },
               { transform: `translate(${x + rnd(-30, 30)}px, ${y + rnd(70, 130)}px) rotate(${rnd(90, 360)}deg)`, opacity: 0 }],
      { duration: rnd(700, 1100), delay: i * 140, easing: "cubic-bezier(.3,.1,.7,1)", fill: "forwards" })
      .finished.then(() => c.remove(), () => c.remove());
  }
}

function floaters(x, y, chars, n = 8) {
  for (let i = 0; i < n; i++) {
    const f = document.createElement("i");
    f.className = "sf-flake";
    f.textContent = pick(chars);
    f.style.fontSize = rnd(14, 24) + "px";
    document.body.append(f);
    const tx = x + rnd(-60, 60), ty = y - rnd(80, 170);
    f.animate([{ transform: `translate(${x}px, ${y}px) scale(.3)`, opacity: 0 },
               { transform: `translate(${(x + tx) / 2}px, ${(y + ty) / 2}px) scale(1)`, opacity: 1, offset: .4 },
               { transform: `translate(${tx}px, ${ty}px) scale(.9)`, opacity: 0 }],
      { duration: rnd(1400, 2200), delay: i * 120, easing: "ease-out", fill: "forwards" }).finished.then(() => f.remove(), () => f.remove());
  }
}

function snowBurst(cx, cy) {
  const chars = ["❄", "❅", "✦", "❆", "✧"];
  for (let i = 0; i < 18; i++) {
    const f = document.createElement("i");
    f.className = "sf-flake";
    f.textContent = pick(chars);
    f.style.fontSize = rnd(12, 24) + "px";
    document.body.append(f);
    const a = rnd(-Math.PI * 0.95, -Math.PI * 0.05), d = rnd(70, 170);
    const tx = cx + Math.cos(a) * d, ty = cy + Math.sin(a) * d;
    f.animate([
      { transform: `translate(${cx}px, ${cy}px) scale(.3) rotate(0deg)`, opacity: 1 },
      { transform: `translate(${tx}px, ${ty}px) scale(1) rotate(${rnd(90, 240)}deg)`, opacity: 1, offset: .45 },
      { transform: `translate(${tx + rnd(-20, 20)}px, ${ty + rnd(60, 120)}px) scale(.9) rotate(${rnd(240, 420)}deg)`, opacity: 0 },
    ], { duration: rnd(1600, 2400), easing: "ease-out", fill: "forwards" }).finished.then(() => f.remove(), () => f.remove());
  }
}
async function staffMagic(s) {
  s.glow.style.transformBox = "fill-box"; s.glow.style.transformOrigin = "50% 50%";
  play(s.glow, [{ transform: "scale(1)" }, { transform: "scale(1.8)" }, { transform: "scale(1.2)" }], { duration: 700, easing: "ease-out" });
  await play(s.staff, [{ transform: "translateY(0)" }, { transform: "translateY(-14px)" }, { transform: "translateY(0)" }], { duration: 500, easing: "ease-out" });
  const g = s.glow.getBoundingClientRect();
  snowBurst(g.left + g.width / 2, g.top + g.height / 2);
}

function berryFly(from, to, w, ms) {    // from/to: {x, y} screen points; resolves when it lands
  const f = document.createElement("div");
  f.className = "sf-fly";
  f.setAttribute("aria-hidden", "true");
  f.style.width = w + "px";
  f.innerHTML = BERRY;
  document.body.append(f);
  const midX = (from.x + to.x) / 2, midY = Math.min(from.y, to.y) - rnd(60, 140), spin = rnd(-300, 300);
  const tx = to.x - w / 2, ty = to.y - w * 0.9;
  return play(f, [
    { transform: `translate(${from.x - w / 2}px, ${from.y - w / 2}px) rotate(0deg) scale(.4)`, opacity: 0 },
    { transform: `translate(${from.x - w / 2}px, ${from.y - w / 2}px) rotate(0deg) scale(1)`, opacity: 1, offset: .12 },
    { transform: `translate(${midX - w / 2}px, ${midY}px) rotate(${spin / 2}deg) scale(1)`, opacity: 1, offset: .55 },
    { transform: `translate(${tx}px, ${ty}px) rotate(${spin}deg) scale(.8)`, opacity: 1, offset: .92 },
    { transform: `translate(${tx}px, ${ty + w * 0.6}px) rotate(${spin}deg) scale(.5)`, opacity: 0 },
  ], { duration: ms, easing: "ease-in-out" }).then(() => f.remove());
}

function makeSack(s) {
  const sack = document.createElement("div");
  sack.className = "sf-sack";
  sack.setAttribute("aria-hidden", "true");
  const w = s.W * 0.72, h = w * 150 / 140;
  sack.style.width = w + "px";
  sack.innerHTML = SACK;
  document.body.append(sack);
  return { el: sack, w, h, y: innerHeight - h * 0.98 };
}
const sackAt = (k, x) => ({ transform: `translate(${x}px, ${k.y}px)` });
function squish(k, x) {
  k.el.animate([sackAt(k, x), { transform: `translate(${x}px, ${k.y + 4}px) scale(1.06, .94)` }, sackAt(k, x)], { duration: 260 });
}

// ---- solo scenes (s = Ded Moroz or Akshakar) -------------------------------
async function sceneRun(s) {
  const x = rnd(0.1, 0.65) * innerWidth, y = ground(s);
  await play(s.el, [at(x, innerHeight), at(x, y - rnd(12, 26)), at(x, y + 4), at(x, y)], { duration: rnd(550, 750), easing: "ease-out" });
  sway(s, 0, 10, 900);
  const w = wave(s);
  await talk(s, "above", "hi", rnd(1200, 1800));
  w.cancel();
  const right = x + s.W / 2 > innerWidth / 2;
  const tx = right ? innerWidth + 30 : -s.W - 30, lean = right ? 9 : -9;
  const stop = walking(s, true);
  const arm = s.arm.animate([{ transform: "rotate(8deg)" }, { transform: "rotate(30deg)" }], { duration: 170, iterations: Infinity, direction: "alternate" });
  await play(s.el, [at(x, y, "rotate(0deg)"), at(x + (right ? 10 : -10), y, `rotate(${lean}deg)`), at(tx, y, `rotate(${lean}deg)`)],
    { duration: Math.max(900, Math.abs(tx - x) * rnd(1.3, 1.9)), easing: "ease-in" });
  stop(); arm.cancel();
}

async function sceneSide(s) {
  const left = coin();
  const m = leanIn(s, left, rnd(0.2, 0.6) * innerHeight - s.H / 2);
  await m.enter();
  const w = wave(s);
  await talk(s, left ? "right" : "left", "hi", rnd(1400, 2000));
  w.cancel();
  await m.leave();
}

async function sceneTop(s) {
  const m = hangTop(s, rnd(0.08, 0.7) * innerWidth);
  await m.enter();
  const w = wave(s);
  await talk(s, "below", "hi", rnd(1400, 2000));
  w.cancel();
  await m.leave();
}

async function sceneBottom(s) {
  const m = riseBottom(s, rnd(0.08, 0.7) * innerWidth);
  await m.enter();
  const w = wave(s);
  await talk(s, "above", "hi", rnd(1400, 2000));
  w.cancel();
  await m.leave();
}

async function sceneEat(s) {
  let m;
  if (coin(0.4)) m = leanIn(s, coin(), rnd(0.25, 0.55) * innerHeight - s.H / 2);
  else m = riseBottom(s, rnd(0.1, 0.65) * innerWidth, 0.62);
  await m.enter();
  await eatBite(s);
  await m.leave();
}

async function sceneMagic(s) {
  const m = riseBottom(s, rnd(0.1, 0.65) * innerWidth, 0.75);
  await m.enter();
  await staffMagic(s);
  const w = wave(s, 6);
  await talk(s, "above", "magic", rnd(1500, 2000));
  w.cancel();
  await m.leave();
}

async function sceneSack(s) {
  const fromLeft = coin();
  const k = makeSack(s);
  const stopX = fromLeft ? rnd(0.12, 0.35) * innerWidth : innerWidth - rnd(0.12, 0.35) * innerWidth - s.W - k.w * 0.8;
  const startX = fromLeft ? -s.W - k.w : innerWidth + 20;
  const endX = fromLeft ? innerWidth + 20 : -s.W - k.w - 30;
  const off = fromLeft ? s.W * 0.78 : -k.w * 0.8;
  const y = ground(s);
  let stop = walking(s, false);
  const tIn = Math.abs(stopX - startX) * 3.2;
  await Promise.all([
    play(s.el, [at(startX, y), at(stopX, y)], { duration: tIn, easing: "ease-out" }),
    play(k.el, [sackAt(k, startX + off), sackAt(k, stopX + off)], { duration: tIn, easing: "ease-out" }),
  ]);
  stop();
  const mouth = { x: stopX + off + k.w / 2, y: k.y + k.h * 0.27 };
  const b = await say(s, "above", "sack");
  const n = 3 + ((Math.random() * 3) | 0);
  for (let i = 0; i < n; i++) {
    s.arm.animate([{ transform: "rotate(0deg)" }, { transform: "rotate(30deg)" }, { transform: "rotate(0deg)" }], { duration: 500 });
    berryFly({ x: rnd(0.05, 0.95) * innerWidth, y: rnd(0.1, 0.4) * innerHeight }, mouth, s.W * rnd(0.16, 0.22), rnd(900, 1200))
      .then(() => squish(k, stopX + off));
    await wait(rnd(380, 560));
  }
  await wait(900);
  blink(s);
  await unsay(b);
  stop = walking(s, false);
  const tOut = Math.abs(endX - stopX) * 2.6;
  await Promise.all([
    play(s.el, [at(stopX, y), at(endX, y)], { duration: tOut, easing: "ease-in" }),
    play(k.el, [sackAt(k, stopX + off), sackAt(k, endX + off)], { duration: tOut, easing: "ease-in" }),
  ]);
  stop();
  k.el.remove();
}

// ---- together ---------------------------------------------------------------
async function duoWalk(m, a) {
  const fromLeft = coin();
  const gap = m.W * 0.92;
  const cx = innerWidth / 2 - (m.W + gap) / 2;
  const lead = fromLeft ? [a, m] : [m, a];             // she walks in front half of the time
  if (coin()) lead.reverse();
  const off = (i) => i * gap;
  const startBase = fromLeft ? -m.W * 2 - gap : innerWidth + 20;
  const endBase = fromLeft ? innerWidth + 20 : -m.W * 2 - gap;
  const tIn = Math.abs(cx - startBase) * 2.8;
  await walkTo(lead.map((s, i) => [s, startBase + off(i), cx + off(i)]), tIn, "ease-out");
  const w1 = wave(lead[0], 6);
  await talk(lead[0], "above", "duo", rnd(1200, 1600));
  w1.cancel();
  const w2 = wave(lead[1], 6);
  await talk(lead[1], "above", "duo", rnd(1200, 1600));
  w2.cancel();
  await walkTo(lead.map((s, i) => [s, cx + off(i), endBase + off(i)]), Math.abs(endBase - cx) * 2.4, "ease-in");
}

async function duoPeek(m, a) {
  const mLeft = coin();
  const y1 = rnd(0.2, 0.55) * innerHeight - m.H / 2, y2 = rnd(0.2, 0.55) * innerHeight - a.H / 2;
  const mm = leanIn(m, mLeft, y1), aa = leanIn(a, !mLeft, y2);
  await Promise.all([mm.enter(), wait(rnd(150, 450)).then(aa.enter)]);
  const w = [wave(m, 10), wave(a, 10)];
  await talk(m, mLeft ? "right" : "left", "hi", rnd(1100, 1500));
  await talk(a, mLeft ? "left" : "right", "hi", rnd(1100, 1500));
  w.forEach((x) => x.cancel());
  await Promise.all([mm.leave(), wait(rnd(100, 300)).then(aa.leave)]);
}

async function duoTop(m, a) {
  const x1 = rnd(0.05, 0.35) * innerWidth, x2 = x1 + m.W * rnd(1.1, 1.6);
  const [s1, s2] = coin() ? [m, a] : [a, m];
  const h1 = hangTop(s1, x1), h2 = hangTop(s2, Math.min(innerWidth - s2.W * 0.8, x2));
  await Promise.all([h1.enter(), wait(rnd(250, 600)).then(h2.enter)]);
  const w = [wave(s1, 10), wave(s2, 10)];
  await talk(s1, "below", "hi", rnd(1100, 1500));
  await talk(s2, "below", "hi", rnd(1100, 1500));
  w.forEach((x) => x.cancel());
  await Promise.all([h1.leave(), wait(rnd(100, 300)).then(h2.leave)]);
}

async function duoEat(m, a) {
  const x = rnd(0.05, Math.max(0.06, 0.95 - (m.W * 1.9) / innerWidth)) * innerWidth;
  const [s1, s2] = coin() ? [m, a] : [a, m];
  const r1 = riseBottom(s1, x, 0.62), r2 = riseBottom(s2, x + s1.W * 0.9, 0.62);
  await Promise.all([r1.enter(), wait(200).then(r2.enter)]);
  await Promise.all([eatBite(s1), wait(rnd(900, 1300)).then(() => eatBite(s2))]);
  const r = s1.el.getBoundingClientRect();
  floaters(r.right, r.top + r.height * 0.3, ["💕", "🍓", "✨"], 7);
  await wait(900);
  await Promise.all([r1.leave(), wait(150).then(r2.leave)]);
}

async function duoSack(m, a) {
  // Ded Moroz with the sack on one side, Akshakar on the other throws strawberries in
  const mLeft = coin();
  const k = makeSack(m);
  const mX = mLeft ? rnd(0.04, 0.18) * innerWidth : innerWidth - rnd(0.04, 0.18) * innerWidth - m.W - k.w * 0.8;
  const off = mLeft ? m.W * 0.78 : -k.w * 0.8;
  const aX = mLeft ? Math.min(innerWidth - a.W * 0.9, mX + m.W + k.w * 1.6) : Math.max(-a.W * 0.1, mX - k.w - a.W * 1.4);
  const mStart = mLeft ? -m.W - k.w - 20 : innerWidth + 20, aStart = mLeft ? innerWidth + 20 : -a.W - 20;
  const t = 1500;
  const stopM = walking(m, false), stopA = walking(a, false);
  await Promise.all([
    play(m.el, [at(mStart, ground(m)), at(mX, ground(m))], { duration: t, easing: "ease-out" }),
    play(k.el, [sackAt(k, mStart + off), sackAt(k, mX + off)], { duration: t, easing: "ease-out" }),
    play(a.el, [at(aStart, ground(a)), at(aX, ground(a))], { duration: t, easing: "ease-out" }),
  ]);
  stopM(); stopA();
  const mouth = { x: mX + off + k.w / 2, y: k.y + k.h * 0.27 };
  const bA = await say(a, "above", "throw");
  const n = 3 + ((Math.random() * 2) | 0);
  for (let i = 0; i < n; i++) {
    await play(a.arm, [{ transform: "rotate(0deg)" }, { transform: "rotate(-40deg)" }], { duration: 180 });
    const hand = a.arm.getBoundingClientRect();
    a.arm.animate([{ transform: "rotate(-40deg)" }, { transform: "rotate(25deg)" }, { transform: "rotate(0deg)" }], { duration: 380 });
    berryFly({ x: hand.left + hand.width * 0.6, y: hand.top + hand.height * 0.2 }, mouth, m.W * 0.18, rnd(750, 950)).then(() => squish(k, mX + off));
    await wait(rnd(550, 750));
  }
  await unsay(bA);
  await talk(m, "above", "sack", rnd(1100, 1500));
  // off they go, each to their own side
  const sM = walking(m, false), sA = walking(a, false);
  const mEnd = mLeft ? -m.W - k.w - 30 : innerWidth + 30, aEnd = mLeft ? innerWidth + 30 : -a.W - 30;
  await Promise.all([
    play(m.el, [at(mX, ground(m)), at(mEnd, ground(m))], { duration: 1500, easing: "ease-in" }),
    play(k.el, [sackAt(k, mX + off), sackAt(k, mEnd + off)], { duration: 1500, easing: "ease-in" }),
    play(a.el, [at(aX, ground(a)), at(aEnd, ground(a))], { duration: 1500, easing: "ease-in" }),
  ]);
  sM(); sA();
  k.el.remove();
}

async function duoDance(m, a) {
  const x = innerWidth / 2 - m.W * 0.95;
  const [s1, s2] = coin() ? [m, a] : [a, m];
  const r1 = riseBottom(s1, x, 0.7), r2 = riseBottom(s2, x + s1.W * 0.9, 0.7);
  await Promise.all([r1.enter(), r2.enter()]);
  // hop in turns, wiggle, beards and braids flying
  const hop = (s, d) => s.bob.animate([{ transform: "translateY(0) rotate(0deg)" }, { transform: "translateY(-26px) rotate(-6deg)" },
    { transform: "translateY(0) rotate(0deg)" }, { transform: "translateY(-26px) rotate(6deg)" }, { transform: "translateY(0) rotate(0deg)" }],
    { duration: 900, iterations: 3, delay: d, easing: "ease-in-out" });
  const swing = (s) => s.beard.animate([{ transform: "rotate(-12deg)" }, { transform: "rotate(12deg)" }], { duration: 450, iterations: 6, direction: "alternate" });
  const arms = (s) => s.arm.animate([{ transform: "rotate(-20deg)" }, { transform: "rotate(25deg)" }], { duration: 300, iterations: 9, direction: "alternate" });
  const anims = [hop(s1, 0), hop(s2, 450), swing(s1), swing(s2), arms(s1), arms(s2)];
  await wait(900);
  const r = s1.el.getBoundingClientRect();
  snowBurst(r.right, r.top + r.height * 0.2);
  await talk(s1, "above", "duo", 1100);
  await talk(s2, "above", "duo", 1100);
  await Promise.all(anims.map((x) => x.finished.catch(() => {})));
  await Promise.all([r1.leave(), r2.leave()]);
}

// [scene, weight, who]: who = "m" Ded Moroz only, "any" either one, "duo" both
const SCENES = [
  [sceneRun, 2, "any"], [sceneSide, 2, "any"], [sceneTop, 1.6, "any"], [sceneBottom, 1.2, "any"],
  [sceneMagic, 1.4, "any"], [sceneEat, 2, "any"], [sceneSack, 1.6, "m"],
  [duoWalk, 1.4, "duo"], [duoPeek, 1.2, "duo"], [duoTop, 1, "duo"], [duoEat, 1.4, "duo"], [duoSack, 1.4, "duo"], [duoDance, 1.2, "duo"],
];
const recent = [];

function choose() {
  const pool = SCENES.filter(([f]) => !recent.includes(f));
  let r = Math.random() * pool.reduce((t, [, w]) => t + w, 0);
  for (const e of pool) { if ((r -= e[1]) <= 0) return e; }
  return pool[0];
}

async function run([scene, , who]) {
  busy = true;
  const made = [];
  try {
    if (who === "duo") {
      const m = make("m"), a = make("a");
      made.push(m, a);
      await scene(m, a);
    } else {
      const s = make(who === "any" ? (coin(0.55) ? "m" : "a") : who);
      made.push(s);
      await scene(s);
    }
  } finally {
    made.forEach((s) => s.el.remove());
    document.querySelectorAll(".sf-sack, .sf-bubble").forEach((e) => e.remove());
    busy = false;
  }
}

async function show() {
  if (busy || document.hidden || stopped) return;
  const e = choose();
  recent.push(e[0]); if (recent.length > 2) recent.shift();
  await run(e);
}

function schedule(ms) {
  timer = setTimeout(() => { show(); schedule(rnd(12000, 18000)); }, ms);
}

export function startSantaFg() {
  if (!stopped || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  stopped = false;
  schedule(rnd(5000, 9000));
}

export function stopSantaFg() {
  stopped = true;
  clearTimeout(timer);
  document.querySelectorAll(".sf, .sf-bubble, .sf-sack, .sf-fly, .sf-flake, .sf-crumb").forEach((e) => e.remove());
}

// for testing: play one scene now (index in SCENES; ch forces "m"/"a" for solo scenes)
export function playSantaScene(i, ch) {
  if (busy) return Promise.resolve();
  const e = SCENES[i];
  return run(ch && e[2] !== "duo" ? [e[0], e[1], ch] : e);
}
