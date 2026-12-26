"use strict";

/* Giroventi — versione statica per GitHub Pages.
   Dati: events.json (stessa cartella). Nessun tracker, nessuna analytics. */

const CATEGORIES = {
  mercatino: { label: "Mercatini", icon: "🛍️", color: "#e8590c" },
  festa:     { label: "Feste",     icon: "🎉", color: "#d6336c" },
  musica:    { label: "Musica",    icon: "🎵", color: "#7048e8" },
  mostra:    { label: "Mostre",    icon: "🖼️", color: "#1971c2" },
  teatro:    { label: "Teatro",    icon: "🎭", color: "#862e9c" },
  cibo:      { label: "Cibo",      icon: "🍝", color: "#e67700" },
  bambini:   { label: "Bambini",   icon: "🧸", color: "#0ca678" },
  sport:     { label: "Sport",     icon: "🏃", color: "#2b8a3e" },
  altro:     { label: "Altro",     icon: "✨", color: "#5c6a63" }
};

const REGIONS = ["Abruzzo","Basilicata","Calabria","Campania","Emilia-Romagna","Friuli-Venezia Giulia","Lazio","Liguria","Lombardia","Marche","Molise","Piemonte","Puglia","Sardegna","Sicilia","Toscana","Trentino-Alto Adige","Umbria","Valle d'Aosta","Veneto"];
const CITIES = ["Agrigento", "Alessandria", "Ancona", "Andria", "Aosta", "Arezzo", "Ascoli Piceno", "Asti", "Avellino", "Bari", "Barletta", "Belluno", "Benevento", "Bergamo", "Biella", "Bologna", "Bolzano", "Brescia", "Brindisi", "Cagliari", "Caltanissetta", "Campobasso", "Carbonia", "Carrara", "Caserta", "Catania", "Catanzaro", "Cesena", "Chieti", "Como", "Cosenza", "Cremona", "Crotone", "Cuneo", "Enna", "Fermo", "Ferrara", "Firenze", "Foggia", "Forlì", "Frosinone", "Genova", "Gorizia", "Grosseto", "Iglesias", "Imperia", "Isernia", "L'Aquila", "La Spezia", "Latina", "Lecce", "Lecco", "Livorno", "Lodi", "Lucca", "Macerata", "Mantova", "Massa", "Matera", "Messina", "Milano", "Modena", "Monza", "Napoli", "Novara", "Nuoro", "Oristano", "Padova", "Palermo", "Parma", "Pavia", "Perugia", "Pesaro", "Pescara", "Piacenza", "Pisa", "Pistoia", "Pordenone", "Potenza", "Prato", "Ragusa", "Ravenna", "Reggio Calabria", "Reggio Emilia", "Rieti", "Rimini", "Roma", "Rovigo", "Salerno", "Sassari", "Savona", "Siena", "Siracusa", "Sondrio", "Taranto", "Teramo", "Terni", "Torino", "Trani", "Trapani", "Trento", "Treviso", "Trieste", "Udine", "Urbino", "Varese", "Venezia", "Verbania", "Vercelli", "Verona", "Vibo Valentia", "Vicenza", "Viterbo", "Ostia", "Frascati", "Tivoli", "Albano Laziale", "Cerveteri", "Ciampino", "Guidonia Montecelio", "Ladispoli", "Mentana", "Monterotondo", "Pomezia", "Ardea", "Fiumicino", "Marino", "Grottaferrata", "Valmontone", "Santa Marinella", "Nemi", "Anguillara Sabazia", "Nettuno", "Anzio", "Palestrina", "Baselga di Piné", "Bedollo", "Pergine Valsugana", "Levico Terme", "Caldonazzo", "Tenna", "Civezzano", "Sover", "Segonzano", "Fornace", "Sant'Orsola Terme", "Palù del Fersina", "Fierozzo", "Acireale", "Aprilia", "Arco", "Ariccia", "Assisi", "Bardonecchia", "Bolsena", "Bormio", "Bracciano", "Bressanone", "Brunico", "Canazei", "Carpi", "Castel Gandolfo", "Castellammare di Stabia", "Chianciano Terme", "Civitavecchia", "Cogne", "Cortina d'Ampezzo", "Cortona", "Courmayeur", "Faenza", "Fano", "Fiuggi", "Foligno", "Formia", "Gaeta", "Genzano di Roma", "Gubbio", "Imola", "Lanusei", "Limone Piemonte", "Livigno", "Marsala", "Mazara del Vallo", "Merano", "Modica", "Montefiascone", "Montepulciano", "Olbia", "Orvieto", "Pinzolo", "Ponte di Legno", "Pozzuoli", "Riva del Garda", "Rocca di Papa", "San Gimignano", "Sanluri", "Sanremo", "Sestriere", "Sora", "Sperlonga", "Spoleto", "Subiaco", "Tempio Pausania", "Terracina", "Tortolì", "Valtournenche", "Velletri", "Viareggio", "Villacidro", "Fierozzo", "Acerra", "Afragola", "Alba", "Alberobello", "Alghero", "Altamura", "Amalfi", "Bagheria", "Bisceglie", "Bitonto", "Busto Arsizio", "Capri", "Casoria", "Cattolica", "Cefalù", "Cerignola", "Cinisello Balsamo", "Corigliano-Rossano", "Empoli", "Ercolano", "Gallarate", "Gallipoli", "Gela", "Giugliano in Campania", "Ischia", "Ivrea", "Lamezia Terme", "Legnano", "Manfredonia", "Marano di Napoli", "Molfetta", "Moncalieri", "Montesilvano", "Pinerolo", "Polignano a Mare", "Pompei", "Portici", "Positano", "Quartu Sant'Elena", "Rho", "Riccione", "Senigallia", "Sesto San Giovanni", "Sorrento", "Taormina", "Torre del Greco", "Vigevano", "Vittoria", "Acqui Terme", "Arona", "Asiago", "Bardolino", "Bassano del Grappa", "Bellaria-Igea Marina", "Bosa", "Bra", "Caltagirone", "Cantù", "Caorle", "Casale Monferrato", "Castellammare del Golfo", "Castelsardo", "Cervia", "Cesenatico", "Chieri", "Chioggia", "Città di Castello", "Civitanova Marche", "Conegliano", "Crema", "Desenzano del Garda", "Desio", "Erice", "Fabriano", "Fidenza", "Finale Ligure", "Galatina", "Giardini Naxos", "Grado", "Jesi", "Jesolo", "Locorotondo", "Magenta", "Maratea", "Marostica", "Martina Franca", "Moena", "Monopoli", "Montecatini Terme", "Noto", "Ortisei", "Osimo", "Ostuni", "Otranto", "Pitigliano", "Pizzo", "Rapallo", "Recanati", "Rivoli", "Rovereto", "San Benedetto del Tronto", "Saronno", "Sassuolo", "Savigliano", "Scalea", "Selva di Val Gardena", "Sestri Levante", "Sirmione", "Stresa", "Sulmona", "Tarquinia", "Termoli", "Todi", "Tropea", "Vasto", "Venaria Reale", "Vieste", "Voghera", "Alassio", "Albenga", "Andalo", "Arzachena", "Avezzano", "Avola", "Carloforte", "Cavalese", "Chiavari", "Cividale del Friuli", "Diamante", "Dobbiaco", "Domodossola", "Dorgali", "Folgaria", "Follonica", "Forte dei Marmi", "Gerace", "Gravina in Puglia", "Grottammare", "La Maddalena", "Lanciano", "Lignano Sabbiadoro", "Lipari", "Locri", "Loreto", "Lucera", "Malcesine", "Manduria", "Melfi", "Milazzo", "Molveno", "Mondovì", "Monreale", "Nardò", "Orbetello", "Orosei", "Orta San Giulio", "Palau", "Paola", "Peschici", "Peschiera del Garda", "Piazza Armerina", "Pietrasanta", "Piombino", "Policoro", "Porto San Giorgio", "Porto Torres", "Portoferraio", "Predazzo", "Saint-Vincent", "Saluzzo", "San Candido", "San Teodoro", "San Vito Lo Capo", "Santa Margherita Ligure", "Sappada", "Sciacca", "Scicli", "Soverato", "Stintino", "Susa", "Tarvisio", "Tuscania", "Villasimius", "Volterra", "Bagaladi", "Bova", "Bova Marina", "Brancaleone", "Condofuri", "Ferruzzano", "Melito di Porto Salvo", "Siderno"];
const SHORTCUTS = ["Roma","Milano","Napoli","Firenze","Bologna","Torino","Venezia","Toscana","Campania","Sicilia","Puglia"];
const RADII = [3, 5, 10, 25];
const PLACE_COORDS = {
  "Roma":[41.9028,12.4964],"Milano":[45.4642,9.19],"Napoli":[40.8518,14.2681],
  "Torino":[45.0703,7.6869],"Firenze":[43.7696,11.2558],"Bologna":[44.4949,11.3426],
  "Venezia":[45.4408,12.3155],"Genova":[44.4056,8.9463],"Palermo":[38.1157,13.3615],
  "Bari":[41.1171,16.8719],"Catania":[37.5079,15.083],"Verona":[45.4384,10.9916],
  "Padova":[45.4064,11.8768],"Trieste":[45.6495,13.7768],"Brescia":[45.5416,10.2118],
  "Parma":[44.8015,10.3279],"Modena":[44.6471,10.9252],"Perugia":[43.1107,12.3908],
  "Ancona":[43.6158,13.5189],"Cagliari":[39.2238,9.1217],"Sassari":[40.7259,8.5557],
  "Trento":[46.0748,11.1217],"Bolzano":[46.4983,11.3548],"Udine":[46.0711,13.2346],
  "Pescara":[42.4618,14.2161],"L'Aquila":[42.3498,13.3995],"Potenza":[40.6404,15.8056],
  "Catanzaro":[38.9098,16.5877],"Campobasso":[41.5603,14.6627],"Aosta":[45.7372,7.3201],
  "Ostia":[41.7606,12.2869],"Frascati":[41.8073,12.6806],"Tivoli":[41.9634,12.7983],
  "Bergamo":[45.6983,9.6773],"Como":[45.8081,9.0852],"Rimini":[44.0594,12.5683],
  "Pisa":[43.7228,10.4017],"Siena":[43.3188,11.3308],"Livorno":[43.5485,10.3106],
  "Lecce":[40.3515,18.175],"Taranto":[40.4644,17.247],"Reggio Calabria":[38.1113,15.6473],
  "Cosenza":[39.2983,16.2537],"Messina":[38.1938,15.554],"Salerno":[40.6824,14.7681],
  "Abruzzo":[42.35,13.4],"Basilicata":[40.5,16.13],"Calabria":[39.3,16.6],
  "Campania":[40.85,14.78],"Emilia-Romagna":[44.6,10.8],
  "Friuli-Venezia Giulia":[46.23,13.1],"Lazio":[41.9,12.7],"Liguria":[44.32,8.8],
  "Lombardia":[45.48,9.7],"Marche":[43.3,13.0],"Molise":[41.67,14.6],
  "Piemonte":[45.13,8.0],"Puglia":[41.12,16.87],"Sardegna":[40.12,9.01],
  "Sicilia":[37.6,14.15],"Toscana":[43.42,10.95],"Trentino-Alto Adige":[46.43,11.35],
  "Umbria":[42.98,12.62],"Valle d'Aosta":[45.74,7.32],"Veneto":[45.73,11.85],
  "Bagaladi":[38.0248,15.8231],"Bova":[37.9951,15.9319],"Bova Marina":[37.9306,15.9175],"Brancaleone":[37.9315,16.0668],"Condofuri":[37.9256,15.8650],"Ferruzzano":[38.0355,16.0913],"Melito di Porto Salvo":[37.9204,15.7779],"Siderno":[38.2665,16.2960],
  "Alassio":[44.0055,8.1720],"Albenga":[44.0490,8.2130],"Andalo":[46.1640,11.0024],"Arzachena":[41.0797,9.3925],"Avezzano":[42.0318,13.4250],"Avola":[36.9100,15.1350],"Carloforte":[39.1455,8.3065],"Cavalese":[46.2904,11.4615],"Chiavari":[44.3170,9.3230],"Cividale del Friuli":[46.0935,13.4325],"Diamante":[39.6780,15.8180],"Dobbiaco":[46.7355,12.2238],"Domodossola":[46.1159,8.2911],"Dorgali":[40.2915,9.5875],"Folgaria":[45.9150,11.1728],"Follonica":[42.9220,10.7587],"Forte dei Marmi":[43.9662,10.1718],"Gerace":[38.2720,16.2190],"Gravina in Puglia":[40.8230,16.4180],"Grottammare":[42.9911,13.8665],"La Maddalena":[41.2144,9.4092],"Lanciano":[42.2305,14.3925],"Lignano Sabbiadoro":[45.6865,13.1455],"Lipari":[38.4670,14.9600],"Locri":[38.2370,16.2620],"Loreto":[43.4405,13.6070],"Lucera":[41.5080,15.3360],"Malcesine":[45.7637,10.8082],"Manduria":[40.4020,17.6360],"Melfi":[40.9970,15.6550],"Milazzo":[38.2210,15.2400],"Molveno":[46.1429,10.9659],"Mondovì":[44.3887,7.8297],"Monreale":[38.0810,13.2920],"Nardò":[40.1790,18.0330],"Orbetello":[42.4381,11.2108],"Orosei":[40.3796,9.6953],"Orta San Giulio":[45.8042,8.4037],"Palau":[41.1795,9.3845],"Paola":[39.3600,16.0410],"Peschici":[41.9450,16.0110],"Peschiera del Garda":[45.4385,10.6940],"Piazza Armerina":[37.3890,14.3650],"Pietrasanta":[43.9578,10.2300],"Piombino":[42.9270,10.5250],"Policoro":[40.2120,16.6770],"Porto San Giorgio":[43.1797,13.7971],"Porto Torres":[40.8375,8.4050],"Portoferraio":[42.8140,10.3300],"Predazzo":[46.3127,11.6029],"Saint-Vincent":[45.7511,7.6461],"Saluzzo":[44.6467,7.4910],"San Candido":[46.7323,12.2824],"San Teodoro":[40.7705,9.6705],"San Vito Lo Capo":[38.1720,12.7370],"Santa Margherita Ligure":[44.3325,9.2115],"Sappada":[46.5690,12.6890],"Sciacca":[37.5070,13.0850],"Scicli":[36.7930,14.7060],"Soverato":[38.6880,16.5520],"Stintino":[40.9368,8.2257],"Susa":[45.1357,7.0420],"Tarvisio":[46.5054,13.5783],"Tuscania":[42.4175,11.8740],"Villasimius":[39.1433,9.5197],
  "Acqui Terme":[44.6770,8.4715],"Arona":[45.7623,8.5577],"Asiago":[45.8770,11.5082],"Bardolino":[45.5482,10.7228],"Bassano del Grappa":[45.7677,11.7224],"Bellaria-Igea Marina":[44.1435,12.4715],"Bosa":[40.2955,8.4995],"Bra":[44.6965,7.8582],"Caltagirone":[37.2380,14.5140],"Cantù":[45.7385,9.1285],"Caorle":[45.6000,12.8877],"Casale Monferrato":[45.1362,8.4522],"Castellammare del Golfo":[38.0235,12.8845],"Castelsardo":[40.9125,8.7165],"Cervia":[44.2622,12.3497],"Cesenatico":[44.2017,12.4013],"Chieri":[45.0115,7.8235],"Chioggia":[45.2188,12.2802],"Città di Castello":[43.4574,12.2400],"Civitanova Marche":[43.3068,13.7294],"Conegliano":[45.8877,12.2957],"Crema":[45.3632,9.6886],"Desenzano del Garda":[45.4688,10.5372],"Desio":[45.6183,9.2115],"Erice":[38.0365,12.5865],"Fabriano":[43.3369,12.9055],"Fidenza":[44.8675,10.0625],"Finale Ligure":[44.1761,8.3284],"Galatina":[40.1742,18.1697],"Giardini Naxos":[37.8275,15.2735],"Grado":[45.6780,13.3896],"Jesi":[43.5243,13.2455],"Jesolo":[45.5011,12.6362],"Locorotondo":[40.7520,17.3270],"Magenta":[45.4688,8.8795],"Maratea":[39.9980,15.7100],"Marostica":[45.7442,11.6568],"Martina Franca":[40.7059,17.3387],"Moena":[46.3762,11.6592],"Monopoli":[40.9526,17.3013],"Montecatini Terme":[43.8830,10.7711],"Noto":[36.8919,15.0696],"Ortisei":[46.5753,11.6720],"Osimo":[43.4865,13.4813],"Ostuni":[40.7306,17.5783],"Otranto":[40.1455,18.4925],"Pitigliano":[42.6345,11.6682],"Pizzo":[38.7375,16.1685],"Rapallo":[44.3484,9.2321],"Recanati":[43.4036,13.5483],"Rivoli":[45.0705,7.5135],"Rovereto":[45.8903,11.0408],"San Benedetto del Tronto":[42.9524,13.8845],"Saronno":[45.6239,9.0412],"Sassuolo":[44.5412,10.7857],"Savigliano":[44.6468,7.6592],"Scalea":[39.8120,15.7880],"Selva di Val Gardena":[46.5561,11.7597],"Sestri Levante":[44.2700,9.3931],"Sirmione":[45.4933,10.6067],"Stresa":[45.8842,8.5375],"Sulmona":[42.0481,13.9258],"Tarquinia":[42.2555,11.7568],"Termoli":[42.0014,14.9951],"Todi":[42.7823,12.4066],"Tropea":[38.6755,15.8950],"Vasto":[42.1102,14.7095],"Venaria Reale":[45.1354,7.6243],"Vieste":[41.8819,16.1775],"Voghera":[44.9915,9.0155],
  "Acerra":[40.9485,14.3730],"Afragola":[40.9378,14.3140],"Alba":[44.7003,8.0350],"Alberobello":[40.7863,17.2373],"Alghero":[40.5613,8.3133],"Altamura":[40.8295,16.5563],"Amalfi":[40.6339,14.6021],"Bagheria":[38.0808,13.5125],"Bisceglie":[41.2424,16.5029],"Bitonto":[41.1091,16.6899],"Busto Arsizio":[45.6072,8.8501],"Capri":[40.5506,14.2427],"Casoria":[40.9057,14.2905],"Cattolica":[43.9648,12.7403],"Cefalù":[38.0396,14.0225],"Cerignola":[41.2660,15.9000],"Cinisello Balsamo":[45.5558,9.2140],"Corigliano-Rossano":[39.5982,16.6397],"Empoli":[43.7198,10.9475],"Ercolano":[40.8070,14.3580],"Gallarate":[45.6627,8.7933],"Gallipoli":[40.0563,17.9928],"Gela":[37.0692,14.2502],"Giugliano in Campania":[40.9284,14.2038],"Ischia":[40.7399,13.9427],"Ivrea":[45.4670,7.8780],"Lamezia Terme":[38.9552,16.2420],"Legnano":[45.5955,8.9182],"Manfredonia":[41.6285,15.9182],"Marano di Napoli":[40.9100,14.1950],"Molfetta":[41.2056,16.5978],"Moncalieri":[45.0012,7.6852],"Montesilvano":[42.5219,14.1533],"Pinerolo":[44.8871,7.3322],"Polignano a Mare":[40.9953,17.2188],"Pompei":[40.7485,14.4895],"Portici":[40.8115,14.3425],"Positano":[40.6283,14.4868],"Quartu Sant'Elena":[39.2374,9.1838],"Rho":[45.5278,9.0461],"Riccione":[44.0028,12.6573],"Senigallia":[43.7143,13.2188],"Sesto San Giovanni":[45.5324,9.2340],"Sorrento":[40.6262,14.3750],"Taormina":[37.8525,15.2838],"Torre del Greco":[40.7869,14.3678],"Vigevano":[45.3186,8.8591],"Vittoria":[36.9501,14.5371],

  "Foggia":[41.4639,15.549],
  "Brindisi":[40.6378,17.9448],
  "Matera":[40.667,16.6063],
  "Forlì":[44.2222,12.0405],
  "Pesaro":[43.9079,12.9096],
  "Teramo":[42.6593,13.7003],
  "Carrara":[44.0368,10.0444],
  "Ascoli Piceno":[42.8542,13.5788],
  "Vicenza":[45.5473,11.5466],
  "Reggio Emilia":[44.6972,10.632],
  "Vercelli":[45.3252,8.4228],
  "Mantova":[45.1579,10.7904],
  "Valmontone":[41.765,12.9604],
  "Santa Marinella":[42.0333,11.8667],
  "Nemi":[41.7202,12.7133],
  "Anguillara Sabazia":[42.0929,12.2696],
  "Nettuno":[41.4566,12.656],
  "Anzio":[41.4498,12.6304],
  "Palestrina":[41.8398,12.8905],
  "Asti":[44.8999,8.2046],
  "Ravenna":[44.4172,12.2005],
  "Arezzo":[43.4659,11.8842],
  "Savona":[44.3105,8.4815],
  "Ferrara":[44.8346,11.618],
  "Piacenza":[45.051,9.6937],
  "Lecco":[45.8543,9.3896],
  "Viterbo":[42.3684,12.0807],
  "Monza":[45.5843,9.2751],
  "Lucca":[43.8427,10.5043],
  "Pordenone":[45.9569,12.6595],
  "La Spezia":[44.1056,9.8175],
  "Belluno":[46.1392,12.216],
  "Biella":[45.5662,8.0534],
  "Varese":[45.8172,8.8244],
  "Nuoro":[40.3213,9.3302],
  "Barletta":[41.3198,16.2803],
  "Cesena":[44.1371,12.2462],
  "Cremona":[45.1326,10.0218],
  "Rovigo":[45.0708,11.7912],
  "Treviso":[45.6678,12.2464],
  "Urbino":[43.7243,12.6355],
  "Novara":[45.4458,8.6187],
  "Verbania":[45.9279,8.5613],
  "Oristano":[39.9037,8.5915],
  "Macerata":[43.3002,13.4537],
  "Massa":[44.0359,10.141],
  "Andria":[41.2297,16.2975],
  "Lodi":[45.3154,9.5042],
  "Alessandria":[44.9128,8.6158],
  "Trani":[41.2777,16.4185],
  "Pavia":[45.1852,9.1549],
  "Sondrio":[46.1711,9.8718],
  "Isernia":[41.5954,14.2386],
  "Avellino":[40.9143,14.7907],
  "Cuneo":[44.3718,7.4757],
  "Iglesias":[39.3127,8.5367],
  "Pistoia":[43.9336,10.9174],
  "Fiumicino":[41.7884,12.2643],
  "Trapani":[38.0174,12.516],
  "Fermo":[43.1618,13.7185],
  "Caserta":[41.0721,14.3313],
  "Frosinone":[41.6407,13.3445],
  "Latina":[41.4673,12.9039],
  "Chieti":[42.3491,14.1665],
  "Caltanissetta":[37.4914,14.0625],
  "Enna":[37.5681,14.2805],
  "Carbonia":[39.1656,8.5261],
  "Grosseto":[42.7597,11.1137],
  "Vibo Valentia":[38.6739,16.0985],
  "Agrigento":[37.3102,13.5869],
  "Siracusa":[37.063,15.2902],
  "Imperia":[43.8875,8.0404],
  "Ragusa":[36.8841,14.7552],
  "Rieti":[42.4028,12.8621],
  "Gorizia":[45.9454,13.623],
  "Prato":[43.8797,11.0975],
  "Benevento":[41.1306,14.7789],
  "Terni":[42.5595,12.6469],
  "Crotone":[39.078,17.122],
  "Albano Laziale":[41.7303,12.6537],"Cerveteri":[41.9967,12.0983],"Ciampino":[41.8005,12.6005],"Guidonia Montecelio":[41.9633,12.7519],"Ladispoli":[41.9542,12.071],"Mentana":[42.0339,12.638],"Monterotondo":[42.0513,12.6134],"Pomezia":[41.6699,12.502],"Ardea":[41.568,12.5348],"Marino":[41.76907,12.66276],"Grottaferrata":[41.79288,12.6702],
  "Baselga di Piné":[46.132,11.248],"Bedollo":[46.162,11.304],
  "Pergine Valsugana":[46.062,11.24],"Levico Terme":[46.011,11.303],
  "Caldonazzo":[45.992,11.262],"Tenna":[46.013,11.266],"Civezzano":[46.093,11.18],
  "Sover":[46.222,11.315],"Segonzano":[46.19,11.262],"Fornace":[46.117,11.206],
  "Sant'Orsola Terme":[46.108,11.302],"Palù del Fersina":[46.13,11.352],"Fierozzo":[46.111,11.319],
  "Acireale":[37.6120,15.1650],"Aprilia":[41.5940,12.6540],"Arco":[45.9194,10.8859],"Ariccia":[41.7210,12.6721],"Assisi":[43.0560,12.5894],"Bardonecchia":[45.0763,6.6967],"Bolsena":[42.6463,11.9864],"Bormio":[46.4656,10.3734],"Bracciano":[42.1082,12.1772],"Bressanone":[46.7155,11.6563],"Brunico":[46.7962,11.9371],"Canazei":[46.4767,11.7702],"Carpi":[44.7840,10.8850],"Castel Gandolfo":[41.7466,12.6504],"Castellammare di Stabia":[40.6940,14.4810],"Chianciano Terme":[43.0581,11.8266],"Civitavecchia":[42.0947,11.7973],"Cogne":[45.6027,7.3714],"Cortina d'Ampezzo":[46.5381,12.1366],"Cortona":[43.2751,11.9854],"Courmayeur":[45.7903,6.9715],"Faenza":[44.2850,11.8830],"Fano":[43.8450,13.0150],"Fiuggi":[41.7981,13.2211],"Foligno":[42.9570,12.7010],"Formia":[41.2582,13.6108],"Gaeta":[41.2134,13.5721],"Genzano di Roma":[41.7067,12.6896],"Gubbio":[43.3524,12.5770],"Imola":[44.3540,11.7135],"Lanusei":[39.8808,9.5439],"Limone Piemonte":[44.2009,7.5760],"Livigno":[46.5325,10.1349],"Marsala":[37.7985,12.4340],"Mazara del Vallo":[37.6510,12.5895],"Merano":[46.6696,11.1590],"Modica":[36.8625,14.7600],"Montefiascone":[42.5380,12.0309],"Montepulciano":[43.0928,11.7811],"Olbia":[40.9231,9.5046],"Orvieto":[42.7184,12.1081],"Pinzolo":[46.2320,10.8265],"Ponte di Legno":[46.2580,10.5122],"Pozzuoli":[40.8255,14.1387],"Riva del Garda":[45.8852,10.8420],"Rocca di Papa":[41.7623,12.7066],"San Gimignano":[43.4678,11.0431],"Sanluri":[39.5613,8.8999],"Sanremo":[43.8160,7.7760],"Sestriere":[44.9574,6.8808],"Sora":[41.7209,13.6145],"Sperlonga":[41.2570,13.4344],"Spoleto":[42.7360,12.7352],"Subiaco":[41.9253,13.0982],"Tempio Pausania":[40.9013,9.1047],"Terracina":[41.2880,13.2588],"Tortolì":[39.9266,9.6568],"Valtournenche":[45.9347,7.6309],"Velletri":[41.6865,12.7790],"Viareggio":[43.8670,10.2450],"Villacidro":[39.4572,8.7342],"Volterra":[43.4020,10.8594]
};

/* Ricerca per CAP: prima risoluzione locale (nessun dato esce dal telefono),
   poi, solo per i CAP fuori dalle zone coperte, il servizio pubblico
   gratuito Zippopotam (api.zippopotam.us) riceve il solo CAP cercato. */
const CAP_RADIUS_KM = 15;
// CAP esatti noti: Roma e dintorni + esempi principali.
const CAP_EXACT = {
  "00100": "Roma", "20121": "Milano", "80100": "Napoli", "10100": "Torino",
  "50100": "Firenze", "40100": "Bologna", "30100": "Venezia", "16100": "Genova",
  "90100": "Palermo", "70100": "Bari", "95100": "Catania",
  "00043": "Ciampino", "00044": "Frascati", "00019": "Tivoli",
  "00041": "Albano Laziale", "00052": "Cerveteri", "00055": "Ladispoli",
  "00013": "Mentana", "00015": "Monterotondo", "00040": "Marino",
  "00046": "Grottaferrata", "00071": "Pomezia", "00121": "Ostia", "00122": "Ostia", "00124": "Ostia", "00125": "Ostia",
  "00126": "Ostia", "00054": "Fiumicino", "00042": "Ardea"
};
// Prefissi CAP (prime 3 cifre) dei capoluoghi coperti: il CAP è nella città.
const CAP_PREFIX_CITY = {
  "001":"Roma","201":"Milano","801":"Napoli","101":"Torino","501":"Firenze",
  "401":"Bologna","301":"Venezia","161":"Genova","901":"Palermo","701":"Bari",
  "951":"Catania","371":"Verona","351":"Padova","341":"Trieste","251":"Brescia",
  "431":"Parma","411":"Modena","061":"Perugia","601":"Ancona","091":"Cagliari",
  "071":"Sassari","381":"Trento","391":"Bolzano","331":"Udine","651":"Pescara",
  "671":"L'Aquila","851":"Potenza","881":"Catanzaro","861":"Campobasso",
  "111":"Aosta","241":"Bergamo","221":"Como","479":"Rimini","561":"Pisa",
  "531":"Siena","571":"Livorno","731":"Lecce","741":"Taranto",
  "891":"Reggio Calabria","871":"Cosenza","981":"Messina","841":"Salerno",
  "711":"Foggia","721":"Brindisi","751":"Matera","471":"Forl\u00ec",
  "611":"Pesaro","641":"Teramo","541":"Carrara","631":"Ascoli Piceno",
  "361":"Vicenza","421":"Reggio Emilia","131":"Vercelli","461":"Mantova",
  "141":"Asti","481":"Ravenna","521":"Arezzo","171":"Savona","441":"Ferrara",
  "291":"Piacenza","239":"Lecco","011":"Viterbo","209":"Monza","551":"Lucca",
  "331":"Udine","191":"La Spezia","321":"Belluno","139":"Biella",
  "211":"Varese","081":"Nuoro","761":"Barletta","475":"Cesena",
  "261":"Cremona","451":"Rovigo","311":"Treviso","610":"Urbino",
  "281":"Novara","289":"Verbania","091":"Cagliari","621":"Macerata",
  "541":"Carrara","761":"Barletta","269":"Lodi","151":"Alessandria",
  "761":"Barletta","271":"Pavia","231":"Sondrio","861":"Campobasso",
  "831":"Avellino","121":"Cuneo","090":"Iglesias","511":"Pistoia",
  "911":"Trapani","639":"Fermo","811":"Caserta","031":"Frosinone",
  "041":"Latina","661":"Chieti","931":"Caltanissetta","941":"Enna",
  "090":"Iglesias","581":"Grosseto","899":"Vibo Valentia","921":"Agrigento",
  "961":"Siracusa","181":"Imperia","971":"Ragusa","021":"Rieti",
  "341":"Trieste","591":"Prato","821":"Benevento","051":"Terni",
  "889":"Crotone"
};
function parseCap(text) {
  const t = String(text || "").trim().toLowerCase().replace(/^cap\s*/, "").replace(/[\s-]/g, "");
  return /^\d{5}$/.test(t) ? t : null;
}
function isCapLike(text) {
  const t = String(text || "").trim().toLowerCase().replace(/^cap\s*/, "").replace(/[\s-]/g, "");
  return /^\d{1,5}$/.test(t);
}

const state = {
  events: [], updatedAt: null,
  query: "", category: "tutti", dateFilter: "tutti",
  area: null,            // {kind:"city"|"region", name}
  cap: null,             // {code,name,lat,lng} oppure {code,unresolved:true}
  userPos: null,         // {lat,lng}
  radius: 10
};

const $ = (id) => document.getElementById(id);
const els = {};
["metaLine","searchInput","clearSearch","nearBtn","radiusRow","radiusChips","clearPos",
 "dateChips","catChips","map","listTitle","listSub","emptyState","eventList",
 "shortcutChips","regionSelect","citySelect","resetArea",
 "detailOverlay","detailContent","detailClose",
 "geoOverlay","geoConfirm","geoCancel","geoMsg",
 "cookieBanner","cookieAccept","cookieReject","cookieCustomize",
 "cookieOverlay","prefAnalytics","prefMarketing","cookieSave","cookieClose","cookiePrefsBtn"
].forEach((id) => { els[id] = $(id); });

function el(tag, className, text) {
  const n = document.createElement(tag);
  if (className) n.className = className;
  if (text != null) n.textContent = text;
  return n;
}
function norm(s) {
  // Apostrofi come separatori: "C'è Spazio" cercato per titolo esatto deve trovarsi.
  return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/['’`]/g, " ").replace(/\s+/g, " ").trim();
}
function catOf(e) { return CATEGORIES[e.category] || CATEGORIES.altro; }
function parseDate(s) {
  if (!s) return null;
  const d = new Date(s + "T00:00:00");
  return isNaN(d) ? null : d;
}
function fmtDate(s) {
  const d = parseDate(s);
  return d ? d.toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" }) : null;
}
function dateRange(e) {
  const a = fmtDate(e.startDate), b = fmtDate(e.endDate);
  if (a && b) return a === b ? a : "Dal " + a + " al " + b;
  if (b) return "Fino al " + b;
  if (a) return "Dal " + a;
  return "Date da verificare sulla fonte";
}
function haversineKm(a, b) {
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
  const h = Math.sin(dLat / 2) ** 2 +
    Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function fmtKm(km) {
  return km < 1 ? Math.round(km * 1000) + " m" : km.toFixed(km < 10 ? 1 : 0).replace(".", ",") + " km";
}

/* ---------- filtri ---------- */
function overlaps(e, from, to) {
  const s = parseDate(e.startDate), en = parseDate(e.endDate);
  if (en && en < from) return false;
  if (s && s > to) return false;
  return true;
}
function dateOk(e) {
  if (state.dateFilter === "tutti") return true;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  if (state.dateFilter === "oggi") return overlaps(e, today, today);
  if (state.dateFilter === "weekend") {
    const day = today.getDay(); // 0 dom, 6 sab
    const toSat = day === 0 ? -1 : 6 - day;
    const sat = new Date(today); sat.setDate(today.getDate() + toSat);
    const sun = new Date(sat); sun.setDate(sat.getDate() + 1);
    return overlaps(e, sat, sun);
  }
  return true;
}
function queryOk(e) {
  const q = norm(state.query);
  if (!q) return true;
  const hay = norm([e.title, e.zone, e.city, e.region, e.venue, e.address,
                    catOf(e).label, e.category].join(" "));
  const words = hay.split(/[^a-z0-9]+/); return q.split(/\s+/).every((w) => w.length <= 3 ? words.includes(w) : words.some((x) => x.startsWith(w)));
}
function areaOk(e) {
  if (!state.area) return true;
  if (state.area.kind !== "city") return norm(e.region) === norm(state.area.name);
  if (norm(e.city) === norm(state.area.name)) return true;
  // Ostia è nel menu come città ma i suoi eventi sono registrati come Roma
  // con zona Ostia: senza questo, cercare Ostia dava zero risultati.
  return norm(state.area.name) === "ostia" && norm(e.zone || "").includes("ostia");
}
function filteredEvents() {
  if (state.cap) {
    if (state.cap.unresolved) return [];
    return state.events
      .map((e) => ({ e, km: haversineKm(state.cap, e) }))
      .filter((x) => x.km <= CAP_RADIUS_KM &&
        dateOk(x.e) && (state.category === "tutti" || x.e.category === state.category))
      .sort((a, b) => a.km - b.km)
      .map((x) => Object.assign({}, x.e, { _capKm: x.km }));
  }
  let list = state.events.filter((e) =>
    areaOk(e) && queryOk(e) && dateOk(e) &&
    (state.category === "tutti" || e.category === state.category));
  if (state.userPos) {
    // Il raggio "vicino a me" non deve nascondere i risultati di una
    // ricerca testuale o di una città/regione scelta a mano.
    const applyRadius = !norm(state.query) && !state.area && !state.cap;
    list = list.map((e) => ({ e, km: haversineKm(state.userPos, e) }))
      .filter((x) => !applyRadius || state.radius == null || x.km <= state.radius)
      .sort((a, b) => a.km - b.km)
      .map((x) => Object.assign({}, x.e, { _km: x.km }));
  } else {
    list = list.slice().sort((a, b) =>
      String(a.startDate || "9999").localeCompare(String(b.startDate || "9999")));
  }
  return list;
}
function knownPlaceWithoutEvents() {
  // Ricerca libera di una città/regione nota ma non ancora caricata.
  const q = norm(state.query);
  if (!q) return null;
  const place = CITIES.concat(REGIONS).find((p) => norm(p) === q);
  if (!place) return null;
  const has = state.events.some((e) => norm(e.city) === q || norm(e.region) === q ||
    (q === "ostia" && norm(e.zone || "").includes("ostia")));
  return has ? null : place;
}

/* ---------- mappa ---------- */
let map = null, markersLayer = null, userMarker = null;
let currentMapEvents = [], mapDrawQueued = false, mapWasVisible = true;
function scheduleMapDraw() {
  if (mapDrawQueued) return;
  mapDrawQueued = true;
  requestAnimationFrame(() => { mapDrawQueued = false; drawMarkers(); });
}
function initMap() {
  if (typeof L === "undefined") {
    els.map.textContent = "Mappa non disponibile: controlla la connessione. L'elenco qui sotto funziona comunque.";
    return;
  }
  map = L.map("map", {
    scrollWheelZoom: true, preferCanvas: true, zoomControl: false,
    fadeAnimation: false, markerZoomAnimation: false
  }).setView([41.9028, 12.4964], 11);
  // Zoom in basso a destra, sopra l'attribuzione: in alto a sinistra
  // restava coperto dalla barra di ricerca sovrapposta alla mappa.
  L.control.zoom({ position: "bottomright" }).addTo(map);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19, keepBuffer: 4, updateWhenIdle: true, updateWhenZooming: false,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);
  markersLayer = L.layerGroup().addTo(map);
  // A zoom diversi cambia il raggruppamento: ridisegna solo i pin, senza
  // rifare elenco/filtri. Debounce via rAF per non lavorare durante il gesto.
  map.on("zoomend moveend", scheduleMapDraw);
  // Quando la mappa rientra sullo schermo dopo uno scroll veloce, Leaflet
  // deve ricalcolare dimensioni/tile: altrimenti WebView puo' lasciare
  // una fascia vuota/nera finche' non si scorre ancora.
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      const visible = entries[0].isIntersecting;
      if (visible && !mapWasVisible) {
        requestAnimationFrame(() => { if (map) map.invalidateSize(false); });
      }
      mapWasVisible = visible;
    }, { threshold: 0.01 }).observe(els.map);
  }
  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (map) map.invalidateSize(false); }, 120);
  }, { passive: true });
}
const pinIconCache = {};
function pinIcon(e) {
  const key = e.category || "altro";
  if (!pinIconCache[key]) {
    const c = catOf(e);
    const wrap = el("div", "pin");
    wrap.style.background = c.color;
    wrap.appendChild(el("span", null, c.icon));
    pinIconCache[key] = L.divIcon({ className: "pin-wrap", html: wrap.outerHTML, iconSize: [34, 34], iconAnchor: [17, 32] });
  }
  return pinIconCache[key];
}
function clusterIcon(count) {
  const size = count >= 50 ? 46 : count >= 10 ? 40 : 36;
  return L.divIcon({
    className: "pin-wrap",
    html: '<div class="pin-cluster">' + count + '</div>',
    iconSize: [size, size], iconAnchor: [size / 2, size / 2]
  });
}
function drawMarkers() {
  if (!map || !markersLayer) return;
  markersLayer.clearLayers();
  const zoom = map.getZoom();
  // Cella ~56px allo zoom corrente: a vista Italia/citta' i 537 eventi
  // diventano poche decine di nodi DOM invece di 537 pin con ombra/emoji.
  const cell = 360 / (256 * Math.pow(2, zoom)) * 56;
  const groups = new Map();
  currentMapEvents.forEach((e) => {
    const key = Math.floor(e.lng / cell) + ":" + Math.floor(e.lat / cell);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(e);
  });
  groups.forEach((events) => {
    if (events.length === 1) {
      const e = events[0];
      L.marker([e.lat, e.lng], { icon: pinIcon(e), title: e.title, keyboard: false })
        .on("click", () => openDetail(e)).addTo(markersLayer);
      return;
    }
    const lat = events.reduce((a, e) => a + e.lat, 0) / events.length;
    const lng = events.reduce((a, e) => a + e.lng, 0) / events.length;
    L.marker([lat, lng], { icon: clusterIcon(events.length), title: events.length + " eventi", keyboard: false })
      .on("click", () => {
        if (map.getZoom() >= 15) openDetail(events[0]);
        else map.setView([lat, lng], Math.min(15, map.getZoom() + 2));
      }).addTo(markersLayer);
  });
  if (userMarker) { userMarker.remove(); userMarker = null; }
  if (state.userPos) {
    userMarker = L.marker([state.userPos.lat, state.userPos.lng], {
      icon: L.divIcon({ className: "", html: '<div class="user-dot"></div>', iconSize: [18, 18], iconAnchor: [9, 9] }),
      title: "Sei qui", keyboard: false
    }).addTo(map);
  }
}
function renderMap(list) {
  if (!map || !markersLayer) return;
  currentMapEvents = list.filter((e) => typeof e.lat === "number" && typeof e.lng === "number");
  const pts = currentMapEvents.map((e) => [e.lat, e.lng]);
  if (state.userPos) pts.push([state.userPos.lat, state.userPos.lng]);
  drawMarkers();
  map.invalidateSize(false);
  if (state.cap && !state.cap.unresolved) {
    map.setView([state.cap.lat, state.cap.lng], 12);
  } else if (state.area && PLACE_COORDS[state.area.name] && !state.userPos) {
    // Città/regione cercata: mappa centrata esattamente lì.
    map.setView(PLACE_COORDS[state.area.name], state.area.kind === "region" ? 8 : 12);
  } else if (pts.length === 1) map.setView(pts[0], 13);
  else if (pts.length > 1) map.fitBounds(pts, { padding: [36, 36], maxZoom: 13 });
}

/* ---------- elenco ---------- */
function photosOf(e) {
  const list = Array.isArray(e.images) ? e.images : (e.imageUrl ? [e.imageUrl] : []);
  return list.filter((u) => typeof u === "string" && /^https?:\/\//.test(u));
}
function heroBlock(e, big) {
  const c = catOf(e);
  const hero = el("div", big ? "detail-hero" : "card-hero");
  hero.style.background = "linear-gradient(135deg," + c.color + ",#0f5132)";
  const photos = photosOf(e);
  if (photos.length) {
    const img = el("img", "hero-photo");
    img.src = photos[0];
    img.alt = "Foto: " + e.title;
    img.loading = "lazy";
    img.decoding = "async";
    img.fetchPriority = big ? "auto" : "low";
    img.width = 800; img.height = 450;
    img.referrerPolicy = "no-referrer";
    img.addEventListener("error", () => img.remove());
    hero.appendChild(img);
  } else {
    hero.appendChild(el("span", "hero-icon", c.icon));
  }
  hero.appendChild(el("span", "cat", c.label));
  return hero;
}
function galleryBlock(e) {
  const photos = photosOf(e);
  if (photos.length < 2) return null;
  const wrap = el("div", "gallery");
  photos.forEach((u, i) => {
    const img = el("img", "gallery-photo");
    img.src = u;
    img.alt = "Foto " + (i + 1) + " di " + photos.length + ": " + e.title;
    img.loading = "lazy";
    img.decoding = "async";
    img.fetchPriority = "low";
    img.width = 840; img.height = 440;
    img.referrerPolicy = "no-referrer";
    img.addEventListener("error", () => img.remove());
    wrap.appendChild(img);
  });
  if (e.sourceName) wrap.appendChild(el("span", "gallery-credit", "Foto: " + e.sourceName));
  return wrap;
}
function cardFor(e) {
  const card = el("button", "card");
  card.type = "button";
  card.appendChild(heroBlock(e, false));
  const body = el("div", "card-body");
  body.appendChild(el("h3", null, e.title));
  const where = [e.zone, e.city].filter(Boolean).join(" · ");
  if (where) body.appendChild(el("p", "card-meta", "📍 " + where));
  body.appendChild(el("p", "card-meta", "🗓️ " + dateRange(e) + (e.hours ? " · " + e.hours : "")));
  if (typeof e._km === "number")
    body.appendChild(el("span", "badge", "A " + fmtKm(e._km) + " da te"));
  if (typeof e._capKm === "number")
    body.appendChild(el("span", "badge", "A " + fmtKm(e._capKm) + " dal CAP"));
  if (e.price)
    body.appendChild(el("span", "badge price", "🎟️ " + e.price));
  if (e.parking && e.parking.length)
    body.appendChild(el("span", "badge", "🅿️ " + e.parking.length + " parcheggi consigliati"));
  card.appendChild(body);
  card.addEventListener("click", () => openDetail(e));
  return card;
}
let renderedEvents = [], renderedCount = 0, listObserver = null;
const LIST_CHUNK = 36;
function appendListChunk() {
  const next = renderedEvents.slice(renderedCount, renderedCount + LIST_CHUNK);
  const frag = document.createDocumentFragment();
  next.forEach((e) => frag.appendChild(cardFor(e)));
  renderedCount += next.length;
  const sentinel = els.eventList.querySelector(".list-sentinel");
  if (sentinel) els.eventList.insertBefore(frag, sentinel);
  else els.eventList.appendChild(frag);
  if (sentinel && renderedCount >= renderedEvents.length) {
    if (listObserver) listObserver.disconnect();
    sentinel.remove();
  }
}
function startChunkedList(list) {
  renderedEvents = list; renderedCount = 0;
  if (listObserver) listObserver.disconnect();
  appendListChunk();
  if (renderedCount >= renderedEvents.length) return;
  const sentinel = el("div", "list-sentinel", "Carico altri eventi…");
  els.eventList.appendChild(sentinel);
  if (!("IntersectionObserver" in window)) {
    while (renderedCount < renderedEvents.length) appendListChunk();
    return;
  }
  listObserver = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) appendListChunk();
  }, { rootMargin: "1000px 0px" });
  listObserver.observe(sentinel);
}
function render() {
  const list = filteredEvents();
  const areaLabel = state.area ? state.area.name : null;
  els.listTitle.textContent = state.cap
    ? (state.cap.unresolved
        ? "CAP " + state.cap.code + " non trovato"
        : "Eventi vicino al CAP " + state.cap.code + (state.cap.name ? " (" + state.cap.name + ")" : ""))
    : state.userPos
    ? "Eventi vicino a te"
    : areaLabel ? "Eventi a " + areaLabel : "Eventi";
  els.listSub.textContent = (list.length === 1
    ? "1 evento trovato"
    : list.length + " eventi trovati") +
    (state.cap && !state.cap.unresolved ? " entro " + CAP_RADIUS_KM + " km dal CAP" : "");
  els.eventList.replaceChildren();
  els.emptyState.hidden = list.length > 0;
  if (!list.length) {
    const missing = knownPlaceWithoutEvents() ||
      (state.area && !state.events.some(areaOk) ? state.area.name : null);
    els.emptyState.replaceChildren();
    if (state.cap && state.cap.unresolved) {
      els.emptyState.appendChild(el("strong", null, "CAP " + state.cap.code + " non riconosciuto"));
      els.emptyState.appendChild(el("p", null,
        "Controlla le 5 cifre e riprova, oppure cerca la città o la zona per nome."));
    } else if (state.cap) {
      els.emptyState.appendChild(el("strong", null,
        "Nessun evento entro " + CAP_RADIUS_KM + " km dal CAP " + state.cap.code +
        (state.cap.name ? " (" + state.cap.name + ")" : "")));
      els.emptyState.appendChild(el("p", null,
        "La mappa è centrata su quella zona, ma non abbiamo ancora eventi caricati lì. " +
        "Puoi segnalarne uno con il pulsante \u201cAggiungi un evento\u201d."));
    } else if (missing) {
      els.emptyState.appendChild(el("strong", null, "Eventi a " + missing + " non ancora caricati"));
      els.emptyState.appendChild(el("p", null,
        "Stiamo allargando la copertura regione per regione. Intanto puoi esplorare le città già caricate dal menu qui sotto."));
    } else if (state.userPos) {
      els.emptyState.appendChild(el("strong", null, "Nessun evento entro " + state.radius + " km"));
      els.emptyState.appendChild(el("p", null, "Prova ad allargare il raggio qui sopra."));
    } else {
      els.emptyState.appendChild(el("strong", null, "Nessun evento trovato"));
      els.emptyState.appendChild(el("p", null, "Prova a cambiare ricerca o filtri."));
    }
  } else {
    startChunkedList(list);
  }
  renderMap(list);
  syncChips();
}

/* ---------- dettaglio ---------- */
function fact(label, value) {
  if (!value) return null;
  const p = el("p", "fact");
  p.appendChild(el("span", "k", label + " "));
  p.appendChild(document.createTextNode(value));
  return p;
}
function openDetail(e) {
  const box = els.detailContent;
  box.replaceChildren();
  box.appendChild(heroBlock(e, true));
  const gallery = galleryBlock(e);
  if (gallery) box.appendChild(gallery);
  const h = el("h2", null, e.title); h.id = "detailTitle";
  box.appendChild(h);
  if (typeof e._km === "number")
    box.appendChild(el("span", "badge", "A " + fmtKm(e._km) + " da te"));
  if (typeof e._capKm === "number")
    box.appendChild(el("span", "badge", "A " + fmtKm(e._capKm) + " dal CAP"));
  [
    fact("🗓️ Quando:", dateRange(e)),
    fact("🕐 Orari:", e.hours || "Da verificare sulla fonte"),
    fact("🎟️ Prezzo:", e.price),
    fact("📍 Dove:", [e.venue, e.address, e.zone, e.city].filter(Boolean).join(" · "))
  ].forEach((n) => { if (n) box.appendChild(n); });
  if (e.description) box.appendChild(el("p", null, e.description));

  const park = el("div", "parking");
  park.appendChild(el("h3", null, "🅿️ Dove parcheggiare con calma"));
  if (e.parking && e.parking.length) {
    e.parking.forEach((p) => {
      const item = el("div", "park-item");
      const info = el("div");
      info.appendChild(el("strong", null, p.name || "Parcheggio"));
      if (p.address) info.appendChild(el("p", null, p.address));
      if (p.note) info.appendChild(el("p", null, p.note));
      item.appendChild(info);
      const dest = (typeof p.lat === "number" && typeof p.lng === "number")
        ? p.lat + "," + p.lng
        : encodeURIComponent([p.name, p.address, e.city].filter(Boolean).join(", "));
      const go = el("a", "go-btn", "Vai");
      go.href = "https://www.google.com/maps/dir/?api=1&destination=" + dest;
      go.target = "_blank"; go.rel = "noopener";
      item.appendChild(go);
      park.appendChild(item);
    });
  } else {
    park.appendChild(el("p", null, "Parcheggi consigliati non ancora disponibili per questo evento."));
  }
  box.appendChild(park);

  if (e.sourceUrl) {
    const p = el("p", "fact");
    const a = el("a", "source-link", "Clicca qui per vedere la fonte");
    a.href = e.sourceUrl; a.target = "_blank"; a.rel = "noopener";
    p.appendChild(a);
    p.appendChild(document.createTextNode(" — verifica orari e biglietti prima di partire."));
    box.appendChild(p);
  }
  els.detailOverlay.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeDetail() {
  els.detailOverlay.hidden = true;
  document.body.style.overflow = "";
}

/* ---------- chip e picker ---------- */
function chip(label, pressed, onClick) {
  const b = el("button", "chip", label);
  b.type = "button";
  b.setAttribute("aria-pressed", pressed ? "true" : "false");
  b.addEventListener("click", onClick);
  return b;
}
function syncChips() {
  els.dateChips.replaceChildren(
    chip("Tutti", state.dateFilter === "tutti", () => { state.dateFilter = "tutti"; render(); }),
    chip("Oggi", state.dateFilter === "oggi", () => { state.dateFilter = "oggi"; render(); }),
    chip("Weekend", state.dateFilter === "weekend", () => { state.dateFilter = "weekend"; render(); })
  );
  const cats = [chip("Tutte le categorie", state.category === "tutti",
    () => { state.category = "tutti"; render(); })];
  Object.keys(CATEGORIES).forEach((key) => {
    if (!state.events.some((e) => e.category === key)) return;
    cats.push(chip(CATEGORIES[key].icon + " " + CATEGORIES[key].label,
      state.category === key, () => { state.category = key; render(); }));
  });
  els.catChips.replaceChildren(...cats);

  els.radiusChips.replaceChildren(...RADII.map((r) =>
    chip(r + " km", state.radius === r, () => { state.radius = r; render(); })));

  els.shortcutChips.replaceChildren(...SHORTCUTS.map((name) =>
    chip(name, !!state.area && norm(state.area.name) === norm(name), () => setArea(name))));
}
function setArea(name) {
  state.cap = null;
  if (!name) { state.area = null; }
  else if (REGIONS.some((r) => norm(r) === norm(name))) state.area = { kind: "region", name };
  else state.area = { kind: "city", name };
  els.regionSelect.value = state.area && state.area.kind === "region" ? state.area.name : "";
  els.citySelect.value = state.area && state.area.kind === "city" ? state.area.name : "";
  render();
  document.querySelector(".list-wrap").scrollIntoView({ behavior: "smooth" });
}
function fillPickers() {
  const mk = (select, items, placeholder) => {
    select.replaceChildren();
    const first = el("option", null, placeholder); first.value = "";
    select.appendChild(first);
    items.forEach((name) => {
      const o = el("option", null, name); o.value = name;
      select.appendChild(o);
    });
  };
  mk(els.regionSelect, REGIONS, "Tutte le regioni");
  mk(els.citySelect, CITIES, "Tutte le città");
}

/* ---------- geolocalizzazione ---------- */
function askPosition() {
  els.geoMsg.textContent = "";
  if (!("geolocation" in navigator)) {
    els.geoMsg.textContent = "Questo dispositivo non supporta la geolocalizzazione: cerca a mano una zona o una città.";
    return;
  }
  els.geoConfirm.disabled = true;
  els.geoConfirm.textContent = "Ti sto localizzando…";
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      state.userPos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      els.radiusRow.hidden = false;
      els.geoOverlay.hidden = true;
      resetGeoBtn();
      render();
    },
    () => {
      els.geoMsg.textContent = "Posizione non disponibile o permesso negato. Nessun problema: cerca a mano una zona, una città o una regione con la lente.";
      resetGeoBtn();
    },
    { enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 }
  );
}
function resetGeoBtn() {
  els.geoConfirm.disabled = false;
  els.geoConfirm.textContent = "Usa la mia posizione";
}

/* ---------- cookie ---------- */
const CONSENT_KEY = "giroventi-consent";
function getConsent() {
  try { return JSON.parse(localStorage.getItem(CONSENT_KEY)); } catch (_) { return null; }
}
function setConsent(analytics, marketing) {
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({
      technical: true, analytics: !!analytics, marketing: !!marketing,
      savedAt: new Date().toISOString()
    }));
  } catch (_) { /* storage non disponibile: il banner ricomparirà */ }
  els.cookieBanner.hidden = true;
  els.cookieOverlay.hidden = true;
}
function initCookies() {
  if (!getConsent()) els.cookieBanner.hidden = false;
  els.cookieAccept.addEventListener("click", () => setConsent(true, true));
  els.cookieReject.addEventListener("click", () => setConsent(false, false));
  els.cookieCustomize.addEventListener("click", openCookiePrefs);
  els.cookiePrefsBtn.addEventListener("click", openCookiePrefs);
  els.cookieSave.addEventListener("click", () =>
    setConsent(els.prefAnalytics.checked, els.prefMarketing.checked));
  els.cookieClose.addEventListener("click", () => { els.cookieOverlay.hidden = true; });
}
function openCookiePrefs() {
  const c = getConsent() || {};
  els.prefAnalytics.checked = !!c.analytics;
  els.prefMarketing.checked = !!c.marketing;
  els.cookieOverlay.hidden = false;
}

/* ---------- avvio ---------- */
function bindEvents() {
  const resolvePlace = (text, allowPrefix) => {
    const q = norm(text);
    if (!q) return null;
    const places = CITIES.concat(REGIONS);
    const exact = places.find((p) => norm(p) === q);
    if (exact) return exact;
    if (!allowPrefix || q.length < 3) return null;
    const pref = places.filter((p) => norm(p).startsWith(q));
    return pref.length === 1 ? pref[0] : null;
  };
  const goToPlace = (name) => {
    // Città/regione cercata per nome: mostra TUTTI i suoi eventi,
    // azzerando categoria, data e raggio "vicino a me".
    state.cap = null;
    state.category = "tutti";
    state.dateFilter = "tutti";
    state.query = "";
    state.area = REGIONS.some((r) => norm(r) === norm(name))
      ? { kind: "region", name } : { kind: "city", name };
    els.regionSelect.value = state.area.kind === "region" ? name : "";
    els.citySelect.value = state.area.kind === "city" ? name : "";
    render();
    // Se la zona non ha ancora eventi, centra comunque la mappa lì.
    if (map && !filteredEvents().length && PLACE_COORDS[name])
      map.setView(PLACE_COORDS[name], state.area.kind === "region" ? 8 : 12);
  };

  let capSeq = 0;
  const resolveCapLocal = (code) => {
    // 1) CAP presente nell'indirizzo di un evento caricato.
    const hit = state.events.find((e) => String(e.address || "").includes(code));
    if (hit) return { code, name: hit.city, lat: hit.lat, lng: hit.lng };
    // 2) CAP esatto noto / prefisso di capoluogo coperto.
    const city = CAP_EXACT[code] || CAP_PREFIX_CITY[code.slice(0, 3)];
    if (city && PLACE_COORDS[city]) {
      const c = PLACE_COORDS[city];
      return { code, name: city, lat: c[0], lng: c[1] };
    }
    return null;
  };
  const goToCap = async (code) => {
    const seq = ++capSeq;
    state.category = "tutti";
    state.dateFilter = "tutti";
    state.query = "";
    state.area = null;
    state.userPos = null;
    els.radiusRow.hidden = true;
    els.regionSelect.value = "";
    els.citySelect.value = "";
    let found = resolveCapLocal(code);
    if (!found) {
      // Fallback: solo il CAP viene inviato al servizio pubblico gratuito
      // Zippopotam per ricavare località e coordinate (vedi Privacy).
      els.listTitle.textContent = "Cerco il CAP " + code + "\u2026";
      els.listSub.textContent = "";
      try {
        const res = await fetch("https://api.zippopotam.us/it/" + code);
        if (res.ok) {
          const data = await res.json();
          const places = (data && data.places) || [];
          if (places.length) {
            const lat = places.reduce((a, p) => a + parseFloat(p.latitude), 0) / places.length;
            const lng = places.reduce((a, p) => a + parseFloat(p.longitude), 0) / places.length;
            found = { code, name: places[0]["place name"], lat, lng };
          }
        }
      } catch (_) { /* offline o servizio giù: messaggio onesto sotto */ }
    }
    if (seq !== capSeq) return; // l'utente ha già cambiato ricerca
    state.cap = found || { code, unresolved: true };
    render();
    if (map && found) map.setView([found.lat, found.lng], 12);
  };
  const cittaParam = new URLSearchParams(location.search).get("citta");
  if (cittaParam) {
    els.searchInput.value = cittaParam;
    els.clearSearch.hidden = false;
    state.query = cittaParam;
  }
  els.searchInput.addEventListener("input", () => {
    els.clearSearch.hidden = !els.searchInput.value;
    const cap = parseCap(els.searchInput.value);
    if (cap) { goToCap(cap); return; }
    if (isCapLike(els.searchInput.value)) return; // CAP incompleto: aspetta le 5 cifre
    capSeq++;
    state.cap = null;
    state.query = els.searchInput.value;
    const place = resolvePlace(state.query, false);
    if (place) { goToPlace(place); return; }
    if (norm(state.query)) {
      // La ricerca con la lente vince su area scelta dai menu.
      state.area = null;
      els.regionSelect.value = "";
      els.citySelect.value = "";
    }
    render();
  });
  els.searchInput.addEventListener("keydown", (ev) => {
    if (ev.key !== "Enter") return;
    ev.preventDefault();
    const cap = parseCap(els.searchInput.value);
    if (cap) {
      goToCap(cap);
      els.searchInput.blur();
      document.querySelector(".map-wrap").scrollIntoView({ behavior: "smooth" });
      return;
    }
    const place = resolvePlace(els.searchInput.value, true);
    if (place) {
      els.searchInput.value = place;
      els.clearSearch.hidden = false;
      goToPlace(place);
    }
    els.searchInput.blur();
    // Porta l'utente sulla mappa della città cercata; sotto c'è l'elenco.
    // L'header non è più fisso: basta il piccolo scroll-margin da CSS.
    document.querySelector(".map-wrap").scrollIntoView({ behavior: "smooth" });
  });
  els.clearSearch.addEventListener("click", () => {
    capSeq++;
    els.searchInput.value = ""; state.query = ""; state.area = null; state.cap = null;
    els.regionSelect.value = ""; els.citySelect.value = "";
    els.clearSearch.hidden = true; render(); els.searchInput.focus();
  });
  els.nearBtn.addEventListener("click", () => { els.geoOverlay.hidden = false; });
  els.geoConfirm.addEventListener("click", askPosition);
  els.geoCancel.addEventListener("click", () => {
    els.geoOverlay.hidden = true; els.searchInput.focus();
  });
  els.clearPos.addEventListener("click", () => {
    state.userPos = null; els.radiusRow.hidden = true; render();
  });
  els.regionSelect.addEventListener("change", () => setArea(els.regionSelect.value || null));
  els.citySelect.addEventListener("change", () => setArea(els.citySelect.value || null));
  els.resetArea.addEventListener("click", () => setArea(null));
  els.detailClose.addEventListener("click", closeDetail);
  els.detailOverlay.addEventListener("click", (ev) => {
    if (ev.target === els.detailOverlay) closeDetail();
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      closeDetail();
      els.geoOverlay.hidden = true;
      els.cookieOverlay.hidden = true;
    }
  });
}

async function load() {
  initMap();
  fillPickers();
  bindEvents();
  initCookies();
  try {
    const parts = await Promise.all(
      ["events.json","events-2.json","events-3.json","events-4.json","events-5.json","events-6.json","events-7.json","events-8.json","events-9.json","events-10.json","events-11.json","events-12.json","events-13.json","events-14.json","events-15.json","events-16.json","events-17.json","events-18.json","events-19.json","events-20.json","events-21.json","events-22.json"].map(async (name) => {
        const res = await fetch(name, { cache: "no-cache" });
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      }));
    state.events = parts.flatMap((d) => Array.isArray(d) ? d : (d.events || []));
    state.updatedAt = parts[0].updatedAt || null;
  } catch (err) {
    els.metaLine.textContent = "Eventi non caricati: controlla la connessione e ricarica la pagina.";
    els.emptyState.hidden = false;
    els.emptyState.replaceChildren(
      el("strong", null, "Non riesco a caricare gli eventi"),
      el("p", null, "Ricarica la pagina tra qualche istante."));
    return;
  }
  const when = state.updatedAt ? fmtDate(state.updatedAt) : null;
  els.metaLine.textContent = state.events.length + " eventi caricati" +
    (when ? " · aggiornato il " + when : "") +
    " · in tutta Italia";
  render();
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js?v=31",{updateViaCache:"none"}).catch(() => { /* PWA opzionale */ });
  }
}

document.addEventListener("DOMContentLoaded", load);


/* Segnala: pagina dedicata a tutto schermo, niente salto in fondo.
   Apertura immediata da barra basso/header/riga controlli; chiusura con
   ×, tocco fuori (desktop), Esc o tasto indietro: si torna dove si era. */
(function () {
  var overlay = document.getElementById("reportOverlay");
  if (!overlay) return;
  var closeBtn = document.getElementById("reportClose");
  var lastTrigger = null, pushed = false, savedScroll = 0;
  function show() {
    savedScroll = window.scrollY || 0;
    overlay.hidden = false;
    document.body.classList.add("report-open");
    var sheet = overlay.querySelector(".report-sheet");
    if (sheet) sheet.scrollTop = 0;
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }
  function hide() {
    overlay.hidden = true;
    document.body.classList.remove("report-open");
    window.scrollTo(0, savedScroll);
    if (lastTrigger) lastTrigger.focus({ preventScroll: true });
  }
  window.openReport = function (trigger) {
    if (!overlay.hidden) return;
    lastTrigger = trigger || document.activeElement;
    show();
    try { history.pushState({ giroventiReport: true }, "", "#segnala"); pushed = true; }
    catch (e) { pushed = false; }
  };
  function closeReport() {
    if (overlay.hidden) return;
    if (pushed) { pushed = false; history.back(); }  // popstate nasconde
    else hide();
  }
  window.closeReport = closeReport;
  document.querySelectorAll("[data-report-open]").forEach(function (a) {
    a.addEventListener("click", function (ev) { ev.preventDefault(); window.openReport(a); });
  });
  if (closeBtn) closeBtn.addEventListener("click", closeReport);
  overlay.addEventListener("click", function (ev) { if (ev.target === overlay) closeReport(); });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && !overlay.hidden) closeReport();
  });
  window.addEventListener("popstate", function () {
    if (!overlay.hidden) { pushed = false; hide(); }
  });
  if (location.hash === "#segnala") window.openReport(null);
})();

// Aggiungi un evento: prepara una segnalazione precompilata.
document.getElementById("repSend")?.addEventListener("click", () => {
  const v = (id) => document.getElementById(id).value.trim();
  const title = v("repTitle"), city = v("repCity");
  const msg = document.getElementById("repMsg");
  if (!title || !city) { msg.textContent = "Scrivi almeno nome dell'evento e città."; return; }
  const body = ["Evento: " + title, "Città: " + city,
    "Data/orario: " + (v("repWhen") || "-"), "Luogo: " + (v("repWhere") || "-"),
    "Fonte: " + (v("repLink") || "-"), "", "Segnalato da un utente Giroventi."].join("\n");
  const subject = "Segnalazione evento Giroventi: " + title + " (" + city + ")";
  msg.textContent = "Grazie! Si apre la tua app email: destinatario info@giroventi.it. Controlla la segnalazione e premi Invia: la verifichiamo e, se è reale, la aggiungiamo.";
  location.href = "mailto:info@giroventi.it?subject=" +
    encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
});

// Barra navigazione rapida in basso (mobile): usa le funzioni esistenti.
document.querySelectorAll(".bottom-nav button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".bottom-nav button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const go = (sel) => document.querySelector(sel)?.scrollIntoView({ behavior: "smooth" });
    if (btn.dataset.nav === "mappa") go(".map-wrap");
    else if (btn.dataset.nav === "eventi") go(".list-wrap");
    else if (btn.dataset.nav === "vicino") document.getElementById("nearBtn")?.click();
    else if (btn.dataset.nav === "segnala") window.openReport && window.openReport(btn);
  });
});

/* Modalità scura: icona luna/sole, scelta ricordata sul dispositivo */
(function () {
  var btn = document.getElementById("themeToggle");
  if (!btn) return;
  function sync() {
    var dark = document.documentElement.dataset.theme === "dark";
    btn.innerHTML = dark ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/></svg>';
    btn.setAttribute("aria-label", dark ? "Attiva modalità chiara" : "Attiva modalità scura");
    btn.title = dark ? "Modalità chiara" : "Modalità scura";
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#121212" : "#ffffff");
  }
  btn.addEventListener("click", function () {
    var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("giroventi-theme", next); } catch (e) {}
    sync();
  });
  sync();
})();

/* Segnala un bug: sezione dedicata ai tester, separata da Aggiungi un
   evento. Nessun account e nessun invio automatico: il testo viene
   preparato sul dispositivo e l'utente lo manda via email oppure lo copia.
   Informazioni tecniche minime, nessuna posizione/dato personale. */
(function () {
  var overlay = document.getElementById("bugOverlay");
  if (!overlay) return;
  var closeBtn = document.getElementById("bugClose");
  var msg = document.getElementById("bugMsg");
  var autoInfo = document.getElementById("bugAutoInfo");
  var lastTrigger = null, pushed = false, savedScroll = 0;

  function value(id) {
    var n = document.getElementById(id);
    return n ? String(n.value || "").trim() : "";
  }
  function nativeInfo() {
    try {
      if (window.GiroventiNative && GiroventiNative.getBugReportInfo) {
        return JSON.parse(GiroventiNative.getBugReportInfo());
      }
    } catch (e) {}
    return null;
  }
  function technicalLines() {
    var now = new Date();
    var native = nativeInfo();
    var ua = navigator.userAgent || "";
    var appMatch = ua.match(/GiroventiApp\/([0-9.]+)/);
    var lines = [];
    if (native && native.appVersion) {
      lines.push("Versione app: Giroventi " + native.appVersion +
        (native.versionCode ? " (" + native.versionCode + ")" : ""));
      lines.push("Dispositivo: " + (native.device || "Android") +
        (native.android ? " · Android " + native.android : ""));
    } else if (appMatch) {
      lines.push("Versione app: Giroventi " + appMatch[1]);
      lines.push("Dispositivo/browser: " + ua);
    } else {
      lines.push("Versione: sito Giroventi (giroventi.it)");
      lines.push("Dispositivo/browser: " + ua);
    }
    lines.push("Data e ora: " + now.toLocaleString("it-IT"));
    lines.push("Pagina: " + location.origin + location.pathname);
    lines.push("Tema: " + (document.documentElement.dataset.theme === "dark" ? "scuro" : "chiaro") +
      " · Schermo: " + window.innerWidth + "×" + window.innerHeight);
    return lines;
  }
  function refreshAutoInfo() {
    if (autoInfo) autoInfo.textContent = technicalLines().join(" · ") +
      ". Nessuna posizione e nessun dato personale.";
  }
  function reportText() {
    return [
      "Segnalazione bug Giroventi", "",
      "Cosa succede:", value("bugWhat") || "-", "",
      "Passi per riprodurlo:", value("bugSteps") || "-", "",
      "Schermata/sezione: " + value("bugSection"),
      "Gravità: " + value("bugSeverity"),
      "Contatto (facoltativo): " + (value("bugContact") || "-"), "",
      "Informazioni tecniche:"
    ].concat(technicalLines()).join("\n");
  }
  function valid() {
    if (value("bugWhat")) return true;
    msg.textContent = "Scrivi almeno cosa succede: è l'informazione più importante.";
    var what = document.getElementById("bugWhat");
    if (what) what.focus();
    return false;
  }
  function show() {
    savedScroll = window.scrollY || 0;
    refreshAutoInfo();
    overlay.hidden = false;
    document.body.classList.add("report-open");
    var sheet = overlay.querySelector(".bug-sheet");
    if (sheet) sheet.scrollTop = 0;
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }
  function hide() {
    overlay.hidden = true;
    document.body.classList.remove("report-open");
    window.scrollTo(0, savedScroll);
    if (lastTrigger) lastTrigger.focus({ preventScroll: true });
  }
  window.openBugReport = function (trigger) {
    if (!overlay.hidden) return;
    lastTrigger = trigger || document.activeElement;
    show();
    try { history.pushState({ giroventiBug: true }, "", "#bug"); pushed = true; }
    catch (e) { pushed = false; }
  };
  function closeBug() {
    if (overlay.hidden) return;
    if (pushed) { pushed = false; history.back(); }
    else hide();
  }
  window.closeBugReport = closeBug;
  document.querySelectorAll("[data-bug-open]").forEach(function (a) {
    a.addEventListener("click", function (ev) {
      ev.preventDefault(); window.openBugReport(a);
    });
  });
  if (closeBtn) closeBtn.addEventListener("click", closeBug);
  overlay.addEventListener("click", function (ev) {
    if (ev.target === overlay) closeBug();
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && !overlay.hidden) closeBug();
  });
  window.addEventListener("popstate", function () {
    if (!overlay.hidden) { pushed = false; hide(); }
  });

  var send = document.getElementById("bugSend");
  if (send) send.addEventListener("click", function () {
    if (!valid()) return;
    refreshAutoInfo();
    var subject = "Bug Giroventi — " + value("bugSection") + " — " +
      value("bugSeverity").split(" — ")[0];
    msg.textContent = "Grazie! Si apre la tua app email: destinatario info@giroventi.it. Controlla la segnalazione e premi Invia.";
    location.href = "mailto:info@giroventi.it?subject=" +
      encodeURIComponent(subject) + "&body=" + encodeURIComponent(reportText());
  });

  var copy = document.getElementById("bugCopy");
  if (copy) copy.addEventListener("click", function () {
    if (!valid()) return;
    refreshAutoInfo();
    var text = reportText();
    function done() {
      msg.textContent = "Testo copiato ✅ Incollalo in un'email a info@giroventi.it. Grazie per la segnalazione!";
    }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); }
      catch (e) { msg.textContent = "Copia non riuscita: usa “Invia via email”."; }
      ta.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else fallback();
  });

  if (location.hash === "#bug") window.openBugReport(null);
})();
