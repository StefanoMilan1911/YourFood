/* Alimenti comuni, valori ogni 100 g (o 100 ml) di parte edibile.
   Riga: [parte, cottura, kcal, proteine, carboidrati, grassi, fibre, flag]
   Riga lunga: [..., fibre, flag, g, extra] con extra = [[nome,valore,unita],...] (es. zuccheri, ferro).
   g = quantita' di default in g/ml (es. un panino intero). flag 's' = valore STIMATO da me (friggitrice ad aria, olio aggiunto, impanature): controllalo.
   Gli altri valori sono quelli che ricordo dalle tabelle USDA e CREA: vanno comunque verificati. */
const COMMON=[];
(function(){
const PR='Prodotti con etichetta',FF='Fast food',SA='Salse e condimenti',C='Carne',P='Pesce',U='Uova e latticini',G='Cereali e patate',L='Legumi',V='Verdure',R='Frutta',A='Altro';
const cr='crudo',pia='alla piastra',fo='al forno',bo='bollito',ar='in friggitrice ad aria',pa='in padella con olio',fr='fritto impanato',ct='cotto';
function F(n,cat,un,rows,tip){COMMON.push({id:'c'+COMMON.length,n,cat,un,tip:tip||'',v:rows.map(r=>({cut:r[0],how:r[1],k:r[2],p:r[3],c:r[4],f:r[5],fib:r[6]||0,est:r[7]==='s',g:r[8]||0,x:(r[9]||[]).map(e=>({n:e[0],v:e[1],u:e[2]}))}))});}
/* Prodotti con etichetta: valori ogni 100 g letti dalla confezione (non stimati) */
const LAB='Valori letti dall\'etichetta della confezione.';
F('Riso parboiled (da crudo)',PR,'g',[['','',350,7,77,1.1,2,'',80,[['Zuccheri',0.4,'g'],['Grassi saturi',0.3,'g'],['Sale',0.01,'g']]]],LAB+' Peso da crudo, porzione 80 g (circa 12 porzioni nella confezione).');
F('Quinoa bianca Pedon (secca)',PR,'g',[['','',342,12,57,5.8,6.8,'',70,[['Zuccheri',3.5,'g'],['Grassi saturi',0.8,'g'],['Sale',0.05,'g']]]],LAB+' Peso da secca. Porzione di partenza 70 g: è una mia stima (sulla confezione 200 g bastano per 3 persone). Cotta in pentola, 1 parte di quinoa e 2 di acqua, assorbe l\'acqua e pesa circa 2,5-3 volte di più.');
F('Pane integrale a fette',PR,'g',[['','',257,9.2,41.3,4.4,7.2,'',25,[['Zuccheri',6.6,'g'],['Grassi saturi',0.6,'g'],['Sale',1.34,'g']]]],LAB+' Una fetta pesa 25 g (la confezione ne contiene 16).');
F('Briosche croissant Balconi',PR,'g',[['','',402,9,51,18,0,'',40,[['Zuccheri',14,'g'],['Grassi saturi',9.4,'g'],['Sale',1.12,'g']]]],LAB+' Un croissant pesa circa 40 g (9 nella confezione). La fibra non è indicata.');
F('Passata Mutti',PR,'g',[['','',36,1.6,5.1,0.5,0,'',100,[['Zuccheri',4.5,'g'],['Grassi saturi',0.1,'g'],['Sale',0.5,'g']]]],LAB+' Grassi e saturi sono scritti come "meno di 0,5 g" e "meno di 0,1 g": ho messo il massimo. La fibra non è indicata.');
F('Fagioli occhio Colfiorito (secchi)',PR,'g',[['','',336,23.5,60,1.3,10.6,'',50,[['Zuccheri',6.9,'g'],['Grassi saturi',0.3,'g'],['Sale',0.04,'g'],['Ferro',8.27,'mg'],['Fosforo',424,'mg']]]],LAB+' Peso da secchi, porzione 50 g. Una volta cotti pesano molto di più e i valori per 100 g sono più bassi.');
F('Lenticchie verdi Esselunga (secche)',PR,'g',[['','',334,25,49,1.6,12,'',70,[['Zuccheri',1.1,'g'],['Grassi saturi',0.3,'g'],['Sale',0.03,'g'],['Vitamina B1',0.5,'mg'],['Ferro',5.8,'mg'],['Fosforo',334,'mg'],['Magnesio',98,'mg']]]],LAB+' Peso da secche, porzione 70 g. Cotte pesano molto di più: per le cotte usa "Lenticchie, cotte" in Legumi.');
F('Ceci in scatola (sgocciolati)',PR,'g',[['','',125,6.7,16.8,2.2,5.8,'',100,[['Zuccheri',0.7,'g'],['Grassi saturi',0.3,'g'],['Sale',0.8,'g']]]],LAB+' Valori per 100 g di prodotto sgocciolato.');
/* Carne */
F('Pollo',C,'g',[
 ['petto, senza pelle',cr,120,22.5,0,2.6],['petto, senza pelle',pia,165,31,0,3.6],['petto, senza pelle',fo,160,30,0,3.5],['petto, senza pelle',bo,151,29,0,3.2],
 ['petto, senza pelle',ar,170,32,0,3.8,0,'s'],['petto, senza pelle',pa,190,30,0,7.5,0,'s'],['petto, senza pelle',fr,255,27,9,12,0,'s'],
 ['coscia, senza pelle',cr,121,19.7,0,4.1],['coscia, senza pelle',fo,179,24.8,0,8.2],['coscia, senza pelle',pia,185,25,0,9,0,'s'],['coscia, senza pelle',ar,190,25,0,9.5,0,'s'],['coscia, senza pelle',fr,270,22,10,16,0,'s'],
 ['coscia, con pelle',cr,211,16.7,0,15.3],['coscia, con pelle',fo,225,24,0,14],['coscia, con pelle',ar,235,24,0,15,0,'s'],
 ['fuso (parte bassa della zampa), senza pelle',cr,116,20,0,3.6],['fuso (parte bassa della zampa), senza pelle',fo,155,24.2,0,5.7],
 ['fuso (parte bassa della zampa), con pelle',fo,190,24,0,9.5],['fuso (parte bassa della zampa), con pelle',ar,200,24,0,10.5,0,'s'],['fuso (parte bassa della zampa), con pelle',fr,260,20,10,15,0,'s'],
 ['ali, con pelle',cr,191,17.5,0,13],['ali, con pelle',fo,254,23.8,0,16.9],['ali, con pelle',ar,260,26,0,17,0,'s'],['ali, con pelle',fr,320,24,10,20,0,'s']
],'Peso a crudo e peso a cotto sono diversi: scegli la riga che corrisponde a come pesi.');
F('Tacchino, petto',C,'g',[['',cr,105,24,0,1],['',pia,135,30,0,1.5],['',fo,135,30,0,1],['',ar,140,31,0,1.5,0,'s'],['',fr,230,24,9,11,0,'s']]);
F('Manzo',C,'g',[
 ['fesa (magro)',cr,120,21.5,0,3.5],['fesa (magro)',pia,170,29,0,5.5],
 ['controfiletto',cr,160,21,0,8],['controfiletto',pia,215,29,0,10.5],
 ['macinato magro',cr,175,20,0,10],['macinato magro',pa,220,26,0,12.5]]);
F('Maiale, lonza',C,'g',[['',cr,140,21,0,6],['',pia,190,29,0,7.5]]);
F('Salumi',C,'g',[['bresaola','',150,32,0,2],['prosciutto crudo','',270,27,0,18],['prosciutto cotto','',215,19,0.5,15]]);
/* Pesce */
F('Salmone',P,'g',[['',cr,208,20,0,13],['',fo,206,22,0,12.4],['',pia,215,23,0,13],['',ar,215,23,0,13,0,'s'],['',pa,245,22,0,17,0,'s']]);
F('Tonno',P,'g',[['fresco',cr,110,24,0,1],['fresco',pia,140,29,0,1.5],['in scatola al naturale (sgocciolato)','',103,25.1,0,0.3],['sott\'olio (sgocciolato)','',192,25.2,0,10.1]]);
F('Merluzzo',P,'g',[['',cr,82,18,0,0.7],['',fo,105,23,0,0.9],['',bo,90,20,0,0.8],['',fr,200,16,11,10,0,'s']]);
F('Orata',P,'g',[['',cr,159,19.7,1.2,8.4],['',fo,191,23.6,1.4,10.1,0,'s'],['',pia,191,23.6,1.4,10.1,0,'s']],'Valori dell\'orata d\'allevamento (quella che si compra di solito). Orata pescata: circa 121 kcal, P 20,7, G 3,8 ogni 100 g.');
F('Gamberi',P,'g',[['',cr,85,20.1,0.2,0.5],['',ct,99,24,0.2,0.3]]);
/* Uova e latticini */
F('Uovo',U,'g',[['intero',cr,143,12.6,0.7,9.5],['intero',bo,155,13,1.1,10.6],['intero',pa,196,13.6,0.8,14.8,0,'s'],['albume',cr,52,11,0.7,0.2],['tuorlo',cr,322,16,3.6,27]],'Un uovo medio senza guscio pesa circa 50 g: l\'app parte da 1 uovo.');
F('Yogurt greco',U,'g',[['0% grassi','',59,10,3.6,0.4],['intero','',97,9,4,5]]);
F('Yogurt bianco',U,'g',[['magro','',40,4,5.5,0.2],['intero','',61,3.8,4.7,3.2]]);
F('Skyr',U,'g',[['','',63,11,4,0.2]]);
F('Latte',U,'ml',[['intero','',64,3.3,4.8,3.6],['parzialmente scremato','',46,3.4,5,1.6],['scremato','',35,3.4,5,0.1]]);
F('Ricotta vaccina',U,'g',[['','',146,8.8,3.5,10.9]]);
F('Fiocchi di latte',U,'g',[['','',98,11,3.4,4.3]]);
F('Mozzarella',U,'g',[['','',253,18,0.5,19.5]]);
F('Parmigiano',U,'g',[['','',387,33.5,0,28]]);
/* Cereali e patate */
F('Riso bianco',G,'g',[['',cr,360,7,79,0.6,1],['',bo,130,2.7,28,0.3,0.4]],'Crudo: peso da secco. Bollito: peso dopo la cottura (circa 2,5 volte il crudo).');
F('Riso integrale',G,'g',[['',cr,350,7.5,74,2.5,3.5],['',bo,123,2.7,25.6,1,1.6]]);
F('Pasta di semola',G,'g',[['',cr,350,12,72,1.5,3],['',bo,158,5.8,31,0.9,1.8]],'Crudo: peso da secca. Bollita: peso dopo la cottura (circa 2,2 volte la secca).');
F('Pasta integrale',G,'g',[['',cr,340,13,66,2.5,8],['',bo,150,6,29,1,4.5]]);
F('Patata',G,'g',[['',cr,77,2,17,0.1,2.2],['',bo,87,1.9,20,0.1,1.8],['',fo,93,2.5,21,0.1,2.2],['',ar,130,2.8,24,3,2.2,'s'],['',fr,312,3.4,41,15,3.8]]);
F('Patata dolce',G,'g',[['',cr,86,1.6,20,0.1,3],['',bo,76,1.4,18,0.1,2.5],['',fo,90,2,21,0.2,3.3],['',ar,125,2,24,3,3.3,'s']]);
F('Pane',G,'g',[['bianco','',268,8.1,59.5,0.5,3.8],['integrale','',235,9.5,42,3,6]]);
F('Fiocchi d\'avena',G,'g',[['',cr,370,13,60,7,10],['',ct,70,2.5,12,1.5,1.7]],'Cotti: in acqua, senza latte né zucchero.');
/* Legumi */
F('Ceci',L,'g',[['secchi','',364,19,61,6,17],['cotti','',164,8.9,27,2.6,7.6],['in scatola (sgocciolati)','',120,7,18,2.5,5]]);
F('Lenticchie',L,'g',[['secche','',352,25,60,1.1,11],['cotte','',116,9,20,0.4,7.9]]);
F('Fagioli',L,'g',[['cotti','',127,8.7,23,0.5,6.4],['in scatola (sgocciolati)','',90,6,14,0.5,5.5]]);
F('Tofu',L,'g',[['','',130,14,1.5,7.5,1,'s']],'Valore medio del tofu compatto che si compra in Italia (120-155 kcal): meglio leggere la tua etichetta.');
F('Tempeh',L,'g',[['','',192,20,7.6,11,0]]);
/* Verdure */
F('Broccoli',V,'g',[['',cr,34,2.8,7,0.4,2.6],['',ct,35,2.4,7.2,0.4,3.3]]);
F('Zucchine',V,'g',[['',cr,17,1.2,3.1,0.3,1],['',ct,20,1.2,3.5,0.4,1],['',pa,60,1.3,3,4.5,1,'s']]);
F('Spinaci',V,'g',[['',cr,23,2.9,3.6,0.4,2.2],['',ct,23,3,3.8,0.3,2.4]]);
F('Carote',V,'g',[['',cr,41,0.9,9.6,0.2,2.8],['',ct,35,0.8,8.2,0.2,3]]);
F('Pomodori',V,'g',[['','',18,0.9,3.9,0.2,1.2]]);
F('Insalata',V,'g',[['','',15,1.4,2.9,0.2,1.3]]);
F('Funghi champignon',V,'g',[['',cr,22,3.1,3.3,0.3,1]]);
F('Peperoni',V,'g',[['',cr,31,1,6,0.3,2.1]]);
/* Frutta */
F('Banana',R,'g',[['','',89,1.1,22.8,0.3,2.6]],'Peso della parte edibile, senza buccia.');
F('Mela',R,'g',[['','',52,0.3,13.8,0.2,2.4]]);
F('Pera',R,'g',[['','',57,0.4,15,0.1,3.1]]);
F('Arancia',R,'g',[['','',47,0.9,11.8,0.1,2.4]]);
F('Uva',R,'g',[['','',69,0.7,18,0.2,0.9]]);
F('Fragole',R,'g',[['','',32,0.7,7.7,0.3,2]]);
F('Mirtilli',R,'g',[['','',57,0.7,14.5,0.3,2.4]]);
F('Avocado',R,'g',[['','',160,2,8.5,14.7,6.7]]);
/* Frutta in piu' */
F('Kiwi',R,'g',[['verde','',61,1.1,14.7,0.5,3,'',75],['giallo','',60,1.2,14,0.3,1.4,'',75]],'Un kiwi medio senza buccia pesa circa 75 g.');
F('Ananas',R,'g',[['','',50,0.5,13,0.1,1.4]]);
F('Anguria',R,'g',[['','',30,0.6,7.6,0.2,0.4]]);
F('Melone',R,'g',[['','',34,0.8,8,0.2,0.9]]);
F('Pesca',R,'g',[['','',39,0.9,9.5,0.3,1.5]]);
F('Albicocche',R,'g',[['','',48,1.4,11,0.4,2]]);
F('Ciliegie',R,'g',[['','',63,1,16,0.2,2.1]]);
F('Clementine',R,'g',[['','',47,0.9,12,0.2,1.7]]);
F('Fichi',R,'g',[['','',74,0.8,19,0.3,2.9]]);
/* Fast food: valori medi STIMATI da me, vedi nota */
const FFN='Valori medi stimati da me. Le catene pubblicano i valori ufficiali sul loro sito: se vuoi precisione usa quelli (Salva tra i miei).';
F('Kebab',FF,'g',[
 ['panino con carne, insalata e salsa','',236,13,20,11.5,1.5,'s',350],
 ['durum (rotolo)','',236,14,19,11.5,1.5,'s',350],
 ['piatto senza pane (carne, insalata, salsa)','',230,13,5,17.5,1,'s',250],
 ['solo carne','',272,21,2,20,0,'s',150]],'Panino e durum intero: circa 350 g. La salsa cambia molto il risultato. '+FFN);
F('McDonald\'s',FF,'g',[
 ['Big Mac','',234,12,19,13.5,1.5,'s',215],
 ['Cheeseburger','',252,13.5,28,10.5,1.5,'s',119],
 ['Hamburger','',250,13,30,9,1.5,'s',100],
 ['McChicken','',270,12,24,14,1.5,'s',150],
 ['McNuggets (6 pezzi)','',270,16,17,16,1,'s',100],
 ['patatine piccole','',297,3.5,38,14.5,3,'s',80],
 ['patatine medie','',297,3.5,38,14.5,3,'s',114],
 ['patatine grandi','',297,3.5,38,14.5,3,'s',150]],'La quantità è già impostata sul peso di un prodotto intero. '+FFN);
F('Pizza margherita',FF,'g',[['','',266,11,33,10,2,'s',300]],'Una pizza intera da pizzeria pesa circa 300 g di impasto e condimento. Stima mia.');
F('Coca-Cola',FF,'ml',[['normale','',42,0,10.6,0,0,'',330],['zero','',0.3,0,0,0,0,'',330]],'Una lattina è 330 ml.');
F('Succo d\'arancia',FF,'ml',[['','',45,0.7,10,0.2,0.2,'',200]]);
F('Birra',FF,'ml',[['','',43,0.5,3.6,0,0,'',330]],'Valore tipico di una birra chiara da 4,5-5%. Contiene anche alcol, che fa circa 7 kcal per grammo.');
/* Salse e condimenti */
const SAN='Si misura a cucchiai: un cucchiaio sono circa 15 g, un cucchiaino circa 5 g. Meglio pesarla una volta per farti un riferimento.';
F('Maionese',SA,'g',[['classica','',685,1.1,1.5,75,0,'',15],['light','',297,1,8,29,0,'s',15]],SAN+' Un cucchiaio di maionese classica vale circa 100 kcal.');
F('Ketchup',SA,'g',[['','',100,1.2,24,0.1,0.3,'',15]],SAN);
F('Senape',SA,'g',[['','',70,4,6,4,2,'s',10]],SAN);
F('Salsa yogurt e aglio (kebab)',SA,'g',[['','',150,2,6,13,0,'s',30]],'Stima mia: dipende da come è fatta (yogurt, maionese, olio). '+SAN);
F('Pesto genovese',SA,'g',[['','',450,5,4,46,1.5,'',20]],SAN);
F('Hummus',SA,'g',[['','',232,8,14,16,6,'',30]],SAN);
F('Burro',SA,'g',[['','',741,0.8,0,82,0,'',10]],'Una noce di burro sono circa 10 g.');
/* Altro */
F('Mandorle',A,'g',[['','',579,21,22,50,12]]);
F('Noci',A,'g',[['','',654,15,14,65,6.7]]);
F('Arachidi',A,'g',[['','',567,26,16,49,8.5]]);
F('Burro di arachidi',A,'g',[['','',588,25,20,50,6]]);
F('Olio extravergine d\'oliva',A,'g',[['','',900,0,0,100,0]],'Un cucchiaio sono circa 13 g.');
F('Cioccolato fondente 70%',A,'g',[['','',598,7.8,46,43,11]]);
F('Miele',A,'g',[['','',304,0.3,82,0,0]]);
F('Zucchero',A,'g',[['bianco','',387,0,100,0,0,'',5],['di canna','',380,0,98,0,0,'',5]],'Un cucchiaino colmo è circa 5 g, un cucchiaio circa 15 g.');
F('Caffè',A,'ml',[['espresso','',9,0.1,1.7,0.2,0,'',30],['filtro / americano','',1,0.1,0,0,0,'',200]],'Senza zucchero. Aggiungilo quando scegli la bevanda.');
F('Tè',A,'ml',[['','',1,0,0.3,0,0,'',200]],'Infuso senza zucchero né latte.');
F('Proteine in polvere (whey)',A,'g',[['valori tipici','',380,80,6,5,0,'s']],'Cambia molto da marca a marca: meglio usare l\'etichetta del tuo barattolo.');

/* Quantita' di partenza tipiche (g o ml, come lo mangi): sono MIE stime, l'app lo avvisa. Test = testo cercato dentro "parte cottura". */
/* Aggiunti su richiesta (pranzi di tutti i giorni) */
F("Piselli",V,'g',[
 ["",cr,81,5.4,14.4,0.4,5.7,'',80],
 ["",bo,84,5.4,15.6,0.2,5.5,'',80]
],"");
F("Cipolla",V,'g',[
 ["",cr,40,1.1,9.3,0.1,1.7,'',100],
 ["",ct,44,1.4,10.2,0.2,1.4,'',100]
],"");
F("Cipollotto",V,'g',[
 ["",cr,32,1.8,7.3,0.2,2.6,'',40]
],"Cipolla verde con parte bianca e verde.");
F("Trippa (mondongo)",C,'g',[
 ["",cr,85,12.1,0.0,3.7,0.0,'',150],
 ["",ct,94,11.7,2.0,4.0,0.0,'',150]
],"Mondongo è la trippa di manzo. Il valore cotto è quello della trippa lessata, senza il resto della zuppa.");
F("Vitello",C,'g',[
 ["fesa (magro)",cr,107,21.3,0.0,1.8,0.0,'',120],
 ["fesa (magro)",pia,151,31.9,0.0,2.6,0.0,'',120],
 ["fesa (magro)",pa,183,33.2,0.0,4.6,0.0,'',120],
 ["lombata (magro)",cr,114,21.9,0.0,2.9,0.0,'',120],
 ["lombata (magro)",fo,175,26.3,0.0,6.9,0.0,'',120]
],"Peso a crudo e a cotto sono diversi: scegli la riga come pesi.");
F("Cotoletta",C,'g',[
 ["di vitello, impanata",pa,238,27.3,9.9,9.2,0.3,'',120],
 ["di vitello, impanata",ar,215,28,10,6.5,0,'s',120],
 ["di pollo, impanata",pa,255,27,9,12,0,'s',120],
 ["di maiale, impanata",pa,260,24,10,13,0,'s',120]
],"Impanata e fritta (alla milanese). Il valore di vitello è USDA (vitello impanato in padella); pollo e maiale e la friggitrice ad aria sono mie stime. Con più olio o burro le calorie salgono.");
F("Cordon bleu",C,'g',[
 ["",pa,265,17,12,16,0,'s',150],
 ["",fo,245,18,12,14,0,'s',150]
],"Pollo o maiale impanato con prosciutto e formaggio. Valore stimato da me: varia molto tra marche e casa, controlla l'etichetta se è confezionato.");
F("Maiale",C,'g',[
 ["macinato",cr,263,16.9,0.0,21.2,0.0,'',120],
 ["macinato",ct,297,25.7,0.0,20.8,0.0,'',120],
 ["spalla (magro)",cr,148,19.6,0.0,7.1,0.0,'',120],
 ["spalla (magro)",fo,230,25.3,0.0,13.5,0.0,'',120],
 ["costine",cr,277,15.5,0.0,23.4,0.0,'',200],
 ["costine",fo,361,20.9,0.0,30.9,0.0,'',200],
 ["costine",bo,397,29.1,0.0,30.3,0.0,'',200]
],"Per le costine il peso comprende solo la parte commestibile, senza osso. Il peso a cotto è diverso da quello a crudo.");
F("Salsiccia di maiale",C,'g',[
 ["",cr,290,13.9,3.0,24.3,0.0,'',100],
 ["",pa,324,18.4,1.9,26.4,0.0,'',100],
 ["",pia,324,18.4,1.9,26.4,0.0,'',100]
],"Salsiccia fresca di maiale.");
F("Hamburger di manzo (solo carne)",C,'g',[
 ["macinato 15% di grassi",cr,215,18.6,0.0,15.0,0.0,'',120],
 ["macinato 15% di grassi",pia,232,24.6,0.0,14.0,0.0,'',120],
 ["macinato 15% di grassi",fo,240,25.9,0.0,14.4,0.0,'',120],
 ["macinato 20% di grassi",cr,254,17.2,0.0,20.0,0.0,'',120],
 ["macinato 20% di grassi",pia,246,24.0,0.0,15.9,0.0,'',120]
],"Solo la carne, senza pane né condimenti. Peso a crudo e a cotto sono diversi.");
F("Cozze",P,'g',[
 ["",cr,86,11.9,3.7,2.2,0.0,'',100],
 ["",ct,172,23.8,7.4,4.5,0.0,'',100]
],"Parte commestibile, senza guscio.");
F("Vongole",P,'g',[
 ["",cr,86,14.7,3.6,1.0,0.0,'',100],
 ["",ct,148,25.6,5.1,1.9,0.0,'',100]
],"Parte commestibile, senza guscio.");
F("Calamari",P,'g',[
 ["",cr,92,15.6,3.1,1.4,0.0,'',100],
 ["",pa,175,17.9,7.8,7.5,0.0,'',100]
],"La riga \"in padella\" è il calamaro fritto USDA: indicativa.");
F("Polpo",P,'g',[
 ["",cr,82,14.9,2.2,1.0,0.0,'',100],
 ["",ct,164,29.8,4.4,2.1,0.0,'',100]
],"");
F("Frutti di mare (misto)",P,'g',[
 ["",cr,81,13.8,2.6,1.3,0.0,'',150],
 ["",ct,151,25.5,4.6,2.6,0.0,'',150]
],"Media di cozze, vongole, gamberi e polpo. Se sai cosa c'è nel piatto, usa i singoli alimenti.");
F("Würstel",C,'g',[
 ["di suino",ct,269,12.8,0.3,23.7,0.0,'',50]
],"Un würstel (hot dog) pesa circa 50 g. Valori di un würstel di suino: cambiano molto da marca a marca.");
F("Barbabietola",V,'g',[
 ["",cr,43,1.6,9.6,0.2,2.8,'',100],
 ["",ct,44,1.7,10.0,0.2,2.0,'',100]
],"Quella confezionata (già cotta, sottovuoto) è la riga cotto.");
F("Salsa di soia",SA,'g',[
 ["","",53,8.1,4.9,0.6,0.8,'',15]
],"Sillao. Un cucchiaio sono circa 15 g: è molto salata.");
F("Mais dolce",V,'g',[
 ["",cr,86,3.3,18.7,1.4,2.0,'',100],
 ["",ct,96,3.4,21.0,1.5,2.4,'',100]
],"Choclo. Chicchi sgranati, senza pannocchia.");
F("Platano (banana da cuocere)",R,'g',[
 ["",cr,122,1.3,31.9,0.4,1.7,'',100],
 ["",pa,236,1.4,40.8,7.5,3.2,'',100]
],"Plátano macho, quello che si frigge. Il valore fritto è quello USDA dei ristoranti latini.");
F("Quinoa",G,'g',[
 ["",cr,368,14.1,64.2,6.1,7.0,'',70],
 ["",ct,120,4.4,21.3,1.9,2.8,'',150]
],"Secca: peso prima della cottura. Cotta: peso dopo la cottura (circa 3 volte la secca).");
F("Fagioli dell'occhio (frejol castilla)",L,'g',[
 ["secchi","",336,23.5,60.0,1.3,10.6,'',70],
 ["cotti","",116,7.7,20.8,0.5,6.5,'',150]
],"Frejol castilla, frijol caupí. Cotti: peso dopo la bollitura.");
F("Olluco",V,'g',[
 ["","",62,1.1,14.3,0.1,0.6,'s',100]
],"Tubero andino. Valore stimato da tabelle peruane: se trovi l'etichetta, correggilo.");
function PT(n,def,over){
  const f=COMMON.find(x=>x.n===n); if(!f) return;
  f.v.forEach(v=>{
    if(v.g) return;
    const key=(v.cut+' '+v.how).toLowerCase();
    let g=def;
    (over||[]).forEach(o=>{if(key.indexOf(o[0])>=0) g=o[1];});
    v.g=g; v.pt=true;
  });
}
PT('Pollo',150,[['coscia',110],['fuso',80],['ali',80]]);
PT('Tacchino, petto',150); PT('Manzo',150,[['macinato',120]]); PT('Maiale, lonza',150);
PT('Salumi',40,[['bresaola',50]]);
PT('Salmone',150); PT('Tonno',100,[['scatola',80],['sott',80]]); PT('Merluzzo',150); PT('Orata',150); PT('Gamberi',100);
PT('Uovo',50,[['albume',33],['tuorlo',18]]);
PT('Yogurt greco',150); PT('Yogurt bianco',125); PT('Skyr',150); PT('Latte',200); PT('Ricotta vaccina',100);
PT('Fiocchi di latte',100); PT('Mozzarella',125); PT('Parmigiano',20);
PT('Riso bianco',80,[['bollito',200]]); PT('Riso integrale',80,[['bollito',200]]);
PT('Pasta di semola',80,[['bollito',180]]); PT('Pasta integrale',80,[['bollito',180]]);
PT('Patata',200); PT('Patata dolce',200); PT('Pane',50); PT('Fiocchi d\'avena',40,[['cotto',250]]);
PT('Ceci',50,[['cotti',150],['scatola',120]]); PT('Lenticchie',50,[['cotte',150]]); PT('Fagioli',150,[['scatola',120]]);
PT('Tofu',100); PT('Tempeh',100);
PT('Broccoli',150); PT('Zucchine',200); PT('Spinaci',150); PT('Carote',100); PT('Pomodori',150);
PT('Insalata',80); PT('Funghi champignon',100); PT('Peperoni',150);
PT('Banana',120); PT('Mela',180); PT('Pera',170); PT('Arancia',150); PT('Uva',100); PT('Fragole',150);
PT('Mirtilli',100); PT('Avocado',100); PT('Ananas',150); PT('Anguria',300); PT('Melone',200); PT('Pesca',150);
PT('Albicocche',100); PT('Ciliegie',100); PT('Clementine',75); PT('Fichi',100);
PT('Mandorle',30); PT('Noci',30); PT('Arachidi',30); PT('Burro di arachidi',15);
PT('Olio extravergine d\'oliva',10); PT('Cioccolato fondente 70%',20); PT('Miele',20); PT('Proteine in polvere (whey)',30);
})();
/* Vitamine e minerali ogni 100 g: USDA FoodData Central, SR Legacy (2018-04).
   Riga: [alimento, parte, cottura, E=stesso alimento / A=sostituto approssimato, fdcId USDA, [A,C,D,E,K,B1,B2,B3,B6,B12,B9,Ca,Fe,Mg,Zn,K]] (null = dato assente).
   Unita': A,D,K,B12,B9 in µg; gli altri in mg. Le cotture con olio/impanatura usano la riga USDA senza olio ne' impanatura (valori indicativi). */
(function(){
const U=['µg','mg','µg','mg','µg','mg','mg','mg','mg','µg','µg','mg','mg','mg','mg','mg'];
const N=['Vitamina A','Vitamina C','Vitamina D','Vitamina E','Vitamina K','Vitamina B1','Vitamina B2','Vitamina B3','Vitamina B6','Vitamina B12','Vitamina B9','Calcio','Ferro','Magnesio','Zinco','Potassio'];
const VD=[
["Riso parboiled (da crudo)","","","A",169758,[null, 0, 0, 0.03, 0.1, 0.224, 0.05, 5.05, 0.452, 0, 8.0, 71.0, 0.74, 27.0, 1.02, 174.0]],
["Quinoa bianca Pedon (secca)","","","E",168874,[1.0, null, 0, 2.44, 0, 0.36, 0.318, 1.52, 0.487, 0, 184.0, 47.0, 4.57, 197.0, 3.1, 563.0]],
["Pane integrale a fette","","","A",172688,[0, 0, 0, 2.66, 7.8, 0.394, 0.167, 4.44, 0.215, 0, 42.0, 161.0, 2.47, 75.0, 1.77, 254.0]],
["Briosche croissant Balconi","","","A",174987,[206.0, 0.2, 0, 0.84, 1.8, 0.388, 0.241, 2.19, 0.058, 0.16, 88.0, 37.0, 2.03, 16.0, 0.75, 118.0]],
["Passata Mutti","","","A",170460,[26.0, 10.6, 0, 1.97, 3.4, 0.025, 0.08, 1.47, 0.126, 0, 11.0, 18.0, 1.78, 23.0, 0.36, 439.0]],
["Fagioli occhio Colfiorito (secchi)","","","A",173758,[3.0, 1.5, 0, 0.39, 5.0, 0.853, 0.226, 2.08, 0.357, 0, 633.0, 110.0, 8.27, 184.0, 3.37, 1110.0]],
["Lenticchie verdi Esselunga (secche)","","","A",172420,[2.0, 4.5, 0, 0.49, 5.0, 0.873, 0.211, 2.6, 0.54, 0, 479.0, 35.0, 6.51, 47.0, 3.27, 677.0]],
["Ceci in scatola (sgocciolati)","","","A",173800,[1.0, 0.1, 0, 0.29, 3.4, 0.027, 0.015, 0.14, 0.116, 0, 48.0, 45.0, 1.07, 26.0, 0.63, 126.0]],
["Pollo","petto, senza pelle","crudo","E",171077,[9.0, 0, 0, 0.56, 0, 0.094, 0.177, 9.6, 0.811, 0.21, 9.0, 5.0, 0.37, 28.0, 0.68, 334.0]],
["Pollo","petto, senza pelle","alla piastra","E",171534,[10.0, 0, 0, 0.54, 0, 0.107, 0.213, 12.1, 1.16, 0.21, null, 5.0, 0.45, 34.0, 0.9, 391.0]],
["Pollo","petto, senza pelle","al forno","E",171477,[6.0, 0, 0.1, 0.27, 0.3, 0.07, 0.114, 13.7, 0.6, 0.34, 4.0, 15.0, 1.04, 29.0, 1.0, 256.0]],
["Pollo","petto, senza pelle","bollito","A",171140,[10.0, 0, 0, 0.33, 4.3, 0.098, 0.187, 9.45, 0.921, 0.2, null, 6.0, 0.49, 32.0, 0.96, 343.0]],
["Pollo","petto, senza pelle","in friggitrice ad aria","A",171477,[6.0, 0, 0.1, 0.27, 0.3, 0.07, 0.114, 13.7, 0.6, 0.34, 4.0, 15.0, 1.04, 29.0, 1.0, 256.0]],
["Pollo","petto, senza pelle","in padella con olio","A",171078,[7.0, 0, 0.1, 0.42, 2.4, 0.079, 0.125, 14.8, 0.64, 0.37, 4.0, 16.0, 1.14, 31.0, 1.08, 276.0]],
["Pollo","petto, senza pelle","fritto impanato","A",171078,[7.0, 0, 0.1, 0.42, 2.4, 0.079, 0.125, 14.8, 0.64, 0.37, 4.0, 16.0, 1.14, 31.0, 1.08, 276.0]],
["Pollo","coscia, senza pelle","crudo","E",173627,[7.0, 0, 0, 0.18, 2.9, 0.088, 0.196, 5.56, 0.451, 0.61, 4.0, 7.0, 0.81, 23.0, 1.58, 242.0]],
["Pollo","coscia, senza pelle","al forno","E",172388,[8.0, 0, 0.2, 0.18, 3.9, 0.096, 0.218, 6.21, 0.462, 0.42, 5.0, 9.0, 1.13, 24.0, 1.92, 269.0]],
["Pollo","coscia, senza pelle","alla piastra","A",172388,[8.0, 0, 0.2, 0.18, 3.9, 0.096, 0.218, 6.21, 0.462, 0.42, 5.0, 9.0, 1.13, 24.0, 1.92, 269.0]],
["Pollo","coscia, senza pelle","in friggitrice ad aria","A",172388,[8.0, 0, 0.2, 0.18, 3.9, 0.096, 0.218, 6.21, 0.462, 0.42, 5.0, 9.0, 1.13, 24.0, 1.92, 269.0]],
["Pollo","coscia, senza pelle","fritto impanato","A",172387,[null, 0, 0.2, null, null, 0.088, 0.255, 7.12, 0.38, 0.33, 9.0, 13.0, 1.46, 26.0, 2.79, 259.0]],
["Pollo","coscia, con pelle","crudo","E",172385,[23.0, 0, 0.1, 0.21, 2.1, 0.073, 0.145, 4.62, 0.347, 0.62, 3.0, 7.0, 0.68, 18.0, 1.29, 204.0]],
["Pollo","coscia, con pelle","al forno","E",173625,[16.0, 0, 0.2, 0.19, 3.3, 0.088, 0.19, 5.79, 0.414, 0.44, 4.0, 9.0, 1.08, 22.0, 1.73, 253.0]],
["Pollo","coscia, con pelle","in friggitrice ad aria","A",173625,[16.0, 0, 0.2, 0.19, 3.3, 0.088, 0.19, 5.79, 0.414, 0.44, 4.0, 9.0, 1.08, 22.0, 1.73, 253.0]],
["Pollo","fuso (parte bassa della zampa), senza pelle","crudo","E",173614,[7.0, 0, 0, 0.18, 2.9, 0.09, 0.22, 5.2, 0.381, 0.51, 4.0, 9.0, 0.76, 20.0, 2.05, 225.0]],
["Pollo","fuso (parte bassa della zampa), senza pelle","al forno","E",172376,[6.0, 0, 0, 0.18, 3.5, 0.098, 0.222, 5.6, 0.407, 0.38, 4.0, 11.0, 1.14, 22.0, 2.56, 256.0]],
["Pollo","fuso (parte bassa della zampa), con pelle","al forno","E",173612,[12.0, 0, 0.1, 0.19, 3.2, 0.093, 0.203, 5.4, 0.383, 0.39, 4.0, 11.0, 1.11, 22.0, 2.36, 247.0]],
["Pollo","fuso (parte bassa della zampa), con pelle","in friggitrice ad aria","A",173612,[12.0, 0, 0.1, 0.19, 3.2, 0.093, 0.203, 5.4, 0.383, 0.39, 4.0, 11.0, 1.11, 22.0, 2.36, 247.0]],
["Pollo","fuso (parte bassa della zampa), con pelle","fritto impanato","A",173611,[25.0, 0, null, null, null, 0.081, 0.225, 6.04, 0.35, 0.32, 10.0, 12.0, 1.34, 23.0, 2.89, 229.0]],
["Pollo","ali, con pelle","crudo","E",172390,[9.0, 0, 0.1, 0.64, 0, 0.054, 0.103, 5.7, 0.528, 0.25, 7.0, 11.0, 0.46, 16.0, 1.21, 187.0]],
["Pollo","ali, con pelle","al forno","E",173630,[12.0, 0, 0.2, 0.69, 0.3, 0.065, 0.153, 6.32, 0.558, 0.35, 9.0, 18.0, 0.84, 19.0, 1.64, 212.0]],
["Pollo","ali, con pelle","in friggitrice ad aria","A",173630,[12.0, 0, 0.2, 0.69, 0.3, 0.065, 0.153, 6.32, 0.558, 0.35, 9.0, 18.0, 0.84, 19.0, 1.64, 212.0]],
["Pollo","ali, con pelle","fritto impanato","A",173629,[38.0, 0, null, null, null, 0.058, 0.137, 6.7, 0.41, 0.28, 6.0, 15.0, 1.25, 19.0, 1.76, 177.0]],
["Tacchino, petto","","crudo","E",171098,[6.0, 0, 0.1, 0.06, 0, 0.042, 0.145, 9.92, 0.813, 0.63, 7.0, 11.0, 0.73, 28.0, 1.28, 242.0]],
["Tacchino, petto","","alla piastra","A",171496,[3.0, 0, 0.3, 0.06, 0, 0.035, 0.205, 11.8, 0.807, 0.39, 9.0, 9.0, 0.71, 32.0, 1.72, 249.0]],
["Tacchino, petto","","al forno","E",171496,[3.0, 0, 0.3, 0.06, 0, 0.035, 0.205, 11.8, 0.807, 0.39, 9.0, 9.0, 0.71, 32.0, 1.72, 249.0]],
["Tacchino, petto","","in friggitrice ad aria","A",171496,[3.0, 0, 0.3, 0.06, 0, 0.035, 0.205, 11.8, 0.807, 0.39, 9.0, 9.0, 0.71, 32.0, 1.72, 249.0]],
["Tacchino, petto","","fritto impanato","A",171496,[3.0, 0, 0.3, 0.06, 0, 0.035, 0.205, 11.8, 0.807, 0.39, 9.0, 9.0, 0.71, 32.0, 1.72, 249.0]],
["Manzo","fesa (magro)","crudo","A",171757,[2.0, 0, 0, 0.23, 1.5, 0.064, 0.236, 6.46, 0.635, 1.64, 4.0, 13.0, 2.34, 12.0, 3.7, 313.0]],
["Manzo","fesa (magro)","alla piastra","A",171815,[0, 0, 0.1, 0.49, 17.5, 0.072, 0.18, 5.72, 0.427, 1.75, 11.0, 7.0, 2.7, 21.0, 5.54, 264.0]],
["Manzo","controfiletto","crudo","E",174002,[2.0, 0, 0.1, 0.22, 1.5, 0.056, 0.211, 6.74, 0.578, 1.78, 4.0, 15.0, 1.84, 12.0, 3.72, 284.0]],
["Manzo","controfiletto","alla piastra","E",168632,[2.0, 0, 0.1, 0.33, 1.6, 0.071, 0.424, 6.0, 0.736, 4.39, 7.0, 14.0, 3.47, 20.0, 4.52, 376.0]],
["Manzo","macinato magro","crudo","E",171790,[4.0, 0, 0.1, 0.17, 0.3, 0.041, 0.151, 5.49, 0.392, 2.24, 5.0, 9.0, 2.38, 22.0, 5.09, 346.0]],
["Manzo","macinato magro","in padella con olio","E",171792,[3.0, 0, 0, 0.13, 1.2, 0.043, 0.177, 6.28, 0.391, 2.79, 7.0, 9.0, 2.85, 24.0, 6.45, 376.0]],
["Maiale, lonza","","crudo","E",168230,[2.0, 0.6, 0.5, 0.18, 0, 0.989, 0.267, 4.92, 0.527, 0.63, 5.0, 17.0, 0.84, 23.0, 1.84, 389.0]],
["Maiale, lonza","","alla piastra","E",168232,[2.0, 0.7, 0.9, 0.27, 0, 0.923, 0.338, 5.24, 0.492, 0.72, 6.0, 17.0, 0.91, 29.0, 2.48, 438.0]],
["Salumi","bresaola","","A",170604,[0, 0, 0, 0.38, 1.3, 0.065, 0.163, 5.16, 0.386, 1.59, 10.0, 8.0, 2.42, 19.0, 4.93, 235.0]],
["Salumi","prosciutto crudo","","A",167875,[0, 34.9, null, 0.27, 0, 0.777, 0.189, 4.46, 0.41, 0.74, 1.0, 7.0, 0.71, 15.0, 1.76, 310.0]],
["Salumi","prosciutto cotto","","A",173864,[0, 4.0, 0.7, 0.08, 0, 0.626, 0.178, 2.9, 0.329, 0.42, 7.0, 24.0, 1.02, 22.0, 1.35, 287.0]],
["Salmone","","crudo","E",175167,[58.0, 3.9, 11.0, 3.55, 0.5, 0.207, 0.155, 8.67, 0.636, 3.23, 26.0, 9.0, 0.34, 27.0, 0.36, 363.0]],
["Salmone","","al forno","E",175168,[69.0, 3.7, 13.1, 1.14, 0.1, 0.34, 0.135, 8.04, 0.647, 2.8, 34.0, 15.0, 0.34, 30.0, 0.43, 384.0]],
["Salmone","","alla piastra","E",175168,[69.0, 3.7, 13.1, 1.14, 0.1, 0.34, 0.135, 8.04, 0.647, 2.8, 34.0, 15.0, 0.34, 30.0, 0.43, 384.0]],
["Salmone","","in friggitrice ad aria","A",175168,[69.0, 3.7, 13.1, 1.14, 0.1, 0.34, 0.135, 8.04, 0.647, 2.8, 34.0, 15.0, 0.34, 30.0, 0.43, 384.0]],
["Salmone","","in padella con olio","A",175168,[69.0, 3.7, 13.1, 1.14, 0.1, 0.34, 0.135, 8.04, 0.647, 2.8, 34.0, 15.0, 0.34, 30.0, 0.43, 384.0]],
["Tonno","fresco","crudo","E",175159,[18.0, 0, 1.7, 0.24, 0.1, 0.118, 0.115, 18.5, 0.933, 2.08, 2.0, 4.0, 0.77, 35.0, 0.37, 441.0]],
["Tonno","fresco","alla piastra","A",173707,[757.0, 0, null, null, null, 0.278, 0.306, 10.5, 0.525, 10.9, 2.0, 10.0, 1.31, 64.0, 0.77, 323.0]],
["Tonno","in scatola al naturale (sgocciolato)","","E",171986,[null, 0, null, null, null, 0.032, 0.074, 13.3, 0.35, 2.99, 4.0, 11.0, 1.53, 27.0, 0.77, 237.0]],
["Tonno","sott'olio (sgocciolato)","","E",173708,[23.0, 0, 6.7, 0.87, 44.0, 0.038, 0.12, 12.4, 0.11, 2.2, 5.0, 13.0, 1.39, 31.0, 0.9, 207.0]],
["Merluzzo","","crudo","E",171955,[12.0, 1.0, 0.9, 0.64, 0.1, 0.076, 0.065, 2.06, 0.245, 0.91, 7.0, 16.0, 0.38, 32.0, 0.45, 413.0]],
["Merluzzo","","al forno","E",171956,[14.0, 1.0, 1.2, 0.81, 0.1, 0.088, 0.079, 2.51, 0.283, 1.05, 8.0, 14.0, 0.49, 42.0, 0.58, 244.0]],
["Merluzzo","","bollito","A",171956,[14.0, 1.0, 1.2, 0.81, 0.1, 0.088, 0.079, 2.51, 0.283, 1.05, 8.0, 14.0, 0.49, 42.0, 0.58, 244.0]],
["Merluzzo","","fritto impanato","A",171956,[14.0, 1.0, 1.2, 0.81, 0.1, 0.088, 0.079, 2.51, 0.283, 1.05, 8.0, 14.0, 0.49, 42.0, 0.58, 244.0]],
["Orata","","crudo","A",175142,[46.0, 0, 5.6, 0.84, 0.1, 0.11, 0.12, 1.6, 0.4, 0.3, 5.0, 10.0, 0.29, 41.0, 0.4, 256.0]],
["Orata","","al forno","A",173694,[64.0, 0, null, null, null, 0.13, 0.15, 1.9, 0.46, 0.3, 6.0, 13.0, 0.37, 53.0, 0.52, 328.0]],
["Orata","","alla piastra","A",173694,[64.0, 0, null, null, null, 0.13, 0.15, 1.9, 0.46, 0.3, 6.0, 13.0, 0.37, 53.0, 0.52, 328.0]],
["Gamberi","","crudo","E",174210,[54.0, 0, 0.1, 1.32, 0.3, 0.02, 0.015, 1.78, 0.161, 1.11, 19.0, 54.0, 0.21, 22.0, 0.97, 113.0]],
["Gamberi","","cotto","E",171971,[90.0, 0, 0.1, 2.2, 0.4, 0.032, 0.024, 2.68, 0.242, 1.66, 24.0, 91.0, 0.32, 37.0, 1.63, 170.0]],
["Uovo","intero","crudo","E",171287,[160.0, 0, 2.0, 1.05, 0.3, 0.04, 0.457, 0.075, 0.17, 0.89, 47.0, 56.0, 1.75, 12.0, 1.29, 138.0]],
["Uovo","intero","bollito","E",173424,[149.0, 0, 2.2, 1.03, 0.3, 0.066, 0.513, 0.064, 0.121, 1.11, 44.0, 50.0, 1.19, 10.0, 1.05, 126.0]],
["Uovo","intero","in padella con olio","E",173423,[219.0, 0, 2.2, 1.31, 5.6, 0.044, 0.495, 0.082, 0.184, 0.97, 51.0, 62.0, 1.89, 13.0, 1.39, 152.0]],
["Uovo","albume","crudo","E",172183,[0, 0, 0, 0, 0, 0.004, 0.439, 0.105, 0.005, 0.09, 4.0, 7.0, 0.08, 11.0, 0.03, 163.0]],
["Uovo","tuorlo","crudo","E",172184,[381.0, 0, 5.4, 2.58, 0.7, 0.176, 0.528, 0.024, 0.35, 1.95, 146.0, 129.0, 2.73, 5.0, 2.3, 109.0]],
["Yogurt greco","0% grassi","","E",170894,[1.0, 0, 0, 0.01, 0, 0.023, 0.278, 0.208, 0.063, 0.75, 7.0, 110.0, 0.07, 11.0, 0.52, 141.0]],
["Yogurt greco","intero","","E",171304,[2.0, 0, 0, 0.01, 0, 0.023, 0.278, 0.208, 0.063, 0.75, 5.0, 100.0, 0, 11.0, 0.52, 141.0]],
["Yogurt bianco","magro","","E",170887,[2.0, 0.9, 0, 0, 0.2, 0.048, 0.234, 0.124, 0.053, 0.61, 12.0, 199.0, 0.09, 19.0, 0.97, 255.0]],
["Yogurt bianco","intero","","E",171284,[27.0, 0.5, 0.1, 0.06, 0.2, 0.029, 0.142, 0.075, 0.032, 0.37, 7.0, 121.0, 0.05, 12.0, 0.59, 155.0]],
["Skyr","","","A",170894,[1.0, 0, 0, 0.01, 0, 0.023, 0.278, 0.208, 0.063, 0.75, 7.0, 110.0, 0.07, 11.0, 0.52, 141.0]],
["Latte","intero","","E",172217,[46.0, 0, 0.1, 0.07, 0.3, 0.046, 0.169, 0.089, 0.036, 0.45, 5.0, 113.0, 0.03, 10.0, 0.37, 132.0]],
["Latte","parzialmente scremato","","E",172205,[28.0, 0.2, 0, 0.03, 0.2, 0.039, 0.185, 0.092, 0.038, 0.53, 5.0, 120.0, 0.02, 11.0, 0.48, 140.0]],
["Latte","scremato","","E",173432,[2.0, 0, 0, 0.01, 0, 0.045, 0.182, 0.094, 0.037, 0.5, 5.0, 122.0, 0.03, 11.0, 0.42, 156.0]],
["Ricotta vaccina","","","E",170851,[120.0, 0, 0.2, 0.11, 1.1, 0.013, 0.298, 0.137, 0.097, 0.85, 4.0, 206.0, 0.13, 20.0, 0.53, 219.0]],
["Fiocchi di latte","","","A",173417,[11.0, 0, 0, 0.01, 0.1, 0.021, 0.165, 0.128, 0.068, 0.63, 12.0, 61.0, 0.14, 5.0, 0.38, 86.0]],
["Mozzarella","","","E",170845,[179.0, 0, 0.4, 0.19, 2.3, 0.03, 0.283, 0.104, 0.037, 2.28, 7.0, 505.0, 0.44, 20.0, 2.92, 76.0]],
["Parmigiano","","","E",170848,[207.0, 0, 0.5, 0.22, 1.7, 0.039, 0.332, 0.271, 0.091, 1.2, 7.0, 1180.0, 0.82, 44.0, 2.75, 92.0]],
["Riso bianco","","crudo","E",169756,[0, 0, 0, 0.11, 0.1, 0.07, 0.049, 1.6, 0.164, 0, 8.0, 28.0, 0.8, 25.0, 1.09, 115.0]],
["Riso bianco","","bollito","E",169757,[0, 0, 0, 0.04, 0, 0.02, 0.013, 0.4, 0.093, 0, 3.0, 10.0, 0.2, 12.0, 0.49, 35.0]],
["Riso integrale","","crudo","E",169703,[0, 0, 0, 0.6, 0.6, 0.541, 0.095, 6.49, 0.477, 0, 23.0, 9.0, 1.29, 116.0, 2.13, 250.0]],
["Riso integrale","","bollito","E",169704,[0, 0, 0, 0.17, 0.2, 0.178, 0.069, 2.56, 0.123, 0, 9.0, 3.0, 0.56, 39.0, 0.71, 86.0]],
["Pasta di semola","","crudo","E",168927,[0, 0, 0, 0.11, 0.1, 0.09, 0.06, 1.7, 0.142, 0, 18.0, 21.0, 1.3, 53.0, 1.41, 223.0]],
["Pasta di semola","","bollito","E",168928,[0, 0, 0, 0.06, 0, 0.02, 0.02, 0.4, 0.049, 0, 7.0, 7.0, 0.5, 18.0, 0.51, 44.0]],
["Pasta integrale","","crudo","E",169738,[null, null, 0, 0.46, 1.4, 0.407, 0.218, 8.69, 0.283, 0, 69.0, 29.0, 3.62, 128.0, 2.97, 434.0]],
["Pasta integrale","","bollito","E",168910,[0, 0, 0, 0.23, 0.6, 0.156, 0.099, 3.13, 0.093, 0, 21.0, 13.0, 1.72, 54.0, 1.34, 96.0]],
["Patata","","crudo","E",170026,[0, 19.7, 0, 0.01, 2.0, 0.081, 0.032, 1.06, 0.298, 0, 15.0, 12.0, 0.81, 23.0, 0.3, 425.0]],
["Patata","","bollito","E",170438,[0, 13.0, 0, 0.01, 2.2, 0.106, 0.02, 1.44, 0.299, 0, 10.0, 5.0, 0.31, 22.0, 0.3, 379.0]],
["Patata","","al forno","E",170093,[1.0, 9.6, 0, 0.04, 2.0, 0.064, 0.048, 1.41, 0.311, 0, 28.0, 15.0, 1.08, 28.0, 0.36, 535.0]],
["Patata","","in friggitrice ad aria","A",170093,[1.0, 9.6, 0, 0.04, 2.0, 0.064, 0.048, 1.41, 0.311, 0, 28.0, 15.0, 1.08, 28.0, 0.36, 535.0]],
["Patata","","fritto impanato","A",170721,[0, 5.6, null, 1.38, 16.0, 0.18, 0.037, 3.22, 0.38, null, null, 19.0, 0.8, 37.0, 0.51, 596.0]],
["Patata dolce","","crudo","E",168482,[709.0, 2.4, 0, 0.26, 1.8, 0.078, 0.061, 0.557, 0.209, 0, 11.0, 30.0, 0.61, 25.0, 0.3, 337.0]],
["Patata dolce","","bollito","E",168484,[787.0, 12.8, 0, 0.94, 2.1, 0.056, 0.047, 0.538, 0.165, 0, 6.0, 27.0, 0.72, 18.0, 0.2, 230.0]],
["Patata dolce","","al forno","E",168483,[961.0, 19.6, 0, 0.71, 2.3, 0.107, 0.106, 1.49, 0.286, 0, 6.0, 38.0, 0.69, 27.0, 0.32, 475.0]],
["Patata dolce","","in friggitrice ad aria","A",168483,[961.0, 19.6, 0, 0.71, 2.3, 0.107, 0.106, 1.49, 0.286, 0, 6.0, 38.0, 0.69, 27.0, 0.32, 475.0]],
["Pane","bianco","","A",174913,[0, 0, 0, 0.29, 3.0, 0.582, 0.321, 4.54, 0.104, 0, 102.0, 105.0, 3.45, 26.0, 0.79, 124.0]],
["Pane","integrale","","E",172688,[0, 0, 0, 2.66, 7.8, 0.394, 0.167, 4.44, 0.215, 0, 42.0, 161.0, 2.47, 75.0, 1.77, 254.0]],
["Fiocchi d'avena","","crudo","E",173904,[0, 0, 0, 0.42, 2.0, 0.46, 0.155, 1.12, 0.1, 0, 32.0, 52.0, 4.25, 138.0, 3.64, 362.0]],
["Fiocchi d'avena","","cotto","E",173905,[0, 0, 0, 0.08, 0.3, 0.076, 0.016, 0.225, 0.005, 0, 6.0, 9.0, 0.9, 27.0, 1.0, 70.0]],
["Ceci","secchi","","E",173756,[3.0, 4.0, 0, 0.82, 9.0, 0.477, 0.212, 1.54, 0.535, 0, 557.0, 57.0, 4.31, 79.0, 2.76, 718.0]],
["Ceci","cotti","","E",173757,[1.0, 1.3, 0, 0.35, 4.0, 0.116, 0.063, 0.526, 0.139, 0, 172.0, 49.0, 2.89, 48.0, 1.53, 291.0]],
["Ceci","in scatola (sgocciolati)","","E",173800,[1.0, 0.1, 0, 0.29, 3.4, 0.027, 0.015, 0.14, 0.116, 0, 48.0, 45.0, 1.07, 26.0, 0.63, 126.0]],
["Lenticchie","secche","","E",172420,[2.0, 4.5, 0, 0.49, 5.0, 0.873, 0.211, 2.6, 0.54, 0, 479.0, 35.0, 6.51, 47.0, 3.27, 677.0]],
["Lenticchie","cotte","","E",172421,[0, 1.5, 0, 0.11, 1.7, 0.169, 0.073, 1.06, 0.178, 0, 181.0, 19.0, 3.33, 36.0, 1.27, 369.0]],
["Fagioli","cotti","","A",175203,[0, 0, 0, 0.94, 3.5, 0.118, 0.046, 0.14, 0.093, 0, 81.0, 90.0, 3.7, 63.0, 1.38, 561.0]],
["Fagioli","in scatola (sgocciolati)","","A",175204,[0, 0, 0, 0.79, 2.9, 0.096, 0.037, 0.113, 0.075, 0, 65.0, 73.0, 2.99, 51.0, 1.12, 454.0]],
["Tofu","","","A",172475,[null, 0.2, 0, null, null, 0.158, 0.102, 0.381, 0.092, 0, 29.0, 683.0, 2.66, 58.0, 1.57, 237.0]],
["Tempeh","","","E",174272,[0, 0, 0, null, null, 0.078, 0.358, 2.64, 0.215, 0.08, 24.0, 111.0, 2.7, 81.0, 1.14, 412.0]],
["Broccoli","","crudo","E",170379,[31.0, 89.2, 0, 0.78, 102.0, 0.071, 0.117, 0.639, 0.175, 0, 63.0, 47.0, 0.73, 21.0, 0.41, 316.0]],
["Broccoli","","cotto","E",169967,[77.0, 64.9, 0, 1.45, 141.0, 0.063, 0.123, 0.553, 0.2, 0, 108.0, 40.0, 0.67, 21.0, 0.45, 293.0]],
["Zucchine","","crudo","E",169291,[10.0, 17.9, 0, 0.12, 4.3, 0.045, 0.094, 0.451, 0.163, 0, 24.0, 16.0, 0.37, 18.0, 0.32, 261.0]],
["Zucchine","","cotto","E",169292,[56.0, 12.9, 0, 0.12, 4.2, 0.035, 0.024, 0.51, 0.08, 0, 28.0, 18.0, 0.37, 19.0, 0.33, 264.0]],
["Zucchine","","in padella con olio","A",169292,[56.0, 12.9, 0, 0.12, 4.2, 0.035, 0.024, 0.51, 0.08, 0, 28.0, 18.0, 0.37, 19.0, 0.33, 264.0]],
["Spinaci","","crudo","E",168462,[469.0, 28.1, 0, 2.03, 483.0, 0.078, 0.189, 0.724, 0.195, 0, 194.0, 99.0, 2.71, 79.0, 0.53, 558.0]],
["Spinaci","","cotto","E",168463,[524.0, 9.8, 0, 2.08, 494.0, 0.095, 0.236, 0.49, 0.242, 0, 146.0, 136.0, 3.57, 87.0, 0.76, 466.0]],
["Carote","","crudo","E",170393,[835.0, 5.9, 0, 0.66, 13.2, 0.066, 0.058, 0.983, 0.138, 0, 19.0, 33.0, 0.3, 12.0, 0.24, 320.0]],
["Carote","","cotto","E",170394,[852.0, 3.6, 0, 1.03, 13.7, 0.066, 0.044, 0.645, 0.153, 0, 14.0, 30.0, 0.34, 10.0, 0.2, 235.0]],
["Pomodori","","","E",170457,[42.0, 13.7, 0, 0.54, 7.9, 0.037, 0.019, 0.594, 0.08, 0, 15.0, 10.0, 0.27, 11.0, 0.17, 237.0]],
["Insalata","","","A",169249,[370.0, 9.2, 0, 0.22, 126.0, 0.07, 0.08, 0.375, 0.09, 0, 38.0, 36.0, 0.86, 13.0, 0.18, 194.0]],
["Funghi champignon","","crudo","E",169251,[0, 2.1, 0.2, 0.01, 0, 0.081, 0.402, 3.61, 0.104, 0.04, 17.0, 3.0, 0.5, 9.0, 0.52, 318.0]],
["Peperoni","","crudo","A",170108,[157.0, 128.0, 0, 1.58, 4.9, 0.054, 0.085, 0.979, 0.291, 0, 46.0, 7.0, 0.43, 12.0, 0.25, 211.0]],
["Banana","","","E",173944,[3.0, 8.7, 0, 0.1, 0.5, 0.031, 0.073, 0.665, 0.367, 0, 20.0, 5.0, 0.26, 27.0, 0.15, 358.0]],
["Mela","","","E",171688,[3.0, 4.6, 0, 0.18, 2.2, 0.017, 0.026, 0.091, 0.041, 0, 3.0, 6.0, 0.12, 5.0, 0.04, 107.0]],
["Pera","","","E",167776,[1.0, 4.4, null, 0.12, 3.8, 0.012, 0.026, 0.164, 0.026, null, 6.0, 9.0, 0.19, 6.0, 0.08, 101.0]],
["Arancia","","","E",169097,[11.0, 53.2, 0, 0.18, 0, 0.087, 0.04, 0.282, 0.06, 0, 30.0, 40.0, 0.1, 10.0, 0.07, 181.0]],
["Uva","","","E",174683,[3.0, 3.2, 0, 0.19, 14.6, 0.069, 0.07, 0.188, 0.086, 0, 2.0, 10.0, 0.36, 7.0, 0.07, 191.0]],
["Fragole","","","E",167762,[1.0, 58.8, 0, 0.29, 2.2, 0.024, 0.022, 0.386, 0.047, 0, 24.0, 16.0, 0.41, 13.0, 0.14, 153.0]],
["Mirtilli","","","E",171711,[3.0, 9.7, 0, 0.57, 19.3, 0.037, 0.041, 0.418, 0.052, 0, 6.0, 6.0, 0.28, 6.0, 0.16, 77.0]],
["Avocado","","","E",171705,[7.0, 10.0, 0, 2.07, 21.0, 0.067, 0.13, 1.74, 0.257, 0, 81.0, 12.0, 0.55, 29.0, 0.64, 485.0]],
["Kiwi","verde","","E",168153,[4.0, 92.7, 0, 1.46, 40.3, 0.027, 0.025, 0.341, 0.063, 0, 25.0, 34.0, 0.31, 17.0, 0.14, 312.0]],
["Kiwi","giallo","","E",168211,[1.0, 161.0, 0, 1.4, 6.1, 0, 0.074, 0.231, 0.079, 0.08, 31.0, 17.0, 0.21, 12.0, 0.08, 315.0]],
["Ananas","","","E",169124,[3.0, 47.8, 0, 0.02, 0.7, 0.079, 0.032, 0.5, 0.112, 0, 18.0, 13.0, 0.29, 12.0, 0.12, 109.0]],
["Anguria","","","E",167765,[28.0, 8.1, 0, 0.05, 0.1, 0.033, 0.021, 0.178, 0.045, 0, 3.0, 7.0, 0.24, 10.0, 0.1, 112.0]],
["Melone","","","E",169092,[169.0, 36.7, 0, 0.05, 2.5, 0.041, 0.019, 0.734, 0.072, 0, 21.0, 9.0, 0.21, 12.0, 0.18, 267.0]],
["Pesca","","","E",169928,[16.0, 6.6, 0, 0.73, 2.6, 0.024, 0.031, 0.806, 0.025, 0, 4.0, 6.0, 0.25, 9.0, 0.17, 190.0]],
["Albicocche","","","E",171697,[96.0, 10.0, 0, 0.89, 3.3, 0.03, 0.04, 0.6, 0.054, 0, 9.0, 13.0, 0.39, 10.0, 0.2, 259.0]],
["Ciliegie","","","E",171719,[3.0, 7.0, 0, 0.07, 2.1, 0.027, 0.033, 0.154, 0.049, 0, 4.0, 13.0, 0.36, 11.0, 0.07, 222.0]],
["Clementine","","","A",169105,[34.0, 26.7, 0, 0.2, 0, 0.058, 0.036, 0.376, 0.078, 0, 16.0, 37.0, 0.15, 12.0, 0.07, 166.0]],
["Fichi","","","E",173021,[7.0, 2.0, 0, 0.11, 4.7, 0.06, 0.05, 0.4, 0.113, 0, 6.0, 35.0, 0.37, 17.0, 0.15, 232.0]],
["McDonald's","Big Mac","","A",170720,[null, 0.4, null, null, null, 0.176, 0.209, 3.38, null, 0.88, 46.0, 116.0, 2.0, 20.0, 1.91, 181.0]],
["McDonald's","Cheeseburger","","A",170320,[null, 0.6, null, null, null, 0.223, 0.26, 4.03, null, 0.86, 59.0, 167.0, 2.35, 20.0, 1.91, 200.0]],
["McDonald's","Hamburger","","A",170717,[null, 0.6, null, null, null, 0.247, 0.239, 4.54, null, 0.83, 64.0, 127.0, 2.87, 21.0, 1.95, 192.0]],
["McDonald's","McChicken","","A",173305,[null, null, null, null, null, 0.212, 0.2, 3.94, null, 0.19, null, 88.0, 1.74, 20.0, 0.63, 173.0]],
["McDonald's","McNuggets (6 pezzi)","","A",173297,[null, 1.2, null, null, null, 0.16, 0.11, 7.4, 0.398, 0.33, null, 11.0, 0.89, 24.0, 0.59, 252.0]],
["McDonald's","patatine piccole","","A",170721,[0, 5.6, null, 1.38, 16.0, 0.18, 0.037, 3.22, 0.38, null, null, 19.0, 0.8, 37.0, 0.51, 596.0]],
["McDonald's","patatine medie","","A",170721,[0, 5.6, null, 1.38, 16.0, 0.18, 0.037, 3.22, 0.38, null, null, 19.0, 0.8, 37.0, 0.51, 596.0]],
["McDonald's","patatine grandi","","A",170721,[0, 5.6, null, 1.38, 16.0, 0.18, 0.037, 3.22, 0.38, null, null, 19.0, 0.8, 37.0, 0.51, 596.0]],
["Pizza margherita","","","A",172040,[82.0, 0, null, 0.7, 10.1, 0.264, 0.256, 3.29, 0.114, 0.7, null, 209.0, 1.95, 22.0, 1.65, 173.0]],
["Coca-Cola","normale","","E",174852,[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1.0, 0.02, 0, 0.09, 5.0]],
["Coca-Cola","zero","","E",174850,[0, 0, 0, 0, 0, 0.005, 0.023, 0, 0, 0, 0, 3.0, 0.02, 0, 0.01, 7.0]],
["Succo d'arancia","","","A",169098,[10.0, 50.0, 0, 0.04, 0.1, 0.09, 0.03, 0.4, 0.04, 0, 30.0, 11.0, 0.2, 11.0, 0.05, 200.0]],
["Birra","","","E",168746,[0, 0, 0, 0, 0, 0.005, 0.025, 0.513, 0.046, 0.02, 6.0, 4.0, 0.02, 6.0, 0.01, 27.0]],
["Maionese","classica","","E",171009,[16.0, 0, 0.2, 3.28, 163.0, 0.01, 0.019, 0, 0.008, 0.12, 5.0, 8.0, 0.21, 1.0, 0.15, 20.0]],
["Maionese","light","","A",168094,[0, 0, 0, 6.43, 24.7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 67.0]],
["Ketchup","","","E",168556,[26.0, 4.1, 0, 1.46, 3.0, 0.011, 0.166, 1.43, 0.158, 0, 9.0, 15.0, 0.35, 13.0, 0.17, 281.0]],
["Senape","","","E",172234,[5.0, 0.3, 0, 0.36, 1.4, 0.177, 0.07, 0.565, 0.07, 0, 7.0, 63.0, 1.61, 48.0, 0.64, 152.0]],
["Pesto genovese","","","A",171579,[77.0, 0, null, 7.27, 151.0, 0.17, 0.717, 0.523, 0.133, null, 16.0, 306.0, 0.57, 47.0, 1.33, 560.0]],
["Hummus","","","A",174289,[1.0, 0, 0, 1.54, 22.8, 0.16, 0.127, 1.02, 0.146, 0, 48.0, 47.0, 2.54, 75.0, 1.44, 312.0]],
["Burro","","","E",173410,[684.0, 0, 0, 2.32, 7.0, 0.005, 0.034, 0.042, 0.003, 0.17, 3.0, 24.0, 0.02, 2.0, 0.09, 24.0]],
["Mandorle","","","E",170567,[0, 0, 0, 25.6, 0, 0.205, 1.14, 3.62, 0.137, 0, 44.0, 269.0, 3.71, 270.0, 3.12, 733.0]],
["Noci","","","E",170187,[1.0, 1.3, 0, 0.7, 2.7, 0.341, 0.15, 1.12, 0.537, 0, 98.0, 98.0, 2.91, 158.0, 3.09, 441.0]],
["Arachidi","","","E",172430,[0, 0, 0, 8.33, 0, 0.64, 0.135, 12.1, 0.348, 0, 240.0, 92.0, 4.58, 168.0, 3.27, 705.0]],
["Burro di arachidi","","","E",174294,[0, 0, 0, 5.94, 0, 0.107, 0.105, 13.2, 0.551, 0, 35.0, 54.0, 2.16, 179.0, 2.67, 592.0]],
["Olio extravergine d'oliva","","","A",171413,[0, 0, 0, 14.3, 60.2, 0, 0, 0, 0, 0, 0, 1.0, 0.56, 0, 0, 1.0]],
["Cioccolato fondente 70%","","","E",170273,[2.0, null, null, 0.59, 7.3, 0.034, 0.078, 1.05, 0.038, 0.28, null, 73.0, 11.9, 228.0, 3.31, 715.0]],
["Miele","","","E",169640,[0, 0.5, 0, 0, 0, 0, 0.038, 0.121, 0.024, 0, 2.0, 6.0, 0.42, 2.0, 0.22, 52.0]],
["Proteine in polvere (whey)","valori tipici","","A",173177,[872.0, 34.9, 0, 7.85, 46.5, 0.872, 0.988, 11.6, 1.16, 3.49, 233.0, 698.0, 1.26, 233.0, 8.72, 872.0]],
["Würstel","di suino","cotto","E","172964",[79.0, 2.0, 0, 0, 0, 0.593, 0.179, 2.773, 0.322, 0.49, 3.0, 267.0, 3.7, 15.0, 2.09, 264.0]],
["Barbabietola","","crudo","E","169145",[2.0, 4.9, 0.0, 0.04, 0.2, 0.031, 0.04, 0.334, 0.067, 0.0, 109.0, 16.0, 0.8, 23.0, 0.35, 325.0]],
["Barbabietola","","cotto","E","169146",[2.0, 3.6, 0.0, 0.04, 0.2, 0.027, 0.04, 0.331, 0.067, 0.0, 80.0, 16.0, 0.79, 23.0, 0.35, 305.0]],
["Salsa di soia","","","E","174277",[0.0, 0.0, 0.0, 0.0, 0.0, 0.033, 0.165, 2.196, 0.148, 0.0, 14.0, 33.0, 1.45, 74.0, 0.87, 435.0]],
["Mais dolce","","crudo","E","169998",[9.0, 6.8, 0.0, 0.07, 0.3, 0.155, 0.055, 1.77, 0.093, 0.0, 42.0, 2.0, 0.52, 37.0, 0.46, 270.0]],
["Mais dolce","","cotto","E","169999",[13.0, 5.5, 0.0, 0.09, 0.4, 0.093, 0.057, 1.683, 0.139, 0.0, 23.0, 3.0, 0.45, 26.0, 0.62, 218.0]],
["Platano (banana da cuocere)","","crudo","E","169130",[56.0, 18.4, 0.0, 0.0, 28.8, 0.062, 0.076, 0.672, 0.242, 0.0, 22.0, 3.0, 0.55, 36.0, 0.19, 487.0]],
["Platano (banana da cuocere)","","in padella con olio","E","168200",[66.0, 0, 0, 1.1, 31.8, 0.07, 0.02, 0.837, 0.29, 0, 0, 6.0, 0.62, 45.0, 0.24, 507.0]],
["Quinoa","","crudo","E","168874",[1.0, 0, 0.0, 2.44, 0.0, 0.36, 0.318, 1.52, 0.487, 0.0, 184.0, 47.0, 4.57, 197.0, 3.1, 563.0]],
["Quinoa","","cotto","E","168917",[0.0, 0.0, 0.0, 0.63, 0.0, 0.107, 0.11, 0.412, 0.123, 0.0, 42.0, 17.0, 1.49, 64.0, 1.09, 172.0]],
["Fagioli dell'occhio (frejol castilla)","secchi","","E","173758",[3.0, 1.5, 0.0, 0.39, 5.0, 0.853, 0.226, 2.075, 0.357, 0.0, 633.0, 110.0, 8.27, 184.0, 3.37, 1112.0]],
["Fagioli dell'occhio (frejol castilla)","cotti","","E","173759",[1.0, 0.4, 0.0, 0.28, 1.7, 0.202, 0.055, 0.495, 0.1, 0.0, 208.0, 24.0, 2.51, 53.0, 1.29, 278.0]],
["Piselli","","crudo","E","170419",[38.0, 40.0, 0, 0.13, 24.8, 0.266, 0.132, 2.09, 0.169, 0, 65.0, 25.0, 1.47, 33.0, 1.24, 244.0]],
["Piselli","","bollito","E","170420",[40.0, 14.2, 0, 0.14, 25.9, 0.259, 0.149, 2.02, 0.216, 0, 63.0, 27.0, 1.54, 39.0, 1.19, 271.0]],
["Cipolla","","crudo","E","170000",[0, 7.4, 0, 0.02, 0.4, 0.046, 0.027, 0.116, 0.12, 0, 19.0, 23.0, 0.21, 10.0, 0.17, 146.0]],
["Cipolla","","cotto","E","170001",[0, 5.2, 0, 0.02, 0.5, 0.042, 0.023, 0.165, 0.129, 0, 15.0, 22.0, 0.24, 11.0, 0.21, 166.0]],
["Cipollotto","","crudo","E","170005",[50.0, 18.8, 0, 0.55, 207.0, 0.055, 0.08, 0.525, 0.061, 0, 64.0, 72.0, 1.48, 20.0, 0.39, 276.0]],
["Trippa (mondongo)","","crudo","E","170599",[0, 0, 0, 0.09, 0, 0, 0.064, 0.881, 0.014, 1.39, 5.0, 69.0, 0.59, 13.0, 1.42, 67.0]],
["Trippa (mondongo)","","cotto","E","174769",[0, 0, null, 0.14, 0, 0, 0.025, 0.461, 0, 0.72, 3.0, 81.0, 0.66, 15.0, 1.71, 42.0]],
["Vitello","fesa (magro)","crudo","E","175269",[0, 0, null, 0.29, null, 0.08, 0.28, 9.56, 0.47, 1.05, 14.0, 5.0, 0.8, 27.0, 2.34, 372.0]],
["Vitello","fesa (magro)","alla piastra","E","174880",[0, 0, 0.6, 0.43, 1.3, 0.093, 0.47, 10.1, 0.761, 2.72, 8.0, 6.0, 1.39, 38.0, 3.29, 323.0]],
["Vitello","fesa (magro)","in padella con olio","E","175272",[0, 0, 0, 0.42, 5.0, 0.07, 0.37, 12.6, 0.51, 1.51, 16.0, 7.0, 0.87, 32.0, 3.38, 442.0]],
["Vitello","lombata (magro)","crudo","E","173826",[0, 0, 1.2, 0.27, 1.1, 0.086, 0.31, 7.25, 0.683, 2.65, 3.0, 11.0, 0.85, 47.0, 2.15, 260.0]],
["Vitello","lombata (magro)","al forno","E","175274",[0, 0, 0, 0.49, 5.5, 0.06, 0.3, 9.46, 0.37, 1.31, 16.0, 21.0, 0.85, 26.0, 3.24, 340.0]],
["Cotoletta","di vitello, impanata","in padella con olio","E","173819",[10.0, 0, 0, 0.53, 5.1, 0.16, 0.35, 10.3, 0.4, 1.24, 27.0, 39.0, 1.64, 31.0, 2.75, 371.0]],
["Cotoletta","di vitello, impanata","in friggitrice ad aria","A","175271",[10.0, 0, 0, 0.53, 5.1, 0.16, 0.36, 10.8, 0.42, 1.28, 28.0, 39.0, 1.64, 32.0, 2.87, 383.0]],
["Cotoletta","di pollo, impanata","in padella con olio","A","171078",[7.0, 0, 0.1, 0.42, 2.4, 0.079, 0.125, 14.8, 0.64, 0.37, 4.0, 16.0, 1.14, 31.0, 1.08, 276.0]],
["Cotoletta","di maiale, impanata","in padella con olio","A","167882",[3.0, 0, 0.5, 0.22, 0, 0.567, 0.395, 9.67, 0.562, 0.8, 0, 51.0, 0.99, 24.0, 3.42, 378.0]],
["Maiale","macinato","crudo","E","167902",[2.0, 0.7, null, null, null, 0.732, 0.235, 4.34, 0.383, 0.7, 5.0, 14.0, 0.88, 19.0, 2.2, 287.0]],
["Maiale","macinato","cotto","E","167903",[2.0, 0.7, 0.5, 0.21, 0, 0.706, 0.22, 4.21, 0.391, 0.54, 6.0, 22.0, 1.29, 24.0, 3.21, 362.0]],
["Maiale","spalla (magro)","crudo","E","167845",[2.0, 0.8, null, null, null, 0.884, 0.314, 4.28, 0.415, 0.84, 5.0, 14.0, 1.22, 21.0, 3.14, 341.0]],
["Maiale","spalla (magro)","al forno","E","167846",[2.0, 0.6, 1.0, 0.25, 0, 0.628, 0.37, 4.26, 0.317, 0.86, 5.0, 18.0, 1.5, 20.0, 4.16, 346.0]],
["Maiale","costine","crudo","E","167853",[0, 0, 2.3, 0.37, 0, 0.319, 0.251, 4.66, 0.574, 0.38, 0, 15.0, 0.91, 16.0, 2.5, 242.0]],
["Maiale","costine","al forno","E","169178",[0, 0, 2.2, 0.14, 0, 0.418, 0.328, 6.1, 0.59, 0.45, 0, 19.0, 1.43, 18.0, 3.26, 265.0]],
["Maiale","costine","bollito","E","167854",[3.0, 0, 2.6, 0.34, 0, 0.408, 0.382, 5.47, 0.35, 1.08, 4.0, 47.0, 1.85, 24.0, 4.6, 320.0]],
["Salsiccia di maiale","","crudo","E","171631",[0, 0, null, null, null, null, 0.23, 5.8, null, 1.0, null, 12.0, 1.77, 16.0, 1.91, 211.0]],
["Salsiccia di maiale","","in padella con olio","E","174586",[10.0, 0, 1.0, 0.25, 3.4, 0.346, 0.263, 6.28, 0.371, 0.9, 4.0, 13.0, 1.25, 19.0, 2.4, 339.0]],
["Salsiccia di maiale","","alla piastra","A","174586",[10.0, 0, 1.0, 0.25, 3.4, 0.346, 0.263, 6.28, 0.371, 0.9, 4.0, 13.0, 1.25, 19.0, 2.4, 339.0]],
["Hamburger di manzo (solo carne)","macinato 15% di grassi","crudo","E","171796",[4.0, 0, 0.1, 0.17, 1.3, 0.042, 0.151, 4.65, 0.346, 2.17, 6.0, 15.0, 2.09, 18.0, 4.48, 295.0]],
["Hamburger di manzo (solo carne)","macinato 15% di grassi","alla piastra","E","174033",[3.0, 0, 0, 0.13, 1.5, 0.043, 0.177, 5.78, 0.367, 2.79, 8.0, 20.0, 2.68, 22.0, 6.2, 349.0]],
["Hamburger di manzo (solo carne)","macinato 15% di grassi","al forno","A","174035",[3.0, 0, 0, 0.12, 1.6, 0.04, 0.171, 4.93, 0.338, 2.49, 6.0, 18.0, 2.74, 20.0, 6.45, 286.0]],
["Hamburger di manzo (solo carne)","macinato 20% di grassi","crudo","E","174036",[4.0, 0, 0.1, 0.17, 1.8, 0.043, 0.151, 4.23, 0.323, 2.14, 7.0, 18.0, 1.94, 17.0, 4.18, 270.0]],
["Hamburger di manzo (solo carne)","macinato 20% di grassi","alla piastra","E","171798",[3.0, 0, 0, 0.13, 1.5, 0.043, 0.177, 5.53, 0.356, 2.79, 9.0, 26.0, 2.59, 21.0, 6.07, 335.0]],
["Cozze","","crudo","E","174216",[48.0, 8.0, 0, 0.55, 0.1, 0.16, 0.21, 1.6, 0.05, 12.0, 42.0, 26.0, 3.95, 34.0, 1.6, 320.0]],
["Cozze","","cotto","E","174217",[91.0, 13.6, null, null, null, 0.3, 0.42, 3.0, 0.1, 24.0, 76.0, 33.0, 6.72, 37.0, 2.67, 268.0]],
["Vongole","","crudo","E","174214",[90.0, 0, 0, 0.68, 0.2, 0.015, 0.04, 0.35, 0.01, 11.3, 5.0, 39.0, 1.62, 19.0, 0.51, 46.0]],
["Vongole","","cotto","E","171975",[171.0, 22.1, null, null, null, 0.15, 0.426, 3.35, 0.11, 98.9, 29.0, 92.0, 2.81, 18.0, 2.73, 628.0]],
["Calamari","","crudo","E","174223",[10.0, 4.7, 0, 1.2, 0, 0.02, 0.412, 2.17, 0.056, 1.3, 5.0, 32.0, 0.68, 33.0, 1.53, 246.0]],
["Calamari","","in padella con olio","A","171982",[11.0, 4.2, null, null, null, 0.056, 0.458, 2.6, 0.058, 1.23, 14.0, 39.0, 1.01, 38.0, 1.74, 279.0]],
["Polpo","","crudo","E","174218",[45.0, 5.0, 0, 1.2, 0.1, 0.03, 0.04, 2.1, 0.36, 20.0, 16.0, 53.0, 5.3, 30.0, 1.68, 350.0]],
["Polpo","","cotto","E","174249",[90.0, 8.0, 0, 1.2, 0.1, 0.057, 0.076, 3.78, 0.648, 36.0, 24.0, 106.0, 9.54, 60.0, 3.36, 630.0]],
["Frutti di mare (misto)","","crudo","A","174216+174214+174210+174218",[59.2, 3.25, 0.025, 0.938, 0.175, 0.0563, 0.0762, 1.46, 0.145, 11.1, 20.5, 43.0, 2.77, 26.2, 1.19, 207.0]],
["Frutti di mare (misto)","","cotto","A","174217+171975+171971+174249",[110.0, 10.9, null, null, null, 0.135, 0.236, 3.2, 0.275, 40.1, 38.2, 80.5, 4.85, 38.0, 2.6, 424.0]]
];
const norm=s=>String(s).toLowerCase();
VD.forEach(r=>{
  const f=COMMON.find(x=>x.n===r[0]); if(!f) return;
  const v=f.v.find(x=>x.cut===r[1]&&x.how===r[2]); if(!v) return;
  const have=new Set(v.x.map(e=>norm(e.n)));
  r[5].forEach((val,i)=>{ if(val&&!have.has(norm(N[i]))) v.x.push({n:N[i],v:val,u:U[i]}); });
  v.vs=(r[3]==='E'?'USDA ':'USDA (alimento simile) ')+r[4];
});
})();
/* Nomi alternativi (spagnolo e altri) per la ricerca */
(function(){
const AL={'Mais dolce':'choclo maiz elote','Platano (banana da cuocere)':'platano frito platano maduro plantano maduro','Quinoa':'quinua quinoa','Fagioli dell\'occhio (frejol castilla)':'frejol castilla frijol caupi frejoles','Olluco':'olluquito papa lisa','Würstel':'hot dog salchicha salchichas','Barbabietola':'betarraga remolacha betabel','Salsa di soia':'sillao salsa de soja soya','Carote':'zanahoria','Patata':'papa patatas','Patata dolce':'camote batata boniato','Pasta di semola':'fideos pasta tallarines espagueti','Pasta integrale':'fideos integrales','Pomodori':'tomate tomates','Broccoli':'brocoli brocolis','Piselli':'arveja arvejas guisantes chicharos','Cipolla':'cebolla','Cipollotto':'cebolla china cebolleta cebollin cebolla verde','Pollo':'pollo muslo pechuga alitas','Tacchino, petto':'pavo pechuga de pavo','Manzo':'carne vacuna carne res bovino ternera carne molida','Vitello':'ternera carne de ternera','Maiale':'suino cerdo puerco costillas','Maiale, lonza':'suino cerdo lomo','Trippa (mondongo)':'mondongo callos tripa','Cotoletta':'cotoleta milanesa escalope','Cordon bleu':'cordon blue','Salsiccia di maiale':'chorizo salchicha embutido','Hamburger di manzo (solo carne)':'hamburguesa carne de hamburguesa','Frutti di mare (misto)':'mariscos frutos del mar','Cozze':'mejillones','Vongole':'almejas','Calamari':'calamares','Polpo':'pulpo','Gamberi':'camarones langostinos gambas','Salmone':'salmon','Tonno':'atun','Merluzzo':'bacalao merluza','Orata':'dorada','Salumi':'jamon fiambre','Uovo':'huevo huevos','Latte':'leche','Yogurt bianco':'yogur','Yogurt greco':'yogur griego','Mozzarella':'muzzarella queso','Parmigiano':'queso parmesano','Riso bianco':'arroz','Riso integrale':'arroz integral','Pane':'pan','Fiocchi d\'avena':'avena copos de avena','Ceci':'garbanzos','Lenticchie':'lentejas','Fagioli':'frijoles porotos judias alubias','Zucchine':'zapallito calabacin zucchini','Spinaci':'espinaca espinacas','Insalata':'lechuga ensalada','Funghi champignon':'hongos champinones setas','Peperoni':'pimiento morron pimenton','Banana':'platano banano','Mela':'manzana','Pera':'pera','Arancia':'naranja','Uva':'uvas','Fragole':'frutillas fresas','Mirtilli':'arandanos','Avocado':'palta aguacate','Anguria':'sandia','Melone':'melon','Pesca':'durazno melocoton','Albicocche':'damascos albaricoques','Ciliegie':'cerezas','Fichi':'higos','Clementine':'mandarina','Burro':'manteca mantequilla','Burro di arachidi':'mantequilla de mani','Mandorle':'almendras','Noci':'nueces','Arachidi':'mani cacahuates','Maionese':'mayonesa','Miele':'miel','Zucchero':'azucar','Caffè':'cafe','Tè':'te','Succo d\'arancia':'jugo de naranja zumo','Birra':'cerveza','Olio extravergine d\'oliva':'aceite de oliva','Tofu':'tofu','Ricotta vaccina':'ricota requeson'};
COMMON.forEach(f=>{f.al=AL[f.n]||'';});
})();
const COMMON_CATS=['Prodotti con etichetta','Carne','Pesce','Uova e latticini','Cereali e patate','Legumi','Verdure','Frutta','Fast food','Salse e condimenti','Altro'];
