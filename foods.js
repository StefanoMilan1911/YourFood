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
F('Proteine in polvere (whey)',A,'g',[['valori tipici','',380,80,6,5,0,'s']],'Cambia molto da marca a marca: meglio usare l\'etichetta del tuo barattolo.');

/* Quantita' di partenza tipiche (g o ml, come lo mangi): sono MIE stime, l'app lo avvisa. Test = testo cercato dentro "parte cottura". */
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
const COMMON_CATS=['Prodotti con etichetta','Carne','Pesce','Uova e latticini','Cereali e patate','Legumi','Verdure','Frutta','Fast food','Salse e condimenti','Altro'];
