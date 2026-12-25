'use strict';
/* Bahasa Prancis: angka ke kata, cara baca, konjugasi (dari aplikasi lama, dirapikan) */
/* ---------- angka -> kata ---------- */
const U=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf'];
const TENS=['','','vingt','trente','quarante','cinquante','soixante'];
function n99(n,fin){
 if(n<20)return U[n];
 if(n<70){const t=TENS[n/10|0],u=n%10;return u==0?t:u==1?t+' et un':t+'-'+U[u]}
 if(n<80)return n==71?'soixante et onze':'soixante-'+U[n-60];
 return n==80?(fin?'quatre-vingts':'quatre-vingt'):'quatre-vingt-'+U[n-80];
}
function n999(n,fin){
 if(n<100)return n99(n,fin);
 const c=n/100|0,r=n%100;let s=c==1?'cent':U[c]+' cent'+(r==0&&fin?'s':'');
 return r?s+' '+n99(r,fin):s;
}
function numFr(n){
 n=Math.floor(n);if(n<1000)return n999(n,true);
 if(n>=1e9){const b=Math.floor(n/1e9),r=n%1e9;return numFr(b)+' milliard'+(b>1?'s':'')+(r?' '+numFr(r):'')}
 if(n>=1e6){const m=Math.floor(n/1e6),r=n%1e6;return n999(m,true)+' million'+(m>1?'s':'')+(r?' '+numFr(r):'')}
 const k=Math.floor(n/1000),r=n%1000;
 return (k==1?'mille':n999(k,false)+' mille')+(r?' '+n999(r,true):'');
}
const femNum=s=>s.replace(/\bun$/,'une');
function timeFr(h,m){return (h==0?'zéro':femNum(numFr(h)))+(h<2?' heure':' heures')+(m?' '+femNum(numFr(m)):'')}
function timeCasual(h,m){ // jam 12-an
 const b=x=>x==0?'minuit':x==12?'midi':femNum(numFr(x%12))+(x%12==1?' heure':' heures');
 const nx=(h+1)%24;
 const per=x=>(x==0||x==12)?'':x<12?' du matin':x<18?" de l'après-midi":' du soir';
 const demi=(h==0||h==12)?'et demi':'et demie';
 if(m==0)return b(h)+per(h);if(m==15)return b(h)+' et quart'+per(h);if(m==30)return b(h)+' '+demi+per(h);
 if(m==45)return b(nx)+' moins le quart'+per(nx);
 return m<30?b(h)+' '+femNum(numFr(m))+per(h):b(nx)+' moins '+femNum(numFr(60-m))+per(nx);
}
function priceFr(c){const e=Math.floor(c/100),r=c%100;return numFr(e)+(e<2?' euro':/ (million|milliard)s?$/.test(numFr(e))?" d'euros":' euros')+(r?' '+numFr(r):'')}
const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const BULAN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const dateFr=(d,m)=>'le '+(d==1?'premier':numFr(d))+' '+MOIS[m-1];
const telGroups=s=>s.match(/\d\d/g);
const telFr=s=>telGroups(s).map(g=>g[0]=='0'?'zéro '+U[+g[1]]:numFr(+g)).join(', ');
function digits2words(s){
 return s.replace(/(\d{1,2}) ?h(?: ?(\d\d))?(?![a-zé])/g,(m,a,b)=>timeFr(+a,b?+b:0))
  .replace(/(\d+)[,.](\d\d) ?€/g,(m,a,b)=>priceFr(+a*100+ +b)).replace(/(\d+) ?€/g,(m,a)=>priceFr(+a*100))
  .replace(/(\d),(\d+)/g,(m,a,b)=>a+' virgule '+b)
  .replace(/\b1er\b/g,'premier').replace(/(\d) ?%/g,'$1 pour cent').replace(/(\d)[   ](?=\d{3}\b)/g,'$1')
  .replace(/\d+/g,m=>numFr(+m));
}

/* ---------- cara baca ala Indonesia ---------- */
const EX={};
`est=è|es=è|et=é|les=l é|des=d é|mes=m é|tes=t é|ses=s é|ces=s é|le=l e|de=d e|je=zh e|me=m e|te=t e|se=s e|ne=n e|ce=s e|que=k e|eu=ü|eue=ü|eus=ü|eut=ü
un=eun|une=ü n|ont=on|sont=s on|a=a|à=a|ai=é|as=a|y=i|en=an|où=u|ou=u|oui=w i|non=n on|moi=m w a|pas=p a|plus=p l ü|tous=t u|tout=t u
fils=f i s|femme=f a m|femmes=f a m|monsieur=m e s y eu|messieurs=m é s y eu|madame=m a d a m|mademoiselle=m a d m w a z è l
aujourd'hui=o zh u r d Y i|quelqu'un=k è l k eun|est-ce=è s|août=u t|huit=Y i t|sept=s è t|neuf=n eu f|six=s i s|dix=d i s|cinq=s èn k|vingt=v èn|vingts=v èn|cent=s an|cents=s an|zéro=z é r o|onze=on z|second=s e g on|seconde=s e g on d|deuxième=d eu z y è m|sixième=s i z y è m|dixième=d i z y è m
ville=v i l|mille=m i l|tranquille=t r an k i l|villa=v i l a|village=v i l a zh|million=m i l y on|milliard=m i l y a r
mer=m è r|hiver=i v è r|cher=sh è r|fer=f è r|hier=i y è r|super=s ü p è r|vers=v è r|univers=ü n i v è r|envers=an v è r|travers=t r a v è r|ver=v è r|vert=v è r|verts=v è r|divers=d i v è r|cancer=k an s è r|verre=v è r
avec=a v è k|sac=s a k|parc=p a r k|blanc=b l an|blancs=b l an|blanche=b l an sh|franc=f r an|banc=b an|tabac=t a b a|porc=p o r|estomac=è s t o m a|donc=d on k
gentil=zh an t i|gentille=zh an t i y|outil=u t i|persil=p è r s i|fusil=f ü z i|sourcil=s u r s i
but=b ü t|net=n è t|ouest=w è s t|internet=èn t è r n è t|direct=d i r è k t|correct=k o r è k t|exact=è g z a k t|sud=s ü d|sud-est=s ü d è s t|foot=f u t|week-end=w i k è n d|test=t è s t|ouf=u f
bus=b ü s|sens=s an s|mars=m a r s|autobus=o t o b ü s|os=o s|ours=u r s|maïs=m a i s|tennis=t é n i s|campus=k an p ü s|virus=v i r ü s|cactus=k a k t ü s|hélas=é l a s|plusieurs=p l ü z y eu r|jadis=zh a d i s
œuf=eu f|œufs=eu|œil=eu y|yeux=y eu|œuvre=eu v r|bœuf=b eu f|bœufs=b eu|clef=k l é|nerf=n è r
pays=p é i|paysage=p é i z a zh|paysan=p é i z an|abbaye=a b é i|août=u t|noël=n o è l|naïf=n a i f|examen=è g z a m èn|examens=è g z a m èn|agenda=a zh èn d a|rendez=r an d é|rendez-vous=r an d é v u|bienvenue=b y èn v n ü|maintenant=m èn t n an
faisons=f e z on|faisais=f e z è|faisait=f e z è|faisaient=f e z è|faisions=f e z y on|faisiez=f e z y é|faisant=f e z an|parents=p a r an
orchestre=o r k è s t r|technique=t è k n i k|technologie=t è k n o l o zh i|chœur=k eu r|psychologie=p s i k o l o zh i|écho=é k o|chorale=k o r a l|archéologue=a r k é o l o g
question=k è s t y on|questions=k è s t y on|suggestion=s ü g zh è s t y on|gestion=zh è s t y on
patient=p a s y an|patients=p a s y an|patiente=p a s y an t|client=k l i y an|clients=k l i y an|cliente=k l i y an t|impatient=èn p a s y an|patience=p a s y an s|science=s y an s|sciences=s y an s|expérience=è k s p é r y an s|ambiance=an b y an s|orient=o r y an|ingrédient=èn g r é d y an|ingrédients=èn g r é d y an
dessus=d e s ü|dessous=d e s u|ressembler=r e s an b l é|ressemblé=r e s an b l é|ressemble=r e s an b l|dépaysement=d é p é i z m an|septième=s è t y è m|baptiser=b a t i z é|aller-retour=a l é r e t u r|dessert=d é s è r|desserts=d é s è r|dessin=d é s èn|essence=é s an s|essayer=é s è y é|essayé=é s è y é|effet=é f è|message=m é s a zh|messages=m é s a zh|descendre=d é s an d r|descendu=d é s an d ü|descends=d é s an|descendez=d é s an d é|intéressant=èn t é r é s an|intéressante=èn t é r é s an t|intéresser=èn t é r é s é|professeur=p r o f è s eu r|prof=p r o f
club=k l eu b|jean=zh i n|jeans=zh i n|short=sh o r t|shopping=sh o p i ng|parking=p a r k i ng|camping=k an p i ng|footing=f u t i ng|jogging=zh o g i ng|toast=t o s t|email=i m è l|e-mail=i m è l|emails=i m è l|baguette=b a g è t|cool=k u l|film=f i l m|films=f i l m|album=a l b o m|maximum=m a k s i m o m|minimum=m i n i m o m|forum=f o r o m|parfum=p a r f eun|rhum=r o m|steak=s t è k|sandwich=s an d w i sh|sandwichs=s an d w i sh|jazz=zh a z|match=m a t sh|wifi=w i f i|quiz=k w i z|yoga=y o g a|podcast=p o d k a s t|podcasts=p o d k a s t|serial=s é r y a l|skype=s k a y p|selfie=s è l f i|sms=è s è m è s|sncf=è s è n s é è f|rer=è r e è r|tgv=t é zh é v é|ok=o k é|bof=b o f|hum=eu m|euh=eu|ah=a|oh=o|eh=é|hé=é|toc=t o k
automne=o t o n|condamner=k on d a n é|compter=k on t é|compte=k on t|comptez=k on t é|sculpture=s k ü l t ü r|baptême=b a t è m|temps=t an|longtemps=l on t an|printemps=p r èn t an|plomb=p l on|aplomb=a p l on|corps=k o r|respect=r è s p è|aspect=a s p è|instinct=èn s t èn|suspect=s ü s p è|doigt=d w a|doigts=d w a|vingtaine=v èn t è n
oignon=o ny on|oignons=o ny on|quoi=k w a|pourquoi=p u r k w a|croissant=k r w a s an|poêle=p w a l|moelle=m w a l|poire=p w a r
ennui=an n Y i|ennuyer=an n Y i y é|ennuyeux=an n Y i y eu|ennuyeuse=an n Y i y eu z|ennuie=an n Y i|emmener=an m n é|emmène=an m è n|emmené=an m n é|enivrer=an i v r é|enneigé=an n é zh é
solennel=s o l a n è l|évidemment=é v i d a m an|récemment=r é s a m an|fréquemment=f r é k a m an|patiemment=p a s y a m an|prudemment=p r ü d a m an|violemment=v y o l a m an|différemment=d i f é r a m an|couramment=k u r a m an
fier=f y è r|fière=f y è r|gaz=g a z|chez=sh é|nez=n é|assez=a s é|riz=r i|clé=k l é|août=u t|lille=l i l|paris=p a r i|bordeaux=b o r d o|reims=r èn s|metz=m è s|louis=l w i|lucas=l ü k a|nicolas=n i k o l a|thomas=t o m a|inès=i n è s|agnès=a ny è s|jacques=zh a k|marseille=m a r s è y|versailles=v è r s a y|lyon=l y on|strasbourg=s t r a z b u r|toulouse=t u l u z|caen=k an|saint=s èn|indonésien=èn d o n é z y èn|indonésienne=èn d o n é z y è n|jakarta=zh a k a r t a|bali=b a l i|rayan=r a y a n|hugo=ü g o|emma=è m a|anna=a n a|yogyakarta=y o g y a k a r t a|bandung=b an d u ng|surabaya=s u r a b a y a
second=s e g on|chocolat=sh o k o l a|toilettes=t w a l è t|abeille=a b è y|monnaie=m o n è|fauteuil=f o t eu y|écureuil=é k ü r eu y|grenouille=g r e n u y|serrurerie=s é r ü r r i|vent=v an|lent=l an|dent=d an|dents=d an|gens=zh an|sentir=s an t i r|peut-être=p eu t è t r|celui=s e l Y i|celui-ci=s e l Y i s i|lui=l Y i|puis=p Y i|depuis=d e p Y i|suis=s Y i|nuit=n Y i|pluie=p l Y i|cuisine=k Y i z i n|huile=Y i l|huître=Y i t r
jus=zh ü|déjà=d é zh a|là-bas=l a b a|là=l a|voilà=v w a l a|ça=s a|dehors=d e o r|cahier=k a y é|trahir=t r a i r|envahir=an v a i r|alcool=a l k o l|coopération=k o o p é r a s y on|zoo=z o|radio=r a d y o|studio=s t ü d y o|bonhomme=b o n o m|bonheur=b o n eu r|malheureusement=m a l eu r eu z m an|malheureux=m a l eu r eu|heureusement=eu r eu z m an|aimerais=è m r è
wijaya=w i j a y a|dewi=d é w i|karim=k a r i m|laurent=l o r an|pénicilline=p é n i s i l i n|asseoir=a s w a r|asseyez=a s è y é|centre=s an t r|centre-ville=s an t r e v i l|pouls=p u|gars=g a|vain=v èn|hyp=i p|rizky=r i s k i|ayu=a y u|bangku=b a ng k u|tgv=t é zh é v é|léa=l é a|théo=t é o|paierai=p è r é|paieras=p è r a|paiera=p è r a|paierons=p è r on|paierez=p è r é|paieront=p è r on|paierais=p è r è|paierait=p è r è|paierions=p è r y on|paieriez=p è r y é|paieraient=p è r è|müller=m ü l è r|ressortir=r e s o r t i r|dangereux=d an zh r eu|jeudi=zh eu d i|tsunami=t s ü n a m i|pizza=p i d z a|pizzas=p i d z a|batik=b a t i k|nasi=n a s i|goreng=g o r è ng|rendang=r è n d a ng|tempe=t è m p é
parasol=p a r a s o l|tournesol=t u r n e s o l|vraisemblable=v r è s an b l a b l|asymétrie=a s i m é t r i|aussitôt=o s i t o|taxi=t a k s i|taxis=t a k s i|soixante=s w a s an t|bruxelles=b r ü s è l|auxerre=o s è r|auxiliaire=o k s i l y è r
accès=a k s è|succès=s ü k s è|très=t r è|près=p r è|après=a p r è|dès=d è|progrès=p r o g r è|excès=è k s è|exprès=è k s p r è|après-midi=a p r è m i d i|congrès=k on g r è|décès=d é s è|procès=p r o s è
quelques=k è l k|presque=p r è s k|lorsque=l o r s k|puisque=p Y i s k|jusque=zh ü s k|parce=p a r s|quelque=k è l k|quelquefois=k è l k e f w a|lequel=l e k è l|laquelle=l a k è l|desquels=d é k è l|tel=t è l
médecin=m é d s èn|prenons=p r e n on|prenez=p r e n é|aspirine=a s p i r i n|grand-mère=g r an m è r|grand-père=g r an p è r|grands-parents=g r an p a r an|petit-déjeuner=p e t i d é zh eu n é|petit-fils=p e t i f i s|belle-mère=b è l m è r|beau-père=b o p è r|arc-en-ciel=a r k an s y è l
ciel=s y è l|miel=m y è l|hôtel=o t è l|sel=s è l|quel=k è l|quels=k è l|quelle=k è l|chef=sh è f|bref=b r è f|rez=r é|rez-de-chaussée=r é d sh o s é|tee-shirt=t i sh eu r t|pull=p ü l|basket=b a s k è t|baskets=b a s k è t|ticket=t i k è|tiens=t y èn|tient=t y èn|tiennent=t y è n|vient=v y èn|revient=r e v y èn|devient=d e v y èn|convient=k on v y èn|appartient=a p a r t y èn
étudiant=é t ü d y an|étudiante=é t ü d y an t|étudier=é t ü d y é|science-fiction=s y an s f i k s y on|brioche=b r i y o sh|brioches=b r i y o sh|prière=p r i y è r|clientèle=k l i y an t è l|pot-au-feu=p o t o f eu|pôle=p o l
boulangerie=b u l an zh r i|boulangeries=b u l an zh r i|appeler=a p l é|geler=zh e l é|hall=o l|handball=an d b a l|basket-ball=b a s k è t b o l|baby-foot=b a b i f u t|eux=eu|ceux=s eu|secrétaire=s e k r é t è r|ananas=a n a n a|fruits=f r Y i|fruit=f r Y i|minuit=m i n Y i|ail=a y|ouais=w è|bah=b a|ben=b èn|hein=èn|chut=sh ü t|coucou=k u k u|bises=b i z|fin=f èn|faim=f èn|fenêtre=f e n è t r|tabasco=t a b a s k o
gratuit=g r a t Y i|gratuite=g r a t Y i t|circuit=s i r k Y i|bruit=b r Y i|biscuit=b i s k Y i|muet=m ü è|duo=d ü o|cueillir=k eu y i r|accueil=a k eu y|recueil=r e k eu y|orgueil=o r g eu y|accueillir=a k eu y i r|linguistique=l èn g Y i s t i k|aiguille=è g Y i y|geôle=zh o l|gageure=g a zh ü r|rythme=r i t m|hymne=i m n|interview=èn t è r v y u|business=b i z n è s|mesdames=m é d a m|messagerie=m é s a zh r i
paient=p è|paie=p è|paies=p è|voient=v w a|croient=k r w a|soient=s w a|aient=è|aies=è|aie=è|ait=è|crient=k r i|jouent=zh u|louent=l u|étudient=é t ü d i|remercient=r e m è r s i|oublient=u b l i|marient=m a r i|apprécient=a p r é s i|parlent=p a r l|rient=r i
serai=s e r é|seras=s e r a|sera=s e r a|serons=s e r on|serez=s e r é|seront=s e r on|serais=s e r è|serait=s e r è|serions=s e r y on|seriez=s e r y é|seraient=s e r è|ferai=f e r é|feras=f e r a|fera=f e r a|ferons=f e r on|ferez=f e r é|feront=f e r on|ferais=f e r è|ferait=f e r è|ferions=f e r y on|feriez=f e r y é|feraient=f e r è|geai=zh è|quai=k è|vrai=v r è|mai=m è|délai=d é l è|balai=b a l è|essai=é s è|lait=l è
abricot=a b r i k o|jacuzzi=zh a k u z i|fjord=f y o r d|bonsoir=b on s w a r|transport=t r an s p o r|transports=t r an s p o r|transformer=t r an s f o r m é|ski=s k i|celsius=s è l s y ü s|coq=k o k|lys=l i s|mœurs=m eu r s|cap=k a p|stop=s t o p|hop=o p|slip=s l i p|top=t o p|sirop=s i r o|trop=t r o|beaucoup=b o k u|champ=sh an|camp=k an|galop=g a l o|laptop=l a p t o p|chips=sh i p s|cours=k u r|toujours=t u zh u r|alors=a l o r|dollars=d o l a r|velours=v e l u r
emporter=an p o r t é|eiffel=è f è l|orsay=o r s è|nice=n i s|quoique=k w a k|virgule=v i r g ü l|mesurer=m e z ü r é|vis-à-vis=v i z a v i|métro=m é t r o|cerf=s è r|cette=s è t|cet=s è t|septembre=s è p t an b r|septante=s è p t an t|nonante=n o n an t|huitante=Y i t an t|jeune=zh eu n|jeûne=zh eu n|déjeuner=d é zh eu n é|pneu=p n eu`
.split(/[|\n]/).forEach(x=>{const i=x.indexOf('=');if(i>0)EX[x.slice(0,i)]=x.slice(i+1)});
const NASENT=/^(argent|souvent|accident|incident|content|mécontent|urgent|différent|excellent|prudent|imprudent|président|résident|agent|talent|absent|présent|équivalent|serpent|occident|cent|récent|évident|permanent|violent|intelligent|indépendant|continent|parent|torrent|couvent|adolescent|innocent|fréquent|insolent|accent|ingrédient|indulgent|précédent|suivant|compétent|transparent|puissent_)s?$/;
const MENTV=/^(aiment|forment|dorment|ferment|consomment|confirment|dépriment|expriment|nomment|informent|fument|allument|endorment|estiment)$/;
const VW='aeiouyàâäéèêëîïôöùûüœ';
const RULES=[
 ['\\b(?=\\B)',null],
].slice(1);
const RG=(s,o)=>RULES.push([new RegExp('(?:'+s+')','y'),o]);
const N0='(?![nmh'+VW+'])';
RG('ênt$','an');RG('aient$','è');RG('ers?$','é');RG('ez$','é');RG('eds?$','é');
RG('(?<=['+VW+'])e(?:s|nt)?$','');RG('e(?:s|nt)?$','');
RG('(?<=^d)esc(?=e)','é s');RG('ie(?=r(?:ai|ais|ait|aient|as?|ons|ez|ont|ions|iez)$)','i');RG('(?<=[aou]i?|[aou]y)e(?=r(?:ai|ais|ait|aient|as?|ons|ez|ont|ions|iez)$)','');RG('cqu','k');RG('c$','k');RG('(?<=[r])gs?$','');RG('(?<=n)gs?$','');
RG('(?<=[cf])s$','');RG('(?<=[lr])f?s$','');RG('[dtpsxz]+$','');
RG('aill?(?=$|[eè'+VW+'])','a y');RG('ails$','a y');RG('eill?(?=$|['+VW+'])','è y');RG('eils$','è y');
RG('ueil(?:l|s?$)','eu y');RG('euil(?:l|s?$)','eu y');RG('ouill','u y');RG('(?<![aeou])ill(?=['+VW+'])','i y');
RG('eaux?','o');RG('aux$','o');RG('au','o');RG('oin'+N0,'w èn');RG('oy(?=['+VW+'])','w a y');RG('o[iy]|oî','w a');RG('o[uùû]','u');
RG('œu?','eu');RG('eû','ü');RG('eu','eu');
RG('ain'+N0+'|aim'+N0+'|ein'+N0+'|eim'+N0,'èn');
RG('(?<=[iyé])en(?=s?$)','èn');RG('(?<=[iy])en(?=[dt])','èn');
RG('ay(?=['+VW+'])','è y');RG('ai$','é');RG('a[iîy]|e[iy]','è');RG('uy(?=['+VW+'])','Y i y');RG('uie?(?=s?$)','Y i');RG('ui(?!['+VW+'])','Y i');RG('(?<=^com)pt','t');
RG('[aâ][nm]'+N0+'|e[nm]'+N0,'an');RG('[iîïy][nm]'+N0,'èn');RG('om(?=pt)','on');RG('o[nm]'+N0,'on');RG('u[nm]'+N0,'eun');
RG('(?<!s)tion','s y on');RG('(?<!s)tia','s y a');RG('(?<!s)tie(?=l|u)','s y è');
RG('sch','sh');RG('ch','sh');RG('ph','f');RG('th','t');RG('gn','ny');RG('qu|q|ck','k');RG('gu(?=[eiyéèêî])','g');RG('ge(?=[aoâô])','zh');
RG('gg','g');RG('g(?=[eiyéèêî])','zh');RG('g','g');RG('cc(?=[eiyéè])','k s');RG('cc','k');RG('sc(?=[eiyéèê])','s');RG('c(?=[eiyéèêî])','s');RG('ç','s');RG('c','k');
RG('ss','s');RG('(?<=['+VW+'])s(?=['+VW+'h])','z');RG('s','s');
RG('(?<=^e)xh?(?=['+VW+'])','g z');RG('xc(?=[eiéè])','k s');RG('x','k s');
for(const c of 'bdflmnprtvz')RG(c+c+'?',c);
RG('j','zh');RG('k','k');RG('w','w');RG('h','');
RG('(?<=[bcdfgptv][lr])i(?=[aeouéèêàâôœ])','i y');RG('i(?=[aoéèêàâôœ]|e(?!$|s$|nt$)|ou|u)','y');RG('y(?=['+VW+'])','y');RG('[iîïy]','i');
RG('é','é');RG('[èêë]','è');
RG('ets?$','è');RG('e(?=[lrfcxp]s?$)','è');RG('e(?=x)','è');
RG('e(?=(?:[bcdfgptv][lr]|ch|ph|th|gn|qu|gu)['+VW+'])','e');RG('e(?=rr)','è');RG('e(?=(?:ss|ff|ll|rr|mm|nn|tt|pp|zz|cc|sc)[éi])','é');
RG('e(?=[bcdfghjklmnpqrstvxz]{2})','è');RG('e','e');
RG('[aàâä]','a');RG('[oôö]','o');RG('[uùûü]','ü');RG("[-'’]",'');
const VOW=new Set(['a','i','u','ü','é','è','e','o','eu','an','on','èn','eun']);
function g2pRaw(w){
 if(EX[w]!==undefined)return EX[w].split(' ');
 if(/[sx]$/.test(w)&&w.length>4&&EX[w.slice(0,-1)])return EX[w.slice(0,-1)].split(' ');
 let out=[],i=0,W=w;
 if(/ents?$/.test(w)&&((/ments?$/.test(w)&&!MENTV.test(w))||NASENT.test(w)))W=w.replace(/ents?$/,'ênt');
 while(i<W.length){let hit=false;
  for(const [re,o] of RULES){re.lastIndex=i;const m=re.exec(W);if(m&&m[0].length){if(o)out.push(...o.split(' '));i+=m[0].length;hit=true;break}}
  if(!hit)i++;}
 // buang e pepet di tengah (aturan 3 konsonan)
 const firstV=out.findIndex(p=>VOW.has(p));
 for(let k=out.length-2;k>1;k--)if(out[k]=='e'&&k>firstV&&!VOW.has(out[k-1])&&VOW.has(out[k-2])&&!VOW.has(out[k+1])&&out[k+1]!='y'&&out[k+1]!='w'&&out[k+2]!='y')out.splice(k,1);
 return out;
}
const G2PC={};const g2p=w=>G2PC[w]||(G2PC[w]=g2pRaw(w));
const OBS=new Set(['p','b','t','d','k','g','f','v']);
function syll(ph){const S=[];let cur=[],seen=false;
 for(let i=0;i<ph.length;i++){const p=ph[i];
  if(VOW.has(p)){if(seen){ // pecah konsonan di antara
    let j=cur.length;while(j>0&&!VOW.has(cur[j-1]))j--;const C=cur.slice(j);let keep=0;
    let on=C.length;let k=C.length;while(k>0&&['y','w','Y'].includes(C[k-1]))k--;
    if(k>0)k--; if(k>0&&['l','r'].includes(C[k])&&OBS.has(C[k-1]))k--;
    keep=k;S.push(cur.slice(0,j+keep));cur=[...C.slice(keep)];}
   cur.push(p);seen=true;
  }else cur.push(p);}
 if(cur.length)S.push(cur);return S;}
/* ejaan bacaan: Indonesia, atau Inggris kalau menu bukan Indonesia/Melayu */
let EJ=0;const EJEN={i:'ee',u:'oo','ü':'ü',Y:'ü','é':'ay','è':'eh',e:'uh',o:'oh',a:'ah',an:'ahn',on:'ohn','èn':'ehn',eun:'uhn'};
function spell(s){if(EJ)return s.map((p,i)=>EJEN[p]||(p==='n'&&i===s.length-1&&i?'nn':p)).join('');let r='';for(let i=0;i<s.length;i++){const p=s[i],nx=s[i+1],pv=s[i-1];
 if(p=='Y')r+='ü';else if(p=='n'&&!nx&&pv)r+='nn';
 else if(p=='y')r+=(pv&&!VOW.has(pv)&&nx&&pv!='y')?'i':'y';
 else r+=p;}return r;}
const HASP=/^(haricot|héros|huit|onze|hors|haut|hall|hamburger|hollande|honte|handball|homard|hockey|hasard|hibou|haine|oui|yaourt|yoga|yeah|week|ouistiti|wifi|onzième|huitième|hip|hockey|bah|hein|euh|hum)/;
const vStart=w=>/^[aeiouyhàâéèêëîïôûœ]/.test(w)&&!HASP.test(w);
const LIA={};
'les des mes tes ses ces nos vos leurs nous vous ils elles deux trois très sans chez quels quelles aux certains quelques plusieurs petits grands bons beaux belles nouveaux autres dans quatre-vingts cents sommes'.split(' ').forEach(w=>LIA[w]='z');
'un on en mon ton son bon aucun rien bien certain'.split(' ').forEach(w=>LIA[w]='n');
'est sont petit grand quand cent vingt tout font vont ont'.split(' ').forEach(w=>LIA[w]='t');
const NOUNLIA=/^(heures?|ans?|euros?|amis?|amies?|enfants?|œufs?|étudiants?|élèves?|hommes?|autres?|août|avril|octobre|années?|étages?|invités?|oranges?|étoiles?|hôtels?|appartements?|oignons?|ampoules?)$/;
function caraBaca(text,en=0){EJ=en;
 let s=digits2words(text).toLowerCase().replace(/’/g,"'").replace(/\(([^)]*)\)/g,'').replace(/\//g,' , ');
 const toks=s.match(/[a-zàâäéèêëîïôöùûüçœ'\-]+|[.,;:!?…«»—\n]+/g)||[];
 const W=[]; // {ph, brk}
 for(const t of toks){
  if(!/[a-zàâäéèêëîïôöùûüçœ]/.test(t)){const p=t.replace(/[«»\s]/g,'');if(W.length&&p)W[W.length-1].brk=p.replace(/[;:—]/,',').replace(/\.\.\./,'…');continue}
  if(EX[t]&&/[-']/.test(t)){W.push({w:t,ph:[...EX[t].split(' ')]});continue}
  const parts=t.split(/(?<=')|-/).filter(Boolean);
  parts.forEach((p,i)=>{ if(p.endsWith("'")&&EX[parts.slice(i).join('')]){} W.push({w:p,hy:i>0&&!parts[i-1].endsWith("'"),ph:null})});
 }
 // gabung elisi & -t-
 const out=[];
 for(let i=0;i<W.length;i++){const x=W[i],nx=W[i+1];
  if(x.ph){out.push(x);continue}
  if(x.w.endsWith("'")){const b=x.w.slice(0,-1);
   if(x.w=="aujourd'"||x.w=="quelqu'"){const j=EX[x.w+(nx?nx.w:'')];if(j){nx.ph=j.split(' ');nx.w=x.w+nx.w;continue}}
   const pre=({j:['zh'],l:['l'],d:['d'],qu:['k'],n:['n'],s:['s'],m:['m'],t:['t'],c:['s'],jusqu:['zh','ü','s','k'],lorsqu:['l','o','r','s','k'],puisqu:['p','Y','i','s','k'],presqu:['p','r','è','s','k']})[b]||g2p(b);
   if(nx){nx.pre=[...(x.pre||[]),...pre];nx.hy=false}else out.push({w:b,ph:pre,brk:x.brk});continue}
  if(x.w=='t'&&x.hy&&nx&&nx.hy){nx.pre=['t'];continue}
  if(x.w=='est'&&nx&&nx.hy&&nx.w=='ce'){x.ph=['è','s'];x.brk=nx.brk;out.push(x);i++;continue}
  x.ph=[...g2p(x.w)];out.push(x)}
 for(let i=0;i<out.length;i++){const x=out[i],pv=out[i-1],nx=out[i+1];const end=!nx||x.brk;const v=nx&&!x.brk&&!nx.pre&&vStart(nx.w);
  // angka
  if(!end&&(x.w=='six'||x.w=='dix')){
   if(v)x.ph=x.w=='six'?['s','i']:['d','i'],nx.lia='z';
   else if(x.w=='dix'&&nx.hy&&nx.w=='sept')x.ph=['d','i','s'];
   else if(x.w=='dix'&&nx.hy&&(nx.w=='huit')){x.ph=['d','i'];nx.lia='z'}
   else if(x.w=='dix'&&nx.hy&&nx.w=='neuf')x.ph=['d','i','z'];
   else if(!/^(et|ou|pour|fois)$/.test(nx.w)||nx.w=='fois'||nx.w=='pour')x.ph=x.w=='six'?['s','i']:['d','i'];
   continue}
  if(!end&&x.w=='huit'&&!v&&!/^(et|ou|mars|mai)$/.test(nx.w)){x.ph=['Y','i'];continue}
  if(!end&&x.w=='neuf'&&(nx.w=='heures'||nx.w=='ans')){x.ph=['n','eu'];nx.lia='v';continue}
  if(x.w=='vingt'&&!end){const q=pv&&pv.w=='quatre'&&x.hy;if(!q&&((nx.hy&&U.includes(nx.w))||nx.w=='et')){x.ph=['v','èn','t'];if(nx.w=='et'){x.ph=['v','èn'];nx.lia='t'}continue}if(q&&nx.hy)continue}
  if(x.w=='cent'&&!end&&U.concat(TENS).includes(nx.w))continue;
  if((x.w=='vingts')&&v){nx.lia='z';continue}
  if(!v||nx.w=='et'&&!/^(vingt)$/.test(x.w))continue;
  if(U.includes(x.w)&&x.w!='un'&&!NOUNLIA.test(nx.w))continue;
  if(x.w=='un'&&pv&&/^(quelqu|l)$/.test(pv.w))continue;
  if(nx.w=='ou'||nx.w=='et')continue;
  if(/^(nous|vous|ils|elles|on|en)$/.test(x.w)&&x.hy)continue; // inversi: tanpa liaison
  if(/^(est|sont|vont|font|ont)$/.test(x.w)&&nx.hy){nx.lia='t';continue}
  if(/^(peut|fait|doit|veut|dit|était|sait|prend|aimerait|voudrait|parlent|veulent|peuvent|doivent|prennent)$/.test(x.w)&&nx.hy){nx.lia='t';continue}
  if(x.w=='comment'&&nx.w=='allez'){nx.lia='t';continue}
  if(/[sz]$/.test(x.w)&&!/^(nous|vous|ils|elles)$/.test(x.w)&&nx.hy&&/^(y|en)$/.test(nx.w)){nx.lia='z';continue}
  if(/^(vas|prends)$/.test(x.w)&&nx.hy&&/^(y|en)$/.test(nx.w)){nx.lia='z';continue}
  if(x.w=='quand'&&nx.hy)continue;
  if(/^(ont|vont|font|bien|rien|tout)$/.test(x.w)&&!/^(un|une|été|être|aussi|heureux|à|entendu|aimé|appris)$/.test(nx.w))continue;
  if(x.w=='tout'&&nx.w=='un')continue;
  const L=LIA[x.w];if(!L)continue;
  nx.lia=L;if(x.w=='bon')x.ph=['b','o'];if(x.w=='certain')x.ph=['s','è','r','t','è'];
 }
 let res='',grp=[];
 const flush=b=>{if(!grp.length)return;const ws=grp.map(x=>{const ph=[...(x.lia?[x.lia]:[]),...(x.pre||[]),...x.ph];return syll(ph).map(spell)});
  // suku terakhir yang punya vokal → HURUF BESAR
  const lw=ws[ws.length-1];if(lw&&lw.length)lw[lw.length-1]=lw[lw.length-1].toUpperCase();
  res+=(res&&!/[\s]$/.test(res)?' ':'')+ws.map(a=>a.join('-')).filter(Boolean).join(' ')+(b||'');grp=[]};
 for(const x of out){grp.push(x);if(x.brk)flush(x.brk)}flush('');
 return res.trim();
}

/* ===== KONJUGATOR ===== */
const PR=['je','tu','il','nous','vous','ils'];
const VB={};
`être|adalah, berada|a|été|suis,es,est,sommes,êtes,sont|ser|sois,sois,soit,soyons,soyez,soient|ét
avoir|punya|a|eu|ai,as,a,avons,avez,ont|aur|aie,aies,ait,ayons,ayez,aient
aller|pergi|e|allé|vais,vas,va,allons,allez,vont|ir|aille,ailles,aille,allions,alliez,aillent
faire|melakukan, membuat|a|fait|fais,fais,fait,faisons,faites,font|fer|fasse,fasses,fasse,fassions,fassiez,fassent
pouvoir|bisa, boleh|a|pu|peux,peux,peut,pouvons,pouvez,peuvent|pourr|puisse,puisses,puisse,puissions,puissiez,puissent
vouloir|mau, ingin|a|voulu|veux,veux,veut,voulons,voulez,veulent|voudr|veuille,veuilles,veuille,voulions,vouliez,veuillent
devoir|harus|a|dû|dois,dois,doit,devons,devez,doivent|devr
savoir|tahu|a|su|sais,sais,sait,savons,savez,savent|saur|sache,saches,sache,sachions,sachiez,sachent
connaître|kenal|a|connu|connais,connais,connaît,connaissons,connaissez,connaissent|connaîtr
voir|melihat|a|vu|vois,vois,voit,voyons,voyez,voient|verr
croire|percaya, mengira|a|cru|crois,crois,croit,croyons,croyez,croient|croir
dire|berkata|a|dit|dis,dis,dit,disons,dites,disent|dir
lire|membaca|a|lu|lis,lis,lit,lisons,lisez,lisent|lir
écrire|menulis|a|écrit|écris,écris,écrit,écrivons,écrivez,écrivent|écrir
venir|datang|e|venu|viens,viens,vient,venons,venez,viennent|viendr
prendre|mengambil, naik|a|pris|prends,prends,prend,prenons,prenez,prennent|prendr
apprendre|mempelajari|a|appris|apprends,apprends,apprend,apprenons,apprenez,apprennent|apprendr
comprendre|memahami|a|compris|comprends,comprends,comprend,comprenons,comprenez,comprennent|comprendr
mettre|menaruh, memakai|a|mis|mets,mets,met,mettons,mettez,mettent|mettr
boire|minum|a|bu|bois,bois,boit,buvons,buvez,boivent|boir
recevoir|menerima|a|reçu|reçois,reçois,reçoit,recevons,recevez,reçoivent|recevr
partir|berangkat|e|parti|pars,pars,part,partons,partez,partent|partir
sortir|keluar|e|sorti|sors,sors,sort,sortons,sortez,sortent|sortir
dormir|tidur|a|dormi|dors,dors,dort,dormons,dormez,dorment|dormir
ouvrir|membuka|a|ouvert|ouvre,ouvres,ouvre,ouvrons,ouvrez,ouvrent|ouvrir
vivre|hidup|a|vécu|vis,vis,vit,vivons,vivez,vivent|vivr
conduire|menyetir|a|conduit|conduis,conduis,conduit,conduisons,conduisez,conduisent|conduir
courir|berlari|a|couru|cours,cours,court,courons,courez,courent|courr
naître|lahir|e|né|nais,nais,naît,naissons,naissez,naissent|naîtr
mourir|meninggal|e|mort|meurs,meurs,meurt,mourons,mourez,meurent|mourr
finir|menyelesaikan|a|ir
choisir|memilih|a|ir
réussir|berhasil|a|ir
attendre|menunggu|a|re
vendre|menjual|a|re
répondre|menjawab|a|re
descendre|turun|e|re
perdre|kehilangan, kalah|a|re
parler|berbicara|a|er
aimer|menyukai|a|er
habiter|tinggal|a|er
travailler|bekerja|a|er
manger|makan|a|er
commencer|mulai|a|er
acheter|membeli|a|er
préférer|lebih suka|a|er
payer|membayar|a|er
envoyer|mengirim|a|envoyé|envoie,envoies,envoie,envoyons,envoyez,envoient|enverr
écouter|mendengarkan|a|er
regarder|menonton|a|er
jouer|bermain|a|er
étudier|belajar|a|er
donner|memberi|a|er
arriver|tiba|e|er
rester|tinggal, tetap|e|er
rentrer|pulang|e|er
tomber|jatuh|e|er
monter|naik|e|er
se lever|bangun|r|er
se coucher|pergi tidur|r|er
se réveiller|terbangun|r|er
s'habiller|berpakaian|r|er
s'appeler|bernama|r|er
se promener|jalan-jalan|r|er`.split('\n').forEach(l=>{
 const [inf,id,ax,a,b,c,d,e]=l.split('|');const v={inf,id,ax:ax=='a'?'avoir':'être',refl:ax=='r'};
 const bare=inf.replace(/^(se |s')/,'');v.bare=bare;const st=bare.slice(0,-2);
 if(a=='er'){v.pp=st+'é';let s2=st,s1=st;
  if(/g$/.test(st))s1=st+'e';if(/c$/.test(st))s1=st.slice(0,-1)+'ç';
  if(bare=='acheter')s2='achèt';if(/lever$/.test(bare))s2=st.replace(/ev$/,'èv');if(bare=='promener')s2='promèn';if(bare=='préférer')s2='préfèr';if(bare=='appeler')s2='appell';if(bare=='payer')s2='pai';
  v.pr=[s2+'e',s2+'es',s2+'e',s1+'ons',st+'ez',s2+'ent'];v.fs=(bare=='préférer'?'préférer':s2+'er');
  v.subj=[s2+'e',s2+'es',s2+'e',st+'ions',st+'iez',s2+'ent'];v.impS=s1;v.impS2=st;}
 else if(a=='ir'){v.pp=st+'i';v.pr=['is','is','it','issons','issez','issent'].map(x=>st+x);v.fs=bare}
 else if(a=='re'){v.pp=st+'u';v.pr=['s','s','','ons','ez','ent'].map(x=>st+x);v.fs=bare.slice(0,-1)}
 else{v.pp=a;v.pr=b.split(',');v.fs=c;if(d)v.subj=d.split(',')}
 v.impS=v.impS||e||v.pr[3].slice(0,-3);v.impS2=v.impS2||v.impS;
 if(!v.subj){const i=v.pr[5].slice(0,-3);v.subj=[i+'e',i+'es',i+'e',v.impS2+'ions',v.impS2+'iez',i+'ent']}
 VB[inf]=v;});
const TN={pr:['Présent','sekarang','A1'],pc:['Passé composé','lampau selesai','A2'],imp:['Imparfait','lampau latar/kebiasaan','A2'],fut:['Futur simple','akan','A2'],cond:['Conditionnel','akan/ingin (pengandaian, sopan)','B1'],subj:['Subjonctif','setelah il faut que, dll.','B1'],pqp:['Plus-que-parfait','sudah… sebelum itu','B1']};
const vow=w=>vStart(w);
function simple(v,t,i){
 if(t=='pr')return v.pr[i];if(t=='subj')return v.subj[i];
 if(t=='imp'){const s=[0,1,2,5].includes(i)?v.impS:v.impS2;return s+['ais','ais','ait','ions','iez','aient'][i]}
 if(t=='fut')return v.fs+['ai','as','a','ons','ez','ont'][i];
 if(t=='cond')return v.fs+['ais','ais','ait','ions','iez','aient'][i];}
function conj(inf,t,i,o={}){const v=VB[inf];let core;
 const rp=['me','te','se','nous','vous','se'][i];const el=(p,w)=>/e$/.test(p)&&vow(w)?p.slice(0,-1)+"'"+w:p+' '+w;
 if(t=='pc'||t=='pqp'){const A=VB[v.ax],a=simple(A,t=='pc'?'pr':'imp',i);let pp=v.pp;
  if(v.ax=='être')pp+=['(e)','(e)','','(e)s','(e)(s)','s'][i];if(/s$/.test(v.pp)&&i==5)pp=v.pp;
  core=(v.refl?el(rp,a):a)+' '+pp}
 else core=v.refl?el(rp,simple(v,t,i)):simple(v,t,i);
 let sj=PR[i];if(o.bare)return core;
 if(t=='subj')sj=({je:'que je',tu:'que tu',il:"qu'il",nous:'que nous',vous:'que vous',ils:"qu'ils"})[sj];
 return sj.endsWith('je')&&vow(core)?sj.slice(0,-1)+"'"+core:sj+' '+core}

