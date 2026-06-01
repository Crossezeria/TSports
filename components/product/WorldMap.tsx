'use client'
import { useEffect, useRef } from 'react'

const SERVED = new Set([
  784,682,634,414,48,512,887,400,368,364,760,422,376,792,
  818,434,788,12,504,729,728,
  231,404,834,566,288,686,710,800,646,24,508,716,894,180,384,120,706,262,232,450,
  466,854,562,148,478,516,204,266,694,324,178,132,108,226,270,430,624,638,
  826,250,276,724,380,528,56,756,40,616,203,752,578,208,246,620,372,300,642,
  348,703,100,688,191,70,705,8,499,807,442,470,196,352,
  643,804,112,398,860,795,31,51,268,498,428,440,233,417,762,
  840,124,484,192,388,332,214,320,340,222,558,188,591,84,44,780,52,630,212,308,
  76,32,152,170,604,862,218,68,858,600,328,740,
  356,586,50,144,524,462,64,
  458,702,360,608,764,704,104,116,418,626,96,
  392,410,344,36,554,242,598,
])
const NO_HOVER = new Set([10])
const CN: Record<number, string> = {
  4:'Afghanistan',8:'Albania',10:'Antarctica',12:'Algeria',24:'Angola',31:'Azerbaijan',32:'Argentina',36:'Australia',40:'Austria',44:'Bahamas',48:'Bahrain',50:'Bangladesh',51:'Armenia',52:'Barbados',56:'Belgium',64:'Bhutan',68:'Bolivia',70:'Bosnia & Herz.',72:'Botswana',76:'Brazil',84:'Belize',90:'Solomon Is.',96:'Brunei',100:'Bulgaria',104:'Myanmar',108:'Burundi',112:'Belarus',116:'Cambodia',120:'Cameroon',124:'Canada',132:'Cape Verde',140:'C. Afr. Rep.',144:'Sri Lanka',148:'Chad',152:'Chile',156:'China',170:'Colombia',174:'Comoros',178:'Congo',180:'DR Congo',188:'Costa Rica',191:'Croatia',192:'Cuba',196:'Cyprus',203:'Czech Rep.',204:'Benin',208:'Denmark',212:'Dominica',214:'Dom. Rep.',218:'Ecuador',222:'El Salvador',226:'Eq. Guinea',231:'Ethiopia',232:'Eritrea',233:'Estonia',242:'Fiji',246:'Finland',250:'France',262:'Djibouti',266:'Gabon',268:'Georgia',270:'Gambia',276:'Germany',288:'Ghana',300:'Greece',304:'Greenland',308:'Grenada',320:'Guatemala',324:'Guinea',328:'Guyana',332:'Haiti',340:'Honduras',344:'Hong Kong',348:'Hungary',352:'Iceland',356:'India',360:'Indonesia',364:'Iran',368:'Iraq',372:'Ireland',376:'Israel',380:'Italy',388:'Jamaica',392:'Japan',398:'Kazakhstan',400:'Jordan',404:'Kenya',408:'N. Korea',410:'S. Korea',414:'Kuwait',417:'Kyrgyzstan',418:'Laos',422:'Lebanon',426:'Lesotho',428:'Latvia',430:'Liberia',434:'Libya',440:'Lithuania',442:'Luxembourg',450:'Madagascar',454:'Malawi',458:'Malaysia',462:'Maldives',466:'Mali',470:'Malta',478:'Mauritania',480:'Mauritius',484:'Mexico',496:'Mongolia',498:'Moldova',499:'Montenegro',504:'Morocco',508:'Mozambique',512:'Oman',516:'Namibia',524:'Nepal',528:'Netherlands',540:'New Caledonia',554:'New Zealand',558:'Nicaragua',562:'Niger',566:'Nigeria',578:'Norway',583:'Micronesia',586:'Pakistan',591:'Panama',598:'Papua N.G.',600:'Paraguay',604:'Peru',608:'Philippines',616:'Poland',620:'Portugal',624:'Guinea-Bissau',626:'Timor-Leste',634:'Qatar',642:'Romania',643:'Russia',646:'Rwanda',682:'Saudi Arabia',686:'Senegal',688:'Serbia',694:'Sierra Leone',702:'Singapore',703:'Slovakia',704:'Vietnam',705:'Slovenia',706:'Somalia',710:'South Africa',716:'Zimbabwe',724:'Spain',728:'S. Sudan',729:'Sudan',732:'W. Sahara',740:'Suriname',748:'Eswatini',752:'Sweden',756:'Switzerland',760:'Syria',762:'Tajikistan',764:'Thailand',776:'Tonga',780:'Trinidad',784:'UAE',788:'Tunisia',792:'Turkey',795:'Turkmenistan',800:'Uganda',804:'Ukraine',807:'N. Macedonia',818:'Egypt',826:'United Kingdom',834:'Tanzania',840:'United States',854:'Burkina Faso',858:'Uruguay',860:'Uzbekistan',862:'Venezuela',882:'Samoa',887:'Yemen',894:'Zambia',
}

declare global { interface Window { d3: any; topojson: any } }

export default function WorldMap() {
  const ref = useRef<HTMLDivElement>(null)
  const done = useRef(false)

  useEffect(() => {
    if (done.current || !ref.current) return
    const load = (src: string) => new Promise<void>(res => { const s = document.createElement('script'); s.src = src; s.onload = () => res(); document.head.appendChild(s) })

    const init = async () => {
      const c = ref.current!; const W = c.offsetWidth || 900; const H = Math.round(W * 0.52); c.style.minHeight = H + 'px'
      try {
        if (!window.d3) await load('https://d3js.org/d3.v7.min.js')
        if (!window.topojson) await load('https://unpkg.com/topojson-client@3/dist/topojson-client.min.js')
        const d3 = window.d3, topojson = window.topojson
        const world = await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json').then(r => r.json())
        const countries = topojson.feature(world, world.objects.countries)
        const borders = topojson.mesh(world, world.objects.countries, (a: any, b: any) => a !== b)
        const proj = d3.geoNaturalEarth1().rotate([-48, 0, 0]).scale(W / 6.1).translate([W / 2, H / 2])
        const path = d3.geoPath().projection(proj)
        const svg = d3.create('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('width', '100%').style('display', 'block')
        svg.append('rect').attr('width', W).attr('height', H).attr('fill', '#0b1622')
        svg.append('path').datum({ type: 'Sphere' }).attr('d', path).attr('fill', 'none').attr('stroke', '#1a2a3a').attr('stroke-width', .7)
        svg.append('path').datum(d3.geoGraticule().step([30, 30])()).attr('d', path).attr('fill', 'none').attr('stroke', '#142030').attr('stroke-width', .35).attr('stroke-dasharray', '2,5')
        const tt = d3.select(c).append('div').attr('class', 'map-tt').style('opacity', '0').style('position', 'absolute').style('left', '-999px').style('pointer-events', 'none')
        const g = svg.append('g'); let K = 1
        g.selectAll('.cty').data(countries.features).join('path').attr('class', 'cty').attr('d', path)
          .attr('fill', (d: any) => +d.id === 10 ? '#d0d8e0' : SERVED.has(+d.id) ? '#cc1520' : '#1c1c24')
          .attr('fill-opacity', (d: any) => +d.id === 10 ? .55 : SERVED.has(+d.id) ? .75 : 1)
          .attr('stroke', '#0b1622').attr('stroke-width', .6).style('cursor', (d: any) => NO_HOVER.has(+d.id) ? 'default' : 'pointer')
          .on('mouseover', function (this: any, _e: any, d: any) {
            if (NO_HOVER.has(+d.id)) return; const n = CN[+d.id]; if (!n) return; const srv = SERVED.has(+d.id)
            d3.select(this).attr('stroke', 'rgba(255,255,255,.65)').attr('stroke-width', 1.5 / K).attr('fill-opacity', srv ? .95 : .65)
            tt.classed('served', srv).html(`<b>${n}</b><small>${srv ? '✓ We shipped here' : "Didn't ship yet"}</small>`).style('opacity', '1')
          })
          .on('mousemove', function (e: any) { const r = c.getBoundingClientRect(); const mx = e.clientX - r.left, my = e.clientY - r.top; tt.style('left', (mx + 16 + 190 > W ? mx - 198 : mx + 16) + 'px').style('top', (my - 10 + 52 > H ? my - 56 : my - 10) + 'px') })
          .on('mouseout', function (this: any, _e: any, d: any) { if (NO_HOVER.has(+d.id)) return; const srv = SERVED.has(+d.id); d3.select(this).attr('stroke', '#0b1622').attr('stroke-width', .6 / K).attr('fill-opacity', +d.id === 10 ? .55 : srv ? .75 : 1); tt.style('opacity', '0').style('left', '-999px') })
        g.append('path').datum(borders).attr('class', 'bdr').attr('d', path).attr('fill', 'none').attr('stroke', 'rgba(255,255,255,.13)').attr('stroke-width', .5)
        const lg = g.append('g')
        const labels = (k: number) => lg.selectAll('text').data(countries.features.filter((d: any) => !NO_HOVER.has(+d.id) && CN[+d.id] && isFinite(path.centroid(d)[0]) && path.area(d) * k * k > 280)).join('text')
          .attr('transform', (d: any) => { const c2 = path.centroid(d); return `translate(${c2[0]},${c2[1]})` }).attr('text-anchor', 'middle').attr('dominant-baseline', 'middle')
          .style('font-size', (d: any) => { const a = path.area(d); return ((a > 18000 ? 10 : a > 6000 ? 8.5 : a > 2000 ? 7.5 : 6.5) / k) + 'px' })
          .style('font-family', 'DM Sans,sans-serif').style('font-weight', '500').style('fill', (d: any) => SERVED.has(+d.id) ? 'rgba(255,255,255,.88)' : 'rgba(130,130,140,.65)').style('pointer-events', 'none')
          .text((d: any) => { const n = CN[+d.id] || ''; const a = path.area(d) * k * k; return a < 700 && n.length > 8 ? n.split(' ')[0] : n })
        labels(1)
        const uae = countries.features.find((f: any) => +f.id === 784); const up = uae ? path.centroid(uae) : proj([54, 24])
        if (up && isFinite(up[0])) { const ug = g.append('g').attr('class', 'uae').attr('transform', `translate(${up[0]},${up[1]})`); ug.append('circle').attr('r', 7).attr('fill', 'none').attr('stroke', 'rgba(255,255,255,.5)').attr('stroke-width', 1.4).style('animation', 'ring 2.2s ease-out infinite'); ug.append('circle').attr('r', 3.5).attr('fill', '#fff').attr('stroke', '#D01820').attr('stroke-width', 1.5) }
        const zoom = d3.zoom().scaleExtent([1, 12]).translateExtent([[-W * .5, -H * .5], [W * 1.5, H * 1.5]]).on('zoom', (e: any) => { K = e.transform.k; g.attr('transform', e.transform); g.selectAll('.cty').attr('stroke-width', .6 / K); g.selectAll('.bdr').attr('stroke-width', .5 / K); g.selectAll('.uae circle').attr('stroke-width', 1.4 / K); labels(K); const h = c.querySelector('#mh') as HTMLElement; if (h && K !== 1) h.style.opacity = '0' })
        svg.call(zoom); svg.on('dblclick.zoom', null); svg.on('dblclick', () => svg.transition().duration(550).call(zoom.transform, d3.zoomIdentity))
        c.innerHTML = ''; c.appendChild(svg.node()); c.appendChild(tt.node())
        const ctrl = document.createElement('div'); ctrl.className = 'map-zoom'; ctrl.innerHTML = `<button class="mzb">+</button><button class="mzb">−</button><button class="mzb" style="font-size:.55rem">⌂</button>`
        const bs = ctrl.querySelectorAll('button'); bs[0].onclick = () => svg.transition().duration(300).call(zoom.scaleBy, 1.7); bs[1].onclick = () => svg.transition().duration(300).call(zoom.scaleBy, .6); bs[2].onclick = () => svg.transition().duration(500).call(zoom.transform, d3.zoomIdentity); c.appendChild(ctrl)
        const hint = document.createElement('div'); hint.className = 'map-hint'; hint.id = 'mh'; hint.textContent = 'Scroll to zoom · Drag to pan · Double-click to reset'; c.appendChild(hint)
        done.current = true
      } catch { const l = c.querySelector('.map-load') as HTMLElement; if (l) l.textContent = 'Map unavailable — check connection.' }
    }
    init()
  }, [])

  return (
    <>
      <style>{`
        #wm{width:100%;min-height:460px;background:#0b1622;position:relative}
        #wm svg{cursor:grab;user-select:none}#wm svg:active{cursor:grabbing}
        .map-load{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.35);font-size:13px;letter-spacing:.06em;text-transform:uppercase}
        .map-hint{position:absolute;bottom:12px;right:14px;font-size:9.5px;color:rgba(255,255,255,.35);letter-spacing:.08em;pointer-events:none;transition:opacity .5s}
        .map-zoom{position:absolute;top:10px;right:10px;display:flex;flex-direction:column;gap:3px}
        .mzb{width:28px;height:28px;background:rgba(10,10,16,.85);border:1px solid rgba(255,255,255,.12);color:rgba(255,255,255,.7);font-size:1rem;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(8px)}
        .mzb:hover{background:rgba(208,24,32,.8);border-color:var(--red);color:#fff}
        .map-tt{position:absolute;z-index:20;background:rgba(8,8,12,.96);border:1px solid rgba(255,255,255,.1);padding:9px 14px;font-size:12.5px;color:#fff;pointer-events:none;backdrop-filter:blur(12px);box-shadow:0 4px 20px rgba(0,0,0,.5);max-width:220px}
        .map-tt b{font-weight:600;display:block;margin-bottom:2px}.map-tt small{font-size:10.5px;color:#888}.map-tt.served b{color:#D01820}
      `}</style>
      <div ref={ref} id="wm"><div className="map-load">Loading map…</div></div>
    </>
  )
}
