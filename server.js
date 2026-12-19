// Blind Tasting Challenge v3.2.0 — SINGLE-FILE build (frontend embedded).
// Only this server.js + package.json need uploading. Zero dependencies.
// Run: node server.js   (PORT and DATA_FILE env vars supported)
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const DATA_FILE = process.env.DATA_FILE || path.join(__dirname, 'data.json');
// --- Embedded frontend assets (single-file build: no public/ folder needed) ---
const ASSETS = {"index.html": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Blind Tasting Challenge 🍷</title>\n<link rel=\"stylesheet\" href=\"/styles.css\">\n</head>\n<body>\n<header>\n  <div class=\"brand\">🍷 <span id=\"brandName\">Blind Tasting Challenge</span></div>\n  <button id=\"langBtn\" class=\"ghost\" type=\"button\">HK</button>\n</header>\n<main id=\"app\"><p class=\"muted center\">Loading…</p></main>\n<footer class=\"muted center small\">Grape 10 · Country 5 · Region 5 · Sub-region 5 · Vintage 5 — max 30 pts per wine</footer>\n<script src=\"/data.js\"></script>\n<script src=\"/app.js\"></script>\n</body>\n</html>\n", "styles.css": ":root{--navy:#0a1428;--navy2:#0f1e3a;--card:#12203c;--card2:#16294d;--emerald:#10b981;--emerald2:#0d9668;--copper:#d99a5c;--copper2:#b87a3f;--ink:#e8eef7;--muted:#9db0cc;--line:#2a4066;--green:#34d399;--red:#f87171}\n*{box-sizing:border-box}\nbody{margin:0;font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,\"Helvetica Neue\",Arial,sans-serif;background:radial-gradient(1200px 600px at 50% -10%,#16305e 0,var(--navy) 55%);color:var(--ink);min-height:100vh}\nheader{display:flex;justify-content:space-between;align-items:center;padding:.9rem 1rem;border-bottom:2px solid var(--copper);background:rgba(10,20,40,.92);position:sticky;top:0;z-index:5}\n.brand{font-family:Georgia,\"Times New Roman\",serif;font-weight:700;color:var(--copper);font-size:1.15rem}\nmain{max-width:640px;margin:0 auto;padding:1rem 1rem 3rem}\nfooter{padding:1rem}\nh1,h2{font-family:Georgia,\"Times New Roman\",serif;color:var(--copper)}\nh1{font-size:1.7rem;margin:.4rem 0}h2{font-size:1.25rem;margin:1.4rem 0 .6rem}\n.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:1rem;margin:.8rem 0;box-shadow:0 4px 18px rgba(0,0,0,.35)}\nlabel{display:block;font-weight:600;margin:.8rem 0 .3rem;font-size:.92rem;color:var(--ink)}\ninput,select,textarea{width:100%;padding:.65rem .7rem;border:1px solid var(--line);border-radius:10px;font-size:1rem;background:var(--navy2);color:var(--ink)}\ninput::placeholder,textarea::placeholder{color:var(--muted)}\ntextarea{min-height:64px}\nbutton{cursor:pointer;border:0;border-radius:10px;padding:.7rem 1rem;font-size:1rem;font-weight:600;background:var(--emerald);color:#04241a}\nbutton:hover{background:var(--emerald2)}\nbutton.ghost{background:transparent;color:var(--copper);border:1px solid var(--copper);padding:.4rem .7rem}\nbutton.secondary{background:var(--card2);color:var(--copper);border:1px solid var(--copper2)}\nbutton.danger{background:#b91c1c;color:#fff}\nbutton.small{padding:.45rem .7rem;font-size:.9rem}\nbutton:disabled{opacity:.5;cursor:default}\n.row{display:flex;gap:.6rem;flex-wrap:wrap;align-items:center}\n.row>*{flex:1}.row>.fixed{flex:0 0 auto}\n.avatars{display:flex;flex-wrap:wrap;gap:.4rem}\n.avatars button{background:var(--navy2);border:1px solid var(--line);font-size:1.3rem;padding:.35rem .5rem;border-radius:10px}\n.avatars button.sel{border-color:var(--emerald);background:#0b3b2e;outline:2px solid var(--copper)}\n.chips{display:flex;flex-wrap:wrap;gap:.4rem}\n.chips button{background:var(--navy2);color:var(--ink);border:1px solid var(--line);font-weight:500;padding:.45rem .65rem;font-size:.92rem;border-radius:999px}\n.chips button.sel{background:var(--emerald);color:#04241a;border-color:var(--emerald)}\n.muted{color:var(--muted)}.center{text-align:center}.small{font-size:.85rem}\n.badge{display:inline-block;background:#3a2a14;color:var(--copper);border:1px solid var(--copper2);border-radius:999px;padding:.1rem .55rem;font-size:.8rem;font-weight:700}\n.badge.host{background:var(--copper);color:#2a1a08}\n.badge.green{background:#0b3b2e;color:var(--green);border-color:var(--emerald2)}\ntable{width:100%;border-collapse:collapse;font-size:.94rem}\nth,td{padding:.5rem .4rem;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}\nth{color:var(--copper)}\n.code{font-family:ui-monospace,Menlo,monospace;font-size:1.4rem;letter-spacing:.15em;font-weight:700;color:var(--copper)}\n.error{background:#3b1220;border:1px solid #7f1d3a;color:#fecdd3;border-radius:10px;padding:.7rem;margin:.8rem 0}\n.success{background:#0b3b2e;border:1px solid var(--emerald2);color:#a7f3d0;border-radius:10px;padding:.7rem;margin:.8rem 0}\n.wine-head{display:flex;justify-content:space-between;gap:.6rem;align-items:flex-start}\n.wine-emoji{font-size:2rem;line-height:1}\n.wine-photo{max-width:100%;max-height:340px;border-radius:12px;border:1px solid var(--copper2);display:block;margin:.4rem auto}\ndetails summary{cursor:pointer;font-weight:600;color:var(--copper)}\n.pct-row{display:flex;gap:.5rem;align-items:center;margin:.3rem 0}\n.pct-row span{flex:1}.pct-row input{width:90px;flex:0 0 90px}\n.tabs{display:flex;gap:.4rem;margin:1rem 0 .4rem}\n.tabs button{flex:1;background:var(--card2);color:var(--copper);border:1px solid var(--line)}\n.tabs button.sel{background:var(--emerald);color:#04241a}\n.countdown{font-weight:700;color:var(--red)}\na{color:var(--emerald)}\n", "data.js": "// Wine reference data: grapes and country -> region -> sub-region.\nwindow.GRAPES = [\n  'Cabernet Sauvignon','Merlot','Cabernet Franc','Pinot Noir','Chardonnay','Sauvignon Blanc',\n  'Syrah / Shiraz','Grenache','Mourvèdre','Pinot Grigio / Pinot Gris','Riesling','Sangiovese',\n  'Nebbiolo','Tempranillo','Malbec','Zinfandel','Gamay','Chenin Blanc','Viognier','Gewürztraminer',\n  'Pinot Blanc','Aligoté','Semillon','Moscato / Muscat','Prosecco (Glera)','Barbera','Corvina',\n  'Touriga Nacional','Albariño','Grüner Veltliner','Furmint','Assyrtiko','Carmenère','Petit Verdot',\n  'Tannat','Aglianico','Primitivo','Verdicchio','Fiano','Marsanne','Roussanne','Carignan','Cinsault',\n  'Petite Sirah','Saperavi','Koshu','Other'\n];\n\n// { Country: { Region: [sub-regions...] } }\nwindow.WINE_GEO = {\n  'France': {\n    'Bordeaux': ['Pauillac','Margaux','Saint-Julien','Saint-Estèphe','Haut-Médoc','Médoc','Pessac-Léognan','Graves','Pomerol','Saint-Émilion','Fronsac','Sauternes','Barsac','Entre-Deux-Mers','Other Bordeaux'],\n    'Burgundy': ['Chablis','Côte de Nuits — Gevrey-Chambertin','Côte de Nuits — Morey-Saint-Denis','Côte de Nuits — Chambolle-Musigny','Côte de Nuits — Vougeot','Côte de Nuits — Vosne-Romanée','Côte de Nuits — Nuits-Saint-Georges','Côte de Beaune — Aloxe-Corton','Côte de Beaune — Beaune','Côte de Beaune — Pommard','Côte de Beaune — Volnay','Côte de Beaune — Meursault','Côte de Beaune — Puligny-Montrachet','Côte de Beaune — Chassagne-Montrachet','Côte de Beaune — Santenay','Côte Chalonnaise','Mâconnais','Beaujolais','Other Burgundy'],\n    'Rhône': ['Côte-Rôtie','Condrieu','Hermitage','Crozes-Hermitage','Saint-Joseph','Cornas','Châteauneuf-du-Pape','Gigondas','Vacqueyras','Côtes du Rhône Villages','Other Rhône'],\n    'Champagne': ['Montagne de Reims','Côte des Blancs','Vallée de la Marne','Côte des Bar','Other Champagne'],\n    'Loire': ['Sancerre','Pouilly-Fumé','Vouvray','Chinon','Bourgueil','Muscadet','Saumur','Anjou','Other Loire'],\n    'Alsace': ['Alsace Grand Cru','Other Alsace'],\n    'Languedoc-Roussillon': ['Minervois','Corbières','Picpoul de Pinet','Other Languedoc'],\n    'Provence': ['Côtes de Provence','Bandol','Other Provence'],\n    'South West': ['Cahors','Madiran','Jurançon','Other South West'],\n    'Jura': ['Arbois','Other Jura'],\n    'Other France': []\n  },\n  'Italy': {\n    'Piedmont': ['Barolo','Barbaresco','Barbera d\\u2019Alba','Barbera d\\u2019Asti','Roero','Gavi','Other Piedmont'],\n    'Tuscany': ['Brunello di Montalcino','Chianti Classico','Chianti','Bolgheri','Vino Nobile di Montepulciano','Maremma','Other Tuscany'],\n    'Veneto': ['Amarone della Valpolicella','Valpolicella','Soave','Prosecco','Other Veneto'],\n    'Friuli-Venezia Giulia': ['Collio','Other Friuli'],\n    'Trentino-Alto Adige': ['Alto Adige','Trentino'],\n    'Sicily': ['Etna','Other Sicily'],\n    'Campania': ['Taurasi','Fiano di Avellino','Other Campania'],\n    'Puglia': ['Primitivo di Manduria','Other Puglia'],\n    'Abruzzo': ['Montepulciano d\\u2019Abruzzo'],\n    'Other Italy': []\n  },\n  'Spain': {\n    'Rioja': ['Rioja Alta','Rioja Alavesa','Rioja Oriental'],\n    'Ribera del Duero': [], 'Priorat': [], 'Rías Baixas': [], 'Penedès': [], 'Jerez (Sherry)': [],\n    'Toro': [], 'Bierzo': [], 'Rueda': [], 'Other Spain': []\n  },\n  'Portugal': { 'Douro': [], 'Dão': [], 'Alentejo': [], 'Vinho Verde': [], 'Madeira': [], 'Other Portugal': [] },\n  'Germany': {\n    'Mosel': ['Bernkastel','Piesport','Wehlen','Ürzig','Other Mosel'],\n    'Rheingau': [], 'Pfalz': [], 'Nahe': [], 'Rheinhessen': [], 'Baden': [], 'Other Germany': []\n  },\n  'Austria': { 'Wachau': [], 'Kamptal': [], 'Burgenland': [], 'Other Austria': [] },\n  'USA': {\n    'California — Napa Valley': ['Oakville','Rutherford','Stags Leap District','Howell Mountain','Mount Veeder','Carneros','Calistoga','Other Napa'],\n    'California — Sonoma': ['Russian River Valley','Alexander Valley','Dry Creek Valley','Sonoma Coast','Other Sonoma'],\n    'California — Other': ['Paso Robles','Santa Barbara','Santa Cruz Mountains','Lodi','Mendocino','Other California'],\n    'Oregon': ['Willamette Valley','Other Oregon'],\n    'Washington': ['Columbia Valley','Walla Walla','Other Washington'],\n    'New York': ['Finger Lakes','Long Island'],\n    'Other USA': []\n  },\n  'Australia': {\n    'South Australia': ['Barossa Valley','McLaren Vale','Clare Valley','Coonawarra','Adelaide Hills','Eden Valley','Other South Australia'],\n    'Victoria': ['Yarra Valley','Mornington Peninsula','Heathcote','Rutherglen','Other Victoria'],\n    'Western Australia': ['Margaret River','Great Southern','Other WA'],\n    'New South Wales': ['Hunter Valley','Orange','Other NSW'],\n    'Tasmania': [], 'Other Australia': []\n  },\n  'New Zealand': {\n    'Marlborough': [], 'Central Otago': [], 'Hawke\\u2019s Bay': [], 'Martinborough': [], 'Waipara': [], 'Other NZ': []\n  },\n  'Chile': { 'Maipo Valley': [], 'Colchagua Valley': [], 'Casablanca Valley': [], 'Leyda Valley': [], 'Other Chile': [] },\n  'Argentina': { 'Mendoza': ['Uco Valley','Luján de Cuyo','Maipú','Other Mendoza'], 'Salta': [], 'Patagonia': [], 'Other Argentina': [] },\n  'South Africa': { 'Stellenbosch': [], 'Swartland': [], 'Constantia': [], 'Hemel-en-Aarde': [], 'Other South Africa': [] },\n  'Hungary': { 'Tokaj': [], 'Other Hungary': [] },\n  'Greece': { 'Santorini': [], 'Naoussa': [], 'Other Greece': [] },\n  'Georgia': { 'Kakheti': [], 'Other Georgia': [] },\n  'Japan': { 'Yamanashi': [], 'Hokkaido': [], 'Other Japan': [] },\n  'China': { 'Ningxia': [], 'Shandong': [], 'Xinjiang': [], 'Other China': [] },\n  'Canada': { 'Okanagan': [], 'Niagara': [], 'Other Canada': [] },\n  'England': { 'Sussex': [], 'Kent': [], 'Hampshire': [], 'Other England': [] },\n  'Other': { 'Other': [] }\n};\n\n// Typical grapes for a place — shown as a tap-to-add suggestion when\n// registering a wine. Keyed by sub-region first, then region, then country.\nwindow.TYPICAL_GRAPES = {\n  // Bordeaux\n  'Pauillac': ['Cabernet Sauvignon','Merlot','Cabernet Franc','Petit Verdot'],\n  'Margaux': ['Cabernet Sauvignon','Merlot','Cabernet Franc','Petit Verdot'],\n  'Saint-Julien': ['Cabernet Sauvignon','Merlot','Cabernet Franc','Petit Verdot'],\n  'Saint-Estèphe': ['Cabernet Sauvignon','Merlot','Cabernet Franc','Petit Verdot'],\n  'Haut-Médoc': ['Cabernet Sauvignon','Merlot','Cabernet Franc'],\n  'Médoc': ['Cabernet Sauvignon','Merlot','Cabernet Franc'],\n  'Pessac-Léognan': ['Cabernet Sauvignon','Merlot','Cabernet Franc'],\n  'Graves': ['Cabernet Sauvignon','Merlot','Sauvignon Blanc','Semillon'],\n  'Pomerol': ['Merlot','Cabernet Franc'],\n  'Saint-Émilion': ['Merlot','Cabernet Franc','Cabernet Sauvignon'],\n  'Sauternes': ['Semillon','Sauvignon Blanc'],\n  'Barsac': ['Semillon','Sauvignon Blanc'],\n  'Bordeaux': ['Cabernet Sauvignon','Merlot','Cabernet Franc','Petit Verdot'],\n  // Burgundy\n  'Chablis': ['Chardonnay'],\n  'Beaujolais': ['Gamay'],\n  'Burgundy': ['Pinot Noir','Chardonnay'],\n  // Rhône\n  'Côte-Rôtie': ['Syrah / Shiraz','Viognier'],\n  'Condrieu': ['Viognier'],\n  'Hermitage': ['Syrah / Shiraz'],\n  'Crozes-Hermitage': ['Syrah / Shiraz'],\n  'Saint-Joseph': ['Syrah / Shiraz'],\n  'Cornas': ['Syrah / Shiraz'],\n  'Châteauneuf-du-Pape': ['Grenache','Syrah / Shiraz','Mourvèdre'],\n  'Gigondas': ['Grenache','Syrah / Shiraz','Mourvèdre'],\n  'Rhône': ['Grenache','Syrah / Shiraz','Mourvèdre'],\n  'Champagne': ['Chardonnay','Pinot Noir'],\n  'Côte des Blancs': ['Chardonnay'],\n  'Sancerre': ['Sauvignon Blanc'],\n  'Pouilly-Fumé': ['Sauvignon Blanc'],\n  'Vouvray': ['Chenin Blanc'],\n  'Chinon': ['Cabernet Franc'],\n  'Alsace': ['Riesling','Gewürztraminer','Pinot Grigio / Pinot Gris'],\n  'Bandol': ['Mourvèdre','Grenache','Cinsault'],\n  'Cahors': ['Malbec'],\n  'Madiran': ['Tannat'],\n  // Italy\n  'Barolo': ['Nebbiolo'], 'Barbaresco': ['Nebbiolo'],\n  \"Barbera d’Alba\": ['Barbera'], \"Barbera d’Asti\": ['Barbera'], 'Gavi': ['Other'],\n  'Piedmont': ['Nebbiolo','Barbera'],\n  'Brunello di Montalcino': ['Sangiovese'], 'Chianti Classico': ['Sangiovese'],\n  'Chianti': ['Sangiovese'], 'Bolgheri': ['Cabernet Sauvignon','Merlot','Cabernet Franc'],\n  'Tuscany': ['Sangiovese'],\n  'Amarone della Valpolicella': ['Corvina'], 'Valpolicella': ['Corvina'],\n  'Soave': ['Other'], 'Prosecco': ['Prosecco (Glera)'], 'Veneto': ['Corvina','Prosecco (Glera)'],\n  'Etna': ['Other'], 'Taurasi': ['Aglianico'], 'Fiano di Avellino': ['Fiano'],\n  'Primitivo di Manduria': ['Primitivo'],\n  // Spain / Portugal\n  'Rioja': ['Tempranillo','Grenache'], 'Ribera del Duero': ['Tempranillo'],\n  'Priorat': ['Grenache','Carignan'], 'Rías Baixas': ['Albariño'], 'Rueda': ['Other'],\n  'Douro': ['Touriga Nacional'], 'Vinho Verde': ['Albariño'],\n  // Germany / Austria\n  'Mosel': ['Riesling'], 'Rheingau': ['Riesling'], 'Pfalz': ['Riesling','Pinot Noir'],\n  'Baden': ['Pinot Noir'], 'Wachau': ['Riesling','Grüner Veltliner'],\n  'Kamptal': ['Grüner Veltliner','Riesling'],\n  // New world\n  'California — Napa Valley': ['Cabernet Sauvignon','Merlot'],\n  'California — Sonoma': ['Pinot Noir','Chardonnay','Zinfandel'],\n  'Oregon': ['Pinot Noir','Chardonnay'], 'Willamette Valley': ['Pinot Noir','Chardonnay'],\n  'Barossa Valley': ['Syrah / Shiraz','Grenache'], 'McLaren Vale': ['Syrah / Shiraz','Grenache'],\n  'Clare Valley': ['Riesling'], 'Coonawarra': ['Cabernet Sauvignon'],\n  'Adelaide Hills': ['Chardonnay','Sauvignon Blanc','Pinot Noir'],\n  'Margaret River': ['Cabernet Sauvignon','Chardonnay','Sauvignon Blanc','Semillon'],\n  'Marlborough': ['Sauvignon Blanc','Pinot Noir'], 'Central Otago': ['Pinot Noir'],\n  'Mendoza': ['Malbec'], 'Maipo Valley': ['Cabernet Sauvignon','Carmenère'],\n  'Stellenbosch': ['Cabernet Sauvignon','Syrah / Shiraz'],\n  'Tokaj': ['Furmint'], 'Santorini': ['Assyrtiko'], 'Kakheti': ['Saperavi'],\n  'Yamanashi': ['Koshu'], 'England': ['Chardonnay','Pinot Noir'],\n};\n// Burgundy villages: red Côte de Nuits/Beaune = Pinot Noir, white villages = Chardonnay\n['Côte de Nuits — Gevrey-Chambertin','Côte de Nuits — Morey-Saint-Denis',\n 'Côte de Nuits — Chambolle-Musigny','Côte de Nuits — Vougeot',\n 'Côte de Nuits — Vosne-Romanée','Côte de Nuits — Nuits-Saint-Georges',\n 'Côte de Beaune — Aloxe-Corton','Côte de Beaune — Beaune',\n 'Côte de Beaune — Pommard','Côte de Beaune — Volnay','Côte de Beaune — Santenay'\n].forEach(k => window.TYPICAL_GRAPES[k] = ['Pinot Noir']);\n['Côte de Beaune — Meursault','Côte de Beaune — Puligny-Montrachet',\n 'Côte de Beaune — Chassagne-Montrachet','Mâconnais'\n].forEach(k => window.TYPICAL_GRAPES[k] = ['Chardonnay']);\n", "app.js": "'use strict';\nconst AVATARS = ['🐼','🐨','🐰','🐱','🐶','🦊','🐻','🐷','🐸','🐧','🦉','🐥','🦆','🦄','🐲','🐙','🐳','🐢','🦋','🐝','🐞','🍄','🥑','🍓','🦩','🦚','🦜','🐿️','🦔','🦦','🦥','🦁','🌸','🌙','⭐','🌈'];\nconst WINE_EMOJIS = ['🍇','🍓','🍒','🍑','🍋','🍊','🍍','🍉','🥝','🥭','🫐','🍎','🍐','🍈','🥥','🍯','🌸','🌹','🌻','🍫','☕','🌿','💎','⭐'];\n\nconst I18N = {\n  en: {\n    title:'Blind Tasting Challenge', createLobby:'Create a lobby', lobbyName:'Lobby name', lobbyNamePh:'e.g. Friday Wine Night',\n    yourName:'Your name', namePh:'Enter your name…', avatar:'Choose your avatar', mode:'Game mode',\n    byob:'🍾 Everyone registers their own bottle', rules:'Only the wine owner can register/edit their wine. Even the host cannot see any wine before reveal. The host reveals the wines and announces the winner.', finish:'🏁 Finish & announce winner', winner:'Winner', gameFinished:'Game finished', confirmFinish:'Finish the game? Any unrevealed wines will be revealed and the winner announced.', hostOnlyReveal:'Only the host can reveal',\n    scoring:'Scoring (points per wine)', create:'Create Lobby', join:'Join Tasting', invited:\"You've been invited to a blind tasting!\",\n    share:'Share this link with your friends', copyLink:'Copy link', copied:'Link copied!', code:'Lobby code',\n    players:'Players', host:'Host', you:'You', wines:'Wines', addWine:'Register a wine', noWine:'I brought no wine',\n    wineName:'Wine name (secret until reveal)', wineEmoji:'Wine emoji', flight:'Flight (optional, e.g. Flight 1)',\n    grapes:'Grapes — pick one or more (blends welcome)', blendPct:'Blend % (optional; must total 100, or leave blank for equal split)',\n    otherGrape:'Other grape (free text)', country:'Country', region:'Region', subRegion:'Sub-region', vintage:'Vintage (year or NV)',\n    saveWine:'Save wine', guess:'Guess', editGuess:'Edit guess', saveGuess:'Save guess', note:'Private tasting note (only you see this)',\n    reveal:'Reveal', revealNow:'Reveal now', countdown:'Countdown', minutes:'min', cancelCountdown:'Stop countdown',\n    revealsIn:'Reveals in', revealed:'Revealed', guessedBy:'Guessed by', nobody:'nobody yet', yourWine:'Your wine',\n    leaderboard:'Leaderboard', myGuesses:'My Guesses', lobby:'Lobby', export:'Export results', remove:'Remove',\n    total:'Total', pts:'pts', answer:'Answer', yourGuess:'Your guess', noGuess:'No guess',\n    grape:'Grape', maxPerWine:'Max per wine', waiting:'Waiting for wines…', registerFirst:'Register your bottle to get started.',\n    hostAdds:'Each owner registers their own bottle.', edit:'Edit', del:'Delete', cancel:'Cancel', confirmReveal:'Reveal this wine to everyone?',\n    confirmRemove:'Remove this player?', err:'Something went wrong', optional:'optional', pick:'— pick —', other:'Other (type below)',\n    freeText:'Free text', howScoring:'Grape points are shared by blend %; −2 per wrong extra grape. Sub-region is a bonus guess after region.',\n    photo:'Label photo (secret until reveal)', takePhoto:'📸 Take / upload label photo', retake:'Retake / replace', removePhoto:'Remove photo',\n    typicalGrapes:'Typical grapes for', addAll:'Add all', tapToAdd:'Tap to add — check and adjust for your bottle.',\n    selfFill:'Fill in yourself below', producer:'Producer', style:'Style', photoHidden:'Photo hidden until reveal',\n    hostCode:'Your host code (keep private)', hostCodeHint:'Only you can see this. If you open the link in another app/browser and lose host controls, use this code to reclaim host. Do not share it with guests.',\n    copyHostCode:'Copy host code', hostCodeCopied:'Host code copied!', createHostCode:'Create my host code', newHostCode:'New host code',\n    confirmNewHostCode:'Create a new host code? The old code will stop working.',\n    reclaimHost:\"I'm the host — reclaim host controls\", reclaimHint:'Created this lobby but opened the link in a different app/browser? Enter your host code to get host controls back.',\n    enterHostCode:'Host code (e.g. K7P-3QX)', reclaimBtn:'Reclaim host', hostReclaimed:'Welcome back, host!',\n    reclaimUnavailable:'This lobby was created before host codes, so host cannot be reclaimed here. Please create a fresh lobby.',\n  },\n  hk: {\n    title:'盲品挑戰', createLobby:'開一個房', lobbyName:'房名', lobbyNamePh:'例如：星期五酒局',\n    yourName:'你個名', namePh:'輸入你個名…', avatar:'揀個頭像', mode:'遊戲模式',\n    byob:'🍾 每人登記自己支酒', rules:'得酒主先可以登記/修改自己支酒。揭曉之前，連主持人都睇唔到任何酒。主持人負責揭曉同公布贏家。', finish:'🏁 結束遊戲・公布贏家', winner:'贏家', gameFinished:'遊戲結束', confirmFinish:'結束遊戲？未揭曉嘅酒會全部揭曉，並公布贏家。', hostOnlyReveal:'得主持人先可以揭曉',\n    scoring:'計分（每支酒）', create:'開房', join:'加入品酒', invited:'有人邀請你參加盲品！',\n    share:'將呢條 link 分享俾朋友', copyLink:'複製 link', copied:'已複製 link！', code:'房間代碼',\n    players:'玩家', host:'主持人', you:'你', wines:'酒款', addWine:'登記一支酒', noWine:'我冇帶酒',\n    wineName:'酒名（揭曉前保密）', wineEmoji:'酒嘅 emoji', flight:'Flight（可選，例如 Flight 1）',\n    grapes:'葡萄品種 — 可以揀多過一個（混釀都得）', blendPct:'混釀百分比（可選；要加埋 100，或者留空平均分）',\n    otherGrape:'其他葡萄（自己打）', country:'國家', region:'產區', subRegion:'子產區', vintage:'年份（或者 NV）',\n    saveWine:'儲存', guess:'估', editGuess:'改估法', saveGuess:'儲存估法', note:'私人品酒筆記（得你自己睇到）',\n    reveal:'揭曉', revealNow:'即刻揭曉', countdown:'倒數', minutes:'分鐘', cancelCountdown:'停止倒數',\n    revealsIn:'倒數揭曉', revealed:'已揭曉', guessedBy:'已估嘅人', nobody:'未有人估', yourWine:'你支酒',\n    leaderboard:'排行榜', myGuesses:'我嘅估法', lobby:'大堂', export:'匯出結果', remove:'移除',\n    total:'總分', pts:'分', answer:'答案', yourGuess:'你估', noGuess:'冇估',\n    grape:'葡萄', maxPerWine:'每支最高', waiting:'等緊酒款…', registerFirst:'登記你支酒先啦。',\n    hostAdds:'每位酒主登記自己支酒。', edit:'修改', del:'刪除', cancel:'取消', confirmReveal:'向所有人揭曉呢支酒？',\n    confirmRemove:'移除呢位玩家？', err:'出咗啲問題', optional:'可選', pick:'— 揀 —', other:'其他（下面自己打）',\n    freeText:'自己打', howScoring:'葡萄分按混釀百分比分配；估多咗錯嘅品種扣 2 分。子產區係產區之後嘅額外估法。',\n    photo:'酒標相（揭曉前保密）', takePhoto:'📸 影 / 上載酒標相', retake:'重影 / 更換', removePhoto:'移除相片',\n    typicalGrapes:'Typical grapes for', addAll:'Add all', tapToAdd:'Tap to add — check and adjust for your bottle.',\n    selfFill:'喺下面自己填', producer:'酒莊 / 生產商', style:'風格', photoHidden:'相片揭曉先會顯示',\n    hostCode:'你嘅主持人代碼（保密）', hostCodeHint:'得你先睇到。如果你喺另一個 app／瀏覽器開 link 冇咗主持人控制，可以用呢個代碼攞返。唔好分享俾客人。',\n    copyHostCode:'複製主持人代碼', hostCodeCopied:'已複製主持人代碼！', createHostCode:'建立我嘅主持人代碼', newHostCode:'新主持人代碼',\n    confirmNewHostCode:'建立新主持人代碼？舊代碼會失效。',\n    reclaimHost:'我係主持人 — 攞返主持人控制', reclaimHint:'你開咗呢個房，但喺另一個 app／瀏覽器開 link？輸入主持人代碼就可以攞返控制。',\n    enterHostCode:'主持人代碼（例如 K7P-3QX）', reclaimBtn:'攞返主持人控制', hostReclaimed:'歡迎返嚟，主持人！',\n    reclaimUnavailable:'呢個房係主持人代碼推出之前開嘅，所以喺度攞唔返主持人控制。請開一個新房。',\n  }\n};\nlet lang = localStorage.getItem('bt-lang') || 'en';\nconst t = k => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;\nconst esc = s => String(s ?? '').replace(/[&<>\"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[m]));\nconst $ = sel => document.querySelector(sel);\nconst app = $('#app');\n\nlet view = null;           // current lobby view from server\nlet lobbyCode = null;\nlet pollTimer = null;\nlet tab = 'lobby';         // lobby | leaderboard | mine\nlet openForm = null;       // {type:'wine'|'guess', wineId?, editWine?}\nlet formState = {};        // transient selections for open form\nlet joinState = { name: '', avatar: '🐰' }; // preserved across re-renders/polling\nlet reclaimState = { open: false, code: '' }; // host reclaim form, preserved across polling\nlet notice = '';\n\nfunction tokenKey(code){ return 'bt-token-' + code; }\nfunction myToken(){ return lobbyCode ? localStorage.getItem(tokenKey(lobbyCode)) : null; }\nfunction hostCodeKey(code){ return 'bt-hostcode-' + code; }\nfunction myHostCode(){ return lobbyCode ? localStorage.getItem(hostCodeKey(lobbyCode)) : null; }\n\nasync function api(method, path, body) {\n  const res = await fetch(path, { method, headers: {'Content-Type':'application/json'}, body: body ? JSON.stringify(body) : undefined });\n  const data = await res.json().catch(() => ({}));\n  if (!res.ok) throw new Error(data.error || t('err'));\n  return data;\n}\nasync function refresh() {\n  if (!lobbyCode) return;\n  try {\n    const data = await api('GET', `/api/lobbies/${lobbyCode}?token=${encodeURIComponent(myToken() || '')}`);\n    const onJoinScreen = !!(view && !view.me && document.querySelector('#joinName'));\n    view = data.view;\n    // Never re-render the join screen on a poll: it would wipe the name/avatar\n    // the guest is typing. Their form state is kept in joinState regardless.\n    // Same for an open host-reclaim form (join screen or duplicate-guest lobby).\n    if (openForm || reclaimState.open || (onJoinScreen && !view.me)) updateCountdowns();\n    else render();\n  } catch (e) { /* keep last view */ }\n}\nfunction startPolling(){ stopPolling(); pollTimer = setInterval(refresh, 4000); }\nfunction stopPolling(){ if (pollTimer) clearInterval(pollTimer); pollTimer = null; }\n\nfunction avatarPicker(selected, idPrefix) {\n  return `<div class=\"avatars\" id=\"${idPrefix}\">${AVATARS.map(a =>\n    `<button type=\"button\" data-avatar=\"${a}\" class=\"${a===selected?'sel':''}\">${a}</button>`).join('')}</div>`;\n}\nfunction wireAvatarPicker(idPrefix, state) {\n  const el = document.getElementById(idPrefix);\n  if (!el) return;\n  el.addEventListener('click', e => {\n    const b = e.target.closest('[data-avatar]'); if (!b) return;\n    state.avatar = b.dataset.avatar;\n    el.querySelectorAll('button').forEach(x => x.classList.toggle('sel', x === b));\n  });\n}\n\n// ---------- Home / create ----------\nfunction renderHome() {\n  stopPolling(); lobbyCode = null; view = null;\n  const st = { avatar: '🐼' };\n  app.innerHTML = `\n    <h1>🌙 ${t('title')}</h1>\n    <p class=\"muted\">${t('howScoring')}</p>\n    <div class=\"card\">\n      <h2>${t('createLobby')}</h2>\n      ${notice ? `<div class=\"error\">${esc(notice)}</div>` : ''}\n      <label>${t('lobbyName')}</label><input id=\"lobbyName\" placeholder=\"${t('lobbyNamePh')}\">\n      <label>${t('yourName')}</label><input id=\"hostName\" placeholder=\"${t('namePh')}\">\n      <label>${t('avatar')}</label>${avatarPicker(st.avatar, 'hostAvatars')}\n      <p class=\"muted small\">🍾 ${t('rules')}</p>\n      <label>${t('scoring')}</label>\n      <div class=\"row\">\n        ${[['grape',10],['country',5],['region',5],['subRegion',5],['vintage',5]].map(([k,v]) =>\n          `<div><label class=\"small\">${t(k === 'subRegion' ? 'subRegion' : k)}</label><input type=\"number\" min=\"0\" max=\"20\" id=\"sc-${k}\" value=\"${v}\"></div>`).join('')}\n      </div>\n      <p class=\"muted small\">${t('maxPerWine')}: <b id=\"maxPts\">30</b> ${t('pts')}</p>\n      <button id=\"createBtn\" style=\"width:100%\">${t('create')}</button>\n    </div>`;\n  notice = '';\n  wireAvatarPicker('hostAvatars', st);\n  const updMax = () => { $('#maxPts').textContent = ['grape','country','region','subRegion','vintage']\n    .reduce((a,k) => a + (Number($('#sc-'+k).value) || 0), 0); };\n  ['grape','country','region','subRegion','vintage'].forEach(k => $('#sc-'+k).addEventListener('input', updMax));\n  $('#createBtn').onclick = async () => {\n    try {\n      const scoring = {};\n      ['grape','country','region','subRegion','vintage'].forEach(k => scoring[k] = Number($('#sc-'+k).value));\n      const data = await api('POST', '/api/lobbies', {\n        lobbyName: $('#lobbyName').value, hostName: $('#hostName').value,\n        avatar: st.avatar, scoring });\n      localStorage.setItem(tokenKey(data.code), data.token);\n      if (data.hostCode) localStorage.setItem(hostCodeKey(data.code), data.hostCode);\n      location.hash = '#/lobby/' + data.code;\n    } catch (e) { notice = e.message; renderHome(); }\n  };\n}\n\n// ---------- Lobby ----------\nfunction joinUrl(){ return location.origin + location.pathname + '#/lobby/' + lobbyCode; }\n\n// Host reclaim: for the host who opened the link in a different app/browser\n// (host token lives in the original browser's localStorage).\nfunction reclaimHtml(v) {\n  if (!v.hostReclaimAvailable) return `<p class=\"muted small\">${t('reclaimUnavailable')}</p>`;\n  if (!reclaimState.open) return `<p class=\"center\"><button class=\"ghost\" id=\"reclaimToggle\" type=\"button\">👑 ${t('reclaimHost')}</button></p>`;\n  return `<div class=\"card\"><h2>👑 ${t('reclaimHost')}</h2>\n    <p class=\"muted small\">${t('reclaimHint')}</p>\n    <label>${t('enterHostCode')}</label>\n    <input id=\"reclaimCode\" value=\"${esc(reclaimState.code)}\" placeholder=\"K7P-3QX\" autocomplete=\"off\" autocapitalize=\"characters\" style=\"text-transform:uppercase\">\n    <p></p><div class=\"row\"><button id=\"reclaimBtn\" type=\"button\">${t('reclaimBtn')}</button>\n    <button class=\"secondary\" id=\"reclaimCancel\" type=\"button\">${t('cancel')}</button></div></div>`;\n}\nfunction wireReclaim() {\n  const tog = $('#reclaimToggle');\n  if (tog) tog.onclick = () => { reclaimState.open = true; render(); const i = $('#reclaimCode'); if (i) i.focus(); };\n  const inp = $('#reclaimCode');\n  if (inp) inp.addEventListener('input', e => { reclaimState.code = e.target.value; });\n  const cancel = $('#reclaimCancel');\n  if (cancel) cancel.onclick = () => { reclaimState.open = false; reclaimState.code = ''; render(); };\n  const btn = $('#reclaimBtn');\n  if (btn) btn.onclick = async () => {\n    reclaimState.code = $('#reclaimCode').value;\n    try {\n      const data = await api('POST', `/api/lobbies/${lobbyCode}/reclaim-host`,\n        { hostCode: reclaimState.code, token: myToken() || '' });\n      localStorage.setItem(tokenKey(lobbyCode), data.token);\n      if (data.hostCode) localStorage.setItem(hostCodeKey(lobbyCode), data.hostCode);\n      reclaimState = { open: false, code: '' };\n      view = data.view; notice = t('hostReclaimed'); tab = 'lobby'; render();\n    } catch (e) { alert(e.message); }\n  };\n}\n\n// Shown only to the host: their private reclaim code (stored in this browser;\n// the server keeps only a hash and never sends it in the lobby view).\nfunction hostCodeHtml(v) {\n  if (!v.me || !v.me.isHost) return '';\n  const code = myHostCode();\n  if (!code) return `<p class=\"center\"><button class=\"ghost\" id=\"hostCodeBtn\" type=\"button\">👑 ${v.hostReclaimAvailable ? t('newHostCode') : t('createHostCode')}</button></p>`;\n  return `<div class=\"card\"><label>👑 ${t('hostCode')}</label>\n    <p class=\"center\"><span class=\"code\">${esc(code)}</span></p>\n    <p class=\"muted small\">${t('hostCodeHint')}</p>\n    <div class=\"row\"><button class=\"secondary\" id=\"copyHostCodeBtn\" type=\"button\">${t('copyHostCode')}</button>\n    <button class=\"ghost\" id=\"hostCodeBtn\" type=\"button\">${t('newHostCode')}</button></div></div>`;\n}\nfunction wireHostCode(v) {\n  const copy = $('#copyHostCodeBtn');\n  if (copy) copy.onclick = async () => {\n    try { await navigator.clipboard.writeText(myHostCode() || ''); } catch {}\n    notice = t('hostCodeCopied'); render();\n  };\n  const btn = $('#hostCodeBtn');\n  if (btn) btn.onclick = async () => {\n    if (v.hostReclaimAvailable && !confirm(t('confirmNewHostCode'))) return;\n    try {\n      const data = await api('POST', `/api/lobbies/${lobbyCode}/host-code`, { token: myToken() });\n      if (data.hostCode) localStorage.setItem(hostCodeKey(lobbyCode), data.hostCode);\n      view = data.view; render();\n    } catch (e) { alert(e.message); }\n  };\n}\n\nfunction render() {\n  if (!view) { app.innerHTML = `<p class=\"muted center\">Loading…</p>`; return; }\n  if (!view.me) return renderJoin();\n  const v = view;\n  let html = `<h1>${esc(v.name)}</h1>\n    <p class=\"muted small\">${t('byob')} · ${t('maxPerWine')} ${v.maxPerWine} ${t('pts')}</p>\n    <div class=\"card\"><label>${t('share')}</label>\n      <div class=\"row\"><input readonly value=\"${esc(joinUrl())}\" id=\"joinLink\">\n      <button class=\"fixed secondary\" id=\"copyBtn\">${t('copyLink')}</button></div>\n      <p class=\"center\"><span class=\"muted small\">${t('code')}</span><br><span class=\"code\">${esc(v.code.toUpperCase())}</span></p>\n    </div>\n    ${v.me.isHost ? hostCodeHtml(v) : reclaimHtml(v)}\n    <div class=\"tabs\">\n      <button data-tab=\"lobby\" class=\"${tab==='lobby'?'sel':''}\">${t('lobby')}</button>\n      <button data-tab=\"leaderboard\" class=\"${tab==='leaderboard'?'sel':''}\">${t('leaderboard')}</button>\n      <button data-tab=\"mine\" class=\"${tab==='mine'?'sel':''}\">${t('myGuesses')}</button>\n    </div>`;\n  if (v.finished && v.winner) html += `<div class=\"success center\"><h2>🏆 ${t('winner')}: ${esc(v.winner.avatar)} ${esc(v.winner.name)}</h2><p>${v.winner.total} ${t('pts')} · ${t('gameFinished')}</p></div>`;\n  if (notice) html += `<div class=\"success\">${esc(notice)}</div>`;\n  if (tab === 'lobby') html += renderLobbyTab(v);\n  else if (tab === 'leaderboard') html += renderLeaderboard(v);\n  else html += renderMine(v);\n  app.innerHTML = html;\n  notice = '';\n  $('#copyBtn').onclick = async () => {\n    try { await navigator.clipboard.writeText(joinUrl()); notice = t('copied'); }\n    catch { $('#joinLink').select(); document.execCommand('copy'); notice = t('copied'); }\n    render();\n  };\n  app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; openForm = null; render(); });\n  wireHostCode(v);\n  wireReclaim();\n  wireLobbyActions(v);\n  updateCountdowns();\n}\n\nfunction renderJoin() {\n  const st = joinState;\n  app.innerHTML = `<h1>🌙 ${t('title')}</h1>\n    <div class=\"card\"><h2>${esc(view.name)}</h2><p>${t('invited')}</p>\n    ${notice ? `<div class=\"error\">${esc(notice)}</div>` : ''}\n    <label>${t('yourName')}</label><input id=\"joinName\" placeholder=\"${t('namePh')}\" value=\"${esc(st.name)}\" autocomplete=\"name\">\n    <label>${t('avatar')}</label>${avatarPicker(st.avatar, 'joinAvatars')}\n    <p></p><button id=\"joinBtn\" style=\"width:100%\">${t('join')}</button></div>\n    ${reclaimHtml(view)}`;\n  notice = '';\n  wireReclaim();\n  wireAvatarPicker('joinAvatars', st);\n  $('#joinName').addEventListener('input', e => { st.name = e.target.value; });\n  $('#joinBtn').onclick = async () => {\n    st.name = $('#joinName').value;\n    try {\n      const data = await api('POST', `/api/lobbies/${lobbyCode}/join`, { name: st.name, avatar: st.avatar });\n      localStorage.setItem(tokenKey(lobbyCode), data.token);\n      view = data.view; render();\n    } catch (e) { notice = e.message; renderJoin(); }\n  };\n}\n\nfunction playerList(v) {\n  return `<div class=\"card\"><h2>${t('players')} (${v.players.length})</h2>\n    ${v.players.map(p => `<div class=\"row\" style=\"margin:.35rem 0\"><span>${esc(p.avatar)} ${esc(p.name)}\n      ${p.isHost ? `<span class=\"badge host\">${t('host')}</span>` : ''}\n      ${v.me && p.id === v.me.id ? `<span class=\"badge\">${t('you')}</span>` : ''}</span>\n      ${v.me && v.me.isHost && !p.isHost ? `<button class=\"fixed small danger\" data-remove=\"${p.id}\">${t('remove')}</button>` : ''}\n    </div>`).join('')}</div>`;\n}\n\nfunction wineCard(v, w) {\n  const d = w.details;\n  let html = `<div class=\"card\"><div class=\"wine-head\">\n    <div><span class=\"wine-emoji\">${esc(w.emoji)}</span>\n      ${w.flight ? `<span class=\"badge\">${esc(w.flight)}</span>` : ''}\n      ${w.revealed ? `<span class=\"badge green\">${t('revealed')}</span>` : ''}\n      ${w.isMine ? `<span class=\"badge\">${t('yourWine')}</span>` : ''}\n      <div class=\"muted small\">${esc(w.ownerName)}</div></div>\n    <div class=\"row fixed\">`;\n  if (w.canGuess) html += `<button class=\"small\" data-guess=\"${w.id}\">${w.myGuess ? t('editGuess') : t('guess')}</button>`;\n  if (w.canReveal && !w.revealAt) html += `<button class=\"small secondary\" data-reveal=\"${w.id}\">${t('reveal')}</button>`;\n  if (w.revealAt && w.canReveal) html += `<button class=\"small danger\" data-cancel-reveal=\"${w.id}\">${t('cancelCountdown')}</button>`;\n  if (!w.revealed && d && w.isMine) html += `<button class=\"small ghost\" data-edit-wine=\"${w.id}\">${t('edit')}</button>\n    <button class=\"small ghost\" data-del-wine=\"${w.id}\">${t('del')}</button>`;\n  html += `</div></div>`;\n  if (w.revealAt) html += `<p class=\"countdown\">⏳ ${t('revealsIn')} <span data-countdown=\"${w.revealAt}\">…</span></p>`;\n  if (d && (w.revealed || w.isMine)) {\n    html += `${d.photo ? `<p><img class=\"wine-photo\" src=\"${d.photo}\" alt=\"\"></p>` : ''}<p><b>${esc(d.name)}</b>${d.producer ? ` <span class=\"muted\">· ${esc(d.producer)}</span>` : ''}<br>\n      ${esc(d.grapes.map(g => g.name + (g.pct ? ' ' + g.pct + '%' : '')).join(', '))}<br>\n      ${esc(d.country)}${d.region ? ' · ' + esc(d.region) : ''}${d.subRegion ? ' · ' + esc(d.subRegion) : ''} · ${esc(d.vintage)}</p>`;\n  }\n  html += `<p class=\"muted small\">${t('guessedBy')}: ${w.guessedBy.length ? esc(w.guessedBy.join(', ')) : t('nobody')}</p>`;\n  if (w.revealed && w.results) {\n    html += `<table><tr><th></th><th>${t('grape')}</th><th>${t('country')}</th><th>${t('region')}</th><th>${t('subRegion')}</th><th>${t('vintage')}</th><th>${t('total')}</th></tr>\n      ${w.results.map(r => `<tr><td>${esc(r.playerName)}</td><td>${r.score.grape}</td><td>${r.score.country}</td><td>${r.score.region}</td><td>${r.score.subRegion}</td><td>${r.score.vintage}</td><td><b>${r.score.total}</b></td></tr>`).join('')}\n      </table>`;\n  }\n  if (openForm && openForm.type === 'guess' && openForm.wineId === w.id) html += guessForm(w);\n  if (openForm && openForm.type === 'reveal' && openForm.wineId === w.id) {\n    html += `<div class=\"card\"><label>${t('countdown')}</label>\n      <div class=\"row\">${[0,1,3,5,10].map(m => `<button class=\"secondary\" data-do-reveal=\"${w.id}\" data-mins=\"${m}\">${m === 0 ? t('revealNow') : m + ' ' + t('minutes')}</button>`).join('')}</div></div>`;\n  }\n  html += `</div>`;\n  return html;\n}\n\nfunction renderLobbyTab(v) {\n  let html = playerList(v);\n  const canAdd = !v.finished; // owner-only registration: you register your own bottle\n  html += `<h2>${t('wines')} (${v.wines.length})</h2>`;\n  if (!v.wines.length) html += `<p class=\"muted\">${t('waiting')} ${t('registerFirst')}</p>`;\n  html += v.wines.map(w => wineCard(v, w)).join('');\n  if (openForm && openForm.type === 'wine') html += wineForm(openForm.editWine);\n  else if (canAdd) html += `<button id=\"addWineBtn\" style=\"width:100%\">+ ${t('addWine')}</button>`;\n  if (v.me.isHost && !v.finished && v.wines.length) html += `<p></p><button id=\"finishBtn\" style=\"width:100%\">${t('finish')}</button>`;\n  if (v.me.isHost) html += `<p class=\"center\"><a href=\"/api/lobbies/${v.code}/export?token=${encodeURIComponent(myToken() || '')}\"><button class=\"ghost\" type=\"button\">↓ ${t('export')}</button></a></p>`;\n  return html;\n}\n\nfunction renderLeaderboard(v) {\n  if (!v.leaderboard.length) return `<div class=\"card\"><p class=\"muted\">${t('waiting')}</p></div>`;\n  const revealed = v.wines.filter(w => w.revealed);\n  return `<div class=\"card\"><h2>🏆 ${t('leaderboard')}</h2>\n    <table><tr><th>#</th><th>${t('players')}</th>${revealed.map(w => `<th>${esc(w.emoji)}</th>`).join('')}<th>${t('total')}</th></tr>\n    ${v.leaderboard.map(r => `<tr><td>${r.rank}</td><td>${esc(r.avatar)} ${esc(r.name)}${v.me && r.playerId === v.me.id ? ' ← ' + t('you') : ''}</td>\n      ${revealed.map(w => `<td>${r.perWine[w.id] ? r.perWine[w.id].total : '—'}</td>`).join('')}\n      <td><b>${r.total}</b></td></tr>`).join('')}\n    </table></div>`;\n}\n\nfunction renderMine(v) {\n  const mine = v.wines.filter(w => w.myGuess || w.revealed);\n  if (!mine.length) return `<div class=\"card\"><p class=\"muted\">${t('noGuess')}</p></div>`;\n  return mine.map(w => {\n    const g = w.myGuess, d = w.details;\n    const myResult = w.revealed && w.results ? w.results.find(r => r.playerName === v.me.name) : null;\n    return `<div class=\"card\"><div class=\"wine-head\"><span class=\"wine-emoji\">${esc(w.emoji)}</span>\n      ${myResult ? `<span class=\"badge green\">${myResult.score.total} ${t('pts')}</span>` : ''}</div>\n      ${d && w.revealed && d.photo ? `<p><img class=\"wine-photo\" src=\"${d.photo}\" alt=\"\"></p>` : ''}\n      ${d && w.revealed ? `<p><b>${t('answer')}:</b> ${esc(d.name)} — ${esc(d.grapes.map(x => x.name + (x.pct ? ' ' + x.pct + '%' : '')).join(', '))} · ${esc(d.country)} · ${esc(d.region)}${d.subRegion ? ' · ' + esc(d.subRegion) : ''} · ${esc(d.vintage)}</p>` : ''}\n      ${g ? `<p><b>${t('yourGuess')}:</b> ${esc((g.grapes || []).join(', ') || '—')} · ${esc(g.country || '—')} · ${esc(g.region || '—')}${g.subRegion ? ' · ' + esc(g.subRegion) : ''} · ${esc(g.vintage || '—')}</p>\n      ${g.note ? `<p class=\"muted\">📝 ${esc(g.note)}</p>` : ''}` : `<p class=\"muted\">${t('noGuess')}</p>`}\n      ${myResult ? `<p class=\"small muted\">${t('grape')} ${myResult.score.grape} · ${t('country')} ${myResult.score.country} · ${t('region')} ${myResult.score.region} · ${t('subRegion')} ${myResult.score.subRegion} · ${t('vintage')} ${myResult.score.vintage}</p>` : ''}\n    </div>`;\n  }).join('');\n}\n\n// ---------- Forms ----------\nfunction geoSelects(prefix, values) {\n  const countries = Object.keys(window.WINE_GEO);\n  return `\n    <label>${t('country')}</label>\n    <select id=\"${prefix}-country\"><option value=\"\">${t('pick')}</option>\n      ${countries.map(c => `<option ${values.country === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}\n      <option value=\"__other\">${t('other')}</option></select>\n    <input id=\"${prefix}-country-other\" placeholder=\"${t('freeText')}\" style=\"display:none;margin-top:.4rem\">\n    <label>${t('region')}</label>\n    <select id=\"${prefix}-region\"><option value=\"\">${t('pick')}</option></select>\n    <input id=\"${prefix}-region-other\" placeholder=\"${t('freeText')}\" style=\"display:none;margin-top:.4rem\">\n    <label>${t('subRegion')} <span class=\"muted small\">(${t('optional')})</span></label>\n    <select id=\"${prefix}-sub\"><option value=\"\">${t('pick')}</option></select>\n    <input id=\"${prefix}-sub-other\" placeholder=\"${t('freeText')}\" style=\"display:none;margin-top:.4rem\">`;\n}\nfunction wireGeo(prefix, values, onChange) {\n  const cSel = $('#' + prefix + '-country'), rSel = $('#' + prefix + '-region'), sSel = $('#' + prefix + '-sub');\n  function fillRegions() {\n    const regions = window.WINE_GEO[cSel.value] ? Object.keys(window.WINE_GEO[cSel.value]) : [];\n    rSel.innerHTML = `<option value=\"\">${t('pick')}</option>` + regions.map(r =>\n      `<option ${values.region === r ? 'selected' : ''}>${esc(r)}</option>`).join('') + `<option value=\"__other\">${t('other')}</option>`;\n    if (values.region && !regions.includes(values.region)) { rSel.value = '__other'; $('#' + prefix + '-region-other').value = values.region; }\n    fillSubs();\n  }\n  function fillSubs() {\n    const subs = (window.WINE_GEO[cSel.value] && window.WINE_GEO[cSel.value][rSel.value]) || [];\n    sSel.innerHTML = `<option value=\"\">${t('pick')}</option>` + subs.map(s =>\n      `<option ${values.subRegion === s ? 'selected' : ''}>${esc(s)}</option>`).join('') + `<option value=\"__other\">${t('other')}</option>`;\n    if (values.subRegion && !subs.includes(values.subRegion)) { sSel.value = '__other'; $('#' + prefix + '-sub-other').value = values.subRegion; }\n    toggleOther();\n  }\n  function toggleOther() {\n    $('#' + prefix + '-country-other').style.display = cSel.value === '__other' ? '' : 'none';\n    $('#' + prefix + '-region-other').style.display = rSel.value === '__other' ? '' : 'none';\n    $('#' + prefix + '-sub-other').style.display = sSel.value === '__other' ? '' : 'none';\n  }\n  if (values.country && !window.WINE_GEO[values.country]) { cSel.value = '__other'; $('#' + prefix + '-country-other').value = values.country; }\n  cSel.onchange = () => { values.region = ''; values.subRegion = ''; fillRegions(); if (onChange) onChange(); };\n  rSel.onchange = () => { values.subRegion = ''; fillSubs(); if (onChange) onChange(); };\n  sSel.onchange = () => { toggleOther(); if (onChange) onChange(); };\n  fillRegions();\n}\nfunction readGeo(prefix) {\n  const val = (sel, other) => { const s = $('#' + sel); return s.value === '__other' ? $('#' + other).value.trim() : s.value; };\n  return {\n    country: val(prefix + '-country', prefix + '-country-other'),\n    region: val(prefix + '-region', prefix + '-region-other'),\n    subRegion: val(prefix + '-sub', prefix + '-sub-other'),\n  };\n}\nfunction grapeChips(selected) {\n  return `<div class=\"chips\" id=\"grapeChips\">${window.GRAPES.map(g =>\n    `<button type=\"button\" data-grape=\"${esc(g)}\" class=\"${selected.includes(g) ? 'sel' : ''}\">${esc(g)}</button>`).join('')}</div>`;\n}\nfunction wireGrapes(onChange) {\n  $('#grapeChips').addEventListener('click', e => {\n    const b = e.target.closest('[data-grape]'); if (!b) return;\n    b.classList.toggle('sel'); if (onChange) onChange(selectedGrapes());\n  });\n}\nfunction selectedGrapes() {\n  return [...document.querySelectorAll('#grapeChips button.sel')].map(b => b.dataset.grape)\n    .filter(g => g !== 'Other');\n}\n\nfunction downscalePhoto(file) {\n  return new Promise((resolve, reject) => {\n    const img = new Image();\n    const url = URL.createObjectURL(file);\n    img.onload = () => {\n      URL.revokeObjectURL(url);\n      const max = 1280, scale = Math.min(1, max / Math.max(img.width, img.height));\n      const canvas = document.createElement('canvas');\n      canvas.width = Math.round(img.width * scale); canvas.height = Math.round(img.height * scale);\n      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);\n      resolve(canvas.toDataURL('image/jpeg', 0.82));\n    };\n    img.onerror = reject;\n    img.src = url;\n  });\n}\n\n\n// Typical grapes by place (manual helper only — owner checks/adjusts).\nfunction typicalGrapesFor(geo) {\n  const map = window.TYPICAL_GRAPES || {};\n  return map[geo.subRegion] || map[geo.region] || map[geo.country] || [];\n}\n\nfunction wineForm(editWine) {\n  const d = editWine ? editWine.details : null;\n  const photo = openForm.photo !== undefined ? openForm.photo : (d && d.photo) || '';\n  formState = { emoji: editWine ? editWine.emoji : (openForm.emoji || '🍇'), photo };\n  const selGrapes = d ? (d.grapes || []).map(g => g.name).filter(g => window.GRAPES.includes(g)) : [];\n  const otherGrapes = d ? (d.grapes || []).map(g => g.name).filter(g => !window.GRAPES.includes(g)) : [];\n  setTimeout(() => {\n    // geo wired below once grape helpers exist\n    const pctBox = $('#pctBox');\n    const drawPcts = grapes => {\n      pctBox.innerHTML = grapes.length > 1\n        ? `<label>${t('blendPct')}</label>` + grapes.map(g => {\n            const old = d && d.grapes.find(x => x.name === g);\n            return `<div class=\"pct-row\"><span>${esc(g)}</span><input type=\"number\" min=\"0\" max=\"100\" data-pct=\"${esc(g)}\" value=\"${old && old.pct ? old.pct : ''}\" placeholder=\"%\"></div>`;\n          }).join('')\n        : '';\n    };\n    drawPcts(selGrapes);\n    wireGrapes(drawPcts);\n    const drawSuggestion = () => {\n      const box = $('#typicalGrapes'); if (!box) return;\n      const geo = readGeo('w');\n      const grapes = typicalGrapesFor(geo);\n      if (!grapes.length) { box.innerHTML = ''; return; }\n      const place = geo.subRegion || geo.region || geo.country;\n      box.innerHTML = `<div class=\"success\"><b>${t('typicalGrapes')} ${esc(place)}:</b> ${esc(grapes.join(', '))}<br>\n        <span class=\"muted small\">${t('tapToAdd')}</span><p></p>\n        <button type=\"button\" class=\"secondary\" id=\"addTypicalBtn\">${t('addAll')}</button></div>`;\n      $('#addTypicalBtn').onclick = () => {\n        document.querySelectorAll('#grapeChips button[data-grape]').forEach(b => {\n          if (grapes.includes(b.dataset.grape)) b.classList.add('sel');\n        });\n        drawPcts(selectedGrapes());\n      };\n    };\n    wireGeo('w', d || {}, drawSuggestion);\n    drawSuggestion();\n    const emojiBox = $('#wineEmojis');\n    emojiBox.addEventListener('click', e => {\n      const b = e.target.closest('[data-avatar]'); if (!b) return;\n      formState.emoji = b.dataset.avatar; openForm.emoji = formState.emoji;\n      emojiBox.querySelectorAll('button').forEach(x => x.classList.toggle('sel', x === b));\n    });\n    const fileInput = $('#photoInput');\n    $('#takePhotoBtn').onclick = () => fileInput.click();\n    fileInput.onchange = async () => {\n      if (!fileInput.files[0]) return;\n      try {\n        openForm.photo = await downscalePhoto(fileInput.files[0]);\n        render();\n      } catch { alert(t('err')); }\n    };\n    const rm = $('#removePhotoBtn');\n    if (rm) rm.onclick = () => { openForm.photo = ''; render(); };\n    $('#saveWineBtn').onclick = async () => {\n      try {\n        const grapes = selectedGrapes().map(name => {\n          const inp = document.querySelector(`[data-pct=\"${CSS.escape(name)}\"]`);\n          return { name, pct: inp && inp.value ? Number(inp.value) : 0 };\n        });\n        const other = $('#otherGrape').value.trim();\n        if (other) other.split(',').map(x => x.trim()).filter(Boolean).forEach(name => grapes.push({ name, pct: 0 }));\n        const payload = { token: myToken(), name: $('#wineName').value, producer: $('#wineProducer').value,\n          style: $('#wineStyle').value, emoji: formState.emoji,\n          flight: $('#wineFlight').value, grapes, ...readGeo('w'), vintage: $('#wineVintage').value,\n          photo: formState.photo || '' };\n        const data = editWine\n          ? await api('PUT', `/api/lobbies/${lobbyCode}/wines/${editWine.id}`, payload)\n          : await api('POST', `/api/lobbies/${lobbyCode}/wines`, payload);\n        view = data.view; openForm = null; render();\n      } catch (e) { alert(e.message); }\n    };\n    $('#cancelWineBtn').onclick = () => { openForm = null; render(); };\n  }, 0);\n  return `<div class=\"card\"><h2>${t('addWine')}</h2>\n    <label>${t('photo')}</label>\n    ${photo ? `<p><img class=\"wine-photo\" src=\"${photo}\" alt=\"\"></p>\n      <div class=\"row\"><button type=\"button\" class=\"secondary\" id=\"takePhotoBtn\">${t('retake')}</button>\n      <button type=\"button\" class=\"ghost\" id=\"removePhotoBtn\">${t('removePhoto')}</button></div>\n      <p class=\"muted small\">${t('photoHidden')}</p>`\n    : `<button type=\"button\" class=\"secondary\" id=\"takePhotoBtn\" style=\"width:100%\">${t('takePhoto')}</button>`}\n    <input type=\"file\" id=\"photoInput\" accept=\"image/*\" capture=\"environment\" style=\"display:none\">\n    <label>${t('wineName')}</label><input id=\"wineName\" value=\"${d ? esc(d.name || '') : ''}\">\n    <label>${t('producer')} <span class=\"muted small\">(${t('optional')})</span></label><input id=\"wineProducer\" value=\"${d ? esc(d.producer || '') : ''}\">\n    <label>${t('style')} <span class=\"muted small\">(${t('optional')})</span></label><input id=\"wineStyle\" placeholder=\"red / white / sparkling…\" value=\"${d ? esc(d.style || '') : ''}\">\n    <label>${t('wineEmoji')}</label>\n    <div class=\"avatars\" id=\"wineEmojis\">${WINE_EMOJIS.map(e =>\n      `<button type=\"button\" data-avatar=\"${e}\" class=\"${e === formState.emoji ? 'sel' : ''}\">${e}</button>`).join('')}</div>\n    <label>${t('flight')}</label><input id=\"wineFlight\" value=\"${editWine ? esc(editWine.flight || '') : ''}\">\n    ${geoSelects('w', d || {})}\n    <div id=\"typicalGrapes\"></div>\n    <label>${t('grapes')}</label>${grapeChips(selGrapes)}\n    <div id=\"pctBox\"></div>\n    <label>${t('otherGrape')}</label><input id=\"otherGrape\" value=\"${esc(otherGrapes.join(', '))}\">\n    <label>${t('vintage')}</label><input id=\"wineVintage\" placeholder=\"2015 / NV\" value=\"${d ? esc(d.vintage || '') : ''}\">\n    <p></p><div class=\"row\"><button id=\"saveWineBtn\">${t('saveWine')}</button>\n    <button class=\"secondary\" id=\"cancelWineBtn\">${t('cancel')}</button></div></div>`;\n}\n\nfunction guessForm(w) {\n  const g = w.myGuess || {};\n  setTimeout(() => {\n    wireGeo('g', g);\n    wireGrapes(null);\n    $('#saveGuessBtn').onclick = async () => {\n      try {\n        const grapes = selectedGrapes();\n        const other = $('#otherGrape').value.trim();\n        if (other) grapes.push(other);\n        const data = await api('POST', `/api/lobbies/${lobbyCode}/guess`, {\n          token: myToken(), wineId: w.id, grapes, ...readGeo('g'),\n          vintage: $('#guessVintage').value, note: $('#guessNote').value });\n        view = data.view; openForm = null; render();\n      } catch (e) { alert(e.message); }\n    };\n    $('#cancelGuessBtn').onclick = () => { openForm = null; render(); };\n  }, 0);\n  return `<div class=\"card\"><h2>${t('guess')} ${esc(w.emoji)}</h2>\n    <p class=\"muted small\">${t('howScoring')}</p>\n    <label>${t('grapes')}</label>${grapeChips(g.grapes || [])}\n    <label>${t('otherGrape')}</label><input id=\"otherGrape\">\n    ${geoSelects('g', g)}\n    <label>${t('vintage')}</label><input id=\"guessVintage\" placeholder=\"2015 / NV\" value=\"${esc(g.vintage || '')}\">\n    <label>${t('note')}</label><textarea id=\"guessNote\">${esc(g.note || '')}</textarea>\n    <p></p><div class=\"row\"><button id=\"saveGuessBtn\">${t('saveGuess')}</button>\n    <button class=\"secondary\" id=\"cancelGuessBtn\">${t('cancel')}</button></div></div>`;\n}\n\nfunction wireLobbyActions(v) {\n  const fin = $('#finishBtn');\n  if (fin) fin.onclick = async () => {\n    if (!confirm(t('confirmFinish'))) return;\n    try { const data = await api('POST', `/api/lobbies/${lobbyCode}/finish`, { token: myToken() });\n      view = data.view; tab = 'leaderboard'; openForm = null; render(); } catch (e) { alert(e.message); }\n  };\n  const add = $('#addWineBtn');\n  if (add) add.onclick = () => { openForm = { type: 'wine' }; render(); };\n  app.querySelectorAll('[data-guess]').forEach(b => b.onclick = () => { openForm = { type: 'guess', wineId: b.dataset.guess }; render(); });\n  app.querySelectorAll('[data-reveal]').forEach(b => b.onclick = () => { openForm = { type: 'reveal', wineId: b.dataset.reveal }; render(); });\n  app.querySelectorAll('[data-do-reveal]').forEach(b => b.onclick = async () => {\n    try {\n      const data = await api('POST', `/api/lobbies/${lobbyCode}/reveal`,\n        { token: myToken(), wineId: b.dataset.doReveal, countdownMin: Number(b.dataset.mins) });\n      view = data.view; openForm = null; render();\n    } catch (e) { alert(e.message); }\n  });\n  app.querySelectorAll('[data-cancel-reveal]').forEach(b => b.onclick = async () => {\n    const data = await api('POST', `/api/lobbies/${lobbyCode}/cancel-reveal`, { token: myToken(), wineId: b.dataset.cancelReveal });\n    view = data.view; render();\n  });\n  app.querySelectorAll('[data-edit-wine]').forEach(b => b.onclick = () => {\n    openForm = { type: 'wine', editWine: v.wines.find(w => w.id === b.dataset.editWine) }; render();\n  });\n  app.querySelectorAll('[data-del-wine]').forEach(b => b.onclick = async () => {\n    if (!confirm(t('del') + '?')) return;\n    const data = await api('DELETE', `/api/lobbies/${lobbyCode}/wines/${b.dataset.delWine}`, { token: myToken() });\n    view = data.view; render();\n  });\n  app.querySelectorAll('[data-remove]').forEach(b => b.onclick = async () => {\n    if (!confirm(t('confirmRemove'))) return;\n    const data = await api('POST', `/api/lobbies/${lobbyCode}/remove-player`, { token: myToken(), playerId: b.dataset.remove });\n    view = data.view; render();\n  });\n}\n\nfunction updateCountdowns() {\n  document.querySelectorAll('[data-countdown]').forEach(el => {\n    const ms = Number(el.dataset.countdown) - Date.now();\n    if (ms <= 0) { el.textContent = '0:00'; refresh(); return; }\n    const s = Math.ceil(ms / 1000);\n    el.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');\n  });\n}\nsetInterval(updateCountdowns, 1000);\n\n// ---------- Router / language ----------\nfunction route() {\n  const m = location.hash.match(/^#\\/lobby\\/([a-z0-9]+)/i);\n  openForm = null; tab = 'lobby'; reclaimState = { open: false, code: '' };\n  if (m) {\n    lobbyCode = m[1].toLowerCase();\n    view = null; render();\n    refresh().then(() => { if (view) render(); });\n    startPolling();\n  } else renderHome();\n}\nwindow.addEventListener('hashchange', route);\n$('#langBtn').textContent = lang === 'en' ? 'HK' : 'EN';\n$('#langBtn').onclick = () => {\n  lang = lang === 'en' ? 'hk' : 'en';\n  localStorage.setItem('bt-lang', lang);\n  $('#langBtn').textContent = lang === 'en' ? 'HK' : 'EN';\n  $('#brandName').textContent = t('title');\n  if (lobbyCode && view) render(); else route();\n};\n$('#brandName').textContent = t('title');\nroute();\n"};

let db = { lobbies: {} };
try {
  if (fs.existsSync(DATA_FILE)) db = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  if (!db.lobbies) db = { lobbies: {} };
} catch (e) { console.error('Could not read data file, starting fresh:', e.message); }

let saveTimer = null;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      const tmp = DATA_FILE + '.tmp';
      fs.writeFileSync(tmp, JSON.stringify(db, null, 2));
      fs.renameSync(tmp, DATA_FILE);
    } catch (e) { console.error('Save failed:', e.message); }
  }, 100);
}

const id = () => crypto.randomBytes(8).toString('hex');
const token = () => crypto.randomBytes(24).toString('hex');
function lobbyCode() {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  let c;
  do { c = Array.from({ length: 6 }, () => chars[crypto.randomInt(chars.length)]).join(''); }
  while (db.lobbies[c]);
  return c;
}
// Host reclaim code: 6 unambiguous chars (shown as XXX-XXX), stored only as a hash.
// Lets the host regain host controls from another browser/app where the host
// token (localStorage) is not available. Never exposed in the public view.
function makeHostCode() {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no I/L/O/0/1
  return Array.from({ length: 6 }, () => chars[crypto.randomInt(chars.length)]).join('');
}
const normHostCode = s => String(s ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const fmtHostCode = c => c.slice(0, 3) + '-' + c.slice(3);
const hashHostCode = (lobbyCodeStr, code) =>
  crypto.createHash('sha256').update('bt-host:' + lobbyCodeStr + ':' + normHostCode(code)).digest('hex');
function hostCodeMatches(lobby, code) {
  if (!lobby.hostCodeHash || normHostCode(code).length !== 6) return false;
  const a = Buffer.from(hashHostCode(lobby.code, code), 'hex');
  const b = Buffer.from(lobby.hostCodeHash, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
// Basic rate limit: 5 wrong reclaim attempts per lobby+IP, then 10-min lockout (in-memory).
const reclaimAttempts = new Map();
function reclaimLocked(key) {
  const r = reclaimAttempts.get(key);
  return !!(r && r.lockedUntil > Date.now());
}
function reclaimFailed(key) {
  const r = reclaimAttempts.get(key) || { fails: 0, lockedUntil: 0 };
  r.fails++;
  if (r.fails >= 5) { r.lockedUntil = Date.now() + 10 * 60000; r.fails = 0; }
  reclaimAttempts.set(key, r);
}
const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const clean = (s, max = 120) => String(s ?? '').trim().slice(0, max);
const norm = s => clean(s).toLowerCase();
const round1 = n => Math.round(n * 10) / 10;

const DEFAULT_SCORING = { grape: 10, country: 5, region: 5, subRegion: 5, vintage: 5 };

function scoreGuess(wine, guess, scoring) {
  const s = scoring || DEFAULT_SCORING;
  const out = { grape: 0, country: 0, region: 0, subRegion: 0, vintage: 0, total: 0 };
  if (!guess) return out;
  // Grape: correct grapes earn points x blend share; -2 per wrong extra grape; floor 0.
  const actual = wine.grapes || [];
  const guessed = (guess.grapes || []).map(norm).filter(Boolean);
  if (actual.length && guessed.length) {
    const hasPct = actual.some(g => g.pct > 0);
    let pts = 0, wrong = 0;
    for (const g of guessed) {
      const match = actual.find(a => norm(a.name) === g);
      if (match) pts += s.grape * (hasPct ? (match.pct || 0) / 100 : 1 / actual.length);
      else wrong++;
    }
    out.grape = round1(Math.max(0, pts - 2 * wrong));
  }
  if (guess.country && norm(guess.country) === norm(wine.country)) out.country = s.country;
  if (guess.region && norm(guess.region) === norm(wine.region)) out.region = s.region;
  if (guess.subRegion && wine.subRegion && norm(guess.subRegion) === norm(wine.subRegion)) out.subRegion = s.subRegion;
  if (guess.vintage && norm(guess.vintage) === norm(wine.vintage)) out.vintage = s.vintage;
  out.total = round1(out.grape + out.country + out.region + out.subRegion + out.vintage);
  return out;
}

function applyCountdowns(lobby) {
  const now = Date.now();
  let changed = false;
  for (const w of lobby.wines) {
    if (!w.revealed && w.revealAt && w.revealAt <= now) { w.revealed = true; w.revealAt = null; changed = true; }
  }
  if (changed) save();
}

function leaderboard(lobby) {
  const rows = lobby.players.map(p => ({ playerId: p.id, name: p.name, avatar: p.avatar, isHost: !!p.isHost, total: 0, perWine: {} }));
  const byId = Object.fromEntries(rows.map(r => [r.playerId, r]));
  for (const w of lobby.wines) {
    if (!w.revealed) continue;
    for (const g of lobby.guesses.filter(g => g.wineId === w.id)) {
      const sc = scoreGuess(w, g, lobby.scoring);
      if (byId[g.playerId]) { byId[g.playerId].total = round1(byId[g.playerId].total + sc.total); byId[g.playerId].perWine[w.id] = sc; }
    }
  }
  rows.sort((a, b) => b.total - a.total);
  rows.forEach((r, i) => r.rank = i + 1);
  return rows;
}

// Filtered view: never send secret wine details or others' guesses before reveal.
function lobbyView(lobby, me) {
  applyCountdowns(lobby);
  const players = lobby.players.map(p => ({ id: p.id, name: p.name, avatar: p.avatar, isHost: !!p.isHost }));
  const nameOf = pid => (lobby.players.find(p => p.id === pid) || {}).name || '?';
  const wines = lobby.wines.map(w => {
    const mine = me && w.ownerId === me.id;
    const base = {
      id: w.id, emoji: w.emoji, ownerId: w.ownerId, ownerName: nameOf(w.ownerId),
      flight: w.flight || '', revealed: w.revealed, revealAt: w.revealAt || null,
      guessedBy: lobby.guesses.filter(g => g.wineId === w.id).map(g => nameOf(g.playerId)),
      myGuess: me ? (lobby.guesses.find(g => g.wineId === w.id && g.playerId === me.id) || null) : null,
      canGuess: !!(me && !lobby.finished && !w.revealed && w.ownerId !== me.id),
      canReveal: !!(me && me.isHost && !lobby.finished && !w.revealed),
    };
    if (base.myGuess) base.myGuess = { grapes: base.myGuess.grapes, country: base.myGuess.country, region: base.myGuess.region, subRegion: base.myGuess.subRegion, vintage: base.myGuess.vintage, note: base.myGuess.note };
    if (w.revealed || mine) { // host gets NO extra access: only owner (pre-reveal) or everyone (post-reveal)
      base.details = { name: w.name, producer: w.producer || '', style: w.style || '', grapes: w.grapes, country: w.country, region: w.region, subRegion: w.subRegion, vintage: w.vintage, photo: w.photo || '' };
    }
    base.isMine = !!mine;
    if (w.revealed) {
      base.results = lobby.guesses.filter(g => g.wineId === w.id).map(g => ({
        playerName: nameOf(g.playerId),
        guess: { grapes: g.grapes, country: g.country, region: g.region, subRegion: g.subRegion, vintage: g.vintage },
        score: scoreGuess(w, g, lobby.scoring),
      })).sort((a, b) => b.score.total - a.score.total);
    }
    return base;
  });
  return {
    code: lobby.code, name: lobby.name, mode: 'byob', scoring: lobby.scoring,
    finished: !!lobby.finished,
    winner: lobby.finished && lobby.wines.length ? (leaderboard(lobby)[0] || null) : null,
    maxPerWine: Object.values(lobby.scoring).reduce((a, b) => a + b, 0),
    players, wines,
    // Whether host reclaim is possible (code itself is never sent in the view;
    // it is returned only to the host at creation / reclaim / rotation).
    hostReclaimAvailable: !!lobby.hostCodeHash,
    me: me ? { id: me.id, name: me.name, avatar: me.avatar, isHost: !!me.isHost } : null,
    leaderboard: lobby.wines.some(w => w.revealed) ? leaderboard(lobby) : [],
  };
}

function send(res, status, body, type = 'application/json') {
  const data = type === 'application/json' ? JSON.stringify(body) : body;
  res.writeHead(status, { 'Content-Type': type + '; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(data);
}
function readBody(req, limit = 200000) {
  return new Promise((resolve, reject) => {
    let buf = '';
    req.on('data', c => { buf += c; if (buf.length > limit) { req.destroy(); reject(new Error('Request too large')); } });
    req.on('end', () => { try { resolve(buf ? JSON.parse(buf) : {}); } catch { reject(new Error('Bad JSON')); } });
    req.on('error', reject);
  });
}

function validateWine(b) {
  const grapes = Array.isArray(b.grapes) ? b.grapes.slice(0, 8).map(g => ({
    name: clean(g.name, 60), pct: Math.max(0, Math.min(100, Number(g.pct) || 0)),
  })).filter(g => g.name) : [];
  if (!clean(b.name)) throw new Error('Wine name is required');
  if (!grapes.length) throw new Error('Pick at least one grape');
  const pctSum = grapes.reduce((a, g) => a + g.pct, 0);
  if (pctSum > 0 && Math.abs(pctSum - 100) > 0.5) throw new Error('Blend percentages must total 100 (or leave all blank for equal split)');
  if (!clean(b.country)) throw new Error('Country is required');
  let photo = '';
  if (b.photo) {
    photo = String(b.photo);
    if (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=\s]+$/.test(photo) || photo.length > 900000)
      throw new Error('Photo must be a JPEG/PNG/WebP image under ~650KB (the app downscales it for you)');
  }
  return {
    name: clean(b.name, 140), producer: clean(b.producer, 100), style: clean(b.style, 60),
    emoji: clean(b.emoji, 8) || '🍇', flight: clean(b.flight, 60),
    grapes, country: clean(b.country, 60), region: clean(b.region, 80),
    subRegion: clean(b.subRegion, 80), vintage: clean(b.vintage, 10) || 'NV', photo,
  };
}

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    const parts = url.pathname.split('/').filter(Boolean);

    if (parts[0] !== 'api') {
      const file = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
      if (Object.prototype.hasOwnProperty.call(ASSETS, file)) {
        return send(res, 200, ASSETS[file], MIME[path.extname(file)] || 'text/plain');
      }
      return send(res, 200, ASSETS['index.html'], 'text/html');
    }

    // POST /api/lobbies
    if (req.method === 'POST' && parts.length === 2 && parts[1] === 'lobbies') {
      const b = await readBody(req);
      if (!clean(b.lobbyName) || !clean(b.hostName)) return send(res, 400, { error: 'Lobby name and your name are required' });
      const scoring = { ...DEFAULT_SCORING };
      if (b.scoring) for (const k of Object.keys(scoring)) {
        const v = Number(b.scoring[k]);
        if (Number.isFinite(v)) scoring[k] = Math.max(0, Math.min(20, v));
      }
      const code = lobbyCode();
      const host = { id: id(), name: clean(b.hostName, 40), avatar: clean(b.avatar, 8) || '🐼', token: token(), isHost: true };
      const hostCode = makeHostCode();
      const lobby = { code, name: clean(b.lobbyName, 80), mode: 'byob', finished: false, scoring, players: [host], wines: [], guesses: [], createdAt: Date.now(), hostCodeHash: hashHostCode(code, hostCode) };
      db.lobbies[code] = lobby; save();
      return send(res, 201, { code, token: host.token, hostCode: fmtHostCode(hostCode), view: lobbyView(lobby, host) });
    }

    if (parts[1] !== 'lobbies' || !parts[2]) return send(res, 404, { error: 'Not found' });
    const lobby = db.lobbies[parts[2].toLowerCase()];
    if (!lobby) return send(res, 404, { error: 'Lobby not found' });
    const body = req.method === 'GET' ? {} : await readBody(req, parts[3] === 'wines' ? 3000000 : 200000);
    const tok = body.token || url.searchParams.get('token') || '';
    const me = lobby.players.find(p => p.token === tok) || null;
    const action = parts[3] || '';

    if (req.method === 'GET' && !action) return send(res, 200, { view: lobbyView(lobby, me) });

    if (req.method === 'POST' && action === 'join') {
      if (!clean(body.name)) return send(res, 400, { error: 'Your name is required' });
      if (lobby.players.length >= 60) return send(res, 400, { error: 'Lobby is full' });
      const p = { id: id(), name: clean(body.name, 40), avatar: clean(body.avatar, 8) || '🐰', token: token(), isHost: false };
      lobby.players.push(p); save();
      return send(res, 201, { token: p.token, view: lobbyView(lobby, p) });
    }

    // POST /api/lobbies/:code/reclaim-host — host lost their token (different
    // browser/app): rebind to the EXISTING host player with the host code.
    // No duplicate player; host's wine/guesses are preserved. Token is rotated,
    // so the old browser (if it ever resurfaces) is no longer host.
    if (req.method === 'POST' && action === 'reclaim-host') {
      const host = lobby.players.find(p => p.isHost);
      if (!lobby.hostCodeHash || !host) {
        // Lobby created before host codes existed: cannot verify a reclaim
        // securely (name-only takeover would let any guest seize host), so refuse.
        return send(res, 400, { error: 'This lobby was created before host codes, so host cannot be reclaimed here. Please create a fresh lobby.', legacy: true });
      }
      const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
      const key = lobby.code + '|' + ip;
      if (reclaimLocked(key)) return send(res, 429, { error: 'Too many wrong host codes. Please wait 10 minutes and try again.' });
      if (!hostCodeMatches(lobby, body.hostCode)) {
        reclaimFailed(key);
        return send(res, 403, { error: 'Wrong host code' });
      }
      reclaimAttempts.delete(key);
      // If the reclaimer had already joined as a duplicate guest, merge that
      // guest into the host (their wine/guesses move over) and remove the duplicate.
      if (me && !me.isHost) {
        for (const w of lobby.wines) if (w.ownerId === me.id) w.ownerId = host.id;
        for (const g of lobby.guesses) {
          if (g.playerId !== me.id) continue;
          const w = lobby.wines.find(x => x.id === g.wineId);
          const hostAlreadyGuessed = lobby.guesses.some(x => x.wineId === g.wineId && x.playerId === host.id);
          if (!w || w.ownerId === host.id || hostAlreadyGuessed) g.playerId = '__drop__';
          else g.playerId = host.id;
        }
        lobby.guesses = lobby.guesses.filter(g => g.playerId !== '__drop__');
        lobby.players = lobby.players.filter(p => p.id !== me.id);
      }
      host.token = token();
      save();
      return send(res, 200, { token: host.token, hostCode: fmtHostCode(normHostCode(body.hostCode)), view: lobbyView(lobby, host) });
    }

    if (!me) return send(res, 401, { error: 'Please join the lobby first' });

    // POST /api/lobbies/:code/host-code — authenticated host creates (legacy
    // lobbies) or rotates their reclaim code. Old code stops working.
    if (req.method === 'POST' && action === 'host-code') {
      if (!me.isHost) return send(res, 403, { error: 'Host only' });
      const hostCode = makeHostCode();
      lobby.hostCodeHash = hashHostCode(lobby.code, hostCode);
      save();
      return send(res, 200, { hostCode: fmtHostCode(hostCode), view: lobbyView(lobby, me) });
    }


    if (req.method === 'POST' && action === 'wines' && !parts[4]) {
      if (lobby.finished) return send(res, 400, { error: 'Game has finished' });
      // Owner-only: the registering player is always the owner; nobody can register for someone else.
      const w = { id: id(), ownerId: me.id, revealed: false, revealAt: null, ...validateWine(body) };
      lobby.wines.push(w); save();
      return send(res, 201, { view: lobbyView(lobby, me) });
    }
    if ((req.method === 'PUT' || req.method === 'DELETE') && action === 'wines' && parts[4]) {
      const w = lobby.wines.find(x => x.id === parts[4]);
      if (!w) return send(res, 404, { error: 'Wine not found' });
      if (w.ownerId !== me.id) return send(res, 403, { error: 'Only the wine owner can edit or delete this wine' });
      if (w.revealed) return send(res, 400, { error: 'Already revealed' });
      if (req.method === 'DELETE') { lobby.wines = lobby.wines.filter(x => x.id !== w.id); lobby.guesses = lobby.guesses.filter(g => g.wineId !== w.id); }
      else Object.assign(w, validateWine(body));
      save();
      return send(res, 200, { view: lobbyView(lobby, me) });
    }
    if (req.method === 'POST' && action === 'guess') {
      const w = lobby.wines.find(x => x.id === body.wineId);
      if (!w) return send(res, 404, { error: 'Wine not found' });
      applyCountdowns(lobby);
      if (lobby.finished) return send(res, 400, { error: 'Game has finished' });
      if (w.revealed) return send(res, 400, { error: 'This wine has been revealed' });
      if (w.ownerId === me.id) return send(res, 403, { error: 'You cannot guess your own wine' });
      const guess = {
        wineId: w.id, playerId: me.id,
        grapes: Array.isArray(body.grapes) ? body.grapes.slice(0, 8).map(g => clean(g, 60)).filter(Boolean) : [],
        country: clean(body.country, 60), region: clean(body.region, 80),
        subRegion: clean(body.subRegion, 80), vintage: clean(body.vintage, 10),
        note: clean(body.note, 500), updatedAt: Date.now(),
      };
      const i = lobby.guesses.findIndex(g => g.wineId === w.id && g.playerId === me.id);
      if (i >= 0) lobby.guesses[i] = guess; else lobby.guesses.push(guess);
      save();
      return send(res, 200, { view: lobbyView(lobby, me) });
    }
    if (req.method === 'POST' && (action === 'reveal' || action === 'cancel-reveal')) {
      const w = lobby.wines.find(x => x.id === body.wineId);
      if (!w) return send(res, 404, { error: 'Wine not found' });
      if (!me.isHost) return send(res, 403, { error: 'Only the host can reveal wines' });
      if (w.revealed) return send(res, 400, { error: 'Already revealed' });
      if (action === 'cancel-reveal') w.revealAt = null;
      else {
        const mins = [0, 1, 3, 5, 10].includes(Number(body.countdownMin)) ? Number(body.countdownMin) : 0;
        if (mins === 0) { w.revealed = true; w.revealAt = null; }
        else w.revealAt = Date.now() + mins * 60000;
      }
      save();
      return send(res, 200, { view: lobbyView(lobby, me) });
    }
    if (req.method === 'POST' && action === 'finish') {
      if (!me.isHost) return send(res, 403, { error: 'Only the host can finish the game and announce the winner' });
      if (!lobby.wines.length) return send(res, 400, { error: 'No wines registered yet' });
      // Ending the game reveals any remaining wines, then the winner is announced.
      for (const w of lobby.wines) { w.revealed = true; w.revealAt = null; }
      lobby.finished = true; save();
      return send(res, 200, { view: lobbyView(lobby, me) });
    }
    if (req.method === 'POST' && action === 'remove-player') {
      if (!me.isHost) return send(res, 403, { error: 'Host only' });
      const target = lobby.players.find(p => p.id === body.playerId);
      if (!target || target.isHost) return send(res, 400, { error: 'Cannot remove that player' });
      lobby.players = lobby.players.filter(p => p.id !== target.id);
      lobby.guesses = lobby.guesses.filter(g => g.playerId !== target.id);
      lobby.wines = lobby.wines.filter(w => w.ownerId !== target.id || w.revealed);
      save();
      return send(res, 200, { view: lobbyView(lobby, me) });
    }
    if (req.method === 'GET' && action === 'export') {
      if (!me.isHost) return send(res, 403, { error: 'Host only' });
      applyCountdowns(lobby); // export includes revealed wines only
      const lb = leaderboard(lobby);
      const rows = lb.map(r => `<tr><td>${r.rank}</td><td>${esc(r.avatar)} ${esc(r.name)}</td><td>${r.total}</td></tr>`).join('');
      const wineRows = lobby.wines.filter(w => w.revealed).map(w => {
        const gs = lobby.guesses.filter(g => g.wineId === w.id).map(g => {
          const p = lobby.players.find(x => x.id === g.playerId);
          const sc = scoreGuess(w, g, lobby.scoring);
          return `<tr><td>${esc(p ? p.name : '?')}</td><td>${esc((g.grapes || []).join(', '))}</td><td>${esc(g.country)}</td><td>${esc(g.region)}</td><td>${esc(g.subRegion)}</td><td>${esc(g.vintage)}</td><td>${sc.total}</td></tr>`;
        }).join('');
        return `<h2>${esc(w.emoji)} ${esc(w.name)}</h2>${w.photo ? `<p><img src="${w.photo}" alt="Wine label" style="max-width:320px;border-radius:12px"></p>` : ''}<p>${esc(w.grapes.map(g => g.name + (g.pct ? ' ' + g.pct + '%' : '')).join(', '))} · ${esc(w.country)} · ${esc(w.region)}${w.subRegion ? ' · ' + esc(w.subRegion) : ''} · ${esc(w.vintage)}</p><table border="1" cellspacing="0" cellpadding="6"><tr><th>Player</th><th>Grapes</th><th>Country</th><th>Region</th><th>Sub-region</th><th>Vintage</th><th>Points</th></tr>${gs}</table>`;
      }).join('');
      const html = `<!doctype html><html><head><meta charset="utf-8"><title>${esc(lobby.name)} — Blind Tasting Results</title><style>body{font-family:Georgia,serif;background:#0a1428;color:#e8eef7;max-width:800px;margin:2rem auto;padding:0 1rem}table{border-collapse:collapse;background:#12203c}h1,h2{color:#d99a5c}</style></head><body><h1>🍷 ${esc(lobby.name)}</h1><p>Scoring: Grape ${lobby.scoring.grape} · Country ${lobby.scoring.country} · Region ${lobby.scoring.region} · Sub-region ${lobby.scoring.subRegion} · Vintage ${lobby.scoring.vintage}</p><h2>Leaderboard</h2><table border="1" cellspacing="0" cellpadding="6"><tr><th>#</th><th>Player</th><th>Total</th></tr>${rows}</table>${wineRows}</body></html>`;
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Content-Disposition': `attachment; filename="blind-tasting-${lobby.code}.html"` });
      return res.end(html);
    }
    return send(res, 404, { error: 'Not found' });
  } catch (e) {
    return send(res, 400, { error: e.message || 'Error' });
  }
});

if (require.main === module) server.listen(PORT, () => console.log(`Blind Tasting app listening on port ${PORT}, data file: ${DATA_FILE}`));
module.exports = { server, scoreGuess, DEFAULT_SCORING };
