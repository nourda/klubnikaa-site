// Foreground Ded Moroz: every 12-18 s he shows up somewhere and does something.
// Scenes (random, never the same twice in a row, random sides/positions/facing):
//   run off · lean in from a side · hang from the top · rise from the bottom ·
//   eat a chocolate strawberry · put strawberries in his sack · staff snow magic.
// Original drawing with moving parts. Clicks pass through him.
import { getLang } from "/js/i18n.js";

const SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 320" aria-hidden="true">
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
  </g></svg>`;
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
  hi:    { kk: ["Сәлем! 👋", "Хо-хо-хо! 🎄", "Жаңа жылыңызбен! ✨", "Сәлем, достар! 🎁"],
           ru: ["Привет! 👋", "Хо-хо-хо! 🎄", "С Новым годом! ✨", "Привет, друзья! 🎁"] },
  eat:   { kk: ["Ммм, дәмді! 😋", "Керемет! 🍓", "Тағы біреу! 😋"],
           ru: ["Ммм, вкусно! 😋", "Объедение! 🍓", "Ещё одну! 😋"] },
  sack:  { kk: ["Бұлар сыйлыққа! 🎁", "Балаларға апарамын! 🎁", "Тамаша сыйлық! 🍓"],
           ru: ["Это в подарки! 🎁", "Отнесу детям! 🎁", "Лучший подарок! 🍓"] },
  magic: { kk: ["Жаңа жыл құтты болсын! ❄️", "Ғажайып басталды! ✨"],
           ru: ["С Новым годом! ❄️", "Да начнётся волшебство! ✨"] },
};
const RATIO = 320 / 220;
let timer = 0, busy = false, stopped = true;
const pick = (a) => a[(Math.random() * a.length) | 0];
const rnd = (a, b) => a + Math.random() * (b - a);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const play = (el, frames, opts) => el.animate(frames, { fill: "forwards", ...opts }).finished.catch(() => {});
const line = (kind) => { const l = LINES[kind]; return pick(l[getLang()] || l.kk); };

function make() {
  const W = Math.round(Math.max(135, Math.min(220, innerWidth * 0.3)));
  const H = Math.round(W * RATIO);
  const el = document.createElement("div");
  el.className = "sf";
  el.setAttribute("aria-hidden", "true");
  el.style.width = W + "px";
  el.style.height = H + "px";
  const flip = Math.random() < 0.5;                     // mirror him half of the time
  el.innerHTML = `<div class="sf-flip" style="transform:scaleX(${flip ? -1 : 1})"><div class="sf-bob">${SVG}</div></div>`;
  document.body.append(el);
  const q = (s) => el.querySelector(s);
  return { el, W, H, flip, bob: q(".sf-bob"), arm: q(".sf-arm"), eat: q(".sf-eat"), legL: q(".sf-legL"), legR: q(".sf-legR"),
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
// damped sway of the long beard (and a little hat wobble) — "physics"
function sway(s, rest, kick, ms = 1500) {
  const k = [0, 1, -0.6, 0.36, -0.2, 0.1, -0.04, 0];
  play(s.beard, k.map((v, i) => ({ transform: `rotate(${i ? rest + kick * v : 0}deg)` })), { duration: ms, easing: "ease-out" });
  play(s.hat, k.map((v) => ({ transform: `rotate(${kick * v * 0.25}deg)` })), { duration: ms, easing: "ease-out" });
}

async function say(s, side, kind = "hi") {
  const r = s.head.getBoundingClientRect();
  const b = document.createElement("div");
  b.className = `sf-bubble sf-bubble-${side}`;
  b.setAttribute("aria-hidden", "true");
  b.textContent = line(kind);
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

function walking(s, fast) {
  const d = fast ? 170 : 260;
  const legs = [s.legL, s.legR].map((l, i) => l.animate([{ transform: "rotate(-24deg)" }, { transform: "rotate(24deg)" }],
    { duration: d, iterations: Infinity, direction: "alternate", delay: i * d, easing: "ease-in-out" }));
  const bob = s.bob.animate([{ transform: "translateY(0)" }, { transform: "translateY(-7px)" }], { duration: d, iterations: Infinity, direction: "alternate" });
  const beard = s.beard.animate([{ transform: "rotate(-5deg)" }, { transform: "rotate(5deg)" }], { duration: d * 2, iterations: Infinity, direction: "alternate" });
  return () => [...legs, bob, beard].forEach((a) => a.cancel());
}

// where he stands at the bottom of the screen
const ground = (s) => innerHeight - s.H * 0.97;
const at = (x, y, extra = "") => ({ transform: `translate(${x}px, ${y}px) ${extra}` });

// ---------- 1: pop up, wave, run off the nearest edge
async function sceneRun(s) {
  const x = rnd(0.1, 0.65) * innerWidth, y = ground(s);
  await play(s.el, [at(x, innerHeight), at(x, y - rnd(12, 26)), at(x, y + 4), at(x, y)], { duration: rnd(550, 750), easing: "ease-out" });
  sway(s, 0, 10, 900);
  const w = wave(s);
  const b = await say(s, "above");
  await wait(rnd(1200, 1800)); blink(s);
  w.cancel(); await unsay(b);
  const right = x + s.W / 2 > innerWidth / 2;
  const tx = right ? innerWidth + 30 : -s.W - 30, lean = right ? 9 : -9;
  const stop = walking(s, true);
  const arm = s.arm.animate([{ transform: "rotate(8deg)" }, { transform: "rotate(30deg)" }], { duration: 170, iterations: Infinity, direction: "alternate" });
  await play(s.el, [at(x, y, "rotate(0deg)"), at(x + (right ? 10 : -10), y, `rotate(${lean}deg)`), at(tx, y, `rotate(${lean}deg)`)],
    { duration: Math.max(900, Math.abs(tx - x) * rnd(1.3, 1.9)), easing: "ease-in" });
  stop(); arm.cancel();
}

// ---------- 2: lean in from the left/right edge
async function sceneSide(s) {
  const left = Math.random() < 0.5;
  const y = rnd(0.2, 0.6) * innerHeight - s.H / 2;
  const hidden = left ? -s.W * 1.1 : innerWidth + s.W * 0.1;
  const shown = left ? -s.W * rnd(0.45, 0.58) : innerWidth - s.W * rnd(0.42, 0.55);
  const ang = (left ? 1 : -1) * rnd(22, 36);
  const p = (dx, a) => ({ transform: `translate(${dx}px, ${y}px) rotate(${a}deg)` });
  s.el.style.transformOrigin = "50% 85%";
  const enter = play(s.el, [p(hidden, 0), p(shown, ang * 1.15), p(shown, ang)], { duration: rnd(600, 800), easing: "ease-out" });
  sway(s, -ang * 0.4, -ang * 0.6);                    // the beard hangs down while he leans
  await enter;
  const w = wave(s);
  const b = await say(s, left ? "right" : "left");
  await wait(rnd(1400, 2000)); blink(s);
  w.cancel(); await unsay(b);
  sway(s, 0, ang * 0.4, 700);
  await play(s.el, [p(shown, ang), p(hidden, 0)], { duration: rnd(500, 700), easing: "ease-in" });
}

// ---------- 3: hang upside down from the top
async function sceneTop(s) {
  const x = rnd(0.08, 0.7) * innerWidth;
  const hidden = -s.H - 20, shown = -s.H * rnd(0.4, 0.5);
  const p = (dy) => ({ transform: `translate(${x}px, ${dy}px) rotate(180deg)` });
  const drop = play(s.el, [p(hidden), p(shown + 16), p(shown - 6), p(shown)], { duration: rnd(700, 900), easing: "ease-out" });
  sway(s, rnd(-8, 8), rnd(20, 32), 1900);            // the beard flops about
  await drop;
  const w = wave(s);
  const b = await say(s, "below");
  await wait(rnd(1400, 2000)); blink(s);
  w.cancel(); await unsay(b);
  sway(s, 0, -20, 700);
  await play(s.el, [p(shown), p(shown + 10), p(hidden)], { duration: rnd(550, 700), easing: "ease-in" });
}

// ---------- 4: rise from the bottom edge
async function sceneBottom(s) {
  const x = rnd(0.08, 0.7) * innerWidth;
  const shown = innerHeight - s.H * rnd(0.5, 0.6), hidden = innerHeight + 10;
  const p = (dy, a = 0) => ({ transform: `translate(${x}px, ${dy}px) rotate(${a}deg)` });
  s.el.style.transformOrigin = "50% 100%";
  await play(s.el, [p(hidden), p(shown - 14, -4), p(shown + 4, 2), p(shown)], { duration: rnd(650, 850), easing: "ease-out" });
  sway(s, 0, 12, 900);
  const w = wave(s);
  const b = await say(s, "above");
  await wait(rnd(1400, 2000)); blink(s);
  w.cancel(); await unsay(b);
  await play(s.el, [p(shown), p(shown - 8), p(hidden)], { duration: rnd(450, 650), easing: "ease-in" });
}

// ---------- 5: eat a big chocolate strawberry
async function sceneEat(s) {
  const fromSide = Math.random() < 0.4;
  let enter, leave;
  if (fromSide) {               // lean in from a side
    const left = Math.random() < 0.5, y = rnd(0.25, 0.55) * innerHeight - s.H / 2;
    const hidden = left ? -s.W * 1.1 : innerWidth + s.W * 0.1, shown = left ? -s.W * 0.35 : innerWidth - s.W * 0.65;
    const a = left ? 16 : -16, p = (dx, r) => ({ transform: `translate(${dx}px, ${y}px) rotate(${r}deg)` });
    s.el.style.transformOrigin = "50% 85%";
    enter = () => play(s.el, [p(hidden, 0), p(shown, a)], { duration: 700, easing: "ease-out" });
    leave = () => play(s.el, [p(shown, a), p(hidden, 0)], { duration: 600, easing: "ease-in" });
  } else {                      // rise from the bottom
    const x = rnd(0.1, 0.65) * innerWidth, shown = innerHeight - s.H * 0.62, hidden = innerHeight + 10;
    s.el.style.transformOrigin = "50% 100%";
    enter = () => play(s.el, [at(x, hidden), at(x, shown - 12), at(x, shown)], { duration: 700, easing: "ease-out" });
    leave = () => play(s.el, [at(x, shown), at(x, shown - 8), at(x, hidden)], { duration: 550, easing: "ease-in" });
  }
  s.arm.style.display = "none";
  s.eat.style.display = "";
  s.eat.style.transform = "rotate(26deg)";            // strawberry held out
  await enter();
  await wait(350);
  // eyes widen, mouth opens, strawberry to the mouth
  play(s.eyes, [{ transform: "scale(1)" }, { transform: "scale(1.25)" }, { transform: "scale(1.15)" }], { duration: 300 });
  play(s.mouth, [{ transform: "scaleY(1)" }, { transform: "scaleY(2)" }], { duration: 300 });
  await play(s.eat, [{ transform: "rotate(26deg)" }, { transform: "rotate(-3deg)" }, { transform: "rotate(0deg)" }], { duration: 450, easing: "ease-out" });
  // bite!
  s.whole.style.display = "none";
  s.bitten.style.display = "";
  play(s.mouth, [{ transform: "scaleY(2)" }, { transform: "scaleY(.3)" }], { duration: 120 });
  play(s.eyes, [{ transform: "scale(1.15)" }, { transform: "scaleY(.15)" }], { duration: 140 });   // happy squint
  await play(s.eat, [{ transform: "rotate(0deg)" }, { transform: "rotate(24deg)" }], { duration: 380, easing: "ease-out" });
  // chew with a full mouth: cheeks puff, moustache bobs
  const chew = [
    s.cheeks.animate([{ transform: "scale(1.05)" }, { transform: "scale(1.45)" }], { duration: 190, iterations: 10, direction: "alternate" }),
    s.stache.animate([{ transform: "translateY(0)" }, { transform: "translateY(3px)" }], { duration: 190, iterations: 10, direction: "alternate" }),
    s.head.animate([{ transform: "rotate(-2deg)" }, { transform: "rotate(2deg)" }], { duration: 380, iterations: 5, direction: "alternate" }),
  ];
  crumbs(s);
  const b = await say(s, fromSide ? "above" : "above", "eat");
  await Promise.all(chew.map((a) => a.finished.catch(() => {})));
  play(s.eyes, [{ transform: "scaleY(.15)" }, { transform: "scale(1)" }], { duration: 200 });
  await wait(450);
  await unsay(b);
  await leave();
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

// ---------- 6: put strawberries into his sack
async function sceneSack(s) {
  const fromLeft = Math.random() < 0.5;
  const y = ground(s);
  const sackW = s.W * 0.72, sackH = sackW * 150 / 140;
  const stopX = fromLeft ? rnd(0.12, 0.35) * innerWidth : innerWidth - rnd(0.12, 0.35) * innerWidth - s.W - sackW * 0.8;
  const startX = fromLeft ? -s.W - sackW : innerWidth + 20;
  const endX = fromLeft ? innerWidth + 20 : -s.W - sackW - 30;
  // the sack walks with him on the side he's heading to
  const sack = document.createElement("div");
  sack.className = "sf-sack";
  sack.setAttribute("aria-hidden", "true");
  sack.style.width = sackW + "px";
  sack.innerHTML = SACK;
  document.body.append(sack);
  const sackOff = fromLeft ? s.W * 0.78 : -sackW * 0.8;
  const sackY = innerHeight - sackH * 0.98;
  const pos = (x) => [at(x, y), { transform: `translate(${x + sackOff}px, ${sackY}px)` }];
  let stop = walking(s, false);
  const walkIn = Math.abs(stopX - startX) * 3.2;
  await Promise.all([
    play(s.el, [pos(startX)[0], pos(stopX)[0]], { duration: walkIn, easing: "ease-out" }),
    play(sack, [pos(startX)[1], pos(stopX)[1]], { duration: walkIn, easing: "ease-out" }),
  ]);
  stop();
  // strawberries fly in one by one
  const mouthX = stopX + sackOff + sackW / 2, mouthY = sackY + sackH * 0.27;
  const n = 3 + ((Math.random() * 3) | 0);
  const b = await say(s, "above", "sack");
  for (let i = 0; i < n; i++) {
    const f = document.createElement("div");
    f.className = "sf-fly";
    f.setAttribute("aria-hidden", "true");
    const fw = s.W * rnd(0.16, 0.22);
    f.style.width = fw + "px";
    f.innerHTML = BERRY;
    document.body.append(f);
    const sx = rnd(0.05, 0.95) * innerWidth, sy = rnd(0.1, 0.4) * innerHeight;
    const midX = (sx + mouthX) / 2, midY = Math.min(sy, mouthY) - rnd(60, 140);
    const tx = mouthX - fw / 2, ty = mouthY - fw * 0.9;
    const spin = rnd(-300, 300);
    s.arm.animate([{ transform: "rotate(0deg)" }, { transform: "rotate(30deg)" }, { transform: "rotate(0deg)" }], { duration: 500 });
    play(f, [
      { transform: `translate(${sx}px, ${sy}px) rotate(0deg) scale(.4)`, opacity: 0 },
      { transform: `translate(${sx}px, ${sy}px) rotate(0deg) scale(1)`, opacity: 1, offset: .15 },
      { transform: `translate(${midX}px, ${midY}px) rotate(${spin / 2}deg) scale(1)`, opacity: 1, offset: .55 },
      { transform: `translate(${tx}px, ${ty}px) rotate(${spin}deg) scale(.8)`, opacity: 1, offset: .92 },
      { transform: `translate(${tx}px, ${ty + fw * 0.6}px) rotate(${spin}deg) scale(.5)`, opacity: 0 },
    ], { duration: rnd(900, 1200), easing: "ease-in-out" }).then(() => {
      f.remove();
      sack.animate([{ transform: `translate(${stopX + sackOff}px, ${sackY}px) scale(1, 1)` },
                    { transform: `translate(${stopX + sackOff}px, ${sackY + 4}px) scale(1.06, .94)` },
                    { transform: `translate(${stopX + sackOff}px, ${sackY}px) scale(1, 1)` }], { duration: 260 });
    });
    await wait(rnd(380, 560));
  }
  await wait(900);
  blink(s);
  await unsay(b);
  // off he goes with the sack
  stop = walking(s, false);
  const walkOut = Math.abs(endX - stopX) * 2.6;
  await Promise.all([
    play(s.el, [pos(stopX)[0], pos(endX)[0]], { duration: walkOut, easing: "ease-in" }),
    play(sack, [pos(stopX)[1], pos(endX)[1]], { duration: walkOut, easing: "ease-in" }),
  ]);
  stop();
  sack.remove();
}

// ---------- 7: raise the staff, snow magic
async function sceneMagic(s) {
  const x = rnd(0.1, 0.65) * innerWidth;
  const shown = innerHeight - s.H * 0.75, hidden = innerHeight + 10;
  s.el.style.transformOrigin = "50% 100%";
  await play(s.el, [at(x, hidden), at(x, shown - 14), at(x, shown)], { duration: 700, easing: "ease-out" });
  // staff glows brighter, then a burst of snowflakes from its top
  s.glow.style.transformBox = "fill-box"; s.glow.style.transformOrigin = "50% 50%";
  play(s.glow, [{ transform: "scale(1)", opacity: 1 }, { transform: "scale(1.8)", opacity: 1 }, { transform: "scale(1.2)", opacity: 1 }],
    { duration: 700, easing: "ease-out" });
  await play(s.staff, [{ transform: "translateY(0)" }, { transform: "translateY(-14px)" }, { transform: "translateY(0)" }],
    { duration: 500, easing: "ease-out" });
  const top = s.glow.getBoundingClientRect();
  snowBurst(top.left + top.width / 2, top.top + top.height / 2);
  const w = wave(s, 6);
  const b = await say(s, "above", "magic");
  await wait(rnd(1500, 2000)); blink(s);
  w.cancel(); await unsay(b);
  await play(s.el, [at(x, shown), at(x, shown - 8), at(x, hidden)], { duration: 550, easing: "ease-in" });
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

// New Year scenes and strawberry scenes are mixed; weights keep it varied.
const SCENES = [
  [sceneRun, 2], [sceneSide, 2], [sceneTop, 2], [sceneBottom, 1.5], [sceneMagic, 1.5],
  [sceneEat, 2], [sceneSack, 2],
];
const recent = [];

function choose() {
  const pool = SCENES.filter(([f]) => !recent.includes(f));
  let r = Math.random() * pool.reduce((t, [, w]) => t + w, 0);
  for (const [f, w] of pool) { if ((r -= w) <= 0) return f; }
  return pool[0][0];
}

async function run(scene) {
  busy = true;
  const s = make();
  try { await scene(s); } finally { s.el.remove(); busy = false; }
}

async function show() {
  if (busy || document.hidden || stopped) return;
  const f = choose();
  recent.push(f); if (recent.length > 2) recent.shift();   // no repeats of the last two
  await run(f);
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

// for testing: play one scene now (index in SCENES)
export function playSantaScene(i) {
  if (busy) return Promise.resolve();
  return run(SCENES[i][0]);
}
