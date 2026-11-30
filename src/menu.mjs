// Menu del ristorante pizzeria, ricopiato dal PDF di Andrei (assets/menu/menu-locanda-dei-gemelli.pdf, novembre 2026).
// Il nome del piatto resta in italiano in tutte le lingue; `d` = descrizione per lingua (IT ed EN come nel PDF,
// DE e PL tradotte). Prezzi in euro. Per cambiare un prezzo o un piatto basta modificare questo file.

const L = (it, en, de, pl) => ({ it, en, de, pl });
// Piatto: nome, prezzo, descrizioni [it, en, de, pl], nota facoltativa.
const dish = (name, price, d, note) => ({ name, price, d: L(...d), note });

const PER_PERSON_MIN2 = L('a persona, minimo 2 persone', 'per person, minimum 2 people', 'pro Person, mindestens 2 Personen', 'za osobę, minimum 2 osoby');

export const MENU_SECTIONS = [
  {
    id: 'antipasti',
    title: L('Antipasti', 'Starters', 'Vorspeisen', 'Przystawki'),
    items: [
      dish('Sinfonia di formaggi di malga', 16, [
        'con salsa di pere e zenzero, miele di castagno e noci',
        'Selection of mountain cheeses with pear and ginger sauce, chestnut honey and walnuts',
        'Auswahl an Almkäse mit Birnen-Ingwer-Sauce, Kastanienhonig und Walnüssen',
        'Wybór serów z górskich hal z sosem gruszkowo-imbirowym, miodem kasztanowym i orzechami włoskimi',
      ]),
      dish('Tagliere di salumi, formaggi, rösti e marmellata di ribes', 20, [
        '',
        'Selection of cured meats and local cheeses, potato rösti and redcurrant jam',
        'Wurst- und Käseplatte mit heimischem Käse, Kartoffelrösti und Johannisbeermarmelade',
        'Deska wędlin i lokalnych serów z rösti ziemniaczanym i dżemem z czerwonej porzeczki',
      ]),
      dish('Carne salada', 16, [
        'con insalata di fagioli e scaglie di grana',
        'Traditional Trentino cured beef served with bean salad and Grana cheese shavings',
        'Traditionelles Trentiner Pökelrindfleisch mit Bohnensalat und Grana-Spänen',
        'Tradycyjna peklowana wołowina z Trentino z sałatką z fasoli i płatkami sera Grana',
      ]),
      dish('Bresaola valtellinese', 16, [
        'con riduzione di Teroldego, mirtilli, scaglie di Trentingrana, noci, rucola e olio evo',
        'Air-dried beef from Valtellina, Teroldego wine reduction, blueberries, Trentingrana shavings, walnuts, rocket and extra virgin olive oil',
        'Luftgetrocknetes Rindfleisch aus dem Veltlin mit Teroldego-Reduktion, Heidelbeeren, Trentingrana-Spänen, Walnüssen, Rucola und nativem Olivenöl extra',
        'Suszona wołowina z Valtelliny z redukcją z wina Teroldego, borówkami, płatkami sera Trentingrana, orzechami włoskimi, rukolą i oliwą z oliwek extra virgin',
      ]),
      dish('Tartare di manzo', 20, [
        'con crostini di pane, fiori di cappero, acciughe del Cantabrico, cipolla di Tropea e maionese alla senape',
        'Hand-cut beef tartare, toasted bread, caper flowers, Cantabrian anchovies, Tropea red onion and mustard mayonnaise',
        'Von Hand geschnittenes Rindertatar mit geröstetem Brot, Kapernblüten, kantabrischen Sardellen, roter Tropea-Zwiebel und Senfmayonnaise',
        'Tatar wołowy siekany nożem z grzankami, kwiatami kaparów, anchois z Morza Kantabryjskiego, czerwoną cebulą z Tropei i majonezem musztardowym',
      ]),
      dish('Carpaccio di salmone affumicato', 17, [
        'con mela verde, mousse di ricotta al limone, pan di segale al burro di malga ed erba cipollina',
        'Smoked salmon carpaccio with green apple, lemon ricotta mousse, buttered mountain rye bread and chives',
        'Carpaccio vom Räucherlachs mit grünem Apfel, Zitronen-Ricotta-Mousse, Roggenbrot mit Almbutter und Schnittlauch',
        'Carpaccio z wędzonego łososia z zielonym jabłkiem, musem z ricotty cytrynowej, chlebem żytnim z masłem z hal i szczypiorkiem',
      ]),
    ],
  },
  {
    id: 'primi',
    title: L('Primi', 'First courses', 'Erste Gänge', 'Pierwsze dania'),
    items: [
      dish('Gnocchi di polenta di Storo', 14, [
        'con porcini, speck e ricotta affumicata',
        'Storo polenta gnocchi with porcini mushrooms, speck and smoked ricotta',
        'Gnocchi aus Storo-Polenta mit Steinpilzen, Speck und geräuchertem Ricotta',
        'Gnocchi z polenty ze Storo z borowikami, speckiem i wędzoną ricottą',
      ]),
      dish('Risotto rosso di malga', 16, [
        'con vino Teroldego, mirtilli, barzola e pancetta affumicata croccante',
        'Risotto with Teroldego red wine, blueberries, Barzola cheese and crispy smoked pancetta',
        'Risotto mit Teroldego-Rotwein, Heidelbeeren, Barzola-Käse und knusprigem Räucherbauchspeck',
        'Risotto z czerwonym winem Teroldego, borówkami, serem Barzola i chrupiącym wędzonym boczkiem',
      ], PER_PERSON_MIN2),
      dish('Spaghetto', 15, [
        'con vellutata di datterino giallo, pomodorini arrosto, stracciatella e basilico',
        'Spaghetti with yellow cherry tomato cream, roasted cherry tomatoes, basil and creamy stracciatella cheese',
        'Spaghetti mit Creme aus gelben Datteltomaten, gerösteten Kirschtomaten, Stracciatella und Basilikum',
        'Spaghetti z kremem z żółtych pomidorków daktylowych, pieczonymi pomidorkami, stracciatellą i bazylią',
      ]),
      dish('Paccheri con crema di zucchine e salmone affumicato', 17, [
        'con zeste di limone e pepe nero',
        'Paccheri with zucchini cream, smoked salmon, lemon zest and black pepper',
        'Paccheri mit Zucchinicreme, Räucherlachs, Zitronenzesten und schwarzem Pfeffer',
        'Paccheri z kremem z cukinii, wędzonym łososiem, skórką z cytryny i czarnym pieprzem',
      ]),
      dish('Tagliatelle al ragù di cervo', 15, [
        '',
        'Tagliatelle with venison ragù',
        'Tagliatelle mit Hirschragout',
        'Tagliatelle z ragù z jeleniny',
      ]),
      dish('Canederli classici', 15, [
        'con burro e salvia oppure in brodo',
        'Traditional Trentino bread dumplings served in broth or with butter and sage',
        'Klassische Trentiner Knödel in der Brühe oder mit Butter und Salbei',
        'Tradycyjne knedle chlebowe z Trentino w bulionie lub z masłem i szałwią',
      ]),
      dish('Strangolapreti al burro di malga', 15, [
        'con salvia e Trentingrana',
        'Traditional Trentino spinach and bread dumplings with mountain butter, sage and Trentingrana cheese',
        'Traditionelle Trentiner Spinat-Brot-Nocken mit Almbutter, Salbei und Trentingrana',
        'Tradycyjne kluski ze szpinaku i chleba z Trentino z masłem z hal, szałwią i serem Trentingrana',
      ]),
    ],
  },
  {
    id: 'secondi',
    title: L('Secondi', 'Main courses', 'Hauptgerichte', 'Dania główne'),
    items: [
      dish('Tagliata di manzo', 25, [
        'con rucola, scaglie di grana e ristretto di Teroldego',
        'Grilled beef steak, rocket, Grana cheese shavings and Teroldego wine reduction',
        'Gegrilltes, aufgeschnittenes Rindersteak mit Rucola, Grana-Spänen und Teroldego-Reduktion',
        'Grillowany stek wołowy w plastrach z rukolą, płatkami sera Grana i redukcją z wina Teroldego',
      ]),
      dish('Stinco a bassa temperatura', 18.5, [
        'con crauti e polenta',
        'Slow-cooked pork shank served with sauerkraut and polenta',
        'Bei Niedertemperatur gegarte Schweinshaxe mit Sauerkraut und Polenta',
        'Golonka wieprzowa gotowana w niskiej temperaturze z kiszoną kapustą i polentą',
      ]),
      dish('Costine BBQ a bassa temperatura', 18.5, [
        'con patate fritte',
        'BBQ pork ribs, slow-cooked and served with French fries',
        'BBQ-Schweinerippchen, bei Niedertemperatur gegart, mit Pommes frites',
        'Żeberka wieprzowe BBQ gotowane w niskiej temperaturze, z frytkami',
      ]),
      dish('Trota alla griglia', 18, [
        'con verdure e patate',
        'Grilled trout with vegetables and potatoes',
        'Gegrillte Forelle mit Gemüse und Kartoffeln',
        'Pstrąg z grilla z warzywami i ziemniakami',
      ]),
      dish('Spezzatino di cervo', 20, [
        'con polenta e funghi',
        'Traditional venison stew served with polenta and mushrooms',
        'Traditionelles Hirschgulasch mit Polenta und Pilzen',
        'Tradycyjny gulasz z jeleniny z polentą i grzybami',
      ]),
      dish('Costata Carima (700 g)', 35, [
        'con contorno a scelta',
        'Ribeye steak with your choice of side dish',
        'Rib-Eye-Steak mit Beilage nach Wahl',
        'Antrykot (ribeye) z dodatkiem do wyboru',
      ], L('€ 5,00 all’etto', '€5.00 per 100 g', '5,00 € pro 100 g', '5,00 € za 100 g')),
      dish('Cotoletta di maiale', 17, [
        'con patate fritte',
        'Breaded pork cutlet served with French fries',
        'Paniertes Schweineschnitzel mit Pommes frites',
        'Panierowany kotlet wieprzowy z frytkami',
      ]),
      dish('Tacchino alla griglia', 17.5, [
        'con verdure grigliate',
        'Grilled turkey breast with grilled vegetables',
        'Gegrillte Putenbrust mit gegrilltem Gemüse',
        'Grillowana pierś z indyka z grillowanymi warzywami',
      ]),
      dish('Piatto vegetariano', 18, [
        'con verdure alla griglia, Dobbiaco alla piastra e rösti',
        'Vegetarian platter with grilled vegetables, grilled Dobbiaco cheese and potato rösti',
        'Vegetarischer Teller mit gegrilltem Gemüse, Toblacher Käse von der Platte und Kartoffelrösti',
        'Talerz wegetariański z grillowanymi warzywami, serem Dobbiaco z płyty i rösti ziemniaczanym',
      ]),
    ],
  },
  {
    id: 'insalate',
    title: L('Insalate', 'Salads', 'Salate', 'Sałatki'),
    items: [
      dish('Insalata Caesar', 15, [
        'con insalata iceberg, crostini di pane, scaglie di grana, pomodorini, tacchino alla griglia e salsa caesar',
        'Iceberg lettuce, croutons, Grana cheese shavings, cherry tomatoes, grilled turkey and Caesar dressing',
        'Eisbergsalat, Croûtons, Grana-Späne, Kirschtomaten, gegrillte Pute und Caesar-Dressing',
        'Sałata lodowa, grzanki, płatki sera Grana, pomidorki koktajlowe, grillowany indyk i sos Caesar',
      ]),
      dish('Insalata della Valle', 16.5, [
        'con insalata mista, mele, bresaola, Casolet, noci, pane di segale e miele',
        'Mixed salad leaves, apples, bresaola, Casolet cheese, walnuts, rye bread and honey',
        'Gemischter Salat, Äpfel, Bresaola, Casolet-Käse, Walnüsse, Roggenbrot und Honig',
        'Mieszanka sałat, jabłka, bresaola, ser Casolet, orzechy włoskie, chleb żytni i miód',
      ]),
      dish('Insalata Caprese', 12, [
        'con pomodoro, bufala campana, basilico, olio evo e pepe nero',
        'Thinly sliced tomatoes, Campania buffalo mozzarella, fresh basil, extra virgin olive oil and black pepper',
        'Tomatenscheiben, Büffelmozzarella aus Kampanien, frisches Basilikum, natives Olivenöl extra und schwarzer Pfeffer',
        'Plastry pomidora, mozzarella z mleka bawolego z Kampanii, świeża bazylia, oliwa z oliwek extra virgin i czarny pieprz',
      ]),
    ],
  },
  {
    id: 'contorni',
    title: L('Contorni', 'Side dishes', 'Beilagen', 'Dodatki'),
    compact: true,
    items: [
      dish('Verdura alla griglia', 5, ['', 'Grilled vegetables', 'Gegrilltes Gemüse', 'Grillowane warzywa']),
      dish('Cavolo cappuccio', 5, ['', 'Shredded cabbage', 'Weißkraut', 'Szatkowana kapusta']),
      dish('Patate fritte o al forno', 5, ['', 'French fries or roasted potatoes', 'Pommes frites oder Ofenkartoffeln', 'Frytki lub ziemniaki pieczone']),
      dish('Funghi misti', 5, ['', 'Mixed mushrooms', 'Gemischte Pilze', 'Mieszane grzyby']),
      dish('Spinaci e patate al vapore', 5, ['', 'Steamed spinach and potatoes', 'Gedämpfter Spinat und Kartoffeln', 'Szpinak i ziemniaki na parze']),
    ],
  },
  {
    id: 'burger',
    title: L('Buns artigianali della casa', 'Homemade burgers', 'Hausgemachte Burger', 'Domowe burgery'),
    items: [
      dish('Il meridionale', 17, [
        'Hamburger di Angus 200 g, maionese alla ’nduja, insalata, pomodoro, provola affumicata e chips di melanzane con contorno di patate fritte',
        '200 g Angus beef burger, ’nduja mayonnaise, lettuce, tomato, smoked provola cheese and aubergine crisps served with a side of French fries',
        '200 g Angus-Rindfleisch-Burger, ’Nduja-Mayonnaise, Salat, Tomate, geräucherte Provola und Auberginenchips, dazu Pommes frites',
        'Burger z wołowiny Angus 200 g, majonez z ’ndują, sałata, pomidor, wędzona provola i chipsy z bakłażana, podawany z frytkami',
      ]),
      dish('L’alpino', 17, [
        'Hamburger di Angus 200 g, crema di patate, Fontal di Cavalese, uovo all’occhio di bue e pancetta affumicata croccante con contorno di patate fritte',
        '200 g Angus beef burger, potato cream, Fontal cheese from Cavalese, fried egg and crispy smoked pancetta served with a side of French fries',
        '200 g Angus-Rindfleisch-Burger, Kartoffelcreme, Fontal-Käse aus Cavalese, Spiegelei und knuspriger Räucherbauchspeck, dazu Pommes frites',
        'Burger z wołowiny Angus 200 g, krem ziemniaczany, ser Fontal z Cavalese, jajko sadzone i chrupiący wędzony boczek, podawany z frytkami',
      ]),
    ],
  },
  {
    id: 'bimbi',
    title: L('Menu bimbi', 'Children’s menu', 'Kindermenü', 'Menu dla dzieci'),
    compact: true,
    items: [
      dish('Penne al pomodoro o ragù', 8, ['', 'Penne pasta with tomato sauce or ragù', 'Penne mit Tomatensauce oder Ragout', 'Penne z sosem pomidorowym lub ragù']),
      dish('Spätzle con panna e speck', 8, ['', 'Spätzle with cream and speck', 'Spätzle mit Sahne und Speck', 'Spätzle ze śmietaną i speckiem']),
      dish('Nuggets e patatine', 10, ['', 'Chicken nuggets and French fries', 'Chicken Nuggets mit Pommes frites', 'Nuggetsy z kurczaka z frytkami']),
      dish('Würstel con patatine', 10, ['', 'Sausage with French fries', 'Würstchen mit Pommes frites', 'Parówki z frytkami']),
    ],
  },
  {
    id: 'tortei',
    title: L('Menu Tortei', 'Tortei menu', 'Tortei-Menü', 'Menu Tortei'),
    // Menu fisso: un prezzo per tutto, elenco delle portate.
    set: { price: 30, note: PER_PERSON_MIN2 },
    items: [
      dish('Tortei de patate', null, ['', 'Traditional Trentino potato pancake', 'Traditioneller Trentiner Kartoffelpuffer', 'Tradycyjny placek ziemniaczany z Trentino']),
      dish('Salumi della Val di Sole', null, ['', 'Selection of cured meats from Val di Sole', 'Wurstauswahl aus dem Val di Sole', 'Wędliny z Val di Sole']),
      dish('Formaggi nostrani/locali', null, ['', 'Selection of local cheeses', 'Auswahl an heimischem Käse', 'Wybór lokalnych serów']),
      dish('Puntine di maiale al forno', null, ['', 'Oven-roasted pork ribs', 'Schweinerippchen aus dem Ofen', 'Żeberka wieprzowe pieczone w piecu']),
      dish('Cavolo cappuccio', null, ['', 'Shredded cabbage', 'Weißkraut', 'Szatkowana kapusta']),
      dish('Fagioli borlotti', null, ['', 'Borlotti beans', 'Borlotti-Bohnen', 'Fasola borlotti']),
      dish('Marmellata di mirtilli rossi', null, ['', 'Lingonberry jam', 'Preiselbeermarmelade', 'Dżem z borówki brusznicy']),
      dish('Dessert a scelta', null, ['', 'Dessert of your choice', 'Dessert nach Wahl', 'Deser do wyboru']),
      dish('Acqua', null, ['', 'Water', 'Wasser', 'Woda']),
      dish('Caffè', null, ['', 'Coffee', 'Kaffee', 'Kawa']),
    ],
  },
  {
    id: 'pizze-classiche',
    title: L('Pizze classiche', 'Classic pizzas', 'Klassische Pizzen', 'Pizze klasyczne'),
    note: L('Pizze senza glutine: extra € 1,50', 'Gluten-free pizza: €1.50 extra', 'Glutenfreie Pizza: 1,50 € Aufpreis', 'Pizza bezglutenowa: dopłata 1,50 €'),
    items: [
      dish('Fornarina', 5, [
        'Focaccia alla pietra con sale Maldon, olio evo e rosmarino',
        'Stone-baked focaccia with Maldon salt, extra virgin olive oil and rosemary',
        'Focaccia vom Stein mit Maldon-Salz, nativem Olivenöl extra und Rosmarin',
        'Focaccia pieczona na kamieniu z solą Maldon, oliwą z oliwek extra virgin i rozmarynem',
      ]),
      dish('Marinara', 7, [
        'Pomodoro, aglio, origano e basilico',
        'Tomato sauce, garlic, oregano and basil',
        'Tomatensauce, Knoblauch, Oregano und Basilikum',
        'Sos pomidorowy, czosnek, oregano i bazylia',
      ]),
      dish('Margherita', 8.5, [
        'Pomodoro, fior di latte, basilico',
        'Tomato sauce, fior di latte mozzarella and basil',
        'Tomatensauce, Fior-di-latte-Mozzarella und Basilikum',
        'Sos pomidorowy, mozzarella fior di latte i bazylia',
      ]),
      dish('Capricciosa', 9.5, [
        'Pomodoro, fior di latte, prosciutto cotto, funghi champignon, carciofi',
        'Tomato sauce, fior di latte mozzarella, cooked ham, button mushrooms and artichokes',
        'Tomatensauce, Fior-di-latte-Mozzarella, Kochschinken, Champignons und Artischocken',
        'Sos pomidorowy, mozzarella fior di latte, szynka gotowana, pieczarki i karczochy',
      ]),
      dish('Salamino', 9, [
        'Pomodoro, fior di latte, salame piccante',
        'Tomato sauce, fior di latte mozzarella and spicy salami',
        'Tomatensauce, Fior-di-latte-Mozzarella und scharfe Salami',
        'Sos pomidorowy, mozzarella fior di latte i pikantne salami',
      ]),
      dish('Bufalina', 12, [
        'Pomodoro, mozzarella di bufala campana, basilico',
        'Tomato sauce, Campania buffalo mozzarella and basil',
        'Tomatensauce, Büffelmozzarella aus Kampanien und Basilikum',
        'Sos pomidorowy, mozzarella z mleka bawolego z Kampanii i bazylia',
      ]),
      dish('Napoli', 9, [
        'Pomodoro, fior di latte, acciughe, origano, basilico',
        'Tomato sauce, fior di latte mozzarella, anchovies, oregano and basil',
        'Tomatensauce, Fior-di-latte-Mozzarella, Sardellen, Oregano und Basilikum',
        'Sos pomidorowy, mozzarella fior di latte, anchois, oregano i bazylia',
      ]),
      dish('Prosciutto e funghi', 11, [
        'Pomodoro, fior di latte, prosciutto cotto e funghi',
        'Tomato sauce, fior di latte mozzarella, cooked ham and mushrooms',
        'Tomatensauce, Fior-di-latte-Mozzarella, Kochschinken und Pilze',
        'Sos pomidorowy, mozzarella fior di latte, szynka gotowana i grzyby',
      ]),
      dish('Crudo', 9.5, [
        'Pomodoro, fior di latte, crudo di Parma',
        'Tomato sauce, fior di latte mozzarella and Parma cured ham',
        'Tomatensauce, Fior-di-latte-Mozzarella und Parmaschinken',
        'Sos pomidorowy, mozzarella fior di latte i szynka parmeńska',
      ]),
      dish('4 formaggi', 9.5, [
        'Fior di latte, ricotta, provola affumicata, gorgonzola, Casolet, grana',
        'Fior di latte mozzarella, ricotta, smoked provola, Gorgonzola, Casolet and Grana cheese',
        'Fior-di-latte-Mozzarella, Ricotta, geräucherte Provola, Gorgonzola, Casolet und Grana',
        'Mozzarella fior di latte, ricotta, wędzona provola, gorgonzola, Casolet i Grana',
      ]),
      dish('4 stagioni', 9.5, [
        'Pomodoro, fior di latte, prosciutto cotto, carciofi, peperoni, funghi champignon',
        'Tomato sauce, fior di latte mozzarella, cooked ham, artichokes, peppers and button mushrooms',
        'Tomatensauce, Fior-di-latte-Mozzarella, Kochschinken, Artischocken, Paprika und Champignons',
        'Sos pomidorowy, mozzarella fior di latte, szynka gotowana, karczochy, papryka i pieczarki',
      ]),
      dish('Salsiccia', 9, [
        'Pomodoro, fior di latte, salsiccia',
        'Tomato sauce, fior di latte mozzarella and Italian sausage',
        'Tomatensauce, Fior-di-latte-Mozzarella und italienische Salsiccia',
        'Sos pomidorowy, mozzarella fior di latte i włoska kiełbasa salsiccia',
      ]),
      dish('Salsiccia e friarielli', 9.5, [
        'Fior di latte, friarielli, salsiccia, provola affumicata',
        'Fior di latte mozzarella, friarielli greens, Italian sausage and smoked provola',
        'Fior-di-latte-Mozzarella, Friarielli (Stängelkohl), Salsiccia und geräucherte Provola',
        'Mozzarella fior di latte, friarielli (liście rzepy), salsiccia i wędzona provola',
      ]),
      dish('Viennese', 10, [
        'Pomodoro, fior di latte, würstel',
        'Tomato sauce, fior di latte mozzarella and frankfurters',
        'Tomatensauce, Fior-di-latte-Mozzarella und Würstel',
        'Sos pomidorowy, mozzarella fior di latte i parówki',
      ]),
      dish('L’estiva', 13.5, [
        'Pomodoro, fuori cottura: rucola, stracciatella di burrata, crudo di Parma, basilico, olio evo',
        'Tomato sauce, topped after baking with rocket, burrata stracciatella, Parma cured ham, basil and extra virgin olive oil',
        'Tomatensauce, nach dem Backen: Rucola, Burrata-Stracciatella, Parmaschinken, Basilikum und natives Olivenöl extra',
        'Sos pomidorowy, po upieczeniu: rukola, stracciatella z burraty, szynka parmeńska, bazylia i oliwa z oliwek extra virgin',
      ]),
      dish('Vegetariana', 10.5, [
        'Pomodoro, fior di latte, melanzane, peperoni, zucchine, friarielli, basilico',
        'Tomato sauce, fior di latte mozzarella, aubergines, peppers, courgettes, friarielli greens and basil',
        'Tomatensauce, Fior-di-latte-Mozzarella, Auberginen, Paprika, Zucchini, Friarielli und Basilikum',
        'Sos pomidorowy, mozzarella fior di latte, bakłażan, papryka, cukinia, friarielli i bazylia',
      ]),
      dish('Provola patate e pancetta', 11.5, [
        'Fior di latte, crema di patate, provola fresca affumicata, pancetta, pepe',
        'Fior di latte mozzarella, potato cream, fresh smoked provola, pancetta and black pepper',
        'Fior-di-latte-Mozzarella, Kartoffelcreme, frische geräucherte Provola, Pancetta und Pfeffer',
        'Mozzarella fior di latte, krem ziemniaczany, świeża wędzona provola, pancetta i pieprz',
      ]),
      dish('Provola e pepe', 12.5, [
        'Pomodoro, fior di latte, provola fresca affumicata, pepe',
        'Tomato sauce, fior di latte mozzarella, fresh smoked provola and black pepper',
        'Tomatensauce, Fior-di-latte-Mozzarella, frische geräucherte Provola und Pfeffer',
        'Sos pomidorowy, mozzarella fior di latte, świeża wędzona provola i pieprz',
      ]),
      dish('La Campana', 13, [
        'Pomodoro, fuori cottura: bufala campana, rucola, pomodorini gialli e rossi, origano, basilico, olio evo',
        'Tomato sauce, topped after baking with Campania buffalo mozzarella, rocket, yellow and red cherry tomatoes, oregano, basil and extra virgin olive oil',
        'Tomatensauce, nach dem Backen: Büffelmozzarella aus Kampanien, Rucola, gelbe und rote Kirschtomaten, Oregano, Basilikum und natives Olivenöl extra',
        'Sos pomidorowy, po upieczeniu: mozzarella bawola z Kampanii, rukola, żółte i czerwone pomidorki, oregano, bazylia i oliwa z oliwek extra virgin',
      ]),
      dish('Trentina', 13, [
        'Pomodoro, fior di latte, carne salada, funghi porcini, scaglie di grana, olio evo',
        'Tomato sauce, fior di latte mozzarella, carne salada, porcini mushrooms, Grana cheese shavings and extra virgin olive oil',
        'Tomatensauce, Fior-di-latte-Mozzarella, Carne salada (Trentiner Pökelrindfleisch), Steinpilze, Grana-Späne und natives Olivenöl extra',
        'Sos pomidorowy, mozzarella fior di latte, carne salada (peklowana wołowina z Trentino), borowiki, płatki sera Grana i oliwa z oliwek extra virgin',
      ]),
      dish('Val di Sole', 13, [
        'Fior di latte, mele, Casolet, speck, noci tostate',
        'Fior di latte mozzarella, apples, Casolet cheese, speck and toasted walnuts',
        'Fior-di-latte-Mozzarella, Äpfel, Casolet-Käse, Speck und geröstete Walnüsse',
        'Mozzarella fior di latte, jabłka, ser Casolet, speck i prażone orzechy włoskie',
      ]),
    ],
  },
  {
    id: 'ripieni',
    title: L('I nostri ripieni', 'Our calzoni', 'Unsere gefüllten Pizzen', 'Nasze pizze nadziewane'),
    items: [
      dish('Calzone Bella Napoli', 10.5, [
        'Pomodoro, prosciutto cotto, salame dolce, provola affumicata, ricotta, basilico, parmigiano',
        'Tomato, cooked ham, mild salami, smoked provola, ricotta, basil and Parmesan',
        'Tomate, Kochschinken, milde Salami, geräucherte Provola, Ricotta, Basilikum und Parmesan',
        'Pomidor, szynka gotowana, łagodne salami, wędzona provola, ricotta, bazylia i parmezan',
      ]),
      dish('Calzone Calabrese', 10.5, [
        'Provola affumicata, salsiccia, ’nduja, fior di latte, basilico, pecorino',
        'Smoked provola, sausage, ’nduja, fior di latte mozzarella, basil and pecorino',
        'Geräucherte Provola, Salsiccia, ’Nduja, Fior-di-latte-Mozzarella, Basilikum und Pecorino',
        'Wędzona provola, salsiccia, ’nduja, mozzarella fior di latte, bazylia i pecorino',
      ]),
    ],
  },
  {
    id: 'pizze-speciali',
    title: L('Pizze speciali', 'Special pizzas', 'Spezialpizzen', 'Pizze specjalne'),
    note: L('Pizze senza glutine: extra € 1,50', 'Gluten-free pizza: €1.50 extra', 'Glutenfreie Pizza: 1,50 € Aufpreis', 'Pizza bezglutenowa: dopłata 1,50 €'),
    items: [
      dish('La tonno e cipolla d’autore', 11, [
        'Filetto di pomodoro, fior di latte, basilico, cipolla caramellata, filetto di tonno',
        'Tomato fillets, fior di latte mozzarella, basil, caramelised onion and tuna fillet',
        'Tomatenfilets, Fior-di-latte-Mozzarella, Basilikum, karamellisierte Zwiebeln und Thunfischfilet',
        'Filety pomidorowe, mozzarella fior di latte, bazylia, karmelizowana cebula i filet z tuńczyka',
      ]),
      dish('Il sud in montagna', 13.5, [
        'Fior di latte, friarielli alla napoletana, gorgonzola, ’nduja calabrese, nocciole tostate',
        'Fior di latte mozzarella, Neapolitan-style friarielli greens, Gorgonzola, Calabrian ’nduja and toasted hazelnuts',
        'Fior-di-latte-Mozzarella, Friarielli nach neapolitanischer Art, Gorgonzola, kalabrische ’Nduja und geröstete Haselnüsse',
        'Mozzarella fior di latte, friarielli po neapolitańsku, gorgonzola, kalabryjska ’nduja i prażone orzechy laskowe',
      ]),
      dish('La puttanesca rivisitata', 13.5, [
        'Vellutata di datterino giallo, pomodorini in confit, fior di latte, olive nere, acciughe, fior di cappero, aglio, peperoncino, basilico, origano',
        'Yellow cherry tomato cream, confit cherry tomatoes, fior di latte mozzarella, black olives, anchovies, caper flowers, garlic, chilli, basil and oregano',
        'Creme aus gelben Datteltomaten, confierte Kirschtomaten, Fior-di-latte-Mozzarella, schwarze Oliven, Sardellen, Kapernblüten, Knoblauch, Chili, Basilikum und Oregano',
        'Krem z żółtych pomidorków daktylowych, konfitowane pomidorki, mozzarella fior di latte, czarne oliwki, anchois, kwiaty kaparów, czosnek, papryczka chili, bazylia i oregano',
      ]),
      dish('La delicata', 13.5, [
        'Vellutata di zucchine, Trentingrana, bresaola, ricotta al limone, erba cipollina, olio evo',
        'Zucchini cream, Trentingrana cheese, bresaola, lemon ricotta, chives and extra virgin olive oil',
        'Zucchinicreme, Trentingrana, Bresaola, Zitronen-Ricotta, Schnittlauch und natives Olivenöl extra',
        'Krem z cukinii, ser Trentingrana, bresaola, ricotta cytrynowa, szczypiorek i oliwa z oliwek extra virgin',
      ]),
      dish('Il bosco in Val di Sole', 13.5, [
        'Fior di latte, finferli trifolati, gorgonzola, pancetta affumicata',
        'Fior di latte mozzarella, sautéed chanterelle mushrooms, Gorgonzola and smoked pancetta',
        'Fior-di-latte-Mozzarella, gebratene Pfifferlinge, Gorgonzola und Räucherbauchspeck',
        'Mozzarella fior di latte, duszone kurki, gorgonzola i wędzony boczek',
      ]),
      dish('Val Meledrio', 13.5, [
        'Fior di latte, ricotta, speck infornato, miele di castagno, noci',
        'Fior di latte mozzarella, ricotta, oven-baked speck, chestnut honey and walnuts',
        'Fior-di-latte-Mozzarella, Ricotta, im Ofen gebackener Speck, Kastanienhonig und Walnüsse',
        'Mozzarella fior di latte, ricotta, zapiekany speck, miód kasztanowy i orzechy włoskie',
      ]),
      dish('La 4 pomodori', 13.5, [
        'Marinara – crema di datterino giallo, pomodoro e bufala – salsa di pomodoro, burrata e acciughe – crema di datterino giallo, provola affumicata e pomodorini confit, basilico e origano',
        'Marinara – yellow datterino tomato cream, tomato and buffalo mozzarella – tomato, burrata cheese and anchovies – yellow datterino tomato cream, smoked provola cheese, confit cherry tomatoes, fresh basil and oregano',
        'Marinara – Creme aus gelben Datteltomaten, Tomate und Büffelmozzarella – Tomatensauce, Burrata und Sardellen – Creme aus gelben Datteltomaten, geräucherte Provola und confierte Kirschtomaten, Basilikum und Oregano',
        'Marinara – krem z żółtych pomidorków daktylowych, pomidor i mozzarella bawola – sos pomidorowy, burrata i anchois – krem z żółtych pomidorków daktylowych, wędzona provola i konfitowane pomidorki, bazylia i oregano',
      ]),
      dish('L’indiavolata', 14, [
        'Vellutata di datterino giallo, fior di latte, olive nere, pomodorini confit, ’nduja calabrese, provola affumicata, cipolla rossa caramellata',
        'Yellow cherry tomato cream, fior di latte mozzarella, black olives, confit cherry tomatoes, Calabrian ’nduja, smoked provola and caramelised red onion',
        'Creme aus gelben Datteltomaten, Fior-di-latte-Mozzarella, schwarze Oliven, confierte Kirschtomaten, kalabrische ’Nduja, geräucherte Provola und karamellisierte rote Zwiebeln',
        'Krem z żółtych pomidorków daktylowych, mozzarella fior di latte, czarne oliwki, konfitowane pomidorki, kalabryjska ’nduja, wędzona provola i karmelizowana czerwona cebula',
      ]),
      dish('La solandra', 14, [
        'Crema di patate, Casolet, funghi porcini, fiori di finocchio selvatico, pancetta affumicata croccante, pepe nero',
        'Potato cream, Casolet cheese, porcini mushrooms, wild fennel flowers, crispy smoked pancetta and black pepper',
        'Kartoffelcreme, Casolet-Käse, Steinpilze, Blüten von wildem Fenchel, knuspriger Räucherbauchspeck und schwarzer Pfeffer',
        'Krem ziemniaczany, ser Casolet, borowiki, kwiaty dzikiego kopru włoskiego, chrupiący wędzony boczek i czarny pieprz',
      ]),
      dish('Da Bologna a Bronte', 13.5, [
        'Fior di latte, pesto di pistacchio, stracciatella di burrata, mortadella, granella di pistacchio',
        'Fior di latte mozzarella, pistachio pesto, burrata stracciatella, mortadella and chopped pistachios',
        'Fior-di-latte-Mozzarella, Pistazienpesto, Burrata-Stracciatella, Mortadella und gehackte Pistazien',
        'Mozzarella fior di latte, pesto pistacjowe, stracciatella z burraty, mortadela i siekane pistacje',
      ]),
      dish('La deliziosa', 14, [
        'Zucchine alla griglia, fior di latte, salmone affumicato, stracciatella di burrata, semi di sesamo',
        'Grilled courgettes, fior di latte mozzarella, smoked salmon, burrata stracciatella and sesame seeds',
        'Gegrillte Zucchini, Fior-di-latte-Mozzarella, Räucherlachs, Burrata-Stracciatella und Sesam',
        'Grillowana cukinia, mozzarella fior di latte, wędzony łosoś, stracciatella z burraty i sezam',
      ]),
    ],
  },
];

// Bevande: nome per lingua (stringa = uguale in tutte), prezzo, descrizione facoltativa.
const drink = (name, price, d) => ({ name: typeof name === 'string' ? L(name, name, name, name) : name, price, d });

export const DRINKS = {
  id: 'bevande',
  title: L('Bevande', 'Drinks', 'Getränke', 'Napoje'),
  groups: [
    {
      title: L('Caffetteria', 'Coffee and tea', 'Kaffee und Tee', 'Kawa i herbata'),
      items: [
        drink(L('Caffè', 'Espresso', 'Espresso', 'Espresso'), 1.4),
        drink(L('Caffè doppio', 'Double espresso', 'Doppelter Espresso', 'Podwójne espresso'), 2.5),
        drink(L('Caffè macchiato', 'Espresso macchiato', 'Espresso macchiato', 'Espresso macchiato'), 1.5),
        drink(L('Caffè decaffeinato', 'Decaf espresso', 'Entkoffeinierter Espresso', 'Espresso bezkofeinowe'), 1.7),
        drink(L('Caffè corretto', 'Caffè corretto (espresso with a dash of spirit)', 'Caffè corretto (Espresso mit einem Schuss Schnaps)', 'Caffè corretto (espresso z dodatkiem alkoholu)'), 2),
        drink(L('Orzo piccolo', 'Barley coffee, small', 'Gerstenkaffee, klein', 'Kawa zbożowa, mała'), 1.7),
        drink(L('Orzo grande', 'Barley coffee, large', 'Gerstenkaffee, groß', 'Kawa zbożowa, duża'), 2),
        drink('Cappuccino', 2),
        drink(L('Latte caldo/freddo', 'Hot/cold milk', 'Milch warm/kalt', 'Mleko ciepłe/zimne'), 1.8),
        drink('Latte macchiato', 2.5),
        drink(L('Tè/tisana', 'Tea/herbal tea', 'Tee/Kräutertee', 'Herbata/herbatka ziołowa'), 3),
        drink(L('Caffè americano', 'Americano', 'Caffè Americano', 'Kawa americano'), 2),
        drink(L('Ginseng piccolo', 'Ginseng coffee, small', 'Ginseng-Kaffee, klein', 'Kawa z żeń-szeniem, mała'), 1.7),
        drink(L('Ginseng grande', 'Ginseng coffee, large', 'Ginseng-Kaffee, groß', 'Kawa z żeń-szeniem, duża'), 2),
        drink('Bombardino', 4.5),
      ],
    },
    {
      title: L('Bibite', 'Soft drinks', 'Alkoholfreie Getränke', 'Napoje bezalkoholowe'),
      items: [
        drink(L('Succo di frutta', 'Fruit juice', 'Fruchtsaft', 'Sok owocowy'), 3.5),
        drink('Coca-Cola', 4),
        drink('Coca-Cola Zero', 4),
        drink('Fanta', 4),
        drink('Lemon Soda', 3.5),
        drink(L('Estathè limone', 'Estathè lemon iced tea', 'Estathè Eistee Zitrone', 'Estathè mrożona herbata cytrynowa'), 3.5),
        drink(L('Estathè pesca', 'Estathè peach iced tea', 'Estathè Eistee Pfirsich', 'Estathè mrożona herbata brzoskwiniowa'), 3.5),
        drink(L('Acqua 0,75 l', 'Water 0.75 l', 'Wasser 0,75 l', 'Woda 0,75 l'), 4),
        drink(L('Acqua + sciroppo', 'Water with syrup', 'Wasser mit Sirup', 'Woda z syropem'), 2),
      ],
    },
    {
      title: L('Birre', 'Beers', 'Biere', 'Piwa'),
      items: [
        drink(L('Krombacher bionda 0,20 l', 'Krombacher lager 0.20 l', 'Krombacher hell 0,20 l', 'Krombacher jasne 0,20 l'), 4),
        drink(L('Krombacher bionda 0,40 l', 'Krombacher lager 0.40 l', 'Krombacher hell 0,40 l', 'Krombacher jasne 0,40 l'), 6),
        drink(L('Kwak rossa 0,25 l', 'Kwak amber 0.25 l', 'Kwak bernsteinfarben 0,25 l', 'Kwak bursztynowe 0,25 l'), 4.5),
        drink(L('Grevensteiner non filtrata 0,30 l', 'Grevensteiner unfiltered 0.30 l', 'Grevensteiner naturtrüb 0,30 l', 'Grevensteiner niefiltrowane 0,30 l'), 5),
        drink(L('Birra zero alcol 0,33 l', 'Alcohol-free beer 0.33 l', 'Alkoholfreies Bier 0,33 l', 'Piwo bezalkoholowe 0,33 l'), 4),
        drink(L('Birra alla spina a rotazione 0,20 l', 'Rotating draught beer 0.20 l', 'Wechselndes Fassbier 0,20 l', 'Rotacyjne piwo z beczki 0,20 l'), 4),
        drink(L('Birra alla spina a rotazione 0,40 l', 'Rotating draught beer 0.40 l', 'Wechselndes Fassbier 0,40 l', 'Rotacyjne piwo z beczki 0,40 l'), 6),
      ],
      note: L('La spina del momento: chiedi al cameriere.', 'Draught beer of the moment: ask your waiter.', 'Das aktuelle Fassbier: Fragen Sie unser Personal.', 'Aktualne piwo z beczki: zapytaj kelnera.'),
    },
    {
      title: L('Aperitivi alcolici/analcolici', 'Aperitifs, alcoholic and alcohol-free', 'Aperitifs mit und ohne Alkohol', 'Aperitify alkoholowe i bezalkoholowe'),
      items: [
        drink(L('Crodino / bitter rosso', 'Crodino / red bitter', 'Crodino / roter Bitter', 'Crodino / czerwony bitter'), 3.5),
        drink(L('Tonica', 'Tonic water', 'Tonic Water', 'Tonik'), 3.5),
        drink('Aperol Spritz', 5.5),
        drink('Campari Spritz', 6),
        drink('Hugo Spritz', 5.5),
        drink('Negroni', 9),
        drink(L('Calice Prosecco', 'Glass of Prosecco', 'Glas Prosecco', 'Kieliszek Prosecco'), 5),
        drink(L('Calice vino della casa rosso', 'Glass of house red wine', 'Glas Hauswein rot', 'Kieliszek czerwonego wina domowego'), 4),
        drink(L('Calice bianco', 'Glass of white wine', 'Glas Weißwein', 'Kieliszek białego wina'), 4.5),
        drink(L('Calice rosso', 'Glass of red wine', 'Glas Rotwein', 'Kieliszek czerwonego wina'), 4.5),
      ],
    },
    {
      title: L('Vino della casa', 'House wine', 'Hauswein', 'Wino domowe'),
      items: [
        drink(L('0,25 l', '0.25 l', '0,25 l', '0,25 l'), 3),
        drink(L('0,50 l', '0.50 l', '0,50 l', '0,50 l'), 6),
        drink('1 l', 9.5),
      ],
    },
    {
      title: L('Gin tonic / lemon', 'Gin and tonic / lemon', 'Gin Tonic / Lemon', 'Gin z tonikiem / lemon'),
      items: [
        drink('Hendrick’s', 11, L('Ginepro, rosa, cetriolo e note floreali', 'Juniper, rose, cucumber and floral notes', 'Wacholder, Rose, Gurke und florale Noten', 'Jałowiec, róża, ogórek i nuty kwiatowe')),
        drink('Gin Mare', 11, L('Olive Arbequina, rosmarino, basilico e timo', 'Arbequina olives, rosemary, basil and thyme', 'Arbequina-Oliven, Rosmarin, Basilikum und Thymian', 'Oliwki Arbequina, rozmaryn, bazylia i tymianek')),
        drink('Malfy Gin Rosa', 10, L('Pompelmo rosa siciliano, ginepro e limone italiano', 'Sicilian pink grapefruit, juniper and Italian lemon', 'Sizilianische rosa Grapefruit, Wacholder und italienische Zitrone', 'Sycylijski różowy grejpfrut, jałowiec i włoska cytryna')),
      ],
    },
    {
      title: L('Distillati e liquori', 'Spirits and liqueurs', 'Spirituosen und Liköre', 'Alkohole i likiery'),
      items: [
        drink(L('Amari e liquori', 'Amari and liqueurs', 'Amari und Liköre', 'Amari i likiery'), 4.5),
        drink(L('Grappa bianca/aromatizzata', 'Grappa, clear or flavoured', 'Grappa, klar oder aromatisiert', 'Grappa biała lub aromatyzowana'), 5),
        drink(L('Grappa barricata', 'Barrel-aged grappa', 'Im Barrique gereifte Grappa', 'Grappa leżakowana w beczce'), 5.5),
      ],
    },
  ],
};

// Prezzo nel formato della lingua: IT come nel menu stampato (€ 16,00), le altre con Intl.
export function price(n, lang) {
  if (lang === 'it') return '€ ' + n.toFixed(2).replace('.', ',');
  const locale = { en: 'en-GB', de: 'de-DE', pl: 'pl-PL' }[lang];
  return new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' }).format(n);
}
