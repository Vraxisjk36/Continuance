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
    3:['L’OBSERVATEUR','ARCHITECTE','Te sens-tu observé parce que quelqu’un est là, ou parce que tu as appris à te surveiller toi-même ?','Qui observe ?','C’est moi qui t’observe.','C’est une question que tu as déjà posée.','Bien. Tu commences peut-être enfin à comprendre.']
   },
   betweenChapters:{
    1:['Les haut-parleurs grésillent. Quelque part derrière le plâtre, un relais claque trois fois.','Tu as déjà entendu ces trois claquements. Tu en es certain, même si tu ne te souviens pas de ton arrivée.','ARCHITECTE : Tu as mis plus de temps la dernière fois.','SOI : La dernière fois ? J’ai la bouche sèche. Je ne me souviens pas d’avoir parlé.','ARCHITECTE : Tu confonds l’absence de mémoire avec l’absence d’histoire.'],
    2:['Le couloir est mouillé. Un mince filet d’eau passe sous la porte suivante, emportant un morceau de papier couvert de ton écriture.','Tu t’accroupis. L’écriture est brouillée, mais une phrase reste lisible : NE RÉPONDS PAS TROP VITE.','ARCHITECTE : Tu as l’habitude de te laisser des instructions.','SOI : Si c’est moi qui ai écrit ça, qu’est-il arrivé à celui qui l’a lu ?','ARCHITECTE : Cela dépend si tu considères qu’il s’agit de la même personne.'],
    3:['Les lumières s’éteignent l’une après l’autre, jusqu’à ce que seule brille une diode rouge au-dessus de l’interphone.','Une caméra bouge derrière le mur. Tu entends son moteur, puis le son distinct d’une personne qui respire dans un microphone.','ARCHITECTE : Tu continues à chercher l’observateur.','SOI : Quelqu’un était ici. Quelqu’un se tenait exactement là où je suis.','ARCHITECTE : Et pourtant, tu t’obstines à te croire seul.']
   }
  },
  es:{
   betweenTrials:{
    1:['LA PRIMERA VOZ','ARQUITECTO','Estás despierto antes de lo previsto, Sujeto 13. ¿Recuerdas el sonido de la puerta al cerrarse?','No recuerdo nada.','Te recuerdo a ti.','Por ahora, «nada» es una respuesta aceptable.','Entonces sabes que ya te había hablado.'],
    2:['EL AGUA EN LAS PAREDES','YO','El pasillo huele a lluvia. Oyes agua moviéndose detrás de una pared que hace un momento estaba seca.','Sigue el sonido.','Sigue caminando.','Ahora el sonido te sigue a ti.','Cuentas tus pasos para ahogar el ruido. El ruido empieza a contarlos también.'],
    3:['EL OBSERVADOR','ARQUITECTO','¿Te sientes observado porque hay alguien ahí, o porque has aprendido a vigilarte a ti mismo?','¿Quién está mirando?','Yo te estoy observando.','Es una pregunta que ya has hecho antes.','Bien. Quizá por fin estés aprendiendo.']
   },
   betweenChapters:{
    1:['Los altavoces chisporrotean. En algún lugar detrás del yeso, un relé hace clic tres veces.','Ya has oído esos tres clics. Estás seguro, aunque no recuerdas haber llegado.','ARQUITECTO: Tardaste más la última vez.','YO: ¿La última vez? Tengo la boca seca. No recuerdo haber hablado.','ARQUITECTO: Confundes la ausencia de memoria con la ausencia de historia.'],
    2:['El pasillo está mojado. Un hilo de agua pasa bajo la siguiente puerta, arrastrando un papel cubierto con tu letra.','Te agachas. La escritura está borrosa, pero sobrevive una frase: NO RESPONDAS DEMASIADO RÁPIDO.','ARQUITECTO: Tienes la costumbre de dejarte instrucciones.','YO: Si lo escribí yo, ¿qué le pasó a la persona que lo leyó?','ARQUITECTO: Depende de si consideras que son la misma persona.'],
    3:['Las luces se apagan en secuencia, una a una, hasta que solo queda iluminado un diodo rojo sobre el intercomunicador.','Una cámara se mueve detrás de la pared. Oyes su motor y luego el inconfundible sonido de alguien respirando junto a un micrófono.','ARQUITECTO: Sigues buscando al observador.','YO: Alguien estuvo aquí. Alguien estuvo exactamente donde estoy ahora.','ARQUITECTO: Y aun así insistes en llamarte solo.']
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
