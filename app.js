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
const CITIES = ["Agrigento", "Alessandria", "Ancona", "Andria", "Aosta", "Arezzo", "Ascoli Piceno", "Asti", "Avellino", "Bari", "Barletta", "Belluno", "Benevento", "Bergamo", "Biella", "Bologna", "Bolzano", "Brescia", "Brindisi", "Cagliari", "Caltanissetta", "Campobasso", "Carbonia", "Carrara", "Caserta", "Catania", "Catanzaro", "Cesena", "Chieti", "Como", "Cosenza", "Cremona", "Crotone", "Cuneo", "Enna", "Fermo", "Ferrara", "Firenze", "Foggia", "Forlì", "Frosinone", "Genova", "Gorizia", "Grosseto", "Iglesias", "Imperia", "Isernia", "L'Aquila", "La Spezia", "Latina", "Lecce", "Lecco", "Livorno", "Lodi", "Lucca", "Macerata", "Mantova", "Massa", "Matera", "Messina", "Milano", "Modena", "Monza", "Napoli", "Novara", "Nuoro", "Oristano", "Padova", "Palermo", "Parma", "Pavia", "Perugia", "Pesaro", "Pescara", "Piacenza", "Pisa", "Pistoia", "Pordenone", "Potenza", "Prato", "Ragusa", "Ravenna", "Reggio Calabria", "Reggio Emilia", "Rieti", "Rimini", "Roma", "Rovigo", "Salerno", "Sassari", "Savona", "Siena", "Siracusa", "Sondrio", "Taranto", "Teramo", "Terni", "Torino", "Trani", "Trapani", "Trento", "Treviso", "Trieste", "Udine", "Urbino", "Varese", "Venezia", "Verbania", "Vercelli", "Verona", "Vibo Valentia", "Vicenza", "Viterbo", "Ostia", "Frascati", "Tivoli", "Albano Laziale", "Cerveteri", "Ciampino", "Guidonia Montecelio", "Ladispoli", "Mentana", "Monterotondo", "Pomezia", "Ardea", "Fiumicino", "Marino", "Grottaferrata", "Valmontone", "Santa Marinella", "Nemi", "Anguillara Sabazia", "Nettuno", "Anzio", "Palestrina", "Baselga di Piné", "Bedollo", "Pergine Valsugana", "Levico Terme", "Caldonazzo", "Tenna", "Civezzano", "Sover", "Segonzano", "Fornace", "Sant'Orsola Terme", "Palù del Fersina", "Fierozzo", "Acireale", "Aprilia", "Arco", "Ariccia", "Assisi", "Bardonecchia", "Bolsena", "Bormio", "Bracciano", "Bressanone", "Brunico", "Canazei", "Carpi", "Castel Gandolfo", "Castellammare di Stabia", "Chianciano Terme", "Civitavecchia", "Cogne", "Cortina d'Ampezzo", "Cortona", "Courmayeur", "Faenza", "Fano", "Fiuggi", "Foligno", "Formia", "Gaeta", "Genzano di Roma", "Gubbio", "Imola", "Lanusei", "Limone Piemonte", "Livigno", "Marsala", "Mazara del Vallo", "Merano", "Modica", "Montefiascone", "Montepulciano", "Olbia", "Orvieto", "Pinzolo", "Ponte di Legno", "Pozzuoli", "Riva del Garda", "Rocca di Papa", "San Gimignano", "Sanluri", "Sanremo", "Sestriere", "Sora", "Sperlonga", "Spoleto", "Subiaco", "Tempio Pausania", "Terracina", "Tortolì", "Valtournenche", "Velletri", "Viareggio", "Villacidro", "Fierozzo", "Acerra", "Afragola", "Alba", "Alberobello", "Alghero", "Altamura", "Amalfi", "Bagheria", "Bisceglie", "Bitonto", "Busto Arsizio", "Capri", "Casoria", "Cattolica", "Cefalù", "Cerignola", "Cinisello Balsamo", "Corigliano-Rossano", "Empoli", "Ercolano", "Gallarate", "Gallipoli", "Gela", "Giugliano in Campania", "Ischia", "Ivrea", "Lamezia Terme", "Legnano", "Manfredonia", "Marano di Napoli", "Molfetta", "Moncalieri", "Montesilvano", "Pinerolo", "Polignano a Mare", "Pompei", "Portici", "Positano", "Quartu Sant'Elena", "Rho", "Riccione", "Senigallia", "Sesto San Giovanni", "Sorrento", "Taormina", "Torre del Greco", "Vigevano", "Vittoria", "Acqui Terme", "Arona", "Asiago", "Bardolino", "Bassano del Grappa", "Bellaria-Igea Marina", "Bosa", "Bra", "Caltagirone", "Cantù", "Caorle", "Casale Monferrato", "Castellammare del Golfo", "Castelsardo", "Cervia", "Cesenatico", "Chieri", "Chioggia", "Città di Castello", "Civitanova Marche", "Conegliano", "Crema", "Desenzano del Garda", "Desio", "Erice", "Fabriano", "Fidenza", "Finale Ligure", "Galatina", "Giardini Naxos", "Grado", "Jesi", "Jesolo", "Locorotondo", "Magenta", "Maratea", "Marostica", "Martina Franca", "Moena", "Monopoli", "Montecatini Terme", "Noto", "Ortisei", "Osimo", "Ostuni", "Otranto", "Pitigliano", "Pizzo", "Rapallo", "Recanati", "Rivoli", "Rovereto", "San Benedetto del Tronto", "Saronno", "Sassuolo", "Savigliano", "Scalea", "Selva di Val Gardena", "Sestri Levante", "Sirmione", "Stresa", "Sulmona", "Tarquinia", "Termoli", "Todi", "Tropea", "Vasto", "Venaria Reale", "Vieste", "Voghera", "Alassio", "Albenga", "Andalo", "Arzachena", "Avezzano", "Avola", "Carloforte", "Cavalese", "Chiavari", "Cividale del Friuli", "Diamante", "Dobbiaco", "Domodossola", "Dorgali", "Folgaria", "Follonica", "Forte dei Marmi", "Gerace", "Gravina in Puglia", "Grottammare", "La Maddalena", "Lanciano", "Lignano Sabbiadoro", "Lipari", "Locri", "Loreto", "Lucera", "Malcesine", "Manduria", "Melfi", "Milazzo", "Molveno", "Mondovì", "Monreale", "Nardò", "Orbetello", "Orosei", "Orta San Giulio", "Palau", "Paola", "Peschici", "Peschiera del Garda", "Piazza Armerina", "Pietrasanta", "Piombino", "Policoro", "Porto San Giorgio", "Porto Torres", "Portoferraio", "Predazzo", "Saint-Vincent", "Saluzzo", "San Candido", "San Teodoro", "San Vito Lo Capo", "Santa Margherita Ligure", "Sappada", "Sciacca", "Scicli", "Soverato", "Stintino", "Susa", "Tarvisio", "Tuscania", "Villasimius", "Volterra", "Bagaladi", "Bova", "Bova Marina", "Brancaleone", "Condofuri", "Ferruzzano", "Melito di Porto Salvo", "Siderno", "Abano Terme", "Abbasanta", "Adrano", "Agordo", "Agropoli", "Alagna Valsesia", "Alba Adriatica", "Albisola Superiore", "Alcamo", "Amelia", "Anagni", "Anghiari", "Aquileia", "Arenzano", "Ascea", "Assemini", "Augusta", "Aversa", "Bagnoregio", "Bagolino", "Barcellona Pozzo di Gotto", "Bard", "Barga", "Bari Sardo", "Bastia Umbra", "Bevagna", "Bitti", "Bleggio Superiore", "Bordighera", "Borgo d'Anaunia", "Borgosesia", "Bronte", "Budoni", "Buriasco", "Cabras", "Calasetta", "Camerino", "Camerota", "Camogli", "Campitello di Fassa", "Capo d'Orlando", "Cassano d'Adda", "Cassino", "Castel San Pietro Terme", "Castelbuono", "Castellabate", "Castellana Grotte", "Castiglion Fiorentino", "Castiglione del Lago", "Castrignano del Capo", "Castro", "Castrovillari", "Cavour", "Celle Ligure", "Chamois", "Chiaramonte Gulfi", "Chiavenna", "Cirié", "Cisternino", "Cittadella", "Clusone", "Colico", "Comacchio", "Comiso", "Conversano", "Corchiano", "Corinaldo", "Corvara in Badia", "Crodo", "Curtatone", "Deruta", "Diano Marina", "Donnas", "Dozza", "Este", "Faedo", "Falconara Marittima", "Fasano", "Favignana", "Feltre", "Fondi", "Fonni", "Forni di Sopra", "Fossombrone", "Francavilla al Mare", "Gangi", "Garda", "Gemona del Friuli", "Geraci Siculo", "Ghilarza", "Gioia Tauro", "Gioiosa Ionica", "Giulianova", "Gradara", "Gressoney-Saint-Jean", "Greve in Chianti", "Guspini", "Isola di Capo Rizzuto", "Ispica", "Laigueglia", "Lampedusa", "Larino", "Lavarone", "Lavello", "Laveno-Mombello", "Lazise", "Lentini", "Lerici", "Licata", "Livinallongo del Col di Lana", "Loano", "Lovere", "Madesimo", "Maglie", "Manarola", "Monselice", "Montalcino", "Monte Sant'Angelo", "Montefalco", "Montenero di Bisaccia", "Morano Calabro", "Muggia", "Mussomeli", "Narni", "Nicolosi", "Noli", "Norcia", "Offida", "Oliena", "Ornavasso", "Ortona", "Ossana", "Ozieri", "Palazzolo Acreide", "Palmanova", "Palmi", "Patti", "Pescocostanzo", "Petralia Soprana", "Pienza", "Pietra Ligure", "Pisciotta", "Pisticci", "Pollina", "Praia a Mare", "Primiero San Martino di Castrozza", "Procida", "Putignano", "Ravello", "Ribera", "Rionero in Vulture", "Rocca Imperiale", "Roccadaspide", "Roccella Jonica", "Ronciglione", "Sacile", "Salsomaggiore Terme", "Salò", "Sambuca di Sicilia", "San Giovanni Rotondo", "San Giovanni in Fiore", "San Giovanni in Persiceto", "San Michele al Tagliamento", "Sansepolcro", "Sant'Angelo Lodigiano", "Sant'Antioco", "Santa Giusta", "Santarcangelo di Romagna", "Sapri", "Sarnico", "Sarzana", "Selargius", "Senise", "Sestu", "Siniscola", "Soave", "Sorso", "Specchia", "Spilimbergo", "Sutri", "Taggia", "Tagliacozzo", "Termini Imerese", "Terrasini", "Terzo d'Aquileia", "Tirano", "Tolentino", "Torgnon", "Trevignano Romano", "Tricase", "Troina", "Tursi", "Ugento", "Umbertide", "Valdobbiadene", "Varallo", "Varazze", "Varenna", "Venafro", "Venosa", "Ventimiglia", "Verrès", "Vico Equense", "Vico del Gargano", "Vietri sul Mare", "Vignola", "Vigo di Fassa", "Vipiteno", "Vittorio Veneto", "Zafferana Etnea"];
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
  "Abano Terme":[45.3526,11.7860],"Abbasanta":[40.1245,8.8206],"Adrano":[37.6630,14.8318],"Agordo":[46.2822,12.0351],"Agropoli":[40.3505,14.9900],"Alagna Valsesia":[45.8660,7.9360],"Alba Adriatica":[42.8340,13.9193],"Albisola Superiore":[44.3350,8.4950],"Alcamo":[37.9803,12.9650],"Amelia":[42.5542,12.4171],"Anagni":[41.7422,13.1576],"Anghiari":[43.5408,12.0549],"Aquileia":[45.7696,13.3697],"Arenzano":[44.4000,8.6850],"Ascea":[40.1500,15.1833],"Assemini":[39.2910,8.9894],"Augusta":[37.2346,15.2205],"Aversa":[40.9730,14.2070],"Bagnoregio":[42.6277,12.1137],"Bagolino":[45.8520,10.4250],"Barcellona Pozzo di Gotto":[38.1546,15.2163],"Bard":[45.6080,7.7460],"Barga":[44.0722,10.4832],"Bari Sardo":[39.8432,9.6449],"Bastia Umbra":[43.0680,12.5495],"Bevagna":[42.9329,12.6079],"Bitti":[40.4752,9.3819],"Bleggio Superiore":[46.0185,10.8122],"Bordighera":[43.7800,7.6700],"Borgo d'Anaunia":[46.4394,11.1365],"Borgosesia":[45.7160,8.2740],"Bronte":[37.7851,14.8318],"Budoni":[40.7073,9.7006],"Buriasco":[44.9270,7.4240],"Cabras":[39.9301,8.5303],"Calasetta":[39.1104,8.3683],"Camerino":[43.1468,13.0639],"Camerota":[40.0167,15.3833],"Camogli":[44.3500,9.1550],"Campitello di Fassa":[46.4764,11.7407],"Capo d'Orlando":[38.1602,14.7454],"Cassano d'Adda":[45.5250,9.5120],"Cassino":[41.4910,13.8295],"Castel San Pietro Terme":[44.3987,11.5894],"Castelbuono":[37.9316,14.0877],"Castellabate":[40.2833,14.9500],"Castellana Grotte":[40.8870,17.1670],"Castiglion Fiorentino":[43.3435,11.9214],"Castiglione del Lago":[43.1277,12.0562],"Castrignano del Capo":[39.7920,18.3450],"Castro":[40.0049,18.4278],"Castrovillari":[39.8122,16.2021],"Cavour":[44.7860,7.3830],"Celle Ligure":[44.3400,8.5450],"Chamois":[45.8350,7.6160],"Chiaramonte Gulfi":[37.0313,14.7030],"Chiavenna":[46.3200,9.4020],"Cirié":[45.2355,7.5945],"Cisternino":[40.7430,17.4260],"Cittadella":[45.6485,11.7837],"Clusone":[45.8910,9.9260],"Colico":[46.1360,9.3700],"Comacchio":[44.6927,12.1830],"Comiso":[36.9459,14.6050],"Conversano":[40.9693,17.1153],"Corchiano":[42.3475,12.3607],"Corinaldo":[43.6493,13.0455],"Corvara in Badia":[46.5508,11.8740],"Crodo":[46.2130,8.3210],"Curtatone":[45.1560,10.7360],"Deruta":[42.9823,12.4198],"Diano Marina":[43.9070,8.0820],"Donnas":[45.6020,7.7660],"Dozza":[44.3595,11.6295],"Este":[45.2284,11.6564],"Faedo":[46.1926,11.1622],"Falconara Marittima":[43.6296,13.3969],"Fasano":[40.7830,17.4330],"Favignana":[37.9319,12.3287],"Feltre":[46.0183,11.9103],"Fondi":[41.3581,13.4289],"Fonni":[40.1168,9.2548],"Forni di Sopra":[46.4239,12.5797],"Fossombrone":[43.6892,12.8072],"Francavilla al Mare":[42.4200,14.2919],"Gangi":[37.7971,14.2057],"Garda":[45.5753,10.7066],"Gemona del Friuli":[46.2777,13.1409],"Geraci Siculo":[37.8574,14.1544],"Ghilarza":[40.1248,8.8379],"Gioia Tauro":[38.4240,15.8990],"Gioiosa Ionica":[38.3352,16.3029],"Giulianova":[42.7536,13.9668],"Gradara":[43.9427,12.7745],"Gressoney-Saint-Jean":[45.7770,7.8260],"Greve in Chianti":[43.5461,11.3259],"Guspini":[39.5560,8.5690],"Isola di Capo Rizzuto":[38.9590,17.0930],"Ispica":[36.7880,14.9131],"Laigueglia":[43.9750,8.1590],"Lampedusa":[35.5017,12.6075],"Larino":[41.8009,14.9109],"Lavarone":[45.9509,11.2627],"Lavello":[41.0470,15.7910],"Laveno-Mombello":[45.9100,8.6160],"Lazise":[45.5074,10.7311],"Lentini":[37.2852,14.9988],"Lerici":[44.0810,9.8860],"Licata":[37.1008,13.9384],"Livinallongo del Col di Lana":[46.4833,11.9515],"Loano":[44.1290,8.2570],"Lovere":[45.8130,10.0690],"Madesimo":[46.4320,9.3560],"Maglie":[40.1217,18.2991],"Manarola":[44.1070,9.7280],"Monselice":[45.2417,11.7507],"Montalcino":[43.0567,11.4891],"Monte Sant'Angelo":[41.7080,15.9540],"Montefalco":[42.8938,12.6528],"Montenero di Bisaccia":[41.9575,14.7813],"Morano Calabro":[39.8456,16.1337],"Muggia":[45.6021,13.7677],"Mussomeli":[37.5816,13.7607],"Narni":[42.5193,12.5155],"Nicolosi":[37.6142,15.0264],"Noli":[44.2050,8.4150],"Norcia":[42.7923,13.0928],"Offida":[42.9346,13.6910],"Oliena":[40.2693,9.4047],"Ornavasso":[45.9810,8.4090],"Ortona":[42.3536,14.4040],"Ossana":[46.3069,10.7383],"Ozieri":[40.5856,9.0033],"Palazzolo Acreide":[37.0647,14.9028],"Palmanova":[45.9059,13.3099],"Palmi":[38.3576,15.8465],"Patti":[38.1397,14.9685],"Pescocostanzo":[41.8891,14.0649],"Petralia Soprana":[37.7972,14.1069],"Pienza":[43.0765,11.6789],"Pietra Ligure":[44.1500,8.2850],"Pisciotta":[40.1090,15.2335],"Pisticci":[40.3900,16.5540],"Pollina":[37.9929,14.1458],"Praia a Mare":[39.9009,15.7793],"Primiero San Martino di Castrozza":[46.2627,11.8031],"Procida":[40.7620,14.0308],"Putignano":[40.8491,17.1201],"Ravello":[40.6480,14.6120],"Ribera":[37.5057,13.2736],"Rionero in Vulture":[40.9250,15.6700],"Rocca Imperiale":[40.1010,16.6160],"Roccadaspide":[40.4405,15.1587],"Roccella Jonica":[38.3221,16.4039],"Ronciglione":[42.2906,12.2162],"Sacile":[45.9540,12.5025],"Salsomaggiore Terme":[44.8160,9.9788],"Salò":[45.6060,10.5230],"Sambuca di Sicilia":[37.6493,13.1135],"San Giovanni Rotondo":[41.7060,15.7280],"San Giovanni in Fiore":[39.2500,16.7000],"San Giovanni in Persiceto":[44.6382,11.1875],"San Michele al Tagliamento":[45.6406,13.0559],"Sansepolcro":[43.5693,12.1444],"Sant'Angelo Lodigiano":[45.2380,9.4030],"Sant'Antioco":[39.0673,8.4584],"Santa Giusta":[39.8778,8.6079],"Santarcangelo di Romagna":[44.0635,12.4443],"Sapri":[40.0733,15.6285],"Sarnico":[45.6680,9.9590],"Sarzana":[44.1110,9.9610],"Selargius":[39.2545,9.1053],"Senise":[40.1448,16.2894],"Sestu":[39.2942,9.0896],"Siniscola":[40.5760,9.6948],"Soave":[45.4198,11.2475],"Sorso":[40.7972,8.5778],"Specchia":[39.9418,18.2998],"Spilimbergo":[46.1113,12.9017],"Sutri":[42.2386,12.2292],"Taggia":[43.8490,7.8510],"Tagliacozzo":[42.0680,13.2510],"Termini Imerese":[37.9871,13.6963],"Terrasini":[38.1521,13.0837],"Terzo d'Aquileia":[45.8007,13.3458],"Tirano":[46.2160,10.1700],"Tolentino":[43.2086,13.2841],"Torgnon":[45.8110,7.5640],"Trevignano Romano":[42.1562,12.2477],"Tricase":[39.9350,18.3500],"Troina":[37.7813,14.5967],"Tursi":[40.2452,16.4697],"Ugento":[39.9286,18.1621],"Umbertide":[43.3048,12.3378],"Valdobbiadene":[45.9012,12.0011],"Varallo":[45.8140,8.2540],"Varazze":[44.3600,8.5800],"Varenna":[46.0100,9.2840],"Venafro":[41.4844,14.0433],"Venosa":[40.9618,15.8187],"Ventimiglia":[43.7910,7.6070],"Verrès":[45.6660,7.6920],"Vico Equense":[40.6610,14.4270],"Vico del Gargano":[41.8970,15.9650],"Vietri sul Mare":[40.6710,14.7280],"Vignola":[44.4766,11.0101],"Vigo di Fassa":[46.4193,11.6701],"Vipiteno":[46.8991,11.4316],"Vittorio Veneto":[45.9895,12.2952],"Zafferana Etnea":[37.6922,15.1065],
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
/* Raggio CAP: stesso selettore 3/5/10/25 km di Vicino a me, default 25. */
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
  query: "", category: "tutti", dateFilter: "tutti", customDate: null, customFrom: null, customTo: null,
  area: null,            // {kind:"city"|"region", name}
  cap: null,             // {code,name,lat,lng} oppure {code,unresolved:true}
  userPos: null,         // {lat,lng}
  radius: 10,
  radiusChosen: false,   // raggio toccato a mano (per il default CAP)
  lastManualRadius: null,
  areaRadius: false,     // true dopo un tocco sul raggio con città/regione cercata
  view: "tutti" // tutti | preferiti
};

const $ = (id) => document.getElementById(id);
const els = {};
["metaLine","searchInput","clearSearch","zoneInput","clearZone","zoneClear","zoneNote","nearBtn","radiusRow","radiusChips","clearPos",
 "dateChips","catChips","dateSingle","dateFrom","dateTo","dateClear","dateNote","latestList","latestTitle","latestSub","map","listTitle","listSub","emptyState","eventList",
 "shortcutChips","regionSelect","citySelect","resetArea","favAlert",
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

/* ---------- statistiche anonime GoatCounter (solo con consenso) ---------- */
const GOATCOUNTER_ENDPOINT = "https://giroventi.goatcounter.com/count";
let goatCounterLoaded = false, goatCounterLoading = false;
const goatCounterQueue = [];
function analyticsAllowed() {
  try { const c = JSON.parse(localStorage.getItem("giroventi-consent")); return !!(c && c.analytics); }
  catch (_) { return false; }
}
function analyticsSlug(value) {
  return norm(value || "sconosciuta").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "sconosciuta";
}
function sendAnalyticsEvent(path) {
  if (!analyticsAllowed()) return;
  if (window.goatcounter && typeof window.goatcounter.count === "function") {
    try { window.goatcounter.count({ path, event: true }); } catch (_) {}
  } else {
    goatCounterQueue.push(path);
    loadGoatCounter();
  }
}
function trackAnalytics(path) { sendAnalyticsEvent(path); }
function loadGoatCounter() {
  if (!analyticsAllowed() || goatCounterLoaded || goatCounterLoading) return;
  goatCounterLoading = true;
  const script = document.createElement("script");
  script.async = true;
  script.dataset.goatcounter = GOATCOUNTER_ENDPOINT;
  script.src = "https://gc.zgo.at/count.js";
  script.onload = () => {
    goatCounterLoaded = true; goatCounterLoading = false;
    while (goatCounterQueue.length) {
      const path = goatCounterQueue.shift();
      try { window.goatcounter.count({ path, event: true }); } catch (_) {}
    }
  };
  script.onerror = () => { goatCounterLoading = false; goatCounterQueue.length = 0; };
  document.head.appendChild(script);
}

/* ---------- preferiti e chiusura ---------- */
const FAV_KEY = "giroventi-preferiti";
function loadFavs() {
  try { const v = JSON.parse(localStorage.getItem(FAV_KEY) || "[]");
    return new Set(Array.isArray(v) ? v.map(String) : []); } catch (_) { return new Set(); }
}
let favorites = loadFavs();
function isFav(e) { return favorites.has(String(e.id)); }
const FAV_ALERT_KEY = "giroventi-avvisi-preferiti";
function favoriteAlertsEnabled() {
  try {
    if (window.GiroventiNative?.getFavoriteAlertsEnabled) {
      const native = !!GiroventiNative.getFavoriteAlertsEnabled();
      localStorage.setItem(FAV_ALERT_KEY, native ? "on" : "off");
      return native;
    }
  } catch (_) {}
  return localStorage.getItem(FAV_ALERT_KEY) === "on";
}
function renderFavoriteAlertToggle() {
  const toggle = document.getElementById("favAlertToggle");
  const hint = document.getElementById("favAlertHint");
  if (!toggle) return;
  const enabled = favoriteAlertsEnabled();
  toggle.checked = enabled;
  toggle.setAttribute("aria-checked", enabled ? "true" : "false");
  if (hint) hint.textContent = enabled
    ? "Attivi: ti avvisiamo 3 giorni prima, il giorno della chiusura e ti chiediamo se hai partecipato."
    : "Spenti: accendi l'interruttore per ricevere la notifica sul telefono.";
}
async function setFavoriteAlerts(enabled) {
  try { localStorage.setItem(FAV_ALERT_KEY, enabled ? "on" : "off"); } catch (_) {}
  try {
    if (window.GiroventiNative?.setFavoriteAlertsEnabled) {
      GiroventiNative.setFavoriteAlertsEnabled(!!enabled);
    } else if (enabled && "Notification" in window && Notification.permission === "default") {
      // Solo dopo l'attivazione esplicita dell'interruttore.
      await Notification.requestPermission();
    }
  } catch (_) {}
  renderFavoriteAlertToggle();
  window.GiroventiAccount?.queueSave();
}
const PART_KEY = "giroventi-partecipazioni";
const HISTORY_KEY = "giroventi-storico-partecipati";
function loadJson(key, fallback) { try { const v=JSON.parse(localStorage.getItem(key)||"null"); return v==null?fallback:v; } catch(_){return fallback;} }
let participations = loadJson(PART_KEY, {});
let historyAttended = loadJson(HISTORY_KEY, []);
if (!participations || typeof participations!=="object" || Array.isArray(participations)) participations={};
if (!Array.isArray(historyAttended)) historyAttended=[];
// Migrazione: "Non partecipo"/"No" non lascia stato persistente.
let migrated=false;
Object.entries(participations).forEach(([id,v])=>{if(v?.status==="not"||v?.status==="missed"){delete participations[id];favorites.delete(String(id));historyAttended=historyAttended.filter(x=>String(x.id)!==String(id));migrated=true;}});
if(migrated){try{localStorage.setItem(FAV_KEY,JSON.stringify([...favorites]));localStorage.setItem(PART_KEY,JSON.stringify(participations));localStorage.setItem(HISTORY_KEY,JSON.stringify(historyAttended));}catch(_){}}
function eventSnapshot(e){return {id:String(e.id),title:e.title||"",city:e.city||"",zone:e.zone||"",venue:e.venue||"",category:e.category||"",startDate:e.startDate||"",endDate:e.endDate||e.startDate||"",sourceUrl:safeExternalUrl(e.sourceUrl),images:photosOf(e).slice(0,1)};}
function saveParticipation(){try{localStorage.setItem(PART_KEY,JSON.stringify(participations));localStorage.setItem(HISTORY_KEY,JSON.stringify(historyAttended));}catch(_){} window.GiroventiAccount?.queueSave();}
function partStatus(e){return participations[String(e.id)]?.status||"";}
function setParticipation(e,status){
 const id=String(e.id);
 if(status) participations[id]={status,snapshot:eventSnapshot(e),updatedAt:new Date().toISOString()}; else delete participations[id];
 saveParticipation(); syncNativeFavorites(); render();
 if(!document.getElementById("favOverlay")?.hidden) renderFavorites();
 if(!els.detailOverlay.hidden) openDetail(e);
}
function removeFavoriteCompletely(id){
 id=String(id); favorites.delete(id); delete participations[id];
 historyAttended=historyAttended.filter(x=>String(x.id)!==id);
 try{localStorage.setItem(FAV_KEY,JSON.stringify([...favorites]));}catch(_){}
 saveParticipation(); syncNativeFavorites();
}
function answerAttended(snapshot,yes){
 const id=String(snapshot.id);
 if(yes){ favorites.delete(id); try{localStorage.setItem(FAV_KEY,JSON.stringify([...favorites]));}catch(_){}
   if(!historyAttended.some(x=>String(x.id)===id)) historyAttended.unshift({...snapshot,attendedAt:new Date().toISOString()});
   participations[id]={status:"attended",snapshot,updatedAt:new Date().toISOString()};
   saveParticipation(); syncNativeFavorites();
 } else removeFavoriteCompletely(id);
 saveParticipation(); syncNativeFavorites(); render();
 if(!document.getElementById("favOverlay")?.hidden) renderFavorites();
 if(!els.detailOverlay.hidden) closeDetail();
}
function consumeNativeAnswers(){
 try{
  if(!window.GiroventiNative?.getParticipationAnswers) return;
  const answers=JSON.parse(GiroventiNative.getParticipationAnswers()||"[]");
  answers.forEach(a=>{if(a&&a.snapshot) answerAttended(a.snapshot,!!a.yes);});
 }catch(_){}
}
function participationControls(e){
 if(!isFav(e)) return null;
 const wrap=el("div","part-controls"); const st=partStatus(e); const d=closingDays(e);
 if(d!==null && d<=0 && st!=="attended" && st!=="missed"){
   wrap.appendChild(el("strong","part-question","Hai partecipato a questo evento?"));
   const yes=el("button","part-btn yes","Sì"); yes.type="button"; yes.onclick=ev=>{ev.stopPropagation();answerAttended(eventSnapshot(e),true);};
   const no=el("button","part-btn no","No"); no.type="button"; no.onclick=ev=>{ev.stopPropagation();answerAttended(eventSnapshot(e),false);};
   wrap.append(yes,no); return wrap;
 }
 const go=el("button","part-btn"+(st==="going"?" selected":""),st==="going"?"✅ Partecipo":"Partecipo"); go.type="button"; go.setAttribute("aria-pressed",st==="going");
 go.onclick=ev=>{ev.stopPropagation();setParticipation(e,st==="going"?"":"going");};
 const no=el("button","part-btn","Non partecipo"); no.type="button";
 no.title="Rimuove l'evento dai preferiti";
 no.onclick=ev=>{ev.stopPropagation();removeFavoriteCompletely(e.id);render();if(!document.getElementById("favOverlay")?.hidden)renderFavorites();if(!els.detailOverlay.hidden)openDetail(e);};
 wrap.append(go,no); return wrap;
}
function syncNativeFavorites() {
  try {
    if (window.GiroventiNative && GiroventiNative.setFavorites) {
      const byId=new Map(state.events.map(e=>[String(e.id),e]));
      const items=[...favorites].map(id=>{const e=byId.get(id); const snap=e?eventSnapshot(e):(participations[id]?.snapshot||{id}); return {...snap,status:partStatus({id})};}).filter(x=>x.title);
      GiroventiNative.setFavorites(JSON.stringify(items));
    }
  } catch (_) {}
}
async function requireLoginForFavorites() {
  // Aspetta che Firebase sappia se c'e' una sessione (max ~3s).
  for (let i = 0; i < 30 && !window.GiroventiAccount?.authKnown?.(); i++)
    await new Promise(r => setTimeout(r, 100));
  if (window.GiroventiAccount?.isSignedIn?.()) return true;
  const overlay = document.getElementById("loginGateOverlay");
  if (overlay) overlay.hidden = false;
  return false;
}
async function toggleFav(e) {
  const id = String(e.id);
  const adding = !favorites.has(id);
  if (adding && !(await requireLoginForFavorites())) return;
  if (adding) favorites.add(id); else favorites.delete(id);
  if (!adding && participations[id]?.status!=="attended") { delete participations[id]; saveParticipation(); }
  if (adding) trackAnalytics("/preferito-salvato/" + analyticsSlug(e.city) + "/" + analyticsSlug(e.category));
  try { localStorage.setItem(FAV_KEY, JSON.stringify([...favorites])); } catch (_) {}
  syncNativeFavorites();
  window.GiroventiAccount?.queueSave();
  render();
  if (!document.getElementById("favOverlay")?.hidden) renderFavorites();
  if (!els.detailOverlay.hidden) openDetail(e);
}
function closingDays(e) {
  const end = parseDate(e.endDate || e.startDate);
  if (!end) return null;
  const today = new Date(); today.setHours(0,0,0,0);
  return Math.round((end - today) / 86400000);
}
function isClosing(e) { const d = closingDays(e); return d !== null && d >= 0 && d <= 3; }
function closingLabel(e) {
  const d = closingDays(e);
  if (d === 0) return "⏳ Ultimo giorno";
  if (d === 1) return "⏳ Chiude domani";
  return "⏳ In chiusura · " + d + " giorni";
}
function favButton(e, big) {
  const b = el("button", "fav-btn" + (big ? " fav-btn-big" : "") + (isFav(e) ? " is-fav" : ""),
    isFav(e) ? (big ? "❤️ Salvato nei preferiti" : "❤️") : (big ? "🤍 Salva nei preferiti" : "🤍"));
  b.type = "button";
  b.setAttribute("aria-pressed", isFav(e) ? "true" : "false");
  b.setAttribute("aria-label", (isFav(e) ? "Rimuovi dai preferiti: " : "Salva nei preferiti: ") + e.title);
  b.title = isFav(e) ? "Rimuovi dai preferiti" : "Salva nei preferiti";
  b.addEventListener("click", (ev) => { ev.stopPropagation(); toggleFav(e); });
  return b;
}

let favPushed = false;
function renderFavorites() {
  const overlay = document.getElementById("favOverlay");
  const listEl = document.getElementById("favList");
  const sub = document.getElementById("favSub");
  if (!overlay || !listEl) return;
  renderFavoriteAlertToggle();
  const favs = state.events.filter(isFav)
    .sort((a, b) => (closingDays(a) ?? 9999) - (closingDays(b) ?? 9999));
  if (sub) sub.textContent = favs.length
    ? favs.length + (favs.length === 1 ? " evento salvato" : " eventi salvati") + " nel tuo account"
    : "Nessun preferito salvato";
  listEl.replaceChildren();
  if (!favs.length) {
    const empty = el("div", "empty");
    empty.appendChild(el("strong", null, "Nessun preferito salvato"));
    empty.appendChild(el("p", null, "Tocca il cuore 🤍 su una scheda o nella pagina dell'evento per salvarlo qui."));
    listEl.appendChild(empty);
    renderHistory();
    return;
  }
  favs.forEach((e) => { const wrap=el("div","fav-card-wrap"); wrap.appendChild(cardFor(e)); const pc=participationControls(e); if(pc) wrap.appendChild(pc); listEl.appendChild(wrap); });
  renderHistory();
}
function renderHistory(){
 const list=document.getElementById("historyList"), sub=document.getElementById("historySub"); if(!list)return;
 if(sub) sub.textContent=historyAttended.length?historyAttended.length+" eventi a cui hai partecipato, salvati nel tuo account":"Nessun evento partecipato nello storico";
 list.replaceChildren();
 if(!historyAttended.length){const e=el("div","empty");e.append(el("strong",null,"Storico vuoto"),el("p",null,"Quando confermi di aver partecipato a un preferito in scadenza, lo ritrovi qui se lo rifanno."));list.appendChild(e);return;}
 historyAttended.forEach(snap=>{const item=el("article","history-item"); const photos=photosOf(snap); if(photos.length){const img=el("img","history-photo");img.src=photos[0];img.alt="";img.loading="lazy";img.referrerPolicy="no-referrer";item.appendChild(img);} const body=el("div");body.append(el("h3",null,snap.title),el("p","card-meta","📍 "+[snap.venue,snap.zone,snap.city].filter(Boolean).join(" · ")),el("p","card-meta","🗓️ "+dateRange(snap))); const again=el("button","part-btn","Cerca se lo rifanno");again.type="button";again.onclick=()=>{closeFavorites(false);els.searchInput.value=snap.title;state.query=snap.title;els.clearSearch.hidden=false;render();document.querySelector(".list-wrap")?.scrollIntoView({behavior:"smooth"});};body.appendChild(again);item.appendChild(body);list.appendChild(item);});
}
async function openFavorites() {
  if (!(await requireLoginForFavorites())) return;
  const overlay = document.getElementById("favOverlay");
  if (!overlay) return;
  renderFavorites();
  overlay.hidden = false;
  document.querySelector('[data-nav="preferiti"]')?.classList.add("active");
  try { history.pushState({ giroventiFav: true }, "", "#preferiti"); favPushed = true; } catch (_) {}
  overlay.querySelector(".fav-sheet")?.scrollTo(0, 0);
}
function closeFavorites(fromPop) {
  const overlay = document.getElementById("favOverlay");
  if (!overlay || overlay.hidden) return;
  overlay.hidden = true;
  document.querySelector('[data-nav="preferiti"]')?.classList.remove("active");
  if (favPushed && !fromPop) { favPushed = false; history.back(); }
  else favPushed = false;
}

document.getElementById("loginGateCancelBtn")?.addEventListener("click", () => {
  const o = document.getElementById("loginGateOverlay"); if (o) o.hidden = true;
});
document.getElementById("loginGateLoginBtn")?.addEventListener("click", () => {
  const o = document.getElementById("loginGateOverlay"); if (o) o.hidden = true;
  if (window.GiroventiAccount?.openLogin) window.GiroventiAccount.openLogin();
  else document.getElementById("accountOverlay")?.removeAttribute("hidden");
});
document.getElementById("loginGateOverlay")?.addEventListener("click", e => {
  if (e.target.id === "loginGateOverlay") e.target.hidden = true;
});
window.addEventListener("giroventi-account-state-applied", () => {
  favorites = loadFavs();
  participations = loadJson(PART_KEY, {});
  historyAttended = loadJson(HISTORY_KEY, []);
  if (!participations || typeof participations !== "object" || Array.isArray(participations)) participations = {};
  if (!Array.isArray(historyAttended)) historyAttended = [];
  syncNativeFavorites(); renderFavoriteAlertToggle(); render();
  if (!document.getElementById("favOverlay")?.hidden) renderFavorites();
});

/* ---------- parcheggi: prezzo solo se verificabile ---------- */
function parkingType(p) {
  const t = norm([p.priceType, p.name, p.note].filter(Boolean).join(" "));
  if (/strisce blu|striscia blu/.test(t)) return "blu";
  if (/gratis|gratuito|gratuita|gratuite|sosta libera|parcheggio libero|free parking/.test(t)) return "gratis";
  if (/pagamento|tariffa|parcometro|a pagamento|saba|apcoa|q park|parkingo|garage|autosilo|autorimessa|custodito|ecopark/.test(t)) return "pagamento";
  return "nonverificato";
}
function parkingBadge(p) {
  const t = parkingType(p);
  return t === "gratis" ? "🅿️ Gratis" : t === "blu" ? "🅿️ Strisce blu"
    : t === "pagamento" ? "🅿️ A pagamento" : "🅿️ Prezzo non verificato";
}
function parkingSummary(e) {
  const types = (e.parking || []).map(parkingType);
  if (types.includes("gratis")) return "🅿️ Parcheggio gratis";
  if (types.includes("blu")) return "🅿️ Strisce blu";
  if (types.includes("pagamento")) return "🅿️ Parcheggio a pagamento";
  return "🅿️ Prezzo parcheggio non verificato";
}

/* ---------- filtri ---------- */
function overlaps(e, from, to) {
  const s = parseDate(e.startDate), en = parseDate(e.endDate);
  if (en && en < from) return false;
  if (s && s > to) return false;
  return true;
}
function dateOk(e) {
  if (state.customDate) { const d=parseDate(state.customDate); return d ? overlaps(e,d,d) : true; }
  if (state.customFrom || state.customTo) {
    let a=parseDate(state.customFrom), b=parseDate(state.customTo);
    if (a && b && a>b) { const t=a;a=b;b=t; }
    return overlaps(e, a||new Date(0), b||new Date(8640000000000000));
  }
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
  const words = e._words || norm([e.title, e.zone, e.city, e.region, e.venue, e.address, catOf(e).label, e.category].join(" ")).split(/[^a-z0-9]+/);
  return q.split(/\s+/).every((w) => w.length <= 3 ? words.includes(w) : words.some((x) => x.startsWith(w)));
}
function areaOk(e) {
  if (!state.area) return true;
  if (state.area.kind !== "city") return norm(e.region) === norm(state.area.name);
  if (norm(e.city) === norm(state.area.name)) return true;
  // Ostia è nel menu come città ma i suoi eventi sono registrati come Roma
  // con zona Ostia: senza questo, cercare Ostia dava zero risultati.
  return norm(state.area.name) === "ostia" && norm(e.zone || "").includes("ostia");
}
function areaCenter() {
  if (!state.area) return null;
  const c = PLACE_COORDS[state.area.name];
  if (c) return { lat: c[0], lng: c[1] };
  const pts = state.events.filter((e) => areaOk(e) &&
    typeof e.lat === "number" && typeof e.lng === "number");
  if (!pts.length) return null;
  const med = (vals) => { const v = vals.slice().sort((a, b) => a - b);
    return v.length % 2 ? v[(v.length - 1) / 2] : (v[v.length / 2 - 1] + v[v.length / 2]) / 2; };
  return { lat: med(pts.map((e) => e.lat)), lng: med(pts.map((e) => e.lng)) };
}
function radiusCenter() {
  // Centro del raggio attivo: CAP, posizione, oppure città/regione cercata
  // dopo un tocco sul selettore km (prima la città resta esatta).
  if (state.cap && !state.cap.unresolved) return state.cap;
  if (state.userPos && !state.area && !norm(state.query)) return state.userPos;
  if (state.area && state.areaRadius) return areaCenter();
  return null;
}
function filteredEvents() {
  if (state.view === "preferiti") {
    let list = state.events.filter((e) =>
      queryOk(e) && dateOk(e) && (state.category === "tutti" || e.category === state.category) &&
      isFav(e));
    list = list.slice().sort((a,b) =>
      String(a.endDate || a.startDate || "9999").localeCompare(String(b.endDate || b.startDate || "9999")));
    return list;
  }
  if (state.cap) {
    if (state.cap.unresolved) return [];
    return state.events
      .map((e) => ({ e, km: haversineKm(state.cap, e) }))
      .filter((x) => x.km <= state.radius &&
        dateOk(x.e) && (state.category === "tutti" || x.e.category === state.category))
      .sort((a, b) => a.km - b.km)
      .map((x) => Object.assign({}, x.e, { _capKm: x.km }));
  }
  if (state.area && state.areaRadius) {
    // Raggio sulla città/regione cercata: entro X km dal suo centro,
    // comuni vicini inclusi, ordinati per distanza dal centro.
    const center = areaCenter();
    if (center) return state.events
      .filter((e) => typeof e.lat === "number" && typeof e.lng === "number")
      .map((e) => ({ e, km: haversineKm(center, e) }))
      .filter((x) => x.km <= state.radius && dateOk(x.e) &&
        (state.category === "tutti" || x.e.category === state.category))
      .sort((a, b) => a.km - b.km)
      .map((x) => Object.assign({}, x.e, { _areaKm: x.km }));
  }
  let list = state.events.filter((e) =>
    areaOk(e) && queryOk(e) && dateOk(e) &&
    (state.category === "tutti" || e.category === state.category));
  if (state.userPos && !state.area && !norm(state.query)) {
    list = list.map((e) => ({ e, km: haversineKm(state.userPos, e) }))
      .filter((x) => x.km <= state.radius)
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
  const rc = radiusCenter();
  if (rc) {
    // Inquadra l'area reale del raggio (centro ± km), non uno zoom fisso:
    // a 3 km la mappa stringe sul paese, a 25 si allarga di conseguenza.
    const dLat = state.radius / 111.32;
    const dLng = state.radius / (111.32 * Math.max(0.2, Math.cos(rc.lat * Math.PI / 180)));
    map.fitBounds([[rc.lat - dLat, rc.lng - dLng], [rc.lat + dLat, rc.lng + dLng]],
      { paddingTopLeft: [24, 84], paddingBottomRight: [24, 36] });
  } else if (state.area && PLACE_COORDS[state.area.name] && !state.userPos) {
    // Città/regione cercata: mappa centrata esattamente lì.
    map.setView(PLACE_COORDS[state.area.name], state.area.kind === "region" ? 8 : 12);
  } else if (pts.length === 1) map.setView(pts[0], 13);
  else if (pts.length > 1) map.fitBounds(pts, { padding: [36, 36], maxZoom: 13 });
}

/* ---------- elenco ---------- */
/* Link esterni (fonte evento, foto): solo https. javascript:, data:,
   http: e URL malformati vengono scartati, mai messi in href/src. */
function safeExternalUrl(u) {
  if (typeof u !== "string" || !u) return "";
  try { const url = new URL(u); return url.protocol === "https:" ? url.href : ""; }
  catch (_) { return ""; }
}
function isPortaleEventiUrl(u) {
  try { const h = new URL(u).hostname.toLowerCase(); return h === "portaleventi.it" || h.endsWith(".portaleventi.it"); }
  catch (_) { return false; }
}
function photoKey(u) {
  // Stessa foto in varianti (resize/crop/query/suffissi dimensione): una sola.
  try {
    const url = new URL(u);
    let path = decodeURIComponent(url.pathname).toLowerCase();
    path = path.replace(/-(\d{2,4})x(\d{2,4})(?=\.[a-z]+$)/, "")
               .replace(/_(large|reference|scaled)(?=\.[a-z]+$)/, "")
               .replace(/\.(jpe?g|png|webp|avif)$/, "");
    return url.hostname.toLowerCase() + path;
  } catch (_) { return u; }
}
function photosOf(e) {
  const list = Array.isArray(e.images) ? e.images : (e.imageUrl ? [e.imageUrl] : []);
  // I termini Portale Eventi vietano l'hotlink delle loro immagini: mai caricarle,
  // anche se un aggiornamento futuro le reintroducesse nei dati.
  const seen = new Set();
  return list.map(safeExternalUrl).filter((u) => {
    if (!u || isPortaleEventiUrl(u)) return false;
    const k = photoKey(u);
    if (seen.has(k)) return false;
    seen.add(k); return true;
  });
}
function imageReferrerPolicy(u) { return "no-referrer"; }
function sourceLabel(e) {
  // Competitor: mai rimandare a Portale Eventi, anche se un aggiornamento lo reintroducesse.
  if (isPortaleEventiUrl(e.sourceUrl)) return "";
  return e.sourceName || "";
}
function heroBlock(e, big) {
  const c = catOf(e);
  const hero = el("div", big ? "detail-hero" : "card-hero");
  hero.style.background = "linear-gradient(135deg," + c.color + ",#0f5132)";
  const photos = photosOf(e);
  if (photos.length) {
    const img = el("img", "hero-photo");
    img.referrerPolicy = imageReferrerPolicy(photos[0]);
    img.src = photos[0];
    img.alt = "Foto: " + e.title;
    img.loading = "lazy";
    img.decoding = "async";
    img.fetchPriority = big ? "auto" : "low";
    img.width = 800; img.height = 450;
    img.addEventListener("error", () => img.remove());
    hero.appendChild(img);
  } else {
    hero.appendChild(el("span", "hero-icon", c.icon));
    if (big) hero.appendChild(el("span", "cat", "Foto non disponibile"));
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
    img.referrerPolicy = imageReferrerPolicy(u);
    img.src = u;
    img.alt = "Foto " + (i + 1) + " di " + photos.length + ": " + e.title;
    img.loading = "lazy";
    img.decoding = "async";
    img.fetchPriority = "low";
    img.width = 840; img.height = 440;
    img.addEventListener("error", () => img.remove());
    wrap.appendChild(img);
  });
  const credit = e.imageCredit || e.sourceName;
  if (credit) wrap.appendChild(el("span", "gallery-credit", "Foto: " + credit));
  return wrap;
}
function cardFor(e) {
  const card = el("article", "card");
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", "Apri scheda: " + e.title);
  const hero = heroBlock(e, false);
  hero.appendChild(favButton(e, false));
  card.appendChild(hero);
  const body = el("div", "card-body");
  body.appendChild(el("h3", null, e.title));
  const where = [e.zone, e.city].filter(Boolean).join(" · ");
  if (where) body.appendChild(el("p", "card-meta", "📍 " + where));
  body.appendChild(el("p", "card-meta", "🗓️ " + dateRange(e) + (e.hours ? " · " + e.hours : "")));
  if (typeof e._km === "number")
    body.appendChild(el("span", "badge", "A " + fmtKm(e._km) + " da te"));
  if (typeof e._capKm === "number")
    body.appendChild(el("span", "badge", "A " + fmtKm(e._capKm) + " dal CAP"));
  if (typeof e._areaKm === "number" && state.area)
    body.appendChild(el("span", "badge", "A " + fmtKm(e._areaKm) + " dal centro di " + state.area.name));
  if (e.bigEvent) body.appendChild(el("span", "badge big-event", "⭐ Grande evento"));
  if (e.price)
    body.appendChild(el("span", "badge price", "🎟️ " + e.price));
  if (e.parking && e.parking.length)
    body.appendChild(el("span", "badge parking-badge", parkingSummary(e) + " · " + e.parking.length + " consigliati"));
  if (isClosing(e))
    body.appendChild(el("span", "badge closing", closingLabel(e)));
  card.appendChild(body);
  card.addEventListener("click", () => openDetail(e));
  card.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); openDetail(e); }
  });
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
function latestContext() {
  if (state.view === "preferiti") return { title: "Ultimi pubblicati tra i preferiti", empty: "Nessun preferito con questi filtri." };
  if (state.cap) {
    const capLabel = "CAP " + state.cap.code + (state.cap.name ? " (" + state.cap.name + ")" : "");
    return state.cap.unresolved
      ? { title: "Ultimi pubblicati vicino al " + capLabel, empty: "CAP non riconosciuto: controlla le 5 cifre." }
      : { title: "Ultimi pubblicati vicino al " + capLabel, empty: "Nessun evento pubblicato entro " + state.radius + " km da questo CAP con questi filtri." };
  }
  if (state.area && state.areaRadius) return {
    title: "Ultimi pubblicati entro " + state.radius + " km da " + state.area.name,
    empty: "Nessun evento pubblicato entro " + state.radius + " km da " + state.area.name + " con questi filtri."
  };
  if (state.area) return {
    title: state.area.kind === "city" ? "Ultimi pubblicati a " + state.area.name : "Ultimi pubblicati · " + state.area.name,
    empty: "Nessun evento pubblicato in questa zona con questi filtri."
  };
  if (state.userPos && !norm(state.query)) return { title: "Ultimi pubblicati vicino a te", empty: "Nessun evento pubblicato entro " + state.radius + " km da te con questi filtri." };
  if (norm(state.query)) return { title: "Ultimi pubblicati per \u201c" + state.query.trim() + "\u201d", empty: "Nessun evento pubblicato per questa ricerca con questi filtri." };
  return { title: "Ultimi pubblicati", empty: "Nessun evento pubblicato con questi filtri." };
}
function renderLatest(list) {
  if (!els.latestList) return;
  const context = latestContext();
  const latest = (list || []).slice().sort((a,b)=>(Number(b.id)||0)-(Number(a.id)||0)).slice(0,12);
  if (els.latestTitle) els.latestTitle.textContent = context.title;
  if (els.latestSub) {
    const total = (list || []).length;
    els.latestSub.textContent = !total ? "Nessun evento in questa zona o con questi filtri"
      : total <= 12 ? (total === 1 ? "1 evento in questa zona o con questi filtri" : total + " eventi in questa zona o con questi filtri")
      : "I 12 più recenti tra " + total + " eventi";
  }
  els.latestList.replaceChildren();
  if (!latest.length) {
    const empty = el("p", "latest-empty", context.empty);
    els.latestList.appendChild(empty);
    return;
  }
  latest.forEach((e)=>{
    const b=el("button","latest-item"); b.type="button";
    const photos=photosOf(e);
    if (photos.length) { const img=el("img","latest-thumb"); img.src=photos[0]; img.alt=""; img.loading="lazy"; img.decoding="async"; img.referrerPolicy="no-referrer"; img.addEventListener("error",()=>{const sp=el("span","latest-thumb",catOf(e).icon); img.replaceWith(sp);}); b.appendChild(img); }
    else b.appendChild(el("span","latest-thumb",catOf(e).icon));
    const body=el("span");
    const distance = typeof e._capKm === "number" ? " · a " + fmtKm(e._capKm) + " dal CAP"
      : typeof e._areaKm === "number" && state.area ? " · a " + fmtKm(e._areaKm) + " dal centro di " + state.area.name
      : typeof e._km === "number" ? " · a " + fmtKm(e._km) + " da te" : "";
    body.append(el("h3",null,e.title),el("p",null,"📍 "+[e.city,e.zone].filter(Boolean).join(" · ")+distance),el("p",null,"🗓️ "+dateRange(e)));
    b.appendChild(body); b.addEventListener("click",()=>openDetail(e)); els.latestList.appendChild(b);
  });
}
function syncZoneInputs(force) {
  const canonical = state.area ? state.area.name
    : state.cap ? state.cap.code
    : state.query || "";
  const zoneValue = canonical || (state.userPos ? "Vicino a me" : "");
  [[els.searchInput, canonical], [els.zoneInput, zoneValue]].forEach(([input, value]) => {
    if (!input) return;
    // Non riscrivere il campo mentre Manuel sta scrivendo: l'altro campo
    // si sincronizza subito, questo si allinea alla forma canonica al blur/Invio.
    if (!force && document.activeElement === input && input.value) return;
    if (input.value !== value) input.value = value;
  });
  const active = !!(state.area || state.cap || norm(state.query) || state.userPos);
  if (els.clearSearch) els.clearSearch.hidden = !(els.searchInput && els.searchInput.value);
  if (els.clearZone) els.clearZone.hidden = !active;
  if (els.zoneClear) els.zoneClear.hidden = !active;
  if (els.zoneNote) {
    els.zoneNote.textContent = state.area
      ? (state.areaRadius
          ? "Entro " + state.radius + " km dal centro di " + state.area.name
          : (state.area.kind === "city" ? "Zona attiva: " + state.area.name : "Regione attiva: " + state.area.name))
      : state.cap
        ? (state.cap.unresolved ? "CAP " + state.cap.code + " non riconosciuto"
          : "Entro " + state.radius + " km dal CAP " + state.cap.code + (state.cap.name ? " (" + state.cap.name + ")" : ""))
        : state.userPos && !norm(state.query) ? "Entro " + state.radius + " km da te"
        : norm(state.query) ? "Ricerca attiva: " + state.query.trim() : "";
  }
}
function render() {
  const list = filteredEvents();
  renderLatest(list);
  const areaLabel = state.area ? state.area.name : null;
  els.listTitle.textContent = state.view === "preferiti" ? "❤️ I tuoi preferiti"
    : state.cap
    ? (state.cap.unresolved
        ? "CAP " + state.cap.code + " non trovato"
        : "Eventi vicino al CAP " + state.cap.code + (state.cap.name ? " (" + state.cap.name + ")" : ""))
    : state.userPos && !state.area && !norm(state.query)
    ? "Eventi vicino a te"
    : areaLabel && state.areaRadius ? "Eventi entro " + state.radius + " km da " + areaLabel
    : areaLabel ? "Eventi a " + areaLabel : "Eventi";
  els.listSub.textContent = (list.length === 1
    ? "1 evento trovato"
    : list.length + " eventi trovati") +
    (state.view === "preferiti" ? " salvati nel tuo account"
      : state.cap && !state.cap.unresolved ? " entro " + state.radius + " km dal CAP"
      : state.area && state.areaRadius ? " entro " + state.radius + " km dal centro di " + state.area.name
      : state.userPos && !state.area && !norm(state.query) ? " entro " + state.radius + " km da te" : "");
  if (els.favAlert) {
    const closingFavs = state.events.filter((e) => isFav(e) && isClosing(e));
    els.favAlert.hidden = !closingFavs.length;
    if (closingFavs.length) {
      els.favAlert.replaceChildren();
      const b = el("button", "fav-alert-btn",
        "⏰ " + closingFavs.length + (closingFavs.length === 1
          ? " preferito in chiusura: " + closingFavs[0].title
          : " preferiti in chiusura") + " — vedi");
      b.type = "button";
      b.addEventListener("click", openFavorites);
      els.favAlert.appendChild(b);
    }
  }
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
        "Nessun evento entro " + state.radius + " km dal CAP " + state.cap.code +
        (state.cap.name ? " (" + state.cap.name + ")" : "")));
      els.emptyState.appendChild(el("p", null,
        state.radius < 25
          ? "Prova ad allargare il raggio qui sopra fino a 25 km, oppure segnala un evento con il pulsante \u201cAggiungi un evento\u201d."
          : "La mappa è centrata su quella zona, ma non abbiamo ancora eventi caricati entro 25 km. Puoi segnalarne uno con il pulsante \u201cAggiungi un evento\u201d."));
    } else if (state.view === "preferiti") {
      els.emptyState.appendChild(el("strong", null, "Nessun preferito salvato"));
      els.emptyState.appendChild(el("p", null,
        "Tocca il cuore 🤍 su una scheda o nella pagina dell'evento per salvarlo qui. I preferiti sono legati al tuo account."));
    } else if (state.area && state.areaRadius) {
      els.emptyState.appendChild(el("strong", null,
        "Nessun evento entro " + state.radius + " km da " + state.area.name));
      els.emptyState.appendChild(el("p", null,
        state.radius < 25 ? "Prova ad allargare il raggio qui sopra fino a 25 km."
          : "Prova a cambiare data o categoria, oppure segnala un evento con il pulsante \u201cAggiungi un evento\u201d."));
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
  els.radiusRow.hidden = state.view !== "tutti";
  els.clearPos.hidden = !state.userPos;
  syncZoneInputs(false);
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
let lastDetailAnalyticsId = null;
function openDetail(e) {
  if (els.detailOverlay.hidden || lastDetailAnalyticsId !== String(e.id)) {
    lastDetailAnalyticsId = String(e.id);
    trackAnalytics("/evento-aperto/" + analyticsSlug(e.city) + "/" + analyticsSlug(e.category));
  }
  const box = els.detailContent;
  box.replaceChildren();
  const top=el("div","detail-top-actions");
  const share=el("button","share-btn","↗ Condividi"); share.type="button";
  share.onclick=async()=>{const url="https://giroventi.it/?evento="+encodeURIComponent(e.id); const text=e.title+" — "+[e.city,dateRange(e)].filter(Boolean).join(" · ");
    try{ if(window.GiroventiNative?.share) GiroventiNative.share(e.title,text,url);
      else if(navigator.share) await navigator.share({title:e.title,text,url});
      else {await navigator.clipboard.writeText(text+"\n"+url); share.textContent="✅ Link copiato"; setTimeout(()=>share.textContent="↗ Condividi",2000);} trackAnalytics("/evento-condiviso/"+analyticsSlug(e.city));}catch(_){}};
  top.appendChild(share); box.appendChild(top);
  box.appendChild(heroBlock(e, true));
  const gallery = galleryBlock(e);
  if (gallery) box.appendChild(gallery);
  const h = el("h2", null, e.title); h.id = "detailTitle";
  box.appendChild(h);
  box.appendChild(favButton(e, true));
  const pc=participationControls(e); if(pc) box.appendChild(pc);
  if (e.bigEvent) box.appendChild(el("span", "badge big-event", "⭐ Grande evento · riferimento ufficiale"));
  if (isClosing(e)) box.appendChild(el("span", "badge closing", closingLabel(e)));
  if (typeof e._km === "number")
    box.appendChild(el("span", "badge", "A " + fmtKm(e._km) + " da te"));
  if (typeof e._capKm === "number")
    box.appendChild(el("span", "badge", "A " + fmtKm(e._capKm) + " dal CAP"));
  if (typeof e._areaKm === "number" && state.area)
    box.appendChild(el("span", "badge", "A " + fmtKm(e._areaKm) + " dal centro di " + state.area.name));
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
      info.appendChild(el("span", "badge parking-badge", parkingBadge(p)));
      item.appendChild(info);
      const dest = (typeof p.lat === "number" && typeof p.lng === "number")
        ? p.lat + "," + p.lng
        : encodeURIComponent([p.name, p.address, e.city].filter(Boolean).join(", "));
      const go = el("a", "go-btn", "Vai");
      go.href = "https://www.google.com/maps/dir/?api=1&destination=" + dest;
      go.target = "_blank"; go.rel = "noopener noreferrer";
      item.appendChild(go);
      park.appendChild(item);
    });
  } else {
    park.appendChild(el("p", null, "Parcheggi consigliati non ancora disponibili per questo evento."));
  }
  box.appendChild(park);

  const safeSource = safeExternalUrl(e.sourceUrl);
  if (safeSource && !isPortaleEventiUrl(safeSource)) {
    const p = el("p", "fact");
    const label = sourceLabel(e);
    if (label) p.appendChild(el("span", "source-name", "Fonte: " + label + " · "));
    const a = el("a", "source-link", "Clicca qui per vedere la fonte");
    a.href = safeSource; a.target = "_blank"; a.rel = "noopener noreferrer";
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
function clearCustomDates(doRender=true) {
  state.customDate=null; state.customFrom=null; state.customTo=null;
  ["dateSingle","dateFrom","dateTo"].forEach((id)=>{ if(els[id]) els[id].value=""; });
  if (els.dateClear) els.dateClear.hidden=true;
  if (els.dateNote) els.dateNote.textContent="";
  if (doRender) render();
}
function syncChips() {
  const favCount = state.events.filter(isFav).length;
  const favBadge = document.getElementById("favNavBadge");
  if (favBadge) { favBadge.textContent = favCount; favBadge.hidden = !favCount; }
  document.querySelector('[data-nav="preferiti"]')?.classList.toggle("active", state.view === "preferiti");
  els.dateChips.replaceChildren(
    chip("Tutti", state.view === "tutti" && state.dateFilter === "tutti",
      () => { state.view = "tutti"; state.dateFilter = "tutti"; clearCustomDates(false); render(); }),
    chip("Oggi", state.view === "tutti" && state.dateFilter === "oggi",
      () => { state.view = "tutti"; state.dateFilter = "oggi"; clearCustomDates(false); render(); }),
    chip("Weekend", state.view === "tutti" && state.dateFilter === "weekend",
      () => { state.view = "tutti"; state.dateFilter = "weekend"; clearCustomDates(false); render(); })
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
    chip(r + " km", state.radius === r, () => {
      state.radius = r; state.radiusChosen = true; state.lastManualRadius = r;
      // Con una città/regione cercata il tocco attiva il raggio dal suo
      // centro (prima restava esatta); senza zona resta memorizzato.
      if (state.area) state.areaRadius = true;
      render();
    })));

  els.shortcutChips.replaceChildren(...SHORTCUTS.map((name) =>
    chip(name, !!state.area && norm(state.area.name) === norm(name), () => setArea(name))));
}
function setArea(name) {
  state.view = "tutti";
  state.areaRadius = false;
  state.cap = null;
  state.query = "";
  state.userPos = null;
  if (!name) { state.area = null; }
  else if (REGIONS.some((r) => norm(r) === norm(name))) state.area = { kind: "region", name };
  else state.area = { kind: "city", name };
  els.regionSelect.value = state.area && state.area.kind === "region" ? state.area.name : "";
  els.citySelect.value = state.area && state.area.kind === "city" ? state.area.name : "";
  if (state.area) trackAnalytics("/citta-cercata/" + analyticsSlug(state.area.name));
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
  els.geoConfirm.disabled = true;
  els.geoConfirm.textContent = "Ti sto localizzando…";
  const done = (lat, lng) => {
    state.userPos = { lat, lng };
    state.area = null; state.areaRadius = false; state.cap = null; state.query = "";
    els.regionSelect.value = ""; els.citySelect.value = "";
    state.radius = 3; // Vicino a me riparte sempre da 3 km
    els.radiusRow.hidden = false;
    els.clearPos.hidden = false;
    els.geoOverlay.hidden = true;
    resetGeoBtn();
    trackAnalytics("/vicino-a-me");
    render();
  };
  const fail = (code) => {
    els.geoMsg.textContent = code === 1
      ? "Permesso posizione negato. Attivalo da Impostazioni > App > Giroventi > Autorizzazioni > Posizione, oppure cerca a mano una città."
      : code === 3
        ? "Posizione lenta da trovare. Riprova vicino a una finestra, oppure cerca a mano una città."
        : "Posizione non disponibile. Controlla che la posizione del telefono sia attiva, oppure cerca a mano una città.";
    resetGeoBtn();
  };
  const webPosition = () => {
    if (!("geolocation" in navigator)) { fail(2); return; }
    navigator.geolocation.getCurrentPosition(
      (pos) => done(pos.coords.latitude, pos.coords.longitude),
      (err) => fail(err && err.code),
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 300000 }
    );
  };
  // In APK la geolocalizzazione WebView su alcuni Xiaomi/HyperOS fallisce
  // anche con permesso concesso: usa la posizione nativa Android (rete/GPS/
  // fused, anche approssimativa) e ripiega sul Web solo se il nativo non va.
  if (window.GiroventiNative && typeof window.GiroventiNative.requestLocation === "function") {
    let settled = false;
    window.__giroventiNativeLocation = (lat, lng, err) => {
      if (settled) return;
      settled = true;
      if (typeof lat === "number" && typeof lng === "number") done(lat, lng);
      else if (err === "denied") fail(1);
      else webPosition();
    };
    setTimeout(() => {
      if (!settled) { settled = true; webPosition(); }
    }, 25000);
    try { window.GiroventiNative.requestLocation(); return; }
    catch (_) { settled = true; }
  }
  webPosition();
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
  if (analytics) loadGoatCounter();
  window.dispatchEvent(new CustomEvent("giroventi-consent-changed"));
}
function initCookies() {
  if (!getConsent()) els.cookieBanner.hidden = false;
  if (analyticsAllowed()) loadGoatCounter();
  els.cookieAccept.addEventListener("click", () => setConsent(true, false));
  els.cookieReject.addEventListener("click", () => setConsent(false, false));
  els.cookieCustomize.addEventListener("click", openCookiePrefs);
  els.cookiePrefsBtn.addEventListener("click", openCookiePrefs);
  els.cookieSave.addEventListener("click", () =>
    setConsent(els.prefAnalytics.checked, false));
  els.cookieClose.addEventListener("click", () => { els.cookieOverlay.hidden = true; });
}
function openCookiePrefs() {
  const c = getConsent() || {};
  els.prefAnalytics.checked = !!c.analytics;
  if (els.prefMarketing) { els.prefMarketing.checked = false; els.prefMarketing.disabled = true; }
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
    if (!pref.length) return null;
    if (pref.length === 1) return pref[0];
    // Parziale + Invio: apre la città/regione che inizia così con più eventi.
    const counts = {};
    state.events.forEach((e) => {
      counts[norm(e.city)] = (counts[norm(e.city)] || 0) + 1;
      counts[norm(e.region)] = (counts[norm(e.region)] || 0) + 1;
    });
    return pref.slice().sort((a, b) =>
      (counts[norm(b)] || 0) - (counts[norm(a)] || 0) || a.length - b.length)[0];
  };
  const goToPlace = (name) => {
    // Città/regione cercata per nome: solo i suoi eventi, ma data,
    // periodo e categoria già scelti restano attivi (zona + data insieme).
    state.view = "tutti";
    state.cap = null;
    state.areaRadius = false;
    state.userPos = null;
    state.query = "";
    state.area = REGIONS.some((r) => norm(r) === norm(name))
      ? { kind: "region", name } : { kind: "city", name };
    els.regionSelect.value = state.area.kind === "region" ? name : "";
    els.citySelect.value = state.area.kind === "city" ? name : "";
    trackAnalytics("/citta-cercata/" + analyticsSlug(name));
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
    // Anche col CAP: data/periodo e categoria già scelti restano attivi.
    state.view = "tutti";
    state.query = "";
    state.area = null;
    state.areaRadius = false;
    state.userPos = null;
    // CAP: 25 km di default o ultimo raggio scelto a mano; il 3 km di
    // Vicino a me non si trascina nel CAP.
    state.radius = state.lastManualRadius || 25;
    els.radiusRow.hidden = false;
    els.clearPos.hidden = true;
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
    if (found && found.name) trackAnalytics("/citta-cercata/" + analyticsSlug(found.name));
    render(); // renderMap inquadra già centro CAP ± raggio
  };
  const cittaParam = new URLSearchParams(location.search).get("citta");
  if (cittaParam) {
    els.searchInput.value = cittaParam;
    els.clearSearch.hidden = false;
    state.query = cittaParam;
  }
  const onCustomDate = () => {
    state.customDate = els.dateSingle.value || null;
    state.customFrom = els.dateFrom.value || null;
    state.customTo = els.dateTo.value || null;
    if (state.customDate) { state.customFrom=null; state.customTo=null; els.dateFrom.value=""; els.dateTo.value=""; }
    const active = !!(state.customDate || state.customFrom || state.customTo);
    els.dateClear.hidden = !active;
    els.dateNote.textContent = state.customDate ? "Eventi attivi il " + fmtDate(state.customDate)
      : active ? "Eventi attivi " + (state.customFrom ? "dal " + fmtDate(state.customFrom) : "") + (state.customTo ? " al " + fmtDate(state.customTo) : "") : "";
    if (active) state.dateFilter = "tutti";
    render();
  };
  ["dateSingle","dateFrom","dateTo"].forEach((id)=>els[id]?.addEventListener("change", onCustomDate));
  els.dateClear?.addEventListener("click", ()=>clearCustomDates(true));
  let searchTimer = null;
  const clearZoneFilter = (focusEl) => {
    capSeq++;
    clearTimeout(searchTimer);
    state.query = ""; state.area = null; state.areaRadius = false; state.cap = null; state.userPos = null;
    els.regionSelect.value = ""; els.citySelect.value = "";
    if (els.searchInput) els.searchInput.value = "";
    if (els.zoneInput) els.zoneInput.value = "";
    render();
    syncZoneInputs(true);
    if (focusEl) focusEl.focus();
  };
  const bindZoneSearch = (input, isFilterField) => {
    if (!input) return;
    input.addEventListener("input", () => {
      // Sincronizza subito l'altro campo, senza perdere il cursore qui.
      const other = isFilterField ? els.searchInput : els.zoneInput;
      if (other && other.value !== input.value) other.value = input.value;
      if (els.clearSearch) els.clearSearch.hidden = !(els.searchInput && els.searchInput.value);
      if (els.clearZone) els.clearZone.hidden = !input.value;
      if (els.zoneClear) els.zoneClear.hidden = !input.value;
      const cap = parseCap(input.value);
      if (cap) { goToCap(cap); return; }
      if (isCapLike(input.value)) return; // CAP incompleto: aspetta le 5 cifre
      capSeq++;
      state.cap = null;
      state.query = input.value;
      const place = resolvePlace(state.query, false);
      if (place) { goToPlace(place); return; }
      if (norm(state.query)) {
        // La ricerca testuale vince su area scelta dai menu.
        state.area = null; state.areaRadius = false;
        els.regionSelect.value = "";
        els.citySelect.value = "";
      }
      // Input fluido: render dopo 140ms di pausa, Invio resta immediato.
      clearTimeout(searchTimer);
      searchTimer = setTimeout(render, 140);
    });
    input.addEventListener("keydown", (ev) => {
      if (ev.key !== "Enter") return;
      ev.preventDefault();
      clearTimeout(searchTimer);
      const cap = parseCap(input.value);
      if (cap) {
        goToCap(cap);
        input.blur();
        syncZoneInputs(true);
        if (!isFilterField) document.querySelector(".map-wrap").scrollIntoView({ behavior: "smooth" });
        return;
      }
      const place = resolvePlace(input.value, true);
      if (place) goToPlace(place);
      else render();
      input.blur();
      syncZoneInputs(true);
      // Dalla ricerca principale porta sulla mappa della città cercata;
      // dal campo nella card resta lì, così Manuel può subito mettere la data.
      if (!isFilterField) document.querySelector(".map-wrap").scrollIntoView({ behavior: "smooth" });
    });
    input.addEventListener("blur", () => syncZoneInputs(true));
  };
  bindZoneSearch(els.searchInput, false);
  bindZoneSearch(els.zoneInput, true);
  els.clearSearch.addEventListener("click", () => clearZoneFilter(els.searchInput));
  els.clearZone?.addEventListener("click", () => clearZoneFilter(els.zoneInput));
  els.zoneClear?.addEventListener("click", () => clearZoneFilter(els.zoneInput));
  els.nearBtn.addEventListener("click", () => { els.geoOverlay.hidden = false; });
  els.geoConfirm.addEventListener("click", askPosition);
  els.geoCancel.addEventListener("click", () => {
    els.geoOverlay.hidden = true; els.searchInput.focus();
  });
  els.clearPos.addEventListener("click", () => {
    state.userPos = null; render();
  });
  els.regionSelect.addEventListener("change", () => setArea(els.regionSelect.value || null));
  els.citySelect.addEventListener("change", () => setArea(els.citySelect.value || null));
  els.resetArea.addEventListener("click", () => setArea(null));
  els.detailClose.addEventListener("click", closeDetail);
  document.getElementById("favClose")?.addEventListener("click", () => closeFavorites(false));
  document.getElementById("favAlertToggle")?.addEventListener("change", (ev) => {
    setFavoriteAlerts(!!ev.currentTarget.checked);
  });
  document.getElementById("favOverlay")?.addEventListener("click", (ev) => {
    if (ev.target.id === "favOverlay") closeFavorites(false);
  });
  window.addEventListener("popstate", () => closeFavorites(true));
  els.detailOverlay.addEventListener("click", (ev) => {
    if (ev.target === els.detailOverlay) closeDetail();
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      if (!els.detailOverlay.hidden) closeDetail(); else closeFavorites(false);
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
      ["events.json","events-2.json","events-3.json","events-4.json","events-5.json","events-6.json","events-7.json","events-8.json","events-9.json","events-10.json","events-11.json","events-12.json","events-13.json","events-14.json","events-15.json","events-16.json","events-17.json","events-18.json","events-19.json","events-20.json","events-21.json","events-22.json","events-23.json","events-24.json","events-25.json","events-26.json"].map(async (name) => {
        const res = await fetch(name, { cache: "no-cache" });
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      }));
    state.events = parts.flatMap((d) => Array.isArray(d) ? d : (d.events || []));
    state.events.forEach((e)=>{ e._words = norm([e.title,e.zone,e.city,e.region,e.venue,e.address,catOf(e).label,e.category].join(" ")).split(/[^a-z0-9]+/); });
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
  consumeNativeAnswers();
  syncNativeFavorites();
  render();
  try { const q=new URLSearchParams(location.search); if(q.has("preferiti")) openFavorites(); const ev=state.events.find(x=>String(x.id)===q.get("evento")); if(ev) openDetail(ev); } catch (_) {}
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js?v=61",{updateViaCache:"none"}).catch(() => { /* PWA opzionale */ });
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


/* Invio diretto moduli via Web3Forms, senza aprire l'app email.
   IMPORTANTE: la consegna va alla casella con cui e' stata creata la
   access key. Questa chiave e' temporanea: sostituire SOLO questa riga
   con la nuova chiave creata da Manuel usando info@giroventi.it. */
var GIROVENTI_WEB3FORMS_KEY = "9e309ecc-f9f5-4084-a23e-bc170899e0a8";
function giroventiDirectSend(opts) {
  var btn = opts.button, msg = opts.msg;
  var honeypot = opts.honeypotId ? document.getElementById(opts.honeypotId) : null;
  if (honeypot && honeypot.value) { // bot: finto successo, niente invio
    msg.className = "report-msg is-success"; msg.textContent = opts.success; return Promise.resolve(true);
  }
  var original = btn.textContent;
  btn.disabled = true; btn.textContent = "Invio in corso…";
  msg.className = "report-msg"; msg.textContent = "Invio in corso…";
  var payload = Object.assign({
    access_key: GIROVENTI_WEB3FORMS_KEY,
    subject: opts.subject,
    from_name: "Giroventi",
    botcheck: false
  }, opts.fields || {});
  return fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload)
  }).then(function (r) { return r.json().catch(function(){ return {}; }).then(function(j){ return {ok:r.ok,json:j}; }); })
  .then(function (res) {
    if (!res.ok || res.json.success !== true) throw new Error("send failed");
    msg.className = "report-msg is-success"; msg.textContent = opts.success;
    btn.textContent = "Inviato ✓";
    if (opts.analyticsEvent) trackAnalytics(opts.analyticsEvent);
    return true;
  }).catch(function () {
    msg.className = "report-msg is-error";
    msg.textContent = "Invio non riuscito. Riprova, oppure usa copia testo / email qui sotto.";
    (opts.fallbackIds || []).forEach(function(id){ var n=document.getElementById(id); if(n) n.hidden=false; });
    btn.disabled = false; btn.textContent = original;
    return false;
  });
}
function giroventiCopyText(text, msg, doneText) {
  function done(){ msg.className="report-msg is-success"; msg.textContent=doneText; }
  function fallback(){
    var ta=document.createElement("textarea"); ta.value=text; ta.setAttribute("readonly","");
    ta.style.position="fixed"; ta.style.opacity="0"; document.body.appendChild(ta); ta.select();
    try{ document.execCommand("copy"); done(); }catch(e){ msg.className="report-msg is-error"; msg.textContent="Copia non riuscita."; }
    ta.remove();
  }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done).catch(fallback); else fallback();
}

// Aggiungi un evento: prepara una segnalazione precompilata.
document.getElementById("repSend")?.addEventListener("click", () => {
  const v = (id) => document.getElementById(id).value.trim();
  const title = v("repTitle"), city = v("repCity");
  const msg = document.getElementById("repMsg");
  if (!title || !city) { msg.className="report-msg is-error"; msg.textContent = "Scrivi almeno nome dell'evento e città."; return; }
  const body = ["Segnalazione evento Giroventi", "", "Evento: " + title, "Città: " + city,
    "Data/orario: " + (v("repWhen") || "-"), "Luogo: " + (v("repWhere") || "-"),
    "Fonte: " + (v("repLink") || "-"), "", "Segnalato da un utente Giroventi."].join("\n");
  giroventiDirectSend({
    button: document.getElementById("repSend"), msg: msg, honeypotId: "repBotcheck",
    subject: "Segnalazione evento da Giroventi", analyticsEvent: "/modulo/evento-inviato",
    fields: { Messaggio: body },
    success: "Grazie! Evento inviato ✅ Lo verifichiamo e, se è reale, lo aggiungiamo.",
    fallbackIds: ["repCopy", "repEmail"]
  });
});
document.getElementById("repCopy")?.addEventListener("click", () => {
  const v=(id)=>document.getElementById(id).value.trim();
  giroventiCopyText(["Segnalazione evento Giroventi","","Evento: "+v("repTitle"),"Città: "+v("repCity"),"Data/orario: "+(v("repWhen")||"-"),"Luogo: "+(v("repWhere")||"-"),"Fonte: "+(v("repLink")||"-")].join("\n"), document.getElementById("repMsg"), "Testo copiato ✅ Incollalo in un'email a info@giroventi.it.");
});
document.getElementById("repEmail")?.addEventListener("click", () => {
  const v=(id)=>document.getElementById(id).value.trim();
  const body=["Evento: "+v("repTitle"),"Città: "+v("repCity"),"Data/orario: "+(v("repWhen")||"-"),"Luogo: "+(v("repWhere")||"-"),"Fonte: "+(v("repLink")||"-")].join("\n");
  location.href="mailto:info@giroventi.it?subject="+encodeURIComponent("Segnalazione evento Giroventi")+"&body="+encodeURIComponent(body);
});

document.querySelectorAll("[data-fav-open]").forEach((b)=>b.addEventListener("click", openFavorites));

// Barra navigazione rapida in basso (mobile): usa le funzioni esistenti.
document.querySelectorAll(".bottom-nav button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".bottom-nav button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const go = (sel) => document.querySelector(sel)?.scrollIntoView({ behavior: "smooth" });
    if (btn.dataset.nav === "mappa") go(".map-wrap");
    else if (btn.dataset.nav === "eventi") go(".list-wrap");
    else if (btn.dataset.nav === "vicino") document.getElementById("nearBtn")?.click();
    else if (btn.dataset.nav === "preferiti") openFavorites();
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
   Solo campi compilati dall'utente, nessuna posizione/dato personale. */
(function () {
  var overlay = document.getElementById("bugOverlay");
  if (!overlay) return;
  var closeBtn = document.getElementById("bugClose");
  var msg = document.getElementById("bugMsg");
  var lastTrigger = null, pushed = false, savedScroll = 0;

  function value(id) {
    var n = document.getElementById(id);
    return n ? String(n.value || "").trim() : "";
  }
  function reportText() {
    return [
      "Segnalazione bug Giroventi", "",
      "Cosa succede:", value("bugWhat") || "-", "",
      "Passi per riprodurlo:", value("bugSteps") || "-", "",
      "Schermata/sezione: " + value("bugSection"),
      "Gravità: " + value("bugSeverity"),
      "Contatto (facoltativo): " + (value("bugContact") || "-")
    ].join("\n");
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
    /* Dopo un invio riuscito il pulsante resta "Inviato" per evitare
       doppioni; riaprendo il form torna pronto per una nuova segnalazione. */
    var sendBtn = document.getElementById("bugSend");
    if (sendBtn && sendBtn.disabled && /Inviato/.test(sendBtn.textContent)) {
      sendBtn.disabled = false; sendBtn.textContent = "Invia segnalazione";
      msg.className = "report-msg"; msg.textContent = "";
    }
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

  /* Allegati foto/video: Web3Forms gratuito rifiuta gli upload (Pro),
     quindi con allegati usiamo FormSubmit multipart gratuito (max 10 MB
     totali, file consegnati come allegati email e non conservati).
     I File scelti restano in bugFiles e vengono aggiunti direttamente a
     FormData: niente input sintetici/DataTransfer, che in alcune WebView
     Android falliscono in silenzio e mandano solo il testo. */
  var bugFiles = [];
  var fileInput = document.getElementById("bugFiles");
  var fileList = document.getElementById("bugFileList");
  var fileStatus = document.getElementById("bugFileStatus");
  var fileMsg = document.getElementById("bugFileMsg");
  var MAX_FILES = 3, MAX_TOTAL = 10 * 1024 * 1024;
  function fmtSize(n) {
    if (n < 1024) return n + " B";
    if (n < 1024 * 1024) return Math.round(n / 1024) + " KB";
    return (n / 1024 / 1024).toFixed(1).replace(".", ",") + " MB";
  }
  function totalSize() { return bugFiles.reduce(function (a, f) { return a + f.size; }, 0); }
  /* Allowlist allegati: solo JPEG/PNG/WebP e MP4/WebM. Niente SVG
     (può contenere script), GIF, HEIC o MOV. Se il selettore Android/
     WebView restituisce MIME vuoto valgono solo queste estensioni. */
  var ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
  var ALLOWED_VIDEO_TYPES = ["video/mp4", "video/webm"];
  function isImageFile(f) {
    if (f.type) return ALLOWED_IMAGE_TYPES.indexOf(f.type.toLowerCase()) !== -1;
    return /\.(jpe?g|png|webp)$/i.test(f.name || "");
  }
  function isVideoFile(f) {
    if (f.type) return ALLOWED_VIDEO_TYPES.indexOf(f.type.toLowerCase()) !== -1;
    return /\.(mp4|webm)$/i.test(f.name || "");
  }
  function isMediaFile(f) { return isImageFile(f) || isVideoFile(f); }
  function estSeconds(bytes) { return Math.max(1, Math.round(bytes / (0.8 * 1024 * 1024))); }
  /* OGNI immagine viene ri-codificata via canvas in JPEG (lato max
     1600px, qualità 0.8): così EXIF/GPS e altri metadati non partono
     mai con la segnalazione, anche per foto piccole. Se la ri-codifica
     non riesce l'allegato viene rifiutato, mai inviato l'originale.
     I video non vengono ricodificati nel browser: lento e inaffidabile,
     meglio progresso reale, stima tempo e video brevi sotto 5 MB. */
  function compressImage(file) {
    return new Promise(function (resolve) {
      if (!isImageFile(file)) { resolve(file); return; }
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        try {
          var w = img.naturalWidth, h = img.naturalHeight;
          if (!w || !h) { URL.revokeObjectURL(url); resolve(null); return; }
          var scale = Math.min(1, 1600 / Math.max(w, h));
          var canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(w * scale));
          canvas.height = Math.max(1, Math.round(h * scale));
          var ctx = canvas.getContext("2d");
          ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          URL.revokeObjectURL(url);
          canvas.toBlob(function (blob) {
            if (!blob) { resolve(null); return; }
            var name = (file.name || "foto").replace(/\.[^.]+$/, "") + ".jpg";
            var out;
            try { out = new File([blob], name, { type: "image/jpeg" }); }
            catch (e) { out = blob; out.name = name; }
            if (blob.size !== file.size) out._origSize = file.size;
            resolve(out);
          }, "image/jpeg", 0.8);
        } catch (e) { URL.revokeObjectURL(url); resolve(null); }
      };
      img.onerror = function () { URL.revokeObjectURL(url); resolve(null); };
      img.src = url;
    });
  }
  function setFileMsg(text, ok) {
    if (!fileMsg) return;
    fileMsg.className = "bug-file-msg" + (text ? (ok ? " is-success" : " is-error") : "");
    fileMsg.textContent = text || "";
  }
  function renderFiles() {
    if (fileStatus) {
      fileStatus.textContent = !bugFiles.length ? "Nessun allegato selezionato" :
        bugFiles.length === 1 ? bugFiles[0].name + " (" + fmtSize(bugFiles[0].size) + ")" :
        bugFiles.length + " allegati pronti (" + fmtSize(totalSize()) + " totali)";
    }
    if (!fileList) return;
    fileList.innerHTML = "";
    bugFiles.forEach(function (f, i) {
      var li = document.createElement("li");
      if (isImageFile(f)) {
        var img = document.createElement("img"); img.alt = "Anteprima " + f.name;
        img.src = URL.createObjectURL(f);
        img.onload = function () { URL.revokeObjectURL(img.src); };
        img.onerror = function () { URL.revokeObjectURL(img.src); img.remove(); };
        li.appendChild(img);
      } else {
        var kind = document.createElement("span"); kind.className = "file-kind";
        kind.textContent = "VIDEO"; li.appendChild(kind);
      }
      var meta = document.createElement("span"); meta.className = "file-meta";
      var name = document.createElement("span"); name.className = "file-name"; name.textContent = f.name;
      var size = document.createElement("span"); size.className = "file-size";
      size.textContent = fmtSize(f.size) +
        (f._origSize ? " (ottimizzata da " + fmtSize(f._origSize) + ")" : "") +
        (isVideoFile(f) ? " \u00b7 invio circa " + estSeconds(f.size) + " s" : "") +
        " \u00b7 totale " + fmtSize(totalSize()) + " / 10 MB";
      meta.appendChild(name); meta.appendChild(size); li.appendChild(meta);
      var rm = document.createElement("button"); rm.type = "button"; rm.textContent = "Rimuovi";
      rm.setAttribute("aria-label", "Rimuovi " + f.name);
      rm.addEventListener("click", function () {
        bugFiles.splice(i, 1); renderFiles();
        setFileMsg(bugFiles.length ? "Allegati pronti: " + bugFiles.length + "." : "", true);
      });
      li.appendChild(rm); fileList.appendChild(li);
    });
  }
  if (fileInput) fileInput.addEventListener("click", function () {
    /* Reset PRIMA di aprire il selettore: permette di riselezionare lo
       stesso file senza invalidare i File gia' restituiti da Android. */
    fileInput.value = "";
  });
  if (fileInput) fileInput.addEventListener("change", function () {
    var chosen = Array.prototype.slice.call(fileInput.files || []);
    if (!chosen.length) {
      if (!bugFiles.length && fileStatus) {
        fileStatus.textContent = "\u26a0\ufe0f Nessun file ricevuto: riprova a scegliere foto o video";
      }
      setFileMsg("Nessun file ricevuto dal selettore. Se hai confermato in Google Foto, aggiorna l'app Giroventi e riprova.", false);
      return;
    }
    setFileMsg("Ottimizzo gli allegati\u2026", true);
    var added = [], errors = [], notes = [];
    var chain = Promise.resolve();
    chosen.forEach(function (f) {
      chain = chain.then(function () {
        if (!isMediaFile(f)) { errors.push(f.name + " non e' un formato accettato (solo foto JPEG/PNG/WebP o video MP4/WebM)"); return; }
        if (bugFiles.length >= MAX_FILES) { errors.push("massimo 3 file per segnalazione"); return; }
        return compressImage(f).then(function (ready) {
          if (!ready) { errors.push(f.name + " non leggibile: prova con un'altra foto JPEG, PNG o WebP"); return; }
          if (totalSize() + ready.size > MAX_TOTAL) {
            errors.push(ready.name + " (" + fmtSize(ready.size) + ") supera il limite di 10 MB totali" +
              (isVideoFile(ready) ? ": usa un video piu' breve, meglio sotto 5 MB" : ""));
            return;
          }
          bugFiles.push(ready); added.push(ready);
          if (isVideoFile(ready) && ready.size > 5 * 1024 * 1024) {
            notes.push("video da " + fmtSize(ready.size) + ": invio circa " + estSeconds(ready.size) +
              " s, per fare prima usa un video breve sotto 5 MB");
          }
        });
      });
    });
    chain.then(function () {
      renderFiles();
      if (added.length && !errors.length) {
        setFileMsg("Allegato pronto \u2705 " + added.map(function (f) {
          return f.name + " (" + fmtSize(f.size) +
            (f._origSize ? ", ottimizzata da " + fmtSize(f._origSize) : "") + ")";
        }).join(", ") + ". Ora tocca Invia segnalazione." +
          (notes.length ? " Attenzione: " + notes.join("; ") + "." : ""), !notes.length);
      } else if (added.length) {
        setFileMsg("Allegati pronti: " + added.length + ". Non aggiunti: " + errors.join("; ") + ".", false);
      } else {
        if (fileStatus) fileStatus.textContent = "\u26a0\ufe0f Allegato non aggiunto: " + errors.join("; ");
        setFileMsg("Allegato non aggiunto: " + errors.join("; ") + ".", false);
      }
    });
  });
  renderFiles();

  function sendWithAttachments(sendBtn) {
    var original = sendBtn.textContent;
    var filesToSend = bugFiles.slice();
    var total = filesToSend.reduce(function (a, f) { return a + f.size; }, 0);
    var progress = document.getElementById("bugUploadProgress");
    var bar = document.getElementById("bugUploadBar");
    var ptext = document.getElementById("bugUploadText");
    sendBtn.disabled = true; sendBtn.textContent = "Invio in corso\u2026";
    msg.className = "report-msg";
    msg.textContent = "Invio segnalazione e " + filesToSend.length +
      (filesToSend.length === 1 ? " allegato" : " allegati") + " (" + fmtSize(total) +
      ", circa " + estSeconds(total) + " s)\u2026";
    if (progress) progress.hidden = false;
    if (bar) bar.style.width = "0%";
    if (ptext) ptext.textContent = "Preparazione invio\u2026";
    var data = new FormData();
    data.append("_subject", "Segnalazione bug da Giroventi");
    data.append("_captcha", "false");
    data.append("_template", "basic");
    data.append("_honey", value("bugBotcheck"));
    data.append("Messaggio", reportText() + "\n\nAllegati: " + filesToSend.map(function (f) {
      return f.name + " (" + fmtSize(f.size) + ")";
    }).join(", "));
    filesToSend.forEach(function (f, i) { data.append("attachment" + (i + 1), f, f.name); });
    var started = Date.now();
    var uploadDone = false, settled = false;
    var uploadTimer = null, confirmTimer = null;
    function clearTimers() {
      if (uploadTimer) clearTimeout(uploadTimer);
      if (confirmTimer) clearTimeout(confirmTimer);
      uploadTimer = confirmTimer = null;
    }
    function succeed(pending) {
      if (settled) return;
      settled = true; clearTimers();
      if (bar) bar.style.width = "100%";
      if (ptext) ptext.textContent = "Invio 100%";
      setTimeout(function () { if (progress) progress.hidden = true; }, 600);
      bugFiles = []; renderFiles(); setFileMsg("", true);
      msg.className = "report-msg is-success";
      msg.textContent = pending ?
        "Invio completato \u2705 Conferma in arrivo: non serve reinviare." :
        "Segnalazione con allegati inviata \u2705 Arriva a info@giroventi.it.";
      /* Resta disabilitato finche' il form non viene chiuso e riaperto:
         niente doppie segnalazioni per risposta lenta. */
      sendBtn.disabled = true; sendBtn.textContent = "Inviato \u2713";
      trackAnalytics("/modulo/bug-inviato");
    }
    function fail(text) {
      if (settled) return;
      settled = true; clearTimers();
      if (progress) progress.hidden = true;
      msg.className = "report-msg is-error"; msg.textContent = text;
      ["bugCopy", "bugEmail"].forEach(function (id) {
        var n = document.getElementById(id); if (n) n.hidden = false;
      });
      sendBtn.disabled = false; sendBtn.textContent = original;
    }
    var xhr = new XMLHttpRequest();
    xhr.open("POST", "https://formsubmit.co/info@giroventi.it", true);
    /* Niente xhr.timeout totale: la risposta puo' arrivare molto dopo
       l'upload, e la segnalazione risulta comunque consegnata.
       Timeout solo se l'upload stesso non si completa. */
    uploadTimer = setTimeout(function () {
      if (settled || uploadDone) return;
      try { xhr.abort(); } catch (e) {}
      fail("Invio troppo lento: allegati non caricati. Restano selezionati: riprova con connessione migliore o video piu' breve, meglio sotto 5 MB.");
    }, 60000);
    function markUploadDone() {
      if (uploadDone || settled) return;
      uploadDone = true;
      if (uploadTimer) clearTimeout(uploadTimer);
      if (bar) bar.style.width = "100%";
      if (ptext) ptext.textContent = "Invio 100% \u00b7 conferma\u2026";
      sendBtn.textContent = "Conferma\u2026";
      msg.textContent = "Allegati caricati: attendo conferma\u2026";
      /* Upload completato = segnalazione partita: se la conferma tarda,
         successo morbido invece di errore, senza chiedere reinvio. */
      confirmTimer = setTimeout(function () {
        try { xhr.abort(); } catch (e) {}
        succeed(true);
      }, 8000);
    }
    xhr.upload.onprogress = function (ev) {
      if (!ev.lengthComputable || settled) return;
      var pct = Math.min(100, Math.round(ev.loaded / ev.total * 100));
      if (bar) bar.style.width = pct + "%";
      var elapsed = (Date.now() - started) / 1000;
      var remain = ev.loaded > 0 && pct < 100 ?
        Math.max(1, Math.round(elapsed * (ev.total - ev.loaded) / ev.loaded)) : 0;
      if (ptext) ptext.textContent = "Invio " + pct + "% \u00b7 " + fmtSize(ev.loaded) +
        " di " + fmtSize(ev.total) + (remain ? " \u00b7 circa " + remain + " s rimasti" : "");
      sendBtn.textContent = "Invio " + pct + "%\u2026";
      if (ev.loaded >= ev.total) markUploadDone();
    };
    xhr.upload.onload = markUploadDone;
    xhr.onload = function () {
      if (settled) return;
      if (xhr.status >= 200 && xhr.status < 400) succeed(false);
      else if (uploadDone) succeed(true);
      else fail("Invio allegati non riuscito (errore " + xhr.status + "). Gli allegati restano selezionati: riprova, oppure usa copia testo / email qui sotto.");
    };
    xhr.onerror = function () {
      if (settled) return;
      if (uploadDone) succeed(true);
      else fail("Invio allegati non riuscito. Gli allegati restano selezionati: riprova con una connessione migliore o file piu' piccoli, oppure usa copia testo / email qui sotto.");
    };
    xhr.onabort = function () { if (!settled && !uploadDone) fail("Invio interrotto. Gli allegati restano selezionati: riprova."); };
    xhr.send(data);
  }

  var send = document.getElementById("bugSend");
  if (send) send.addEventListener("click", function () {
    if (!valid()) return;
    if (bugFiles.length) { sendWithAttachments(send); return; }
    giroventiDirectSend({
      button: send, msg: msg, honeypotId: "bugBotcheck",
      subject: "Segnalazione bug da Giroventi", analyticsEvent: "/modulo/bug-inviato",
fields: { Messaggio: reportText() },
      success: "Grazie! Segnalazione inviata ✅ La leggiamo e sistemiamo il problema.",
      fallbackIds: ["bugCopy", "bugEmail"]
    });
  });

  var copy = document.getElementById("bugCopy");
  if (copy) copy.addEventListener("click", function () {
    if (!valid()) return;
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
      catch (e) { msg.textContent = "Copia non riuscita: usa “Invia via email” qui sotto."; }
      ta.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else fallback();
  });

  var email = document.getElementById("bugEmail");
  if (email) email.addEventListener("click", function(){
    if (!valid()) return;
    location.href = "mailto:info@giroventi.it?subject=" + encodeURIComponent("Segnalazione bug Giroventi") + "&body=" + encodeURIComponent(reportText());
  });
  if (location.hash === "#bug") window.openBugReport(null);
})();

/* Feedback anteprima pre-Play Store: distinto da bug/evento, invio email
   o copia testo, oggetto esatto "Feedback Giroventi", nessuna posizione. */
(function () {
  var overlay = document.getElementById("feedbackOverlay");
  if (!overlay) return;
  var closeBtn = document.getElementById("feedbackClose");
  var msg = document.getElementById("feedbackMsg");
  var lastTrigger = null, pushed = false, savedScroll = 0;
  function value(id) { var n = document.getElementById(id); return n ? String(n.value || "").trim() : ""; }
  function radio(name) { var n = document.querySelector('input[name="' + name + '"]:checked'); return n ? n.value : ""; }
  function feedbackText() {
    return ["Feedback Giroventi", "",
      "Utilità (1-5): " + (radio("fbRating") || "-"), "",
      "Cosa piace:", value("fbLike") || "-", "",
      "Cosa manca / città da aggiungere:", value("fbMissing") || "-", "",
      "La useresti nel weekend: " + (radio("fbWeekend") || "-"),
      "Contatto (facoltativo): " + (value("fbContact") || "-")].join("\n");
  }
  function valid() {
    if (radio("fbRating")) return true;
    msg.textContent = "Dai prima una valutazione da 1 a 5: è l'informazione più importante.";
    var first = document.querySelector('input[name="fbRating"]'); if (first) first.focus();
    return false;
  }
  function show() {
    savedScroll = window.scrollY || 0; overlay.hidden = false;
    document.body.classList.add("report-open");
    var sheet = overlay.querySelector(".feedback-sheet"); if (sheet) sheet.scrollTop = 0;
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }
  function hide() {
    overlay.hidden = true; document.body.classList.remove("report-open");
    window.scrollTo(0, savedScroll);
    if (lastTrigger) lastTrigger.focus({ preventScroll: true });
  }
  window.openFeedback = function (trigger) {
    if (!overlay.hidden) return;
    lastTrigger = trigger || document.activeElement; show();
    try { history.pushState({ giroventiFeedback: true }, "", "#feedback"); pushed = true; } catch (e) { pushed = false; }
  };
  function closeFeedback() { if (overlay.hidden) return; if (pushed) { pushed = false; history.back(); } else hide(); }
  window.closeFeedback = closeFeedback;
  document.querySelectorAll("[data-feedback-open]").forEach(function (a) {
    a.addEventListener("click", function (ev) { ev.preventDefault(); window.openFeedback(a); });
  });
  if (closeBtn) closeBtn.addEventListener("click", closeFeedback);
  overlay.addEventListener("click", function (ev) { if (ev.target === overlay) closeFeedback(); });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && !overlay.hidden) closeFeedback(); });
  window.addEventListener("popstate", function () { if (!overlay.hidden) { pushed = false; hide(); } });
  var send = document.getElementById("feedbackSend");
  if (send) send.addEventListener("click", function () {
    if (!valid()) return;
    giroventiDirectSend({
      button: send, msg: msg, honeypotId: "fbBotcheck",
      subject: "Feedback Giroventi", analyticsEvent: "/modulo/feedback-inviato",
fields: { Messaggio: feedbackText() },
      success: "Grazie! Feedback inviato ✅ Ci aiuta a migliorare Giroventi.",
      fallbackIds: ["feedbackCopy", "feedbackEmail"]
    });
  });
  var copy = document.getElementById("feedbackCopy");
  if (copy) copy.addEventListener("click", function () {
    if (!valid()) return;
    var text = feedbackText();
    function done() { msg.textContent = "Testo copiato ✅ Incollalo in un'email a info@giroventi.it con oggetto Feedback Giroventi. Grazie!"; }
    function fallback() {
      var ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { msg.textContent = "Copia non riuscita: usa “Invia via email” qui sotto."; }
      ta.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done).catch(fallback); else fallback();
  });
  var email = document.getElementById("feedbackEmail");
  if (email) email.addEventListener("click", function(){
    if (!valid()) return;
    location.href = "mailto:info@giroventi.it?subject=" + encodeURIComponent("Feedback Giroventi") + "&body=" + encodeURIComponent(feedbackText());
  });
  if (location.hash === "#feedback") window.openFeedback(null);
})();

/* Menu burger: visibile solo da loggati (lo mostra firebase-account.js).
   Da non loggati resta il pulsante Accedi verde. */
(function () {
  var btn = document.getElementById("burgerBtn");
  var menu = document.getElementById("burgerMenu");
  if (!btn || !menu) return;
  function close() { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-label", "Apri menu"); }
  function toggle() {
    var open = menu.hidden;
    menu.hidden = !open;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Chiudi menu" : "Apri menu");
  }
  btn.addEventListener("click", function (ev) { ev.stopPropagation(); toggle(); });
  menu.addEventListener("click", function (ev) {
    var prefs = ev.target.closest("[data-cookie-prefs]");
    if (prefs) { close(); document.getElementById("cookiePrefsBtn")?.click(); return; }
    if (ev.target.closest(".burger-item")) close();
  });
  document.addEventListener("click", function (ev) {
    if (!menu.hidden && !menu.contains(ev.target) && ev.target !== btn) close();
  });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && !menu.hidden) close(); });
  window.giroventiCloseBurger = close;
})();
