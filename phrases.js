const P=[
// [spanish, english, sounds like, topic, note, dialogue a, dialogue b]
["¿Qué tal?","How's it going?","keh TAHL","Basics","The all-purpose casual greeting. Works with friends, shop staff, anyone.","¿Qué tal?","Bien, ¿y tú?"],
["Mucho gusto","Nice to meet you","MOO-cho GOO-sto","Basics","Say it when you meet someone. They may answer “Igualmente” (likewise).","Soy Ana. Mucho gusto.","Igualmente."],
["¿Cómo te llamas?","What's your name?","KOH-moh teh YAH-mahs","Basics","Literally “how do you call yourself?” Answer: “Me llamo…”","¿Cómo te llamas?","Me llamo Leo."],
["Por favor","Please","por fah-BOR","Basics","Add it to the end of any request to sound polite."],
["Muchas gracias","Thank you very much","MOO-chahs GRAH-syahs","Basics","The reply is usually “De nada” (you're welcome)."],
["De nada","You're welcome","deh NAH-dah","Basics","Literally “of nothing”. Also common: “Con gusto”."],
["Perdón","Sorry / Excuse me","pehr-DOHN","Basics","Use it to apologize or to get past someone in a crowd."],
["No entiendo","I don't understand","noh en-TYEN-doh","Basics","Pair it with the next card and you'll survive any conversation."],
["¿Puedes hablar más despacio?","Can you speak more slowly?","PWEH-des ah-BLAR mahs des-PAH-syoh","Basics","Probably the most useful sentence for a learner.","¿Puedes hablar más despacio?","¡Claro! Sin problema."],
["¿Cómo se dice…?","How do you say…?","KOH-moh seh DEE-seh","Basics","Point at something or say the English word after it."],
["Hasta luego","See you later","AHS-tah LWEH-goh","Basics","The default goodbye, even if you won't actually see them later."],
["Nos vemos","See you","nohs BEH-mohs","Basics","Relaxed goodbye between friends."],
["Un café con leche, por favor","A coffee with milk, please","oon kah-FEH kohn LEH-cheh","Café & food","Ordering is the easiest place to practice for real.","¿Qué te pongo?","Un café con leche, por favor."],
["¿Me trae la cuenta?","Could you bring me the check?","meh TRAH-eh lah KWEN-tah","Café & food","In Spain and Latin America the check rarely comes until you ask."],
["¿Qué me recomienda?","What do you recommend?","keh meh reh-koh-MYEN-dah","Café & food","Great way to start a conversation with a server."],
["Para llevar","To go","PAH-rah yeh-BAR","Café & food","The opposite is “para tomar aquí” (to have here)."],
["Tengo hambre","I'm hungry","TEN-goh AHM-breh","Café & food","Spanish says “I have hunger”, not “I am hungry”."],
["Tengo sed","I'm thirsty","TEN-goh sed","Café & food","Same pattern: “I have thirst”."],
["Está riquísimo","It's delicious","es-TAH ree-KEE-see-moh","Café & food","Compliment the food and you'll make a friend."],
["Sin hielo, por favor","No ice, please","seen YEH-loh","Café & food","“Sin” means without. “Con” means with."],
["Soy vegetariano / vegetariana","I'm vegetarian","soy beh-heh-tah-RYAH-noh","Café & food","Use -o if you're a man, -a if you're a woman."],
["¿Dónde está el baño?","Where is the bathroom?","DOHN-deh es-TAH el BAH-nyoh","Getting around","“¿Dónde está…?” works for anything: el metro, el hotel, la playa."],
["¿Está lejos?","Is it far?","es-TAH LEH-hohs","Getting around","The answer might be “Está cerca” (it's close)."],
["A la derecha","To the right","ah lah deh-REH-chah","Getting around","Don't mix it up with “derecho” (straight ahead)."],
["A la izquierda","To the left","ah lah ees-KYER-dah","Getting around","Tip: izquierda has a “z” like a zig to the left."],
["Todo recto","Straight ahead","TOH-doh REK-toh","Getting around","In Latin America you'll also hear “derecho”."],
["¿Cuánto cuesta?","How much does it cost?","KWAN-toh KWES-tah","Getting around","For several things: “¿Cuánto es todo?” (how much is everything?)","¿Cuánto cuesta?","Son diez euros."],
["Un billete para Madrid","A ticket to Madrid","oon bee-YEH-teh","Getting around","In Mexico a ticket is “un boleto”."],
["Estoy perdido / perdida","I'm lost","es-TOY pehr-DEE-doh","Getting around","People are usually happy to help. Start with “Perdón…”"],
["¿De dónde eres?","Where are you from?","deh DOHN-deh EH-res","Small talk","Answer: “Soy de…” (I'm from…)","¿De dónde eres?","Soy de Chicago."],
["¿A qué te dedicas?","What do you do (for work)?","ah keh teh deh-DEE-kahs","Small talk","Literally “what do you dedicate yourself to?”"],
["Estoy aprendiendo español","I'm learning Spanish","es-TOY ah-pren-DYEN-doh es-pah-NYOL","Small talk","Say this early. People slow down and cheer you on."],
["¿Qué haces el fin de semana?","What do you do on the weekend?","keh AH-ses el feen deh seh-MAH-nah","Small talk","Easy follow-up question for any chat."],
["Me encanta","I love it","meh en-KAHN-tah","Small talk","For things, not people. “Me encanta esta canción” = I love this song."],
["Me gusta mucho","I like it a lot","meh GOOS-tah MOO-choh","Small talk","“No me gusta” means I don't like it."],
["¡Qué bien!","How great!","keh BYEN","Small talk","Your go-to reaction to good news."],
["¡No me digas!","No way! / You don't say!","noh meh DEE-gahs","Small talk","Literally “don't tell me”. Pure surprise."],
["Hace mucho calor","It's really hot","AH-seh MOO-choh kah-LOR","Small talk","Weather uses “hace”. Cold is “hace frío”."],
["Estoy cansado / cansada","I'm tired","es-TOY kahn-SAH-doh","Feelings","Feelings use “estar”: estoy feliz, estoy nervioso."],
["Estoy muy contento","I'm very happy","es-TOY mooy kohn-TEN-toh","Feelings","Use “contenta” if you're a woman."],
["Tengo ganas de…","I feel like… / I'm in the mood for…","TEN-goh GAH-nahs deh","Feelings","“Tengo ganas de bailar” = I feel like dancing."],
["No pasa nada","No worries / It's fine","noh PAH-sah NAH-dah","Feelings","Super common, very friendly. Literally “nothing happens”.","Perdón, llego tarde.","No pasa nada."],
["Qué lástima","What a shame","keh LAHS-tee-mah","Feelings","Sympathy for small bad news."],
["Estoy de acuerdo","I agree","es-TOY deh ah-KWER-doh","Feelings","Disagree: “No estoy de acuerdo”."],
["¿Quedamos mañana?","Shall we meet tomorrow?","keh-DAH-mohs mah-NYAH-nah","Making plans","“Quedar” = to meet up (in Spain).","¿Quedamos mañana?","¡Vale! ¿A qué hora?"],
["¿A qué hora?","At what time?","ah keh OH-rah","Making plans","Answer: “A las ocho” (at eight)."],
["¿Te apetece un café?","Do you fancy a coffee?","teh ah-peh-TEH-seh","Making plans","In Latin America try “¿Se te antoja un café?”"],
["¡Vale!","OK! / Sounds good!","BAH-leh","Making plans","Spain's favorite word. In Mexico you'll hear “¡Va!” or “Órale”."],
["Claro que sí","Of course","KLAH-roh keh SEE","Making plans","An enthusiastic yes."],
["No puedo, lo siento","I can't, sorry","noh PWEH-doh loh SYEN-toh","Making plans","“Lo siento” is a deeper sorry than “perdón”."],
["Llego en cinco minutos","I'll be there in five minutes","YEH-goh en SEEN-koh mee-NOO-tohs","Making plans","Great for texting. Every friend group needs it."],
["¿Te viene bien el sábado?","Does Saturday work for you?","teh BYEH-neh byen el SAH-bah-doh","Making plans","Days: lunes, martes, miércoles, jueves, viernes, sábado, domingo."]
];

const GROUPS=[
["Café & food", "Beginner", [
["agua","water"],["té","tea"],["café","coffee"],["leche","milk"],["jugo de naranja","orange juice"],["arroz","rice"],["frijoles","beans"],["una ensalada","a salad"],["una sopa","a soup"],["pan","bread"],["una tortilla","a tortilla"],["fruta","fruit"]
],[["Quisiera %s, por favor.","I'd like %s, please."],["¿Tiene %s?","Do you have %s?"],["¿Me trae %s?","Could you bring me %s?"],["Voy a pedir %s.","I'm going to order %s."]]],
["Getting around","Beginner",[
["el aeropuerto","the airport"],["la estación","the station"],["el hotel","the hotel"],["el supermercado","the supermarket"],["la farmacia","the pharmacy"],["el banco","the bank"],["el hospital","the hospital"],["la playa","the beach"],["el parque","the park"],["la biblioteca","the library"],["la universidad","the university"],["el centro","downtown"]
],[["¿Dónde está %s?","Where is %s?"],["Necesito llegar a %s.","I need to get to %s."],["¿Cómo llego a %s?","How do I get to %s?"],["¿Hay un autobús hacia %s?","Is there a bus toward %s?"]]],
["Agriculture & work","Intermediate",[
["el cultivo","the crop"],["las malezas","the weeds"],["el tractor","the tractor"],["la parcela","the plot"],["las plantas","the plants"],["el equipo","the equipment"],["el sistema de riego","the irrigation system"],["la bomba","the pump"],["el suelo","the soil"],["las hileras","the rows"],["las semillas","the seeds"],["la cosecha","the harvest"]
],[["Vamos a revisar %s.","Let's check %s."],["¿Puedes mostrarme %s?","Can you show me %s?"],["Tenemos que observar %s.","We need to observe %s."],["¿Ya revisaste %s?","Have you checked %s yet?"]]],
["Making plans","Beginner",[
["mañana","tomorrow"],["el lunes","on Monday"],["el martes","on Tuesday"],["el miércoles","on Wednesday"],["el jueves","on Thursday"],["el viernes","on Friday"],["el sábado","on Saturday"],["el domingo","on Sunday"],["esta tarde","this afternoon"],["esta noche","tonight"],["la próxima semana","next week"],["más tarde","later"]
],[["¿Estás libre %s?","Are you free %s?"],["Podemos reunirnos %s.","We can meet %s."],["Te llamo %s.","I'll call you %s."],["Prefiero ir %s.","I'd rather go %s."]]],
["Small talk","Beginner",[
["la música","music"],["el fútbol","soccer"],["la cocina","cooking"],["la lectura","reading"],["la fotografía","photography"],["el cine","movies"],["la naturaleza","nature"],["la jardinería","gardening"],["el deporte","sports"],["la historia","history"],["la ciencia","science"],["la tecnología","technology"]
],[["Me interesa %s.","I'm interested in %s."],["Me encanta %s.","I love %s."],["¿Te gusta %s?","Do you like %s?"],["¿Qué piensas de %s?","What do you think of %s?"]]],
["Shopping","Beginner",[
["esta camisa","this shirt"],["estos zapatos","these shoes"],["este pantalón","these pants"],["esta chaqueta","this jacket"],["este sombrero","this hat"],["esta mochila","this backpack"],["este libro","this book"],["este reloj","this watch"],["esta bolsa","this bag"],["estas gafas","these glasses"],["estos guantes","these gloves"],["esta botella","this bottle"]
],[["¿Cuánto cuesta %s?","How much does %s cost?"],["Quiero comprar %s.","I want to buy %s."],["¿Puedo ver %s?","Can I see %s?"],["¿Tiene %s?","Do you have %s?"]]],
["Home & routine","Beginner",[
["preparar el desayuno","make breakfast"],["lavar los platos","wash the dishes"],["limpiar la casa","clean the house"],["hacer la cama","make the bed"],["regar las plantas","water the plants"],["hacer ejercicio","exercise"],["pasear al perro","walk the dog"],["hacer la compra","go grocery shopping"],["preparar la cena","make dinner"],["lavar la ropa","do the laundry"],["leer un libro","read a book"],["estudiar español","study Spanish"]
],[["Voy a %s.","I'm going to %s."],["Tengo que %s.","I have to %s."],["¿Puedes %s?","Can you %s?"],["Me gustaría %s.","I'd like to %s."]]],
["Feelings","Intermediate",[
["el trabajo","work"],["la familia","family"],["el futuro","the future"],["el examen","the exam"],["la reunión","the meeting"],["la entrevista","the interview"],["el viaje","the trip"],["el proyecto","the project"],["la decisión","the decision"],["la noticia","the news"],["el cambio","the change"],["el resultado","the result"]
],[["Estoy pensando en %s.","I'm thinking about %s."],["Me preocupa %s.","I'm worried about %s."],["Estoy hablando de %s.","I'm talking about %s."],["Quiero saber más sobre %s.","I want to know more about %s."]]],
["Travel","Intermediate",[
["una habitación","a room"],["una mesa","a table"],["un taxi","a taxi"],["un boleto","a ticket"],["un mapa","a map"],["un asiento","a seat"],["una guía","a guide"],["una reserva","a reservation"],["una mochila","a backpack"],["un cargador","a charger"],["una botella de agua","a bottle of water"],["un recibo","a receipt"]
],[["Necesito %s.","I need %s."],["¿Puedo conseguir %s?","Can I get %s?"],["Estoy buscando %s.","I'm looking for %s."],["¿Me puede ayudar a conseguir %s?","Can you help me get %s?"]]],
["Basics","Beginner",[
["español","Spanish"],["inglés","English"],["francés","French"],["con más claridad","more clearly"],["con confianza","confidently"],["más despacio","more slowly"]
],[["¿Puedes hablar %s?","Can you speak %s?"],["Quiero hablar %s.","I want to speak %s."],["Intento hablar %s.","I try to speak %s."],["¿Puedes repetirlo %s?","Can you repeat it %s?"]]]
];
const existing = new Set(P.map(p=>p[0].toLowerCase().replace(/[¿?¡!.]/g,'')));
for(const [topic,level,words,patterns] of GROUPS)for(const [es,en] of words)for(const [a,b] of patterns){
 let spanish=a.replace('%s',es),english=b.replace('%s',en);
 spanish=spanish.replace(/\ba el\b/g,'al').replace(/\bde el\b/g,'del');
 if(topic==='Shopping' && /^(estos|estas) /.test(es)) {spanish=spanish.replace('cuesta','cuestan');english=english.replace('does','do');}
 
 if(topic==='Basics' && a.startsWith('¿Puedes repetirlo') && ['español','inglés','francés'].includes(es)) {spanish=spanish.replace('repetirlo ','repetirlo en ');english=english.replace('repeat it ','repeat it in ');}
 const k=spanish.toLowerCase().replace(/[¿?¡!.]/g,'');
 if(existing.has(k))continue;existing.add(k);P.push([spanish,english,'',topic,'Practice this phrase in a real conversation.',null,null,level]);
}

P.push(
["Si hubiera sabido, habría llegado antes.","If I had known, I would have arrived earlier.","","Making plans","Use the past subjunctive and conditional to describe a hypothetical past.",null,null,"Advanced"],
["Me gustaría que me avisaras con tiempo.","I'd like you to let me know in advance.","","Making plans","The subjunctive follows a desire about someone else's action.",null,null,"Advanced"],
["Por mucho que estudie, todavía me cuesta.","Even though I study a lot, I still find it difficult.","","Feelings","Por mucho que expresses a concession.",null,null,"Advanced"],
["No me di cuenta de que era tan tarde.","I didn't realize it was so late.","","Small talk","Darse cuenta de means to realize.",null,null,"Advanced"],
["En cuanto termine, te llamaré.","As soon as I finish, I'll call you.","","Making plans","Use the subjunctive after en cuanto for future actions.",null,null,"Advanced"],
["Conviene revisar las parcelas antes de que llueva.","It's advisable to check the plots before it rains.","","Agriculture & work","Antes de que uses the subjunctive.",null,null,"Advanced"],
["Aunque haya malezas, podemos seguir tomando datos.","Even if there are weeds, we can continue collecting data.","","Agriculture & work","Aunque with the subjunctive expresses uncertainty or concession.",null,null,"Advanced"],
["Habría que ajustar el riego según la humedad del suelo.","We should adjust irrigation according to soil moisture.","","Agriculture & work","Habría que is a tentative recommendation.",null,null,"Advanced"],
["¿Sería posible que nos cambiaran de habitación?","Would it be possible for them to move us to another room?","","Travel","Polite conditional request.",null,null,"Advanced"],
["Preferiría que no llevara carne.","I'd prefer it not to contain meat.","","Café & food","Preferiría que plus the subjunctive expresses a preference.",null,null,"Advanced"],
["Dudo que encontremos un taxi a esta hora.","I doubt we'll find a taxi at this hour.","","Getting around","Dudar que takes the subjunctive.",null,null,"Advanced"],
["De haberlo sabido, no habría comprado esto.","Had I known, I wouldn't have bought this.","","Shopping","De haber plus participle expresses a past condition.",null,null,"Advanced"]
);
