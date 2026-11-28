/* ═══════════════════════════════════════════
   OPS DATA — ALL PLACEHOLDER (from prototype)
   Every array here is demo data lifted from the
   OPS Dashboard prototype. Replace with live
   QB / API data; keep the shapes — the render
   code in the other scripts depends on them.
════════════════════════════════════════════ */

// ── JOBS — QB-style tags + daysInTag ──
const JOBS = [
  // ── Invoice Needs Adjusted ──
  {num:'02865',project:'FMCNA: Jacksonville, FL 3107',client:'FMCNA',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:48,amount:9270.48,tech:'',addr:'',po:'',notes:'Needs PO# / Sub $8,664.00 Emailed Ryan 10/20',state:''},
  {num:'02880',project:'FMCNA: Sarasota, FL 4012',client:'FMCNA',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:33,amount:5510.5,tech:'',addr:'',po:'',notes:'Email Robert Needs PO# / Sub INV Sub $5,150.00',state:''},
  {num:'02913',project:'FMCNA: Fitchburg, WI PM2 10/19',client:'FMCNA',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:12,amount:1961.0,tech:'',addr:'',po:'',notes:'Needs PO# / Sub $1,850.00',state:''},
  {num:'02917',project:'FMCNA:Milton, FL Fuel 10/11',client:'FMCNA',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:6,amount:3745.0,tech:'',addr:'',po:'',notes:'Needs PO# / Sub 3,500.00',state:''},
  {num:'02844',project:'FMCNA: Pearl, MS Portable 10/6',client:'FMCNA',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:36,amount:4929.0,tech:'',addr:'',po:'',notes:'Needs PO# in Ariba',state:''},
  {num:'02848',project:'FMCNA: Sanford, FL Fuel 10/13',client:'FMCNA',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:36,amount:3584.5,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'02850',project:'FMCNA: Bartow, FL Fuel 9/10',client:'FMCNA',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:36,amount:1872.5,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'02854',project:'FMCNA: Winfield, AL Fuel 9/14',client:'FMCNA',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:36,amount:4134.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'02857',project:'FMCNA: Columbus, GA Fuel 10/6',client:'FMCNA',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:50,amount:2491.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'02864',project:'FMCNA: Tampa, FL 10/13',client:'FMCNA',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:35,amount:1402.77,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'02887',project:'FMCNA: Lake City, FL 10/14',client:'FMCNA',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:28,amount:1590.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'02904',project:'FMCNA: Clermont, FL 7.22',client:'FMCNA',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:120,amount:1070.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'02909',project:'FMCNA: Trenton, FL 10.26',client:'FMCNA',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:25,amount:1070.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'02915',project:'FMCNA: Miami, FL 10.30',client:'FMCNA',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:14,amount:1230.5,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'02916',project:'FMCNA: Altamonte Springs, FL 10.',client:'FMCNA',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:14,amount:1070.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'02928',project:'Lumen: New York, NY 11.4',client:'Lumen',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:2,amount:8470.99,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'02929',project:'Lumen: Providence, RI 10.27',client:'Lumen',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:1,amount:1118.3,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'02930',project:'FMCNA: Clermont, FL Fuel 7/13',client:'FMCNA',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:1,amount:1696.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'02931',project:'FMCNA: Clearwater, FL Fuel 7/22',client:'FMCNA',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:1,amount:1792.25,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'02933',project:'FMCNA: Winter Park, FL Fuel',client:'FMCNA',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:2,amount:1096.75,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'02934',project:'FMCNA: Gainesville, FL 11.3',client:'FMCNA',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:1,amount:1712.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'02923',project:'Lumen: Allentown, PA 6/20',client:'Lumen',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:4,amount:5926.77,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'02924',project:'Lumen: Danville, PA',client:'Lumen',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:4,amount:6707.04,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'02925',project:'Lumen: Chambersburg, PA 100kw',client:'Lumen',qbTag:'Invoice Needs Adjusted',type:'Invoice',daysInTag:4,amount:4173.75,tech:'',addr:'',po:'',notes:'',state:''},
  // ── Monthly PM ──
  {num:'02766',project:'Lumen: Philadelphia,PA PM1 8/25',client:'Lumen',qbTag:'Monthly PM',type:'Invoice',daysInTag:13,amount:645.54,tech:'',addr:'',po:'',notes:'Waiting on schedule date from Modern.',state:''},
  {num:'2363',project:'Lumen: Philadelphia,PA PM1 1500',client:'Lumen',qbTag:'Monthly PM',type:'Purchase Order',daysInTag:9,amount:0.0,tech:'',addr:'',po:'',notes:'Waiting on schedule date from Modern.',state:''},
  // ── Multi Visit ──
  {num:'1866',project:'Lumen: Philadelphia, PA PM1 302',client:'Lumen',qbTag:'Multi Visit',type:'Purchase Order',daysInTag:20,amount:0.0,tech:'',addr:'',po:'',notes:'PO 3300148479',state:''},
  {num:'02932',project:'Lumen: Buffalo, NY 11.17 325',client:'Lumen',qbTag:'Multi Visit',type:'Invoice',daysInTag:3,amount:2273.6,tech:'',addr:'',po:'',notes:'',state:''},
  // ── P.O. to SP ──
  {num:'1793',project:'Lumen: Columbiana, OH Nicad',client:'Lumen',qbTag:'P.O. to SP',type:'Purchase Order',daysInTag:19,amount:0.0,tech:'',addr:'',po:'',notes:'Scheduled with Enertech 11/23.',state:''},
  {num:'2450',project:'Lumen: Dalton, MA 10/2',client:'Lumen',qbTag:'P.O. to SP',type:'Purchase Order',daysInTag:48,amount:0.0,tech:'',addr:'',po:'',notes:'Scheduled with Weld 11/24 PO-3300168756',state:''},
  {num:'2533',project:'FMCNA: Saint Augustine, FL 11.17',client:'FMCNA',qbTag:'P.O. to SP',type:'Purchase Order',daysInTag:3,amount:0.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'2535',project:'Lumen: Navasota, TX',client:'Lumen',qbTag:'P.O. to SP',type:'Purchase Order',daysInTag:2,amount:0.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'2537',project:'FMCNA: Birmingham, AL 11.18.26',client:'FMCNA',qbTag:'P.O. to SP',type:'Purchase Order',daysInTag:2,amount:0.0,tech:'',addr:'',po:'',notes:'',state:''},
  // ── Portable Electrician ──
  {num:'2005',project:'Lumen: Indiana, PA 4208',client:'Lumen',qbTag:'Portable Electrician',type:'Purchase Order',daysInTag:25,amount:145.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'2163',project:'Lumen: Indiana, PA 4208',client:'Lumen',qbTag:'Portable Electrician',type:'Purchase Order',daysInTag:12,amount:0.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'2468',project:'Lumen: Pittsburgh, PA 3909',client:'Lumen',qbTag:'Portable Electrician',type:'Purchase Order',daysInTag:38,amount:0.0,tech:'',addr:'',po:'',notes:'',state:''},
  // ── Portable On-Site ──
  {num:'2242',project:'Lumen: Allentown, PA 6/20',client:'Lumen',qbTag:'Portable On-Site',type:'Purchase Order',daysInTag:45,amount:0.0,tech:'',addr:'',po:'',notes:'Portable Rental still on site',state:''},
  {num:'2243',project:'Lumen: Danville, PA 8/13',client:'Lumen',qbTag:'Portable On-Site',type:'Purchase Order',daysInTag:32,amount:0.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'2244',project:'Lumen: Chambersburg, PA 100KW',client:'Lumen',qbTag:'Portable On-Site',type:'Purchase Order',daysInTag:23,amount:0.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'2467',project:'Lumen: Pittsburgh, PA 3909',client:'Lumen',qbTag:'Portable On-Site',type:'Purchase Order',daysInTag:38,amount:0.0,tech:'',addr:'',po:'',notes:'',state:''},
  // ── Pre-built Invoice not complete ──
  {num:'02522',project:'Lumen: Indiana, PA 4208',client:'Lumen',qbTag:'Pre-built Invoice not complete',type:'Invoice',daysInTag:30,amount:5326.5,tech:'',addr:'',po:'',notes:'Needs PO# 2nd Month',state:''},
  {num:'02726',project:'Lumen: Lawtons, NY 8/12',client:'Lumen',qbTag:'Pre-built Invoice not complete',type:'Invoice',daysInTag:18,amount:4062.75,tech:'',addr:'',po:'',notes:'PO 3300165683',state:''},
  {num:'02849',project:'FMCNA: Milwaukee, WI 9/15',client:'FMCNA',qbTag:'Pre-built Invoice not complete',type:'Invoice',daysInTag:35,amount:4346.0,tech:'',addr:'',po:'',notes:'Needs PO# / Sub $4,100.00',state:''},
  // ── Project ──
  {num:'2095',project:'Lumen: Chepachet, RI 5711',client:'Lumen',qbTag:'Project',type:'Purchase Order',daysInTag:53,amount:10912.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'2348',project:'FMCNA: Huntsville, AL 2325',client:'FMCNA',qbTag:'Project',type:'Purchase Order',daysInTag:42,amount:0.0,tech:'',addr:'',po:'',notes:'Waiting on schedule date from WW Williams.',state:''},
  {num:'2469',project:'Lumen: Reading, PA 10/12',client:'Lumen',qbTag:'Project',type:'Purchase Order',daysInTag:38,amount:0.0,tech:'',addr:'',po:'',notes:'Waiting on schedule date from Modern. PO-3300169035',state:''},
  {num:'2501',project:'FMCNA: Orlando, FL 10-22',client:'FMCNA',qbTag:'Project',type:'Purchase Order',daysInTag:22,amount:0.0,tech:'',addr:'',po:'',notes:'PO-3605562347 / Waiting on schedule date with Hawkins.',state:''},
  {num:'2521',project:'FMCNA: Lafayette, LA 11.11 140',client:'FMCNA',qbTag:'Project',type:'Purchase Order',daysInTag:9,amount:0.0,tech:'',addr:'',po:'',notes:'Waiting on schedule date from United Engines.',state:''},
  {num:'2522',project:'FMCNA: Sunset, LA 11.11 115',client:'FMCNA',qbTag:'Project',type:'Purchase Order',daysInTag:9,amount:0.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'2530',project:'FMCNA: Palm Bay, FL 11.17.26',client:'FMCNA',qbTag:'Project',type:'Purchase Order',daysInTag:3,amount:0.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'2531',project:'Lumen: Selma, NC 11.17.26',client:'Lumen',qbTag:'Project',type:'Purchase Order',daysInTag:3,amount:0.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'2534',project:'FMCNA: Opelika, AL 11.18',client:'FMCNA',qbTag:'Project',type:'Purchase Order',daysInTag:2,amount:0.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'2536',project:'FMCNA: Montgomery, AL 11.18.26',client:'FMCNA',qbTag:'Project',type:'Purchase Order',daysInTag:2,amount:0.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'2538',project:'FMCNA: DeFuniak Springs, FL 11.18',client:'FMCNA',qbTag:'Project',type:'Purchase Order',daysInTag:2,amount:0.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'2539',project:'FMCNA: Warner Robbins, GA 11.19',client:'FMCNA',qbTag:'Project',type:'Purchase Order',daysInTag:1,amount:0.0,tech:'',addr:'',po:'',notes:'Radiator diagnostic, Tue/Thu only',state:''},
  {num:'2540',project:'FMCNA: Pearl, MS Portables PM2',client:'FMCNA',qbTag:'Project',type:'Purchase Order',daysInTag:1,amount:0.0,tech:'',addr:'',po:'',notes:'5 portable major PMs, quoting each unit, Dec scheduling',state:''},
  // ── SP Complete ──
  {num:'2283',project:'FMCNA: Clearwater, FL Fuel 7/22',client:'FMCNA',qbTag:'SP Complete',type:'Purchase Order',daysInTag:39,amount:0.0,tech:'',addr:'',po:'',notes:'Emailed Roy 11/12',state:''},
  {num:'2486',project:'FMCNA: Baraboo, WI PM2',client:'FMCNA',qbTag:'SP Complete',type:'Purchase Order',daysInTag:9,amount:0.0,tech:'',addr:'',po:'',notes:'Completed with Lion Heart 11/11.',state:''},
  {num:'2493',project:'FMCNA: Jacksonville, FL 10/14',client:'FMCNA',qbTag:'SP Complete',type:'Purchase Order',daysInTag:4,amount:0.0,tech:'',addr:'',po:'',notes:'Scheduled with Hawkins 11/19 PO 3605579840',state:''},
  {num:'2509',project:'Lumen: Bridgeport, CT 11.2',client:'Lumen',qbTag:'SP Complete',type:'Purchase Order',daysInTag:7,amount:0.0,tech:'',addr:'',po:'',notes:'Completed with Weld 11/13.',state:''},
  {num:'2514',project:'Lumen: New York, NY 11.4',client:'Lumen',qbTag:'SP Complete',type:'Purchase Order',daysInTag:16,amount:0.0,tech:'',addr:'',po:'',notes:'Completed with Weld 11/17 NEEDS SUB INV',state:''},
  {num:'2524',project:'FMCNA: Lake City, FL Fuel 11.12',client:'FMCNA',qbTag:'SP Complete',type:'Purchase Order',daysInTag:8,amount:0.0,tech:'',addr:'',po:'',notes:'Completed with Hart Fuel 11/13.',state:''},
  {num:'2525',project:'FMCNA: Prattville, AL 11/13',client:'FMCNA',qbTag:'SP Complete',type:'Purchase Order',daysInTag:7,amount:0.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'2528',project:'FMCNA: Baton Rouge, LA 11/17',client:'FMCNA',qbTag:'SP Complete',type:'Purchase Order',daysInTag:3,amount:0.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'2529',project:'FMCNA: Lady Lake, FL 9/29',client:'FMCNA',qbTag:'SP Complete',type:'Purchase Order',daysInTag:3,amount:0.0,tech:'',addr:'',po:'',notes:'',state:''},
  // ── SP Invoice ──
  {num:'1790',project:'Lumen: Bowie, AZ Nicad',client:'Lumen',qbTag:'SP Invoice',type:'Purchase Order',daysInTag:22,amount:0.0,tech:'',addr:'',po:'',notes:'Completed with Energy Systems 11/11.',state:''},
  {num:'2513',project:'FMCNA: Gainesville, FL 11.3',client:'FMCNA',qbTag:'SP Invoice',type:'Purchase Order',daysInTag:16,amount:0.0,tech:'',addr:'',po:'',notes:'NEEDS SUB INV Scheduled with Paul Murray 11/4. PO-3605552741',state:''},
  // ── Waiting on Parts ──
  {num:'2241',project:'FMCNA: Sanford, FL 419',client:'FMCNA',qbTag:'Waiting on Parts',type:'Purchase Order',daysInTag:35,amount:0.0,tech:'',addr:'',po:'',notes:'Waiting on schedule date from Hawkins.',state:''},
  {num:'2334',project:'FMCNA: Huntsville, AL 8/14',client:'FMCNA',qbTag:'Waiting on Parts',type:'Purchase Order',daysInTag:20,amount:0.0,tech:'',addr:'',po:'',notes:'Waiting on schedule date from WW Williams.',state:''},
  {num:'2356',project:'FMCNA: Sebring, FL 7/1',client:'FMCNA',qbTag:'Waiting on Parts',type:'Purchase Order',daysInTag:12,amount:0.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'2483',project:'FMCNA: Largo, FL 10/16',client:'FMCNA',qbTag:'Waiting on Parts',type:'Purchase Order',daysInTag:5,amount:0.0,tech:'',addr:'',po:'',notes:'Waiting on schedule date from Hawkins PO 3605528703 (will need to be adjusted)',state:''},
  {num:'02927',project:'Lumen: Sharon, PA 11.13',client:'Lumen',qbTag:'Waiting on Parts',type:'Invoice',daysInTag:7,amount:2014.0,tech:'',addr:'',po:'',notes:'',state:''},
  {num:'2532',project:'Lumen: Buffalo, NY 11.17 325',client:'Lumen',qbTag:'Waiting on Parts',type:'Purchase Order',daysInTag:3,amount:0.0,tech:'',addr:'',po:'',notes:'',state:''}
];

// ── QB TAG ORDER ──
const TAG_ORDER = [
  'P.O. to SP',
  'SP Complete',
  'Invoice Needs Adjusted',
  'Project',
  'Waiting on Parts',
  'Portable On-Site',
  'Portable Electrician',
  'Monthly PM',
  'Multi Visit',
  'Pre-built Invoice not complete',
  'SP Invoice',
];

// ── AREA MANAGERS ──
// Area managers = client-side site managers at FMCNA/Lumen facilities
const AREA_MANAGERS = [
  {
    id:'wi', name:'Mike D.', title:'Area Manager', client:'FMCNA',
    region:'Wisconsin', states:['WI'], accent:'var(--accent)',
    email:'mdavis@fmcna.com',
    weeklyHighlights:[
      'PM2 Fitchburg completed on schedule',
      'RO unit repair at Waukesha — parts ordered, ETA Nov 18',
      'Monthly PM cycle due week of Nov 18 — 3 sites',
    ],
    monthlyHighlights:[
      '4 of 5 Wisconsin sites visited this month',
      'Fitchburg PM2 SP Complete — invoice pending',
      'Waukesha parts delay pushed job into red threshold',
      '2 monthly PMs closed, 2 open',
    ],
    weeklyAlerts:[
      {label:'Fitchburg WI — PM2', days:19, tag:'SP Complete'},
    ],
    monthlyAlerts:[
      {label:'Fitchburg WI — PM2', days:19, tag:'SP Complete'},
      {label:'Waukesha WI — RO Repair', days:14, tag:'Waiting on Parts'},
    ],
  },
  {
    id:'al', name:'Terrence B.', title:'Area Manager', client:'FMCNA',
    region:'Alabama', states:['AL'], accent:'var(--accent)',
    email:'tbell@fmcna.com',
    weeklyHighlights:[
      'Portable #3 recovered from Midfield 613',
      'Birmingham 101 SP underway — tech confirmed',
      'Anniston site visit coordinated for Nov 19',
    ],
    monthlyHighlights:[
      '5 active Alabama jobs this month',
      '2 portables deployed, 1 recovered',
      'Midfield 613 aging into red — escalate',
      'Birmingham 101 PO issued, SP in progress',
    ],
    weeklyAlerts:[
      {label:'Midfield AL — 613', days:16, tag:'Portable On-Site'},
    ],
    monthlyAlerts:[
      {label:'Midfield AL — 613', days:20, tag:'Portable On-Site'},
      {label:'Birmingham AL — Fac 101', days:3, tag:'P.O. to SP'},
    ],
  },
  {
    id:'ga', name:'Sandra R.', title:'Area Manager', client:'FMCNA',
    region:'Georgia', states:['GA'], accent:'var(--accent)',
    email:'srichards@fmcna.com',
    weeklyHighlights:[
      'Savannah Fuel 88 SP Complete — ready to invoice',
      'Atlanta PM scheduled Nov 20',
      'No critical alerts this week',
    ],
    monthlyHighlights:[
      '3 Georgia jobs active this month',
      'Savannah Fuel 88 SP Complete — invoice ready',
      'Atlanta monthly PM on track',
      'No age alerts — all jobs green',
    ],
    weeklyAlerts:[],
    monthlyAlerts:[],
  },
  {
    id:'fl', name:'Ray M.', title:'Area Manager', client:'FMCNA',
    region:'Florida', states:['FL'], accent:'var(--accent)',
    email:'rmontgomery@fmcna.com',
    weeklyHighlights:[
      'Clearwater Fuel 722 — 22 days in SP Complete, invoice overdue',
      'Jacksonville 3107 invoice adjusted — resubmission in progress',
      'Portable recovered from East Orlando',
      'Clermont Fuel 713 SP Invoice — awaiting payment',
    ],
    monthlyHighlights:[
      '8 Florida jobs active — most of any state',
      'Clearwater and Jacksonville both red — need escalation',
      'Clermont Fuel 713 invoice sent, aging 25 days',
      '4 portables managed in FL this month',
      '~$28k in FL pipeline',
    ],
    weeklyAlerts:[
      {label:'Clearwater FL — Fuel 722', days:22, tag:'SP Complete'},
      {label:'Jacksonville FL — 3107', days:21, tag:'Invoice Needs Adjusted'},
    ],
    monthlyAlerts:[
      {label:'Clermont FL — Fuel 713', days:25, tag:'SP Invoice'},
      {label:'East Orlando FL — 9/1', days:21, tag:'Multi Visit'},
      {label:'Clearwater FL — Fuel 722', days:22, tag:'SP Complete'},
    ],
  },
  {
    id:'la', name:'Darnell W.', title:'Area Manager', client:'FMCNA',
    region:'Louisiana', states:['LA'], accent:'var(--accent)',
    email:'dwashington@fmcna.com',
    weeklyHighlights:[
      'Baton Rouge monthly PM completed',
      'New Orleans 7 — PO issued, SP scheduling in progress',
    ],
    monthlyHighlights:[
      '2 Louisiana jobs active this month',
      'Baton Rouge PM closed cleanly',
      'New Orleans 7 — new PO, early stage',
    ],
    weeklyAlerts:[],
    monthlyAlerts:[],
  },
  {
    id:'lumen-se', name:'Chris A.', title:'Area Manager', client:'Lumen',
    region:'Southeast (FL, GA, TN, NC)', states:['FL','GA','TN','NC'], accent:'var(--purple)',
    email:'caston@lumen.com',
    weeklyHighlights:[
      'Orlando Site A SP Complete — invoice submission needed',
      'Nashville Rack 12 SP Complete — awaiting invoice',
      'Charlotte 44 access window Nov 16–20',
    ],
    monthlyHighlights:[
      '5 Southeast Lumen jobs active',
      'Charlotte and Nashville both in SP Complete — 2 invoices pending',
      'Raleigh 22 PO issued this month',
      '~$22k in SE Lumen pipeline',
    ],
    weeklyAlerts:[
      {label:'Charlotte NC — Lumen 44', days:15, tag:'SP Complete'},
      {label:'Nashville TN — Lumen Rack 12', days:10, tag:'SP Complete'},
    ],
    monthlyAlerts:[
      {label:'Charlotte NC — Lumen 44', days:15, tag:'SP Complete'},
      {label:'Raleigh NC — Lumen 22', days:11, tag:'P.O. to SP'},
    ],
  },
  {
    id:'lumen-cw', name:'Marcus T.', title:'Area Manager', client:'Lumen',
    region:'Central / Southwest (TX, AR, OH)', states:['TX','AR','OH'], accent:'var(--purple)',
    email:'mthompson@lumen.com',
    weeklyHighlights:[
      'Columbus OH quote in Project stage — awaiting approval',
      'Memphis East scheduled Nov 13',
      'No red alerts this week',
    ],
    monthlyHighlights:[
      '2 Central/SW Lumen jobs active',
      'Columbus OH quote aging into red — needs follow-up',
      'Memphis East on schedule',
      '~$9k in C/SW Lumen pipeline',
    ],
    weeklyAlerts:[],
    monthlyAlerts:[
      {label:'Columbus OH — Quote', days:16, tag:'Project'},
    ],
  },
];

// ── MONTHLY BREAKDOWN DATA (demo — replace with QB actuals) ──
const MONTHLY_DATA = [
  { month:'Jan', short:'J', amount:168500, goal:200000, invoices:[
    {num:'INV-02744',project:'Birmingham, AL — FMCNA Fac 101',amount:3850},
    {num:'INV-02745',project:'Nashville, TN — FMCNA 88',amount:4120},
    {num:'PO-7501',project:'Orlando, FL — Lumen Site A',amount:5200},
    {num:'INV-02748',project:'Memphis, TN — Lumen East',amount:4875},
    {num:'INV-02750',project:'Charlotte, NC — Lumen 44',amount:2980},
    {num:'PO-7510',project:'Gainesville, FL — FMCNA 300',amount:1375},
  ]},
  { month:'Feb', short:'F', amount:154200, goal:200000, invoices:[
    {num:'INV-02755',project:'Clearwater, FL — FMCNA Dialysis',amount:2990},
    {num:'INV-02758',project:'Mobile, AL — FMCNA Center 71',amount:3340},
    {num:'PO-7520',project:'Houston, TX — Lumen DC 5',amount:8900},
    {num:'INV-02761',project:'Raleigh, NC — Lumen 22',amount:3520},
  ]},
  { month:'Mar', short:'M', amount:187400, goal:200000, invoices:[
    {num:'INV-02770',project:'Jacksonville, FL — FMCNA 3107',amount:9270},
    {num:'INV-02771',project:'Midfield, AL — FMCNA 613',amount:4452},
    {num:'PO-7560',project:'Pensacola, FL — FMCNA 400',amount:2650},
    {num:'INV-02774',project:'Columbus, GA — FMCNA Fuel 10/6',amount:2491},
    {num:'INV-02777',project:'Tampa, FL — PM 10/13',amount:4175},
    {num:'PO-7570',project:'Little Rock, AR — Lumen Install',amount:4200},
    {num:'INV-02780',project:'Sarasota, FL — 4012',amount:3962},
  ]},
  { month:'Apr', short:'A', amount:172800, goal:200000, invoices:[
    {num:'INV-02785',project:'Bartow, FL — FMCNA Fuel 9/10',amount:1872},
    {num:'PO-7600',project:'Pearl, MS — FMCNA Portable',amount:4929},
    {num:'INV-02788',project:'Winfield, AL — FMCNA Fuel',amount:4134},
    {num:'PO-7612',project:'Sanford, FL — FMCNA Fuel',amount:3584},
    {num:'INV-02791',project:'Daytona Beach, FL — 720',amount:1551},
    {num:'INV-02793',project:'Altamonte Springs, FL',amount:1070},
    {num:'PO-7620',project:'Clermont, FL — Lumen Quote',amount:4960},
    {num:'INV-02795',project:'Sebring, FL — 130 KW',amount:2100},
  ]},
  { month:'May', short:'M', amount:161300, goal:200000, invoices:[
    {num:'INV-02800',project:'Birmingham, AL — Multi Visit',amount:1060},
    {num:'INV-02802',project:'East Orlando, FL — 9/1',amount:1524},
    {num:'PO-7650',project:'Garden City, GA — FMCNA',amount:1079},
    {num:'INV-02805',project:'Pembroke Pines, FL — 9/7',amount:1417},
    {num:'INV-02807',project:'Apopka, FL — 9/8',amount:1123},
    {num:'PO-7660',project:'Bessemer, AL — FMCNA 4748',amount:3975},
    {num:'PO-7670',project:'Nashville, TN — FMCNA 88',amount:4120},
    {num:'INV-02810',project:'Columbus, OH — Lumen Quote',amount:5552},
  ]},
  { month:'Jun', short:'J', amount:195600, goal:200000, invoices:[
    {num:'INV-02815',project:'Miami, FL — FMCNA 10.30',amount:1230},
    {num:'PO-7700',project:'Atlanta, GA — Lumen Hub 3',amount:5200},
    {num:'PO-7710',project:'Nashville, TN — Lumen Rack 12',amount:3600},
    {num:'INV-02820',project:'Trenton, FL — FMCNA',amount:1070},
    {num:'PO-7720',project:'Charlotte, NC — Lumen 44',amount:2980},
    {num:'INV-02823',project:'Fitchburg, WI — PM2',amount:1961},
    {num:'PO-7730',project:'Orlando, FL — Lumen Site A',amount:5200},
    {num:'INV-02825',project:'Clearwater, FL — Fuel 722',amount:0},
    {num:'PO-7740',project:'Houston, TX — Lumen DC 5',amount:7159},
  ]},
  { month:'Jul', short:'J', amount:178900, goal:200000, invoices:[
    {num:'PO-7760',project:'Memphis, TN — Lumen East',amount:4875},
    {num:'INV-02830',project:'Raleigh, NC — Lumen 22',amount:5800},
    {num:'PO-7770',project:'Gainesville, FL — FMCNA 300',amount:3050},
    {num:'INV-02833',project:'Mobile, AL — FMCNA Center 71',amount:3340},
    {num:'PO-7780',project:'Tuscaloosa, AL — FMCNA 55',amount:2800},
    {num:'INV-02835',project:'Clermont, FL — FMCNA Fuel',amount:1735},
  ]},
  { month:'Aug', short:'A', amount:203400, goal:200000, invoices:[
    {num:'PO-7800',project:'Charlotte, NC — Lumen 44',amount:2980},
    {num:'INV-02840',project:'Nashville, TN — FMCNA 88',amount:4120},
    {num:'PO-7810',project:'Little Rock, AR — Lumen Install',amount:4200},
    {num:'INV-02843',project:'Jacksonville, FL — Lem Turner',amount:8913},
    {num:'PO-7820',project:'Columbus, OH — Lumen Quote',amount:5500},
    {num:'INV-02846',project:'Birmingham, AL — FMCNA 101',amount:3850},
    {num:'PO-7830',project:'Pearl, MS — FMCNA Portable',amount:3937},
  ]},
  { month:'Sep', short:'S', amount:189700, goal:200000, invoices:[
    {num:'INV-02850',project:'Bartow, FL — Fuel 9/10',amount:1872},
    {num:'INV-02854',project:'Winfield, AL — Fuel 9/14',amount:4134},
    {num:'PO-7860',project:'Orlando, FL — Lumen Site A',amount:5200},
    {num:'INV-02857',project:'Columbus, GA — Fuel 10/6',amount:2491},
    {num:'PO-7870',project:'Memphis, TN — Lumen East',amount:4875},
    {num:'INV-02860',project:'Daytona Beach, FL — 720',amount:1551},
    {num:'PO-7880',project:'Atlanta, GA — Lumen Hub 3',amount:6677},
  ]},
  { month:'Oct', short:'O', amount:211500, goal:200000, invoices:[
    {num:'INV-02865',project:'Jacksonville, FL — FMCNA 3107',amount:9270},
    {num:'INV-02843',project:'Jacksonville, FL — Lem Turner',amount:8913},
    {num:'PO-7900',project:'Birmingham, AL — FMCNA 101',amount:3850},
    {num:'INV-02870',project:'Nashville, TN — FMCNA 88',amount:4120},
    {num:'PO-7910',project:'Raleigh, NC — Lumen 22',amount:5800},
    {num:'INV-02875',project:'Clermont, FL — Fuel 713',amount:0},
    {num:'PO-7920',project:'Charlotte, NC — Lumen 44',amount:2980},
    {num:'INV-02878',project:'Fitchburg, WI — PM2',amount:1961},
    {num:'PO-7930',project:'Houston, TX — Lumen DC 5',amount:4306},
  ]},
  { month:'Nov', short:'N', amount:142000, goal:200000, invoices:[
    {num:'INV-02913',project:'Fitchburg, WI — FMCNA PM2',amount:1961},
    {num:'INV-02909',project:'Trenton, FL — FMCNA 10.26',amount:1070},
    {num:'INV-02915',project:'Miami, FL — FMCNA 10.30',amount:1230},
    {num:'PO-8744',project:'Clearwater, FL — FMCNA Dialysis',amount:989},
  ]},
  { month:'Dec', short:'D', amount:0, goal:200000, invoices:[] },
];

// ── BILLAGE (sub-contractor reconciliation) ──
const VILLAGE_VENDORS = [
  { name: 'Hawkins',        total: 84818 },
  { name: 'RTM Electrical', total: 61013 },
  { name: 'United Engines', total: 73177 },
  { name: 'Modern Group',   total: 53556 },
  { name: 'Penn Power',     total: 11765 },
  { name: 'Weld Power',     total: 21404 },
  { name: 'Energy Elite',   total: 19744 },
  { name: 'Energy Systems', total:  5821 },
  { name: 'LionHeart',      total: 18870 },
];

const VILLAGE_JOBS = [
  // Statement 10.20 — from Sub Invoice sheet
  {project:'FMCNA: Miami, FL 6/30',client:'FMCNA',vendor:'Hawkins',subInv:'558',subCost:1220,ipsInv:'2646',billed:1625,profit:405,markup:33.2},
  {project:'Lumen: Rochester, PA PM1 6/23',client:'Lumen',vendor:'Penn Power',subInv:'4850353',subCost:250,ipsInv:'2608',billed:656.14,profit:406.14,markup:162.5},
  {project:'Lumen: Rochester, NY 2335',client:'Lumen',vendor:'Penn Power',subInv:'4860543',subCost:2782.25,ipsInv:'2774',billed:3586,profit:803.75,markup:28.9},
  {project:'FMCNA: Winter Haven, FL 1200',client:'FMCNA',vendor:'Hawkins',subInv:'362/Quote',subCost:6785,ipsInv:'2805',billed:8550,profit:1765,markup:26.0},
  {project:'FMCNA: Apopka, FL 1065',client:'FMCNA',vendor:'Hawkins',subInv:'395/Quote',subCost:980,ipsInv:'2806',billed:1300,profit:320,markup:32.7},
  {project:'Lumen: Hillsboro, TX 1467',client:'Lumen',vendor:'Stewart & Stevenson',subInv:'60186364',subCost:1836.93,ipsInv:'2796',billed:2457,profit:620.07,markup:33.8},
  {project:'Lumen: Newark, DE Portable',client:'Lumen',vendor:'RTM Electrical',subInv:'8668',subCost:8045.68,ipsInv:'2816',billed:10300,profit:2254.32,markup:28.0},
  {project:'FMCNA: Orange Park, FL 8/26',client:'FMCNA',vendor:'Hawkins',subInv:'621',subCost:655,ipsInv:'2808',billed:1000,profit:345,markup:52.7},
  {project:'Lumen: Newark, DE Portable',client:'Lumen',vendor:'RTM Electrical',subInv:'8653',subCost:7022.92,ipsInv:'2794',billed:8875,profit:1852.08,markup:26.4},
  {project:'FMCNA: Bessemer, AL 4748',client:'FMCNA',vendor:'W.W. Williams',subInv:'1182/Quote',subCost:847,ipsInv:'2826',billed:1150,profit:303,markup:35.8},
  {project:'FMCNA: Birmingham, AL 1004',client:'FMCNA',vendor:'W.W. Williams',subInv:'1183/Quote',subCost:733.25,ipsInv:'2825',billed:1000,profit:266.75,markup:36.4},
  {project:'FMCNA: Palatka, FL 6/30',client:'FMCNA',vendor:'Hawkins',subInv:'655',subCost:850,ipsInv:'2813',billed:1100,profit:250,markup:29.4},
  {project:'FMCNA: Homestead, FL 7/7',client:'FMCNA',vendor:'Hawkins',subInv:'675',subCost:2285,ipsInv:'2830',billed:3500,profit:1215,markup:53.2},
  {project:'FMCNA: Orlando, FL 5600',client:'FMCNA',vendor:'Hawkins',subInv:'684/372quote',subCost:9705,ipsInv:'2833',billed:12225,profit:2520,markup:26.0},
  {project:'FMCNA: Tampa, FL Fuel 9/29',client:'FMCNA',vendor:'Hart Fueling',subInv:'97613881',subCost:1272.58,ipsInv:'2855',billed:1650,profit:377.42,markup:29.7},
  {project:'FMCNA: Columbus, GA PM2',client:'FMCNA',vendor:'Energy Elite',subInv:'',subCost:2228.67,ipsInv:'2821',billed:2900,profit:671.33,markup:30.1},
  {project:'FMCNA: Miami, FL 9/7',client:'FMCNA',vendor:'Hawkins',subInv:'634',subCost:875,ipsInv:'2792',billed:1150,profit:275,markup:31.4},
  {project:'FMCNA: Dadeville, AL Fuel',client:'FMCNA',vendor:'Hart Fueling',subInv:'97640532',subCost:2425.31,ipsInv:'2858',billed:3150,profit:724.69,markup:29.9},
  {project:'FMCNA: Mobile, AL 882',client:'FMCNA',vendor:'W.W. Williams',subInv:'723/Quote',subCost:1015.35,ipsInv:'2835',billed:1350,profit:334.65,markup:33.0},
  {project:'FMCNA: Jacksonville, FL 9/2',client:'FMCNA',vendor:'Hawkins',subInv:'682',subCost:6728,ipsInv:'2843',billed:8500,profit:1772,markup:26.3},
  {project:'FMCNA: Savannah, GA 10/8',client:'FMCNA',vendor:'Energy Elite',subInv:'424/quote',subCost:1790.35,ipsInv:'2842',billed:2350,profit:559.65,markup:31.3},
  {project:'FMCNA: Tallahassee, FL 10/6',client:'FMCNA',vendor:'Hawkins',subInv:'679',subCost:990,ipsInv:'2834',billed:1300,profit:310,markup:31.3},
  {project:'FMCNA: Warner Robbins, GA 816',client:'FMCNA',vendor:'Energy Elite',subInv:'377/Quote',subCost:4558,ipsInv:'2802',billed:5850,profit:1292,markup:28.3},
  {project:'FMCNA: Sarasota, FL Fuel 9/2',client:'FMCNA',vendor:'Paul Murray',subInv:'INV5730',subCost:3868.65,ipsInv:'2795',billed:5100,profit:1231.35,markup:31.8},
  {project:'FMCNA: Clermont, FL 7/7',client:'FMCNA',vendor:'Hawkins',subInv:'694',subCost:5250.14,ipsInv:'2902',billed:6700,profit:1449.86,markup:27.6},
  {project:'FMCNA: New Iberia, LA 8/7',client:'FMCNA',vendor:'Hawkins',subInv:'NEEDS SUB INV',subCost:2010.82,ipsInv:'2903',billed:2500,profit:489.18,markup:24.3},
  {project:'FMCNA: Miami, FL 8/13',client:'FMCNA',vendor:'Hawkins',subInv:'670/369 Quote',subCost:3880,ipsInv:'2829',billed:4950,profit:1070,markup:27.6},
  {project:'FMNCA: New Port Richey, FL 9/3',client:'FMCNA',vendor:'Hawkins',subInv:'628',subCost:1175,ipsInv:'2786',billed:1552,profit:377,markup:32.1},
  {project:'FMCNA: Largo, FL 9/28',client:'FMCNA',vendor:'Hawkins',subInv:'662',subCost:875,ipsInv:'2824',billed:1150,profit:275,markup:31.4},
  {project:'FMCNA: Tampa, FL 9/28',client:'FMCNA',vendor:'Hawkins',subInv:'661',subCost:875,ipsInv:'2823',billed:1150,profit:275,markup:31.4},
  {project:'FMCNA: Sarasota, FL 4012',client:'FMCNA',vendor:'Hawkins',subInv:'627',subCost:875,ipsInv:'2785',billed:1231.5,profit:356.5,markup:40.7},
  {project:'FMCNA: Mobile, AL 9/16',client:'FMCNA',vendor:'W.W. Williams',subInv:'022W17253',subCost:2571.5,ipsInv:'2890',billed:3350,profit:778.5,markup:30.3},
  {project:'FMCNA: Fairhope, AL 124',client:'FMCNA',vendor:'W.W. Williams',subInv:'Quote 723',subCost:694.1,ipsInv:'2888',billed:1000,profit:305.9,markup:44.1},
  {project:'FMCNA: Mobile, AL 6601',client:'FMCNA',vendor:'W.W. Williams',subInv:'723/Quote',subCost:1793.89,ipsInv:'2837',billed:2350,profit:556.11,markup:31.0},
  {project:'FMCNA: Foley, AL 230',client:'FMCNA',vendor:'W.W. Williams',subInv:'723/quote',subCost:764.83,ipsInv:'2838',billed:1000,profit:235.17,markup:30.7},
  {project:'FMCNA: Mobile, AL 2620',client:'FMCNA',vendor:'W.W. Williams',subInv:'723/Quote',subCost:431.73,ipsInv:'2836',billed:1000,profit:568.27,markup:131.6},
  {project:'FMCNA: North Port, FL PM2',client:'FMCNA',vendor:'Hawkins',subInv:'681',subCost:1150,ipsInv:'2863',billed:1420,profit:270,markup:23.5},
  {project:'FMCNA: Winter Haven, FL Fuel 9/',client:'FMCNA',vendor:'Hart Fueling',subInv:'97558160',subCost:2093.12,ipsInv:'2853',billed:2700,profit:606.88,markup:29.0},
  {project:'Lumen: Raleigh, NC 2414',client:'Lumen',vendor:'Taylors',subInv:'202620132',subCost:750,ipsInv:'2874',billed:1000,profit:250,markup:33.3},
  {project:'Lumen: Charlotte, NC 0417',client:'Lumen',vendor:'Taylors',subInv:'202620249',subCost:1396.35,ipsInv:'2877',billed:1825,profit:428.65,markup:30.7},
  {project:'Lumen: Monroe, NC 1649',client:'Lumen',vendor:'Taylors',subInv:'202620250',subCost:450,ipsInv:'2878',billed:1000,profit:550,markup:122.2},
  {project:'Lumen: Mechanicsburg, PA 6571',client:'Lumen',vendor:'Modern Group',subInv:'PSV1801903',subCost:870.79,ipsInv:'2972',billed:1040,profit:169.21,markup:19.4},
  {project:'Lumen: Pittston, PA 5023',client:'Lumen',vendor:'Modern Group',subInv:'PSV1809222',subCost:2197.55,ipsInv:'2871',billed:2999.51,profit:801.96,markup:36.5},
  {project:'Lumen: Parsippany, NJ 1/29',client:'Lumen',vendor:'Modern Group',subInv:'PSV1795714',subCost:264.75,ipsInv:'2869',billed:1042,profit:777.25,markup:293.6},
  {project:'Lumen: Hazleton, PA 4031',client:'Lumen',vendor:'Modern Group',subInv:'PSV1806300',subCost:4012.93,ipsInv:'2870',billed:5289.36,profit:1276.43,markup:31.8},
  {project:'Lumen: West Haven, CT 2268',client:'Lumen',vendor:'Weld Power',subInv:'256272',subCost:964.2,ipsInv:'2860',billed:1264.5,profit:300.3,markup:31.1},
  {project:'Lumen: Manhattan, NY 2506',client:'Lumen',vendor:'Weld Power',subInv:'257039',subCost:1347.45,ipsInv:'2884',billed:1747.8,profit:400.35,markup:29.7},
  {project:'Lumen: Jamesburg, NJ 2509',client:'Lumen',vendor:'Modern Group',subInv:'SVI011365',subCost:345.43,ipsInv:'2891',billed:1000,profit:654.57,markup:189.5},
  {project:'Lumen: Lawtons, NY 9/24',client:'Lumen',vendor:'Penn Power',subInv:'4868615',subCost:2536.01,ipsInv:'2822',billed:3386,profit:849.99,markup:33.5},
  {project:'FMCNA: Decatur, AL Fuel',client:'FMCNA',vendor:'Hart Fueling',subInv:'97637103',subCost:1722.43,ipsInv:'2856',billed:2250,profit:527.57,markup:30.6},
  {project:'FMCNA: Lake City, FL 4/2',client:'FMCNA',vendor:'Hawkins',subInv:'576',subCost:400,ipsInv:'2905',billed:550,profit:150,markup:37.5},
  {project:'FMCNA: Clermont, FL 503 9/21',client:'FMCNA',vendor:'Hawkins',subInv:'365Quote/NEEDS',subCost:7456,ipsInv:'2907',billed:9600,profit:2144,markup:28.8},
  {project:'FMCNA: Winter Haven, FL 1200',client:'FMCNA',vendor:'Hawkins',subInv:'394/Quote/649',subCost:1950,ipsInv:'2804',billed:5850,profit:3900,markup:200.0},
  {project:'FMCNA: Savannah, GA 8/21',client:'FMCNA',vendor:'Energy Elite',subInv:'314',subCost:520,ipsInv:'2809',billed:1000,profit:480,markup:92.3},
  {project:'FMCNA: Live Oak, FL 8/26',client:'FMCNA',vendor:'Hawkins',subInv:'638',subCost:779,ipsInv:'2801',billed:1050,profit:271,markup:34.8},
  {project:'FMCNA: Clermont, FL 9/4',client:'FMCNA',vendor:'Hawkins',subInv:'637',subCost:751,ipsInv:'2800',billed:1025,profit:274,markup:36.5},
  {project:'FMCNA: Palatka, FL 7/7',client:'FMCNA',vendor:'Hawkins',subInv:'654',subCost:891,ipsInv:'2814',billed:1500,profit:609,markup:68.4},
];

// ── CLIENT CONTACTS (pipeline chase targets) ──
const CLIENT_CONTACTS = {
  'FMCNA': [
    { name: 'Ryan',         role: 'Regional Mgr' },
    { name: 'Tim Lewis',    role: 'Regional Mgr' },
    { name: 'Jason Evans',  role: 'Regional Mgr' },
  ],
  'Lumen': [
    { name: 'John Caserta', role: 'Account Mgr' },
  ],
};

// ── WORKBOARD (PO chase tracker) ──
var WORKBOARD = [
  // ── FMCNA contacts ──
  {client:'FMCNA', contact:'Marcus Webb', sites:[
    {site:'Orlando, FL — Dialysis Ctr A',    inv:'03101', amount:1125.00, memo:'Needs PO# · Sub $1,050 · Emailed 10/18'},
    {site:'Orlando, FL — Dialysis Ctr B',    inv:'03102', amount:3620.00, memo:'Needs PO# / Sub $3,400 · Emailed 10/18'},
    {site:'Kissimmee, FL — Fuel Run 9/22',   inv:'03103', amount:1575.50, memo:'Needs PO# / Sub $1,475'},
  ]},
  {client:'FMCNA', contact:'Diane Torres', sites:[
    {site:'Tampa, FL — Clinic 7 PM',         inv:'03110', amount:2200.00, memo:'Emailed Diane 11/1 · Needs PO# / Sub $2,050'},
    {site:'Clearwater, FL — Fuel 10/5',      inv:'03111', amount:1810.75, memo:'Needs PO# / Sub $1,700'},
    {site:'St. Pete, FL — Generator PM',     inv:'03112', amount:1095.00, memo:'Needs PO# / Sub $1,025 · Emailed 11/1'},
  ]},
  {client:'FMCNA', contact:'James Holloway', sites:[
    {site:'Birmingham, AL — 480 KW',         inv:'03120', amount:4100.00, memo:'Needs PO# · Emailed James 10/25'},
    {site:'Tuscaloosa, AL — Fuel 9/14',      inv:'03121', amount:2550.00, memo:'Needs PO# / Sub $2,400'},
  ]},
  {client:'FMCNA', contact:'Priya Nair', sites:[
    {site:'Atlanta, GA — North Clinic',      inv:'03130', amount:1350.00, memo:'Emailed Priya 11/5 · Needs PO#'},
    {site:'Savannah, GA — Fuel 10/11',       inv:'03131', amount:2490.00, memo:'Needs PO# / Sub $2,350 · Emailed 11/5'},
  ]},
  {client:'FMCNA', contact:'Leo Castillo', sites:[
    {site:'Miami, FL — Portable 10/6',       inv:'03140', amount:4950.00, memo:'Needs PO# / Sub $4,700'},
  ]},
  // ── Lumen contacts ──
  {client:'Lumen', contact:'John Caserta', sites:[
    {site:'Dallas, TX — Node Site 4',        inv:'03201', amount:3200.00, memo:'Needs PO# · Sub $2,950 · Emailed John 10/30'},
    {site:'Dallas, TX — Fuel Run 10/15',     inv:'03202', amount:1740.00, memo:'Needs PO# / Sub $1,625'},
    {site:'Plano, TX — Generator PM',        inv:'03203', amount:1125.00, memo:'Emailed John 10/30 · Needs PO# / Sub $1,050'},
  ]},
  {client:'Lumen', contact:'Rachel Kim', sites:[
    {site:'Denver, CO — Switching Hub',      inv:'03210', amount:5250.00, memo:'Needs PO# · Sub $4,900 · Emailed Rachel 11/3'},
    {site:'Aurora, CO — Fuel 10/18',         inv:'03211', amount:2100.00, memo:'Needs PO# / Sub $1,975'},
  ]},
  {client:'Lumen', contact:'Derek Fosse', sites:[
    {site:'Phoenix, AZ — Data Center A',     inv:'03220', amount:6100.00, memo:'Needs PO# / Sub $5,750 · Emailed Derek 11/6'},
    {site:'Scottsdale, AZ — PM Run',         inv:'03221', amount:1480.00, memo:'Needs PO# / Sub $1,375'},
    {site:'Tempe, AZ — Fuel 10/22',          inv:'03222', amount:3350.00, memo:'Needs PO# / Sub $3,150'},
  ]},
];

var WORKBOARD_NO_CONTACT = [
  // FMCNA unassigned
  {client:'FMCNA', site:'Madison, WI — Dialysis PM2',    inv:'03301', amount:1975.00, memo:'Needs PO# / Sub $1,850 · Contact TBD'},
  {client:'FMCNA', site:'Mobile, AL — Fuel 10/9',        inv:'03302', amount:4200.00, memo:'Needs PO# / Sub $3,950 · Contact TBD'},
  {client:'FMCNA', site:'Pensacola, FL — Portable 10/3', inv:'03303', amount:1085.00, memo:'Needs PO# / Sub $1,000'},
  // Lumen unassigned
  {client:'Lumen',  site:'Nashville, TN — Node Site 2',  inv:'03310', amount:2875.00, memo:'Needs PO# / Sub $2,700 · Contact TBD'},
  {client:'Lumen',  site:'Memphis, TN — Fuel Run 10/14', inv:'03311', amount:1540.00, memo:'Needs PO# / Sub $1,450'},
  {client:'Lumen',  site:'Charlotte, NC — Hub PM',       inv:'03312', amount:3680.00, memo:'Needs PO# / Sub $3,450 · Contact TBD'},
];
