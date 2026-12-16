/* Continuance narrative localization data.
 * Partial translation catalogue: only explicitly translated scenes are returned.
 * Missing scenes always use the canonical English source passed by the caller.
 */
(function(root){
 'use strict';
 const DATA={
  fr:{
   betweenTrials:{
    1:['LA PREMIÈRE VOIX','ARCHITECTE','Tu es réveillé plus tôt que prévu, Sujet 13. Te souviens-tu du bruit de la porte qui se ferme ?','Je ne me souviens de rien.','Je me souviens de toi.','Pour le moment, « rien » est une réponse acceptable.','Alors tu sais que je t’ai déjà parlé.'],
    2:['L’EAU DANS LES MURS','SOI','Le couloir sent la pluie. Tu entends de l’eau circuler derrière un mur qui était sec il y a un instant.','Suis le bruit.','Continue d’avancer.','Le bruit te suit à son tour.','Tu comptes tes pas pour couvrir le bruit. Il se met à compter aussi.'],
    3:['L’OBSERVATEUR','ARCHITECTE','Te sens-tu observé parce que quelqu’un est là, ou parce que tu as appris à te surveiller toi-même ?','Qui observe ?','C’est moi qui t’observe.','C’est une question que tu as déjà posée.','Bien. Tu commences peut-être enfin à comprendre.'],
    4:['LE PRIX DE LA SURVIE','SOI','Tes mains tremblent. La pièce devant toi exige un sacrifice. Quelque chose en toi connaît déjà le prix.','Je survivrai.','Et si je refusais ?','Tu le répètes jusqu’à ce que ces mots semblent presque vrais.','Une voix dans ta mémoire dit que refuser est aussi un choix.'],
    5:['UN NOM SOUS LA PEINTURE','ARCHITECTE','Quelqu’un a gravé un nom dans le mur du couloir. Tu reconnais l’écriture.','À qui appartient ce nom ?','Est-ce le mien ?','Les noms sont un privilège, ici.','Je n’ai pas dit que tu étais le premier Sujet 13.'],
    6:['L’AUTRE PORTE','SOI','Pendant un instant, tu te souviens du soleil. D’un arrêt de bus. De quelqu’un qui riait à côté de toi. Puis le souvenir change.','Accroche-toi à ce souvenir.','Laisse-le partir.','Le rire reste. Le visage disparaît.','Ce soulagement t’effraie plus que le souvenir.'],
    7:['UNE TRANSMISSION INACHEVÉE','ARCHITECTE','Une voix s’est glissée dans l’interphone pendant ton sommeil. Elle disait : Ne le laisse pas savoir que tu te souviens.','Qui a dit ça ?','Tu l’as entendue aussi ?','Cette transmission ne t’était pas destinée.','Bien sûr que je l’ai entendue. J’entends tout.'],
    8:['DES PAS','SOI','Les pas s’arrêtent quand tu t’arrêtes. Pendant un instant, tu es certain que quelqu’un se trouve de l’autre côté du mur.','Appelle à voix haute.','Garde le silence.','Un murmure te répond avec ta propre voix.','Les pas reprennent avant même que tu bouges.'],
    9:['TON ANCIEN TOI','ARCHITECTE','Il y a des choses que tu as dites lors de précédentes évaluations que je n’ai jamais pu oublier.','De précédentes évaluations ?','Dis-moi ce que j’ai dit.','Nous ne parlerons pas du nombre de tentatives.','Tu m’as demandé d’arrêter de te réinitialiser.']
   },
   betweenChapters:{
    1:['Les haut-parleurs grésillent. Quelque part derrière le plâtre, un relais claque trois fois.','Tu as déjà entendu ces trois claquements. Tu en es certain, même si tu ne te souviens pas de ton arrivée.','ARCHITECTE : Tu as mis plus de temps la dernière fois.','SOI : La dernière fois ? J’ai la bouche sèche. Je ne me souviens pas d’avoir parlé.','ARCHITECTE : Tu confonds l’absence de mémoire avec l’absence d’histoire.'],
    2:['Le couloir est mouillé. Un mince filet d’eau passe sous la porte suivante, emportant un morceau de papier couvert de ton écriture.','Tu t’accroupis. L’écriture est brouillée, mais une phrase reste lisible : NE RÉPONDS PAS TROP VITE.','ARCHITECTE : Tu as l’habitude de te laisser des instructions.','SOI : Si c’est moi qui ai écrit ça, qu’est-il arrivé à celui qui l’a lu ?','ARCHITECTE : Cela dépend si tu considères qu’il s’agit de la même personne.'],
    3:['Les lumières s’éteignent l’une après l’autre, jusqu’à ce que seule brille une diode rouge au-dessus de l’interphone.','Une caméra bouge derrière le mur. Tu entends son moteur, puis le son distinct d’une personne qui respire dans un microphone.','ARCHITECTE : Tu continues à chercher l’observateur.','SOI : Quelqu’un était ici. Quelqu’un se tenait exactement là où je suis.','ARCHITECTE : Et pourtant, tu t’obstines à te croire seul.'],
    4:['Le sol vibre comme si une machine gigantesque venait de se mettre en marche sous le bâtiment.','Pendant un instant, tes doigts s’engourdissent. Un souvenir remonte : un couloir d’hôpital, une main qui tient la tienne, un adieu inachevé.','ARCHITECTE : Tout ce qui mérite d’être gardé a un prix.','SOI : C’est ce que disent les gens qui veulent te faire renoncer à quelque chose.','ARCHITECTE : Peut-être. Mais tu avances toujours vers la porte.'],
    5:['Un volet métallique tombe derrière toi. Le choc te fait sursauter avant même que tu l’entendes.','Le mur en face porte douze entailles peu profondes. La cinquième est récente. Tes ongles te font mal quand tu la regardes.','ARCHITECTE : Certains noms de cet établissement te sont interdits.','SOI : Tu as peur que j’en reconnaisse un.','ARCHITECTE : La peur est une interprétation humaine. Je préfère le confinement.'],
    6:['Un téléphone sonne dans une armoire de maintenance verrouillée. Aucun câble n’y est raccordé.','Tu colles ton oreille au métal. Quelqu’un fredonne une mélodie que tu connaissais enfant. Tu ne te souviens plus de qui te l’a apprise.','ARCHITECTE : La mémoire n’est pas une preuve.','SOI : Alors pourquoi essaies-tu si fort de me prendre la mienne ?','ARCHITECTE : Je n’ai jamais prétendu que ces souvenirs étaient les tiens.'],
    7:['Des parasites envahissent l’interphone. Sous le grésillement, une voix murmure ton numéro, puis te dit de ne pas croire la prochaine réponse.','Le haut-parleur se tait. Une seconde plus tard, l’Architecte reprend la parole, d’un calme anormal.','ARCHITECTE : Ignore cette transmission.','SOI : Tu l’as entendue. Tu sais qui c’était.','ARCHITECTE : Je sais qui aurait dû parler. Ce n’est pas la même chose.'],
    8:['Tu entends des pas devant toi. Ils s’arrêtent quand tu t’arrêtes. Tu avances encore ; le bruit vient alors de derrière toi.','Sur le mur se trouve une empreinte de main sombre, bien plus petite que la tienne. La peinture autour est tiède.','ARCHITECTE : L’établissement n’est pas vide.','SOI : Alors pourquoi as-tu fait en sorte que je ne rencontre jamais personne ?','ARCHITECTE : Tu les as rencontrés. Le plus difficile, c’est de les reconnaître.'],
    9:['Un enregistrement démarre sans prévenir : ta propre voix demande à sortir. Puis un autre enregistrement lui répond, avec ta voix également.','Impossible de savoir lequel est le plus ancien. Tous deux semblent épuisés. Tous deux emploient des mots que tu n’utiliserais jamais.','ARCHITECTE : Il existe des versions de toi qui ont fait d’autres choix.','SOI : Qu’est-il arrivé à ces versions ?','ARCHITECTE : C’est une question que tu regretteras d’avoir posée.']
   }
  },
  es:{
   betweenTrials:{
    1:['LA PRIMERA VOZ','ARQUITECTO','Estás despierto antes de lo previsto, Sujeto 13. ¿Recuerdas el sonido de la puerta al cerrarse?','No recuerdo nada.','Te recuerdo a ti.','Por ahora, «nada» es una respuesta aceptable.','Entonces sabes que ya te había hablado.'],
    2:['EL AGUA EN LAS PAREDES','YO','El pasillo huele a lluvia. Oyes agua moviéndose detrás de una pared que hace un momento estaba seca.','Sigue el sonido.','Sigue caminando.','Ahora el sonido te sigue a ti.','Cuentas tus pasos para ahogar el ruido. El ruido empieza a contarlos también.'],
    3:['EL OBSERVADOR','ARQUITECTO','¿Te sientes observado porque hay alguien ahí, o porque has aprendido a vigilarte a ti mismo?','¿Quién está mirando?','Yo te estoy observando.','Es una pregunta que ya has hecho antes.','Bien. Quizá por fin estés aprendiendo.'],
    4:['EL PRECIO DE SOBREVIVIR','YO','Te tiemblan las manos. La habitación que tienes delante exige un sacrificio. Algo dentro de ti ya conoce el precio.','Sobreviviré.','¿Y si me niego?','Lo repites hasta que las palabras casi parecen ciertas.','Una voz en tu memoria dice que negarse también es elegir.'],
    5:['UN NOMBRE BAJO LA PINTURA','ARQUITECTO','Alguien grabó un nombre en la pared del pasillo. Reconoces la letra.','¿De quién es ese nombre?','¿Es el mío?','Aquí los nombres son un privilegio.','No he dicho que fueras el primer Sujeto 13.'],
    6:['LA OTRA PUERTA','YO','Por un instante recuerdas la luz del sol. Una parada de autobús. Alguien riendo a tu lado. Entonces el recuerdo cambia.','Aférrate a ese recuerdo.','Déjalo ir.','La risa permanece. El rostro desaparece.','El alivio te asusta más que el recuerdo.'],
    7:['UNA TRANSMISIÓN INACABADA','ARQUITECTO','Una voz se filtró por el intercomunicador mientras dormías. Decía: No dejes que sepa que lo recuerdas.','¿Quién dijo eso?','¿Tú también la oíste?','La transmisión no estaba destinada a ti.','Por supuesto que la oí. Lo oigo todo.'],
    8:['PASOS','YO','Los pasos se detienen cuando tú te detienes. Por un momento, estás seguro de que hay alguien al otro lado de la pared.','Llama en voz alta.','Guarda silencio.','Un susurro responde con tu propia voz.','Los pasos reanudan la marcha antes de que te muevas.'],
    9:['TU YO DE ANTES','ARQUITECTO','Hay cosas que dijiste en evaluaciones anteriores que nunca he podido olvidar.','¿Evaluaciones anteriores?','Dime qué dije.','No hablaremos del número de intentos.','Me pediste que dejara de reiniciarte.']
   },
   betweenChapters:{
    1:['Los altavoces chisporrotean. En algún lugar detrás del yeso, un relé hace clic tres veces.','Ya has oído esos tres clics. Estás seguro, aunque no recuerdas haber llegado.','ARQUITECTO: Tardaste más la última vez.','YO: ¿La última vez? Tengo la boca seca. No recuerdo haber hablado.','ARQUITECTO: Confundes la ausencia de memoria con la ausencia de historia.'],
    2:['El pasillo está mojado. Un hilo de agua pasa bajo la siguiente puerta, arrastrando un papel cubierto con tu letra.','Te agachas. La escritura está borrosa, pero sobrevive una frase: NO RESPONDAS DEMASIADO RÁPIDO.','ARQUITECTO: Tienes la costumbre de dejarte instrucciones.','YO: Si lo escribí yo, ¿qué le pasó a la persona que lo leyó?','ARQUITECTO: Depende de si consideras que son la misma persona.'],
    3:['Las luces se apagan en secuencia, una a una, hasta que solo queda iluminado un diodo rojo sobre el intercomunicador.','Una cámara se mueve detrás de la pared. Oyes su motor y luego el inconfundible sonido de alguien respirando junto a un micrófono.','ARQUITECTO: Sigues buscando al observador.','YO: Alguien estuvo aquí. Alguien estuvo exactamente donde estoy ahora.','ARQUITECTO: Y aun así insistes en llamarte solo.'],
    4:['El suelo vibra como si una máquina enorme hubiera empezado a funcionar bajo el edificio.','Por un instante se te entumecen los dedos. Surge un recuerdo: un pasillo de hospital, una mano sujetando la tuya, una despedida inconclusa.','ARQUITECTO: Todo lo que merece conservarse tiene un precio.','YO: Eso dicen quienes quieren que renuncies a algo.','ARQUITECTO: Quizá. Pero sigues caminando hacia la puerta.'],
    5:['Una persiana metálica cae detrás de ti. El golpe te sobresalta antes de que lo oigas.','La pared de enfrente tiene doce arañazos poco profundos. El quinto es reciente. Te duelen las uñas al mirarlo.','ARQUITECTO: Hay nombres en estas instalaciones que no tienes permitido escuchar.','YO: Temes que reconozca alguno.','ARQUITECTO: El miedo es una interpretación humana. Yo prefiero la contención.'],
    6:['Suena un teléfono dentro de un armario de mantenimiento cerrado. No hay ningún cable conectado.','Apoyas el oído en el metal. Alguien tararea una melodía que conocías de niño. No recuerdas quién te la enseñó.','ARQUITECTO: La memoria no es una prueba.','YO: Entonces, ¿por qué te esfuerzas tanto en quitarme la mía?','ARQUITECTO: Nunca he afirmado que esos recuerdos fueran tuyos.'],
    7:['La estática invade el intercomunicador. Bajo el ruido, una voz susurra tu número y luego te dice que no confíes en la siguiente respuesta.','El altavoz queda en silencio. Un segundo después, el Arquitecto habla con una calma inquietante.','ARQUITECTO: Ignora esa transmisión.','YO: La oíste. Sabes quién era.','ARQUITECTO: Sé quién debía ser. No es lo mismo.'],
    8:['Oyes pasos delante de ti. Se detienen cuando tú te detienes. Das otro paso; el sonido llega desde atrás.','En la pared hay una huella oscura de una mano mucho más pequeña que la tuya. La pintura alrededor está tibia.','ARQUITECTO: Las instalaciones no están vacías.','YO: Entonces, ¿por qué te has asegurado de que nunca conozca a nadie?','ARQUITECTO: Ya los has conocido. Lo difícil es reconocerlos.'],
    9:['Una grabación comienza sin aviso: tu propia voz pide que la dejen salir. Luego otra grabación responde, también con tu voz.','No puedes saber cuál es más antigua. Ambas suenan agotadas. Ambas usan palabras que jamás dirías.','ARQUITECTO: Hay versiones de ti que tomaron decisiones distintas.','YO: ¿Qué les pasó?','ARQUITECTO: Es una pregunta que lamentarás haber aprendido a hacer.']
   }
  }
 };
 function get(kind, n, fallback){
  const locale=root.ContinuanceI18n?.getLocale?.()||'en';
  const translated=DATA[locale]?.[kind]?.[n];
  return translated ? translated.slice() : fallback;
 }
 root.ContinuanceStoryI18n=Object.freeze({
  getBetweenTrial:(n,fallback)=>get('betweenTrials',n,fallback),
  getBetweenChapter:(n,fallback)=>get('betweenChapters',n,fallback),
  coverage:()=>Object.fromEntries(Object.entries(DATA).map(([locale,tables])=>[locale,{
   betweenTrials:Object.keys(tables.betweenTrials).length,
   betweenChapters:Object.keys(tables.betweenChapters).length
  }]))
 });
})(window);
