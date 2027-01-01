// Every figure below is invented sample data, not a real price or forecast.
export const P=[
{id:'yog',n:'Yogyakarta',c:[180,120,60,90],rain:[23,21,20,14,9,5,3,2,4,10,17,21],t:'2 h 40 min',w:['Jakarta','Flight, 1 h 15 min','Airport train, 40 min','Yogyakarta'],
 d:[['The old city',['08:00','Taman Sari','Water palace, 2 hours'],['11:00','Lunch near the Kraton','10 minutes on foot'],['16:30','Malioboro','Walk before dinner']],['Temples',['06:00','Borobudur','Go early, it gets hot'],['13:00','Lunch in Muntilan','On the way back'],['16:00','Prambanan','Stay for sunset']],['Coast',['09:00','Parangtritis','Black sand beach'],['12:30','Seafood at Depok','Pick your fish'],['16:00','Dune walk','45 minutes']],['Merapi side',['07:30','Kaliurang','Cool air, short trails'],['12:00','Lunch in Pakem','Local warung'],['15:00','Ullen Sentalu','Museum, 1 hour']],['Crafts',['09:00','Batik class','3 hours'],['13:00','Kotagede','Silver workshops'],['17:00','Alun-Alun Kidul','Evening square']]]},
{id:'ubu',n:'Ubud',c:[260,170,90,80],rain:[22,19,16,10,8,6,5,4,6,10,15,20],t:'3 h 30 min',w:['Jakarta','Flight, 1 h 55 min','Car, 1 h 15 min','Ubud'],
 d:[['Ridge and market',['07:00','Campuhan Ridge','Easy walk, 1 hour'],['11:00','Ubud market','Bring small notes'],['17:00','Dance at the palace','Buy tickets at noon']],['Rice terraces',['08:00','Tegallalang','Quiet before 9'],['12:00','Lunch with a view','Terrace side'],['15:00','Tirta Empul','Bring a sarong']],['Lake temple',['08:00','Ulun Danu Beratan','About 1.5 hours by car'],['12:00','Lunch in Bedugul','Cool mountain air'],['15:00','Jatiluwih','Wide rice terraces']],['Waterfalls',['08:00','Tibumana','Short stairs'],['11:00','Kanto Lampo','Can be busy'],['15:00','Goa Gajah','1 hour']],['Villages',['09:00','Mas','Wood carving'],['12:00','Lunch in Sukawati','Local food'],['15:00','Celuk','Silver work']]]},
{id:'baj',n:'Labuan Bajo',c:[340,200,320,140],rain:[19,17,15,8,4,2,1,1,2,5,11,17],t:'3 h 05 min',w:['Jakarta','Flight, 2 h 30 min','Car, 15 min','Labuan Bajo'],
 d:[['Harbour',['14:00','Puncak Waringin','View over the bay'],['17:00','Sunset at Amelia Hill','Short climb'],['19:00','Kampung Ujung','Seafood stalls']],['Islands',['06:00','Padar Island','Climb before the heat'],['11:00','Pink Beach','Swim and lunch'],['14:00','Komodo Island','Walk with a ranger']],['Reef',['08:00','Kanawa','Snorkel from shore'],['12:00','Lunch on the boat','Included in the trip'],['15:00','Taka Makassar','Sandbar']],['On land',['09:00','Batu Cermin cave','1 hour'],['12:00','Lunch in town','On foot'],['15:00','Cunca Wulang','Canyon walk']],['Villages',['08:00','Melo village','Dance and weaving'],['12:00','Lunch in Ruteng road','Hill view'],['16:00','Last swim','Pede beach']]]},
{id:'bro',n:'Mount Bromo',c:[250,120,250,80],rain:[21,20,19,12,8,4,2,1,3,8,15,20],t:'5 h 10 min',w:['Jakarta','Flight, 1 h 30 min','Car, 3 h 10 min','Mount Bromo'],
 d:[['Arrive and rest',['14:00','Cemoro Lawang','Village on the rim'],['16:30','Rim walk','1 hour'],['19:00','Early dinner','Wake up at 3']],['Sunrise',['03:30','Penanjakan','Bring a warm jacket'],['07:30','Sea of Sand','Cross by jeep'],['09:00','Bromo crater','Steep stairs']],['Savanna',['08:00','Teletubbies Hill','Green after rain'],['10:30','Whispering sands','Short stop'],['13:00','Lunch in Ngadisari','On the way down']],['Waterfall',['08:00','Madakaripura','You will get wet'],['12:00','Lunch in Lumbang','Simple warung'],['15:00','Back to Cemoro Lawang','Rest']],['Slow morning',['08:00','Farm walk','Tengger village'],['11:00','Coffee on the rim','Last view'],['13:00','Drive down','Allow 3 hours']]]}];
export const MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
export const X={yog:['Old palaces, batik and temples at sunrise','A walkable old city with temples on one side and a volcano on the other.'],ubu:['Rice terraces and a lake temple','Green valleys, small workshops, and a temple on the water in the hills to the north.'],bro:['A crater above a sea of sand','You wake up at three for the sunrise, and it is worth it.'],baj:['Islands, reefs and wooden boats','A harbour town where most days start on the water.']};
// Free-licence photos in ph/: width, height, what it shows, photographer, licence, source page
export const PX={
'yog-prambanan':[800, 533, "Prambanan temples behind fallen stones", "Cmichel67", "by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Prambanan_Temple_Yogyakarta_Indonesia.jpg"],
'yog-tower':[800, 800, "Temple tower at Prambanan under a blue sky", "BangOzzy", "by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Candi_Prambanan_(Candi_Seribu).jpg"],
'ubu-lake':[533, 800, "Ulun Danu Beratan temple at sunrise", "Jimmy McIntyre", "by-sa/2.0", "https://commons.wikimedia.org/wiki/File:Ulun_Temple_on_Lake_Bratan_(7609679414).jpg"],
'baj-bay':[1024, 680, "Bay seen from a hotel in Labuan Bajo", "Jorge Láscar", "by/2.0", "https://www.flickr.com/photos/jlascar/16931924928"],
'baj-hill':[1024, 683, "Travellers above a bay on a Komodo sailing trip", "Hairi", "by/2.0", "https://www.flickr.com/photos/banditvskronik/18508987335"],
'yog-pool':[1024, 683, "Bathing pool at Taman Sari, Yogyakarta", "Danumurthi Mahendra", "by/2.0", "https://www.flickr.com/photos/dmahendra/4348576432"],
'yog-stupa':[759, 1024, "Stupas at Borobudur in low sun", "Bart Speelman", "by/2.0", "https://www.flickr.com/photos/jedavillabali/5000227155/"],
'yog-rice':[1024, 683, "Rice field with Mount Merapi behind it", "micko Cuna", "by/2.0", "https://www.flickr.com/photos/98438263@N03/9220043643"],
'tamansari':[1024, 683, "Round tunnel inside Taman Sari", "Anthony Cramp", "by/2.0", "https://www.flickr.com/photos/anthonycramp/2281695292"],
'gudeg':[800, 597, "Gudeg with rice in Yogyakarta", "ferfau", "by/2.0", "https://commons.wikimedia.org/wiki/File:Gudeg_Jogjakarta.jpg"],
'malioboro':[1024, 768, "Horse carriage and crowds on Malioboro street", "Bowo Prasetyo", "by/2.0", "https://www.flickr.com/photos/prazjp/3908456105"],
'borobudur':[1024, 576, "Buddha statue at Borobudur at dawn", "Jeremy Weate", "by/2.0", "https://www.flickr.com/photos/73542590@N00/15155377005"],
'prambanan-2':[768, 1024, "Temple tower at Prambanan", "Esme Vos", "by/2.0", "https://www.flickr.com/photos/esme/3932180267"],
'merapi':[1024, 768, "Mount Merapi above the trees", "Photo Dharma", "by/2.0", "https://www.flickr.com/photos/anandajoti/11678974435"],
'ubu-terrace':[1024, 683, "Tegallalang rice terraces", "McKay Savage", "by/2.0", "https://www.flickr.com/photos/mckaysavage/9696099727"],
'ubu-dance':[1024, 768, "Balinese dancer at Ubud Palace", "Anna & Michal", "by/2.0", "https://www.flickr.com/photos/michalo/10145142075"],
'ubu-fruit':[1024, 867, "Fruit stall at Ubud market", "Julia Gross", "by/2.0", "https://www.flickr.com/photos/7493258@N06/2257637774"],
'ubu-rice':[1024, 683, "Rice fields in Ubud", "McKay Savage", "by/2.0", "https://www.flickr.com/photos/mckaysavage/9681022917"],
'campuhan':[1024, 768, "Rice field along the Campuhan walk", "Fabio Achilli", "by/2.0", "https://www.flickr.com/photos/travelourplanet/15003876558"],
'market':[1024, 683, "Busy stalls at Ubud market", "DeepBluC", "by/2.0", "https://www.flickr.com/photos/deepsphotos/5397848910"],
'legong':[1024, 683, "Legong dancer in Ubud", "Matt Paish", "by/2.0", "https://www.flickr.com/photos/mattpaish/7479168952"],
'tegal':[1024, 683, "Huts and palms at Tegallalang", "McKay Savage", "by/2.0", "https://www.flickr.com/photos/mckaysavage/9699338200/"],
'empul':[800, 600, "Bathing pool at Tirta Empul", "Saranabhi", "by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Pura_Tirta_Empul,_Ubud,_Bali,_Indonesia.JPG"],
'beratan':[1024, 683, "Ulun Danu Beratan temple on the lake", "whyyan", "by/2.0", "https://www.flickr.com/photos/whyyan/8286910983"],
'jatiluwih':[1024, 767, "Rice fields at Jatiluwih", "Tracy Hunter", "by/2.0", "https://www.flickr.com/photos/tracyhunter/16777060867"],
'gajah':[800, 600, "Courtyard at Goa Gajah", "Eric Bajart", "by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Temple_de_Goa_Gajah_-_panoramio_-_Eric_Bajart.jpg"],
'bro-main':[1024, 678, "Mount Bromo and Semeru at first light", "Abdul Rahman", "by/2.0", "https://www.flickr.com/photos/abdulrahman-cc/7384323400"],
'bro-jeep':[1024, 577, "Jeep on the sand near Mount Bromo", "Indonesia Journey", "by/2.0", "https://www.flickr.com/photos/101629487@N08/10218174886"],
'bro-sand':[1024, 1024, "Ripples in the Sea of Sand", "Vivera Siregar", "by/2.0", "https://www.flickr.com/photos/viverasiregar/17282608740"],
'bro-fog':[1024, 689, "Fog around Mount Bromo", "FatPassport Inc.", "by/2.0", "https://www.flickr.com/photos/36790698@N08/3446033483"],
'penanjakan':[800, 529, "Mount Bromo seen from Penanjakan", "Arthamade", "by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Gunung_Bromo_penanjakan_satu.jpg"],
'crater':[1024, 768, "Smoke over the Bromo crater", "java tourism", "by/2.0", "https://www.flickr.com/photos/javatourism/2183731416"],
'teletubbies':[1024, 681, "Green hills behind Mount Bromo", "Tanti Ruwani", "by/2.0", "https://www.flickr.com/photos/sektordua/3603007652"],
'madakaripura':[531, 800, "Madakaripura waterfall", "ESCapade", "by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Waterfall_Madakaripura_A.JPG"],
'baj-main':[1024, 679, "Pink Beach seen from the hill", "jeffrey manzini", "by/2.0", "https://www.flickr.com/photos/j3ffm4n/5863099052"],
'baj-sunset':[800, 531, "Sunset over the bay in Labuan Bajo", "Jorge Láscar", "by/2.0", "https://commons.wikimedia.org/wiki/File:Sunset_in_Labuan_Bajo_(16499941353).jpg"],
'baj-dragon':[1024, 755, "Komodo dragon on Komodo Island", "Tracy Hunter", "by/2.0", "https://www.flickr.com/photos/tracyhunter/16787944809/"],
'baj-boat':[1024, 680, "Fishing boat on the way to Komodo Island", "Jorge Láscar", "by/2.0", "https://www.flickr.com/photos/jlascar/16932406568"],
'soto':[1024, 768, "Soto ayam, chicken soup with turmeric", "Alan C.", "by/2.0", "https://www.flickr.com/photos/alanchan/3994463689"],
'parangtritis':[1024, 768, "Silhouettes on the wet sand near Parangtritis at sunset", "Rendy Cipta Muliawan", "by/2.0", "https://www.flickr.com/photos/joerendy/13291569753"],
'ikan':[1024, 685, "Grilled fish on a banana leaf", "closari", "by/2.0", "https://www.flickr.com/photos/closari/2437372649"],
'campur':[1024, 768, "Rice with vegetables at a warung in Bali", "Kars Alfrink", "by/2.0", "https://www.flickr.com/photos/kaeru/9335863456"],
'bedugul':[1024, 768, "Mist over the lake in Bedugul", "java tourism", "by/2.0", "https://www.flickr.com/photos/javatourism/2192628707"],
'sand-2':[1024, 768, "Dark sand plain and temple below Mount Bromo", "Rudi  Ardiansyah", "by/2.0", "https://www.flickr.com/photos/rudiardiansyah/7214141338"],
'nasgor':[680, 952, "Nasi goreng with a fried egg", "chee.hong", "by/2.0", "https://www.flickr.com/photos/chleong/3785613082"],
'kanawa':[800, 456, "Wooden jetty at Kanawa Island", "Jordy Meow", "by/3.0", "https://commons.wikimedia.org/wiki/File:Kanawa_Island.jpg"],
'knp':[800, 519, "Small island in Komodo National Park", "Jon Chia", "by/2.0", "https://commons.wikimedia.org/wiki/File:Serenity_-_Komodo_National_Park.jpg"],
'pier':[1024, 680, "Pier at Labuan Bajo", "Jorge Láscar", "by/2.0", "https://www.flickr.com/photos/jlascar/17119069601"],
'dusk':[800, 531, "Boats at sunset in Labuan Bajo", "Jorge Láscar", "by/2.0", "https://commons.wikimedia.org/wiki/File:Sunset_in_Labuan_Bajo_(17094126756).jpg"],
'pink':[1024, 680, "Clear water at Pink Beach", "Jorge Láscar", "by/2.0", "https://www.flickr.com/photos/jlascar/17124468635"],
'komodo':[1024, 680, "Walking trail on Komodo Island", "Jorge Láscar", "by/2.0", "https://www.flickr.com/photos/jlascar/17119953215"],
'deck':[859, 1024, "Deck of a boat to Komodo Island", "Tracy Hunter", "by/2.0", "https://www.flickr.com/photos/tracyhunter/16970490075"]};
// First photo is the big one
export const GAL={yog:['yog-prambanan','yog-pool','yog-stupa','malioboro','yog-rice'],ubu:['ubu-lake','ubu-terrace','ubu-dance','ubu-fruit','ubu-rice'],bro:['bro-main','crater','bro-jeep','bro-fog','bro-sand'],baj:['baj-main','baj-bay','baj-sunset','baj-dragon','baj-boat']};
export const NOTE={'Dune walk':'Sand at Mount Bromo','Taka Makassar':'Komodo National Park','Padar Island':'Komodo National Park'};
export const STOP={'Lunch in Muntilan':'soto','Lunch in Pakem':'gudeg','Lunch in Sukawati':'campur','Lunch in Lumbang':'nasgor',Parangtritis:'parangtritis','Seafood at Depok':'ikan','Dune walk':'bro-sand','Lunch with a view':'campur','Lunch in Bedugul':'bedugul','Whispering sands':'sand-2','Lunch in Ngadisari':'nasgor',Kanawa:'kanawa','Taka Makassar':'knp','Taman Sari':'tamansari','Lunch near the Kraton':'gudeg',Malioboro:'malioboro',Borobudur:'borobudur',Prambanan:'prambanan-2',Kaliurang:'merapi','Campuhan Ridge':'campuhan','Ubud market':'market','Dance at the palace':'legong',Tegallalang:'tegal','Tirta Empul':'empul','Ulun Danu Beratan':'beratan',Jatiluwih:'jatiluwih','Goa Gajah':'gajah',Penanjakan:'penanjakan','Sea of Sand':'bro-jeep','Bromo crater':'crater','Teletubbies Hill':'teletubbies',Madakaripura:'madakaripura','Puncak Waringin':'pier','Sunset at Amelia Hill':'dusk','Padar Island':'baj-hill','Pink Beach':'pink','Komodo Island':'komodo','Lunch on the boat':'deck'};
// Home: the tall card of each place, with the part of the photo to keep in view
export const CARD={yog:['yog-tower','50% 40%'],ubu:['ubu-lake','60% 50%'],bro:['crater','72% 50%'],baj:['baj-main','45% 50%']};
export const FAQ=[['Who pays for the AI?','Planning a trip never uses the AI. When you ask the AI for a change, the first few answers cost you nothing. After that, answers count against your own AI plan, such as ChatGPT or Claude.'],['Does this site see my password?','No. You sign in with your AI provider, not here.'],['Do I have to buy something?','No. If you already have ChatGPT or Claude, you can use it. TensorPass also has a free option.'],['What uses a free answer?','Only a request you send to the AI on your trip page. Planning, changing the place or days, and these questions never do.'],['What happens to my trip when the free answers run out?','It stays on your screen. You connect an account and carry on with the same trip.'],['Who can read what I ask?','Free questions go to a free AI provider that may use them for training. Leave out names and contact details.']];
// maps/*-loc.webp are drawn from OpenStreetMap roads and real terrain, on a 480x370 grid. First entry is the place itself.
export const LOC={yog:[['Yogyakarta',246,207],['Borobudur',137,80],['Prambanan',327,176],['Mount Merapi',297,35]],ubu:[['Ubud',226,215],['Denpasar',189,336],['Mount Agung',404,82],['Lake Beratan',150,27]],bro:[['Mount Bromo',161,205],['Probolinggo',401,32],['Mount Semeru',132,352]],baj:[['Labuan Bajo',325,142],['Komodo Island',80,173],['Rinca Island',206,261],['Padar Island',145,234]]};
// What to search for in Google Maps when the stop's name is not a place name
export const AREA={yog:'Yogyakarta',ubu:'Bali',bro:'Bromo, East Java',baj:'Labuan Bajo'}
export const FIND={'Dance at the palace':'Ubud Palace','Dune walk':'Gumuk Pasir Parangkusumo','Rim walk':'Cemoro Lawang','Farm walk':'Ngadisari','Back to Cemoro Lawang':'Cemoro Lawang','Drive down':'Probolinggo','Last swim':'Pede beach','Sunset at Amelia Hill':'Amelia Hill','Kanawa':'Kanawa Island','Mas':'Mas village','Celuk':'Celuk village','Seafood at Depok':'Depok beach'};
// Sample reviews only. Real ones replace them.
export const REV={yog:[['yog-stupa','Borobudur before seven. Worth the alarm.','3 days, couple'],['yog-pool','Taman Sari takes two hours, no more.','3 days, family'],['ikan','Bring cash for the fish at Depok.','4 days, friends']],
ubu:[['ubu-terrace','Tegallalang is calm before nine.','3 days, couple'],['bedugul','Bring a jacket to the lake temple.','4 days, family'],['ubu-dance','Buy the dance ticket early.','2 days, friends']],
bro:[['penanjakan','Penanjakan is colder than you think.','3 days, couple'],['bro-jeep','Cover your nose on the Sea of Sand.','2 days, friends'],['bro-fog','Sleep early. Three in the morning comes fast.','3 days, family']],
baj:[['baj-hill','Climb Padar first, before the heat.','3 days, friends'],['baj-boat','Take something for seasickness.','3 days, couple'],['baj-dragon','Stay close to the ranger on Komodo.','4 days, family']]};
