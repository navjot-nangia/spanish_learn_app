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

// Longer, naturally phrased conversations for the Hard level.
const hardSentences = {
"Basics":[
["Aunque todavía estoy aprendiendo español, intento hablar un poco con mis compañeros todos los días.","Although I'm still learning Spanish, I try to speak a little with my coworkers every day."],
["¿Podrías repetir lo que acabas de decir un poco más despacio para que pueda entenderte mejor?","Could you repeat what you just said a little more slowly so I can understand you better?"],
["Si no recuerdo una palabra, trato de explicarla de otra manera en lugar de traducirla directamente.","If I can't remember a word, I try to explain it another way instead of translating it directly."],
["Me gustaría que me corrigieras cada vez que cometa un error al hablar contigo en español.","I'd like you to correct me whenever I make a mistake while speaking Spanish with you."],
["Cuando empecé a estudiar español, me daba vergüenza hablar porque pensaba que todos notarían mis errores.","When I started studying Spanish, I was embarrassed to speak because I thought everyone would notice my mistakes."]
],
"Café & food":[
["¿Me podría recomendar un plato que no lleve carne y que tampoco sea demasiado picante?","Could you recommend a dish that doesn't contain meat and isn't too spicy either?"],
["Si no tienen leche de avena, prefiero tomar el café solo en lugar de con leche normal.","If you don't have oat milk, I'd rather drink my coffee black than with regular milk."],
["Nos gustaría pedir algo para compartir mientras esperamos a que lleguen los demás a la mesa.","We'd like to order something to share while we wait for the others to arrive at the table."],
["El plato estaba delicioso, pero me habría gustado que lo sirvieran con un poco más de arroz.","The dish was delicious, but I would have liked it served with a little more rice."],
["Antes de pedir, quisiera saber si es posible preparar esta sopa sin caldo de pollo.","Before ordering, I'd like to know whether it's possible to make this soup without chicken broth."]
],
"Getting around":[
["¿Sabes si hay alguna manera de llegar al centro sin tener que cambiar de autobús dos veces?","Do you know whether there's a way to get downtown without having to change buses twice?"],
["Si seguimos por esta calle hasta el semáforo, podremos llegar a la estación en unos diez minutos.","If we follow this street to the traffic light, we can get to the station in about ten minutes."],
["Me perdí porque el mapa indicaba una ruta distinta de la que me recomendaste ayer.","I got lost because the map showed a different route from the one you recommended yesterday."],
["Aunque el camino por el parque sea un poco más largo, prefiero caminar por allí.","Even if the path through the park is a little longer, I'd rather walk that way."],
["¿Podría avisarme cuando lleguemos a la parada que queda justo enfrente del museo de arte?","Could you let me know when we reach the stop right across from the art museum?"]
],
"Small talk":[
["Últimamente he estado buscando lugares nuevos para caminar los fines de semana y pasar tiempo al aire libre.","Lately I've been looking for new places to hike on weekends and spend time outdoors."],
["Si tuvieras la oportunidad de vivir en cualquier país durante un año, ¿cuál elegirías y por qué?","If you had the chance to live in any country for a year, which would you choose and why?"],
["Hace mucho que no nos vemos; me encantaría saber cómo te ha ido desde la última vez.","It's been a long time since we saw each other; I'd love to know how you've been since then."],
["Lo que más me gusta de viajar es conocer gente que tiene una manera diferente de ver la vida.","What I like most about traveling is meeting people who have a different way of looking at life."],
["No sabía que también te interesaba la fotografía; deberíamos salir juntos a tomar algunas fotos algún día.","I didn't know you were interested in photography too; we should go out and take some photos together someday."]
],
"Feelings":[
["Me siento mucho más tranquilo desde que decidí organizar mis tareas y dejar de preocuparme por todo a la vez.","I feel much calmer since I decided to organize my tasks and stop worrying about everything at once."],
["Aunque me hace ilusión empezar este proyecto, también me preocupa no tener suficiente tiempo para terminarlo.","Although I'm excited to start this project, I'm also worried I won't have enough time to finish it."],
["Te agradezco que hayas estado a mi lado cuando las cosas no salieron como esperaba.","I appreciate that you were by my side when things didn't turn out as I expected."],
["A veces me cuesta expresar lo que siento, sobre todo cuando no sé qué espera la otra persona.","Sometimes I find it hard to express how I feel, especially when I don't know what the other person expects."],
["Me habría sentido mejor si hubiera hablado contigo antes de tomar una decisión tan importante.","I would have felt better if I'd talked with you before making such an important decision."]
],
"Making plans":[
["Si terminamos el trabajo antes de las cinco, podríamos reunirnos para cenar y luego ir al cine.","If we finish work before five, we could meet for dinner and then go to the movies."],
["Avísame con un par de días de anticipación para que pueda organizar mi horario y acompañarte.","Let me know a couple of days in advance so I can arrange my schedule and go with you."],
["Habíamos pensado salir temprano, pero tendremos que cambiar los planes si sigue lloviendo mañana por la mañana.","We had planned to leave early, but we'll need to change our plans if it keeps raining tomorrow morning."],
["Me gustaría reservar las entradas cuanto antes, porque es posible que se agoten durante el fin de semana.","I'd like to book the tickets as soon as possible because they might sell out over the weekend."],
["En cuanto sepa a qué hora termina la reunión, te mandaré un mensaje para confirmar nuestros planes.","As soon as I know what time the meeting ends, I'll send you a message to confirm our plans."]
],
"Agriculture & work":[
["Antes de empezar a tomar fotografías, necesitamos asegurarnos de que todas las parcelas estén correctamente identificadas.","Before we start taking photographs, we need to make sure all the plots are correctly identified."],
["Si la humedad del suelo sigue disminuyendo, tendremos que revisar el sistema de riego antes de la próxima evaluación.","If the soil moisture keeps decreasing, we'll need to check the irrigation system before the next assessment."],
["Aunque las plantas parecen similares en las fotografías, el modelo debe aprender a distinguir las malezas del cultivo.","Although the plants look similar in the photographs, the model needs to learn to distinguish weeds from the crop."],
["¿Podrías guardar los datos de cada parcela por separado para que podamos comparar los resultados más adelante?","Could you save the data for each plot separately so we can compare the results later?"],
["Habría sido más fácil detectar las diferencias entre los tratamientos si hubiéramos tomado las imágenes a la misma hora.","It would have been easier to detect differences between the treatments if we had taken the images at the same time."]
],
"Shopping":[
["¿Sería posible cambiar esta camisa por una talla más grande sin tener que devolverla primero?","Would it be possible to exchange this shirt for a larger size without having to return it first?"],
["Estoy buscando una mochila que sea lo suficientemente cómoda para llevarla durante varias horas seguidas.","I'm looking for a backpack that's comfortable enough to carry for several hours at a time."],
["Si hubiera sabido que iban a ofrecer un descuento hoy, habría esperado un poco más para comprarlo.","If I'd known they were going to offer a discount today, I would have waited a little longer to buy it."],
["Antes de decidirme, quisiera comparar el precio de este producto con el de otras marcas similares.","Before deciding, I'd like to compare the price of this product with similar brands."],
["Me gustaría saber si el precio que aparece en la etiqueta incluye los impuestos o si se cobran aparte.","I'd like to know whether the price on the label includes taxes or whether they're charged separately."]
],
"Home & routine":[
["Cuando llego a casa después del trabajo, suelo preparar la cena mientras escucho música o un pódcast.","When I get home after work, I usually make dinner while listening to music or a podcast."],
["Si dejamos todo preparado la noche anterior, tendremos más tiempo para desayunar tranquilamente por la mañana.","If we get everything ready the night before, we'll have more time to enjoy breakfast in the morning."],
["Me gustaría acostumbrarme a hacer ejercicio temprano para poder aprovechar mejor el resto del día.","I'd like to get into the habit of exercising early so I can make better use of the rest of the day."],
["Mientras tú haces la compra, yo puedo limpiar la cocina y sacar al perro a pasear.","While you go grocery shopping, I can clean the kitchen and take the dog for a walk."],
["Aunque normalmente tengo poco tiempo entre semana, intento leer unas páginas antes de acostarme cada noche.","Although I usually have little time during the week, I try to read a few pages before bed each night."]
],
"Travel":[
["¿Podría decirme si todavía tenemos tiempo suficiente para recoger las maletas antes de que salga el siguiente vuelo?","Could you tell me whether we still have enough time to collect our bags before the next flight leaves?"],
["Habíamos reservado una habitación con vistas al mar, pero parece que nos han asignado otra por error.","We had booked a room with an ocean view, but it looks like we've been assigned a different one by mistake."],
["Si el vuelo se retrasa otra vez, tendremos que buscar un hotel cerca del aeropuerto para pasar la noche.","If the flight is delayed again, we'll need to find a hotel near the airport to spend the night."],
["Preferiría visitar los lugares menos turísticos para conocer mejor la cultura y la vida cotidiana de la ciudad.","I'd rather visit less touristy places to get to know the city's culture and everyday life better."],
["¿Nos podría recomendar alguna excursión que incluya transporte y que no requiera reservar con demasiada anticipación?","Could you recommend an excursion that includes transportation and doesn't require booking too far in advance?"]
]
};
for(const [topic,entries] of Object.entries(hardSentences))for(const [es,en] of entries)P.push([es,en,'',topic,'',null,null,'Advanced']);
const extraMedium = {
"Shopping":[["¿Puedo pagar con tarjeta de crédito?","Can I pay by credit card?"],["¿Tiene esta camisa en otro color?","Do you have this shirt in another color?"],["Me gustaría probarme estos zapatos primero.","I'd like to try these shoes on first."],["¿Dónde puedo encontrar una talla más pequeña?","Where can I find a smaller size?"]],
"Basics":[["Estoy aprendiendo español poco a poco.","I'm learning Spanish little by little."],["¿Puedes escribir esa palabra para mí?","Can you write that word down for me?"],["No entendí la última parte de la conversación.","I didn't understand the last part of the conversation."]]
};
for(const [topic,entries] of Object.entries(extraMedium))for(const [es,en] of entries)P.push([es,en,'',topic,'',null,null,'Intermediate']);

// Everyday practice bank. Each bilingual action is hand-paired and then used
// in several grammatical contexts, from short requests to connected sentences.
const practiceActions = {
"Basics": [
["decir hola","say hello"],["dar las gracias","say thank you"],["pedir ayuda","ask for help"],["hablar español","speak Spanish"],["aprender palabras","learn words"],["hacer preguntas","ask questions"],["leer despacio","read slowly"],["repetir la frase","repeat the phrase"],["escribir mi nombre","write my name"],["entender la respuesta","understand the answer"],["escuchar con atención","listen carefully"],["saludar a todos","greet everyone"],["pronunciar bien","pronounce things well"],["presentarme","introduce myself"],["practicar más","practice more"],["responder en español","answer in Spanish"],["decir adiós","say goodbye"],["recordar una palabra","remember a word"],["seguir las instrucciones","follow the instructions"],["corregir mi error","correct my mistake"],["explicar mi idea","explain my idea"],["buscar una palabra","look up a word"]
],
"Café & food": [
["pedir un café","order a coffee"],["probar la sopa","try the soup"],["beber agua","drink water"],["elegir un plato","choose a dish"],["pedir la cuenta","ask for the check"],["reservar una mesa","book a table"],["comprar pan","buy bread"],["preparar la cena","prepare dinner"],["pedir té","order tea"],["compartir un postre","share a dessert"],["comer verduras","eat vegetables"],["evitar la carne","avoid meat"],["calentar la comida","heat up the food"],["servir el arroz","serve the rice"],["leer el menú","read the menu"],["pedir otra bebida","order another drink"],["probar algo nuevo","try something new"],["llevar comida","take food with me"],["pagar la cuenta","pay the bill"],["pedir menos azúcar","ask for less sugar"],["cocinar pasta","cook pasta"],["pedir sin queso","order without cheese"]
],
"Getting around": [
["cruzar la calle","cross the street"],["tomar el autobús","take the bus"],["buscar un taxi","look for a taxi"],["caminar al parque","walk to the park"],["encontrar la estación","find the station"],["seguir recto","go straight ahead"],["girar a la izquierda","turn left"],["girar a la derecha","turn right"],["consultar el mapa","check the map"],["bajar del tren","get off the train"],["comprar un boleto","buy a ticket"],["esperar aquí","wait here"],["subir al metro","get on the subway"],["estacionar el coche","park the car"],["llegar temprano","arrive early"],["evitar el tráfico","avoid traffic"],["buscar otra ruta","look for another route"],["preguntar por direcciones","ask for directions"],["cruzar el puente","cross the bridge"],["pasar por aquí","come through here"],["encontrar la salida","find the exit"],["regresar a casa","go back home"]
],
"Small talk": [
["conocer gente","meet people"],["hablar del tiempo","talk about the weather"],["contar una historia","tell a story"],["hacer amigos","make friends"],["preguntar por alguien","ask about someone"],["hablar de música","talk about music"],["ver una película","watch a movie"],["compartir mis ideas","share my ideas"],["conocer tu ciudad","get to know your city"],["contar un chiste","tell a joke"],["escuchar tu opinión","hear your opinion"],["hablar de viajes","talk about travel"],["visitar a amigos","visit friends"],["aprender juntos","learn together"],["hablar de cultura","talk about culture"],["intercambiar números","exchange phone numbers"],["pasar un rato","spend some time"],["ver una exposición","see an exhibition"],["contestar el mensaje","reply to the message"],["hacer una llamada","make a call"],["contar mi experiencia","share my experience"],["seguir hablando","keep talking"]
],
"Feelings": [
["descansar un poco","rest a little"],["dormir mejor","sleep better"],["respirar con calma","breathe calmly"],["hablar de esto","talk about this"],["pedir apoyo","ask for support"],["estar tranquilo","stay calm"],["sentirme mejor","feel better"],["tomar un descanso","take a break"],["expresar mis sentimientos","express my feelings"],["superar el miedo","overcome my fear"],["recordar buenos momentos","remember good times"],["evitar el estrés","avoid stress"],["pensar con claridad","think clearly"],["cuidarme más","take better care of myself"],["tener paciencia","be patient"],["distraerme un rato","distract myself for a while"],["disfrutar el momento","enjoy the moment"],["recuperar mi energía","regain my energy"],["mantener la calma","stay calm"],["resolver el problema","solve the problem"],["aceptar los cambios","accept changes"],["sentir más confianza","feel more confident"]
],
"Making plans": [
["organizar una reunión","organize a meeting"],["confirmar la fecha","confirm the date"],["reservar una mesa","reserve a table"],["cambiar la hora","change the time"],["hacer una lista","make a list"],["preparar el viaje","prepare for the trip"],["llamar mañana","call tomorrow"],["invitar a todos","invite everyone"],["enviar los detalles","send the details"],["elegir un lugar","choose a place"],["buscar entradas","look for tickets"],["cancelar la cita","cancel the appointment"],["consultar mi calendario","check my calendar"],["llegar a tiempo","arrive on time"],["salir temprano","leave early"],["quedar contigo","meet up with you"],["organizar el sábado","organize Saturday"],["comprar los boletos","buy the tickets"],["confirmar mi asistencia","confirm my attendance"],["apuntar la dirección","write down the address"],["resolver los horarios","work out the schedules"],["decidir juntos","decide together"]
],
"Agriculture & work": [
["medir las plantas","measure the plants"],["revisar el cultivo","check the crop"],["regar las parcelas","water the plots"],["tomar fotografías","take photographs"],["identificar las malezas","identify the weeds"],["contar las semillas","count the seeds"],["preparar el equipo","prepare the equipment"],["revisar las hojas","inspect the leaves"],["analizar las imágenes","analyze the images"],["registrar los datos","record the data"],["medir la altura","measure the height"],["comparar los tratamientos","compare the treatments"],["etiquetar las muestras","label the samples"],["limpiar las herramientas","clean the tools"],["revisar el suelo","inspect the soil"],["recoger las muestras","collect the samples"],["cargar las baterías","charge the batteries"],["planear el vuelo","plan the flight"],["guardar los resultados","save the results"],["preparar un informe","prepare a report"],["revisar la cosecha","review the harvest"],["calibrar el sensor","calibrate the sensor"]
],
"Shopping": [
["comprar esta camisa","buy this shirt"],["probarme estos zapatos","try on these shoes"],["buscar una oferta","look for a deal"],["comparar los precios","compare prices"],["pagar en efectivo","pay in cash"],["pagar con tarjeta","pay by card"],["pedir un recibo","ask for a receipt"],["devolver el producto","return the product"],["cambiar la talla","exchange the size"],["encontrar otro color","find another color"],["comprar un regalo","buy a gift"],["buscar un supermercado","look for a supermarket"],["llevar una bolsa","bring a bag"],["revisar la etiqueta","check the label"],["comprar en línea","shop online"],["recoger mi pedido","pick up my order"],["ver otras opciones","see other options"],["consultar el descuento","check the discount"],["probar otro modelo","try another model"],["pedir una factura","ask for an invoice"],["calcular el total","calculate the total"],["ahorrar dinero","save money"]
],
"Home & routine": [
["hacer la cama","make the bed"],["lavar los platos","wash the dishes"],["limpiar la cocina","clean the kitchen"],["preparar el desayuno","make breakfast"],["sacar la basura","take out the trash"],["regar las plantas","water the plants"],["lavar la ropa","do the laundry"],["barrer el suelo","sweep the floor"],["abrir la ventana","open the window"],["cerrar la puerta","close the door"],["ordenar mi cuarto","tidy my room"],["guardar las llaves","put away the keys"],["apagar la luz","turn off the light"],["cambiar las sábanas","change the sheets"],["ducharme temprano","shower early"],["preparar mi mochila","pack my backpack"],["ir al gimnasio","go to the gym"],["dar un paseo","take a walk"],["hacer ejercicio","exercise"],["llamar a casa","call home"],["limpiar el baño","clean the bathroom"],["poner la mesa","set the table"]
],
"Travel": [
["reservar un hotel","book a hotel"],["hacer la maleta","pack my suitcase"],["comprar los pasajes","buy the tickets"],["buscar mi vuelo","look up my flight"],["mostrar mi pasaporte","show my passport"],["recoger mi equipaje","collect my luggage"],["visitar un museo","visit a museum"],["alquilar un coche","rent a car"],["cambiar dinero","exchange money"],["ampliar la reserva","extend the reservation"],["pedir un taxi","request a taxi"],["encontrar mi asiento","find my seat"],["confirmar el vuelo","confirm the flight"],["buscar alojamiento","look for accommodation"],["explorar la ciudad","explore the city"],["tomar el tren","take the train"],["hacer una excursión","go on a day trip"],["comprar recuerdos","buy souvenirs"],["descargar el mapa","download the map"],["visitar la playa","visit the beach"],["informar del retraso","report the delay"],["cambiar mi vuelo","change my flight"]
]
};
const freshShort = {
"Basics":[["Buenos días","Good morning"],["Buenas noches","Good night"],["Buenas tardes","Good afternoon"],["¿Todo bien?","Everything alright?"],["Estoy listo","I'm ready"],["No sé","I don't know"],["Lo siento mucho","I'm very sorry"],["¿Qué significa?","What does it mean?"],["¿Me explicas?","Can you explain?"],["Habla más lento","Speak more slowly"],["Aquí estoy","I'm here"],["¿Es correcto?","Is it correct?"],["Sí, claro","Yes, of course"],["No, gracias","No, thank you"],["Estoy aprendiendo","I'm learning"],["Es mi turno","It's my turn"],["Tu turno","Your turn"],["¿Cómo estás hoy?","How are you today?"],["Muy bien","Very well"],["Más o menos","So-so"],["Adelante","Go ahead"],["Un momento","One moment"],["¿Qué pasó?","What happened?"],["¿Me escuchas?","Can you hear me?"],["No te preocupes","Don't worry"],["Lo comprendo","I understand it"],["¿Está bien así?","Is it okay like this?"]],
"Café & food":[["Quiero agua","I want water"],["Está caliente","It's hot"],["Está frío","It's cold"],["Sin carne, gracias","No meat, thank you"],["Otra taza, por favor","Another cup, please"],["¿Hay menú?","Is there a menu?"],["Buen provecho","Enjoy your meal"],["Demasiado picante","Too spicy"],["Está salado","It's salty"],["Me encanta cocinar","I love cooking"],["¿Tienen ensalada?","Do you have salad?"],["Tengo mucha hambre","I'm very hungry"],["Café negro, gracias","Black coffee, thanks"],["Un vaso de agua","A glass of water"],["¿Es vegetariano?","Is it vegetarian?"],["Sin cebolla, por favor","No onion, please"],["Que esté tibio","Make it lukewarm"],["La mesa está libre","The table is free"],["Quiero una servilleta","I want a napkin"],["¿Está incluido?","Is it included?"]],
"Getting around":[["¿Por aquí?","This way?"],["Sigue recto","Go straight"],["Gira aquí","Turn here"],["Estamos cerca","We're close"],["Estamos perdidos","We're lost"],["Es esa calle","It's that street"],["El tren llega","The train is arriving"],["¿Dónde bajo?","Where do I get off?"],["Sube aquí","Get on here"],["Camina conmigo","Walk with me"],["Está al lado","It's next door"],["Está enfrente","It's opposite"],["Ve despacio","Go slowly"],["No hay tráfico","There's no traffic"],["La salida está cerrada","The exit is closed"],["¿Hay señales?","Are there signs?"],["Aquí es","This is the place"],["¿Es por allí?","Is it that way?"],["El coche está lejos","The car is far away"],["Toma esta ruta","Take this route"]],
"Small talk":[["¡Qué sorpresa!","What a surprise!"],["Me alegra verte","I'm glad to see you"],["Hace buen tiempo","The weather is nice"],["Está lloviendo","It's raining"],["¿De dónde eres?","Where are you from?"],["¡Qué interesante!","How interesting!"],["Cuéntame más","Tell me more"],["Me gusta mucho","I like it a lot"],["¿Y tu familia?","How about your family?"],["Hace mucho calor","It's very hot"],["Tengo buenas noticias","I have good news"],["¡Qué coincidencia!","What a coincidence!"],["Me parece genial","I think it's great"],["¿Qué opinas?","What do you think?"],["Estoy muy ocupado","I'm very busy"],["¿Qué música escuchas?","What music do you listen to?"],["Hasta mañana","See you tomorrow"],["¿Tienes planes?","Do you have plans?"],["Es muy divertido","It's very fun"],["Nos vemos pronto","See you soon"]],
"Feelings":[["Estoy cansado","I'm tired"],["Estoy contento","I'm happy"],["Me siento triste","I feel sad"],["Estoy nervioso","I'm nervous"],["Me siento tranquilo","I feel calm"],["Estoy preocupado","I'm worried"],["Me siento solo","I feel lonely"],["Tengo miedo","I'm afraid"],["Me da vergüenza","I'm embarrassed"],["Estoy agradecido","I'm grateful"],["Todo irá bien","Everything will be fine"],["Necesito tiempo","I need time"],["Me siento orgulloso","I feel proud"],["Tengo mucha energía","I have a lot of energy"],["Estoy algo confundido","I'm a little confused"],["Me siento aliviado","I feel relieved"],["No estoy seguro","I'm not sure"],["Qué alegría","What a joy"],["Estoy mejor","I'm better"],["Me siento raro","I feel strange"],["Me da igual","I don't mind"],["Estoy de buen humor","I'm in a good mood"]],
"Making plans":[["¿A qué hora?","At what time?"],["Mañana por la tarde","Tomorrow afternoon"],["El lunes temprano","Early on Monday"],["Nos vemos allí","See you there"],["Estoy disponible","I'm available"],["Ya tengo planes","I already have plans"],["¿Qué día prefieres?","Which day do you prefer?"],["¡Hagámoslo!","Let's do it!"],["¿Puedes venir?","Can you come?"],["Llegaré tarde","I'll arrive late"],["Te llamo luego","I'll call you later"],["Tengo una reunión","I have a meeting"],["Se canceló todo","Everything was canceled"],["Cambiemos la fecha","Let's change the date"],["Cuenta conmigo","Count on me"],["Nos ponemos de acuerdo","We'll come to an agreement"],["Es demasiado temprano","It's too early"],["Estoy libre mañana","I'm free tomorrow"],["Perfecto, hasta entonces","Perfect, see you then"],["¿Lo confirmamos?","Shall we confirm it?"]],
"Agriculture & work":[["Hay muchas malezas","There are many weeds"],["El suelo está seco","The soil is dry"],["Las plantas están sanas","The plants are healthy"],["La cámara está lista","The camera is ready"],["Necesitamos más datos","We need more data"],["El tractor funciona","The tractor works"],["Falta una muestra","A sample is missing"],["El cultivo crece","The crop is growing"],["Está lista la cosecha","The harvest is ready"],["El sensor falló","The sensor failed"],["Las hojas están verdes","The leaves are green"],["Hay poca humedad","There is little moisture"],["Mide esa parcela","Measure that plot"],["Revisa las semillas","Check the seeds"],["Anota la fecha","Write down the date"],["Guarda las fotos","Save the photos"],["Limpia el equipo","Clean the equipment"],["¿Dónde está el dron?","Where is the drone?"],["Usa el mapa","Use the map"],["El riego terminó","The irrigation ended"],["La batería está cargada","The battery is charged"],["Hay viento fuerte","There's a strong wind"],["Registra los cambios","Record the changes"]],
"Shopping":[["Es muy caro","It's very expensive"],["Está en oferta","It's on sale"],["Me queda bien","It fits me well"],["¿Cuánto es?","How much is it?"],["Es demasiado grande","It's too big"],["Quiero otro color","I want another color"],["¿Tiene cambio?","Do you have change?"],["Solo estoy mirando","I'm just looking"],["No necesito bolsa","I don't need a bag"],["Me llevo este","I'll take this one"],["Es mi talla","It's my size"],["¿Está disponible?","Is it available?"],["Quiero devolverlo","I want to return it"],["¿Aceptan tarjetas?","Do you accept cards?"],["Me gusta ese","I like that one"],["Está agotado","It's sold out"],["Precio final","Final price"],["¿Hay descuento?","Is there a discount?"],["Es barato","It's cheap"],["Puedo esperar","I can wait"]],
"Home & routine":[["La casa está limpia","The house is clean"],["Tengo sueño","I'm sleepy"],["Es hora de dormir","It's time to sleep"],["Me levanto temprano","I get up early"],["Tengo ropa limpia","I have clean clothes"],["La puerta está abierta","The door is open"],["Hace frío aquí","It's cold here"],["¿Dónde están mis llaves?","Where are my keys?"],["Apaga el televisor","Turn off the TV"],["Abre la cortina","Open the curtain"],["Hoy cocino yo","I'm cooking today"],["Estoy en casa","I'm at home"],["La cena está lista","Dinner is ready"],["Lava tus manos","Wash your hands"],["Hay mucha ropa","There are lots of clothes"],["Me falta jabón","I'm out of soap"],["Cierra la ventana","Close the window"],["Me ducho ahora","I'm showering now"],["Vamos a desayunar","Let's eat breakfast"],["La comida está lista","The food is ready"],["¿Dónde va esto?","Where does this go?"],["Ya terminé","I'm done"],["Necesito una toalla","I need a towel"]],
"Travel":[["¿Dónde está mi puerta?","Where is my gate?"],["El vuelo se retrasó","The flight was delayed"],["Perdí mi maleta","I lost my suitcase"],["Tengo una reserva","I have a reservation"],["¿Incluye desayuno?","Does it include breakfast?"],["Tengo mi pasaporte","I have my passport"],["El avión aterrizó","The plane landed"],["Necesito una habitación","I need a room"],["¿Cuánto tiempo falta?","How much time is left?"],["Quiero viajar","I want to travel"],["Estamos de vacaciones","We're on vacation"],["¿Dónde está recepción?","Where is reception?"],["Necesito un mapa","I need a map"],["Tengo boleto de regreso","I have a return ticket"],["¿Hay transporte?","Is there transportation?"],["Mi asiento es aquí","My seat is here"],["Está cerca del aeropuerto","It's near the airport"],["¿Puedo entrar?","Can I enter?"],["Salimos mañana","We leave tomorrow"],["Llegamos esta noche","We arrive tonight"]]
};
const shortFrames=[
  [a=>`Quiero ${a}`,a=>`I want to ${a}`],
  [a=>`Necesito ${a}`,a=>`I need to ${a}`]
];
const midFrames=[
  [a=>`Hoy me gustaría ${a}.`,a=>`Today I'd like to ${a}.`],
  [a=>`¿Puedes ayudarme a ${a}?`,a=>`Can you help me ${a}?`],
  [a=>`En cuanto pueda, voy a ${a}.`,a=>`As soon as I can, I'm going to ${a}.`],
  [a=>`Me parece importante ${a}.`,a=>`I think it's important to ${a}.`]
];
const longFrames=[
  [a=>`Cuando tenga un poco de tiempo libre, me gustaría ${a} y contarte cómo me fue.`,a=>`When I have some free time, I'd like to ${a} and tell you how it went.`],
  [a=>`Todavía no he tenido la oportunidad de ${a}, pero espero poder hacerlo pronto.`,a=>`I haven't had the opportunity to ${a} yet, but I hope to be able to do it soon.`],
  [a=>`Creo que sería una buena idea ${a}, así que voy a organizarme para hacerlo.`,a=>`I think it would be a good idea to ${a}, so I'm going to make arrangements to do it.`],
  [a=>`Aunque esta semana estoy bastante ocupado, voy a buscar un momento para ${a}.`,a=>`Although I'm quite busy this week, I'm going to find time to ${a}.`]
];
const normalizedPracticeKey=s=>s.normalize('NFC').toLowerCase().replace(/[\p{P}\p{S}]+/gu,' ').replace(/\s+/g,' ').trim();
const practiceSeen=new Set(P.map(p=>normalizedPracticeKey(p[0])));
function addPractice(topic,es,en,level){
  const key=normalizedPracticeKey(es);
  if(practiceSeen.has(key))return;
  const count=(es.match(/[\p{L}\p{N}]+/gu)||[]).length;
  if((level==='Easy'&&count>4)||(level==='Medium'&&(count<5||count>=10))||(level==='Hard'&&count<10))return;
  practiceSeen.add(key);P.push([es,en,'',topic,'',null,null,level==='Hard'?'Advanced':level==='Medium'?'Intermediate':'Beginner']);
}
for(const [topic,entries] of Object.entries(freshShort))for(const [es,en] of entries)addPractice(topic,es,en,'Easy');
for(const [topic,entries] of Object.entries(practiceActions)){
  for(const [es,en] of entries){
    for(const [s,t] of shortFrames)addPractice(topic,s(es),t(en),'Easy');
    for(const [s,t] of midFrames)addPractice(topic,s(es),t(en),'Medium');
    for(const [s,t] of longFrames)addPractice(topic,s(es),t(en),'Hard');
  }
}
