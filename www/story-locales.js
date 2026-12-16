/* Continuance narrative localization data.
 * Partial translation catalogue: only explicitly translated scenes are returned.
 * Missing scenes always use the canonical English source passed by the caller.
 */
(function(root){
 'use strict';
 const DATA={
  fr:{
   trial2phase:{
    chamber:"CHAMBRE",lock:"VERROU",ready:"PRÊT",continue:"CONTINUER",
    title:"EAU PROFONDE",heading:"TROIS VERROUS. UNE SORTIE.",
    intro:"L’eau s’accumule sous la porte scellée. L’Architecte observe le terminal d’accès. « Trois verrous. Dix minutes chacun. Un échec te coûte une vie. Une réinitialisation change le code. »",
    descriptions:["","Compare les tentatives d’accès précédentes. Chaque relevé indique combien de chiffres occupent la position EXACTE. Chaque code utilise une seule fois les chiffres de 1 à 7.","Trouve la règle d’une suite de sept nombres. Les valeurs reviennent à zéro après 9. Reconstruis la séquence complète.","Élimine les codes candidats à l’aide des affirmations. Chaque affirmation est vérifiée par rapport au bon code."],
    phases:["","DÉDUCTION","SÉQUENCE","ÉLIMINATION"],
    machine:"CYCLE DE LA MACHINE RÉCUPÉRÉ",sequence:"Chaque chiffre suivant ajoute la MÊME quantité, en revenant à zéro après 9. Détermine l’incrément et complète les sept positions. Les deux premiers chiffres sont confirmés.",
    rules:"RÈGLES DE VALIDATION",enter:"SAISIS LE CODE À SEPT CHIFFRES",placeholder:"7 CHIFFRES",unlock:"DÉVERROUILLER L’ÉTAPE",begin:"COMMENCER L’ÉTAPE",wrong:"Une mauvaise réponse ne coûte pas de vie. C’est le délai de dix minutes qui compte. Les étapes résolues restent sauvegardées.",
    waiting:"Le compte à rebours ne commence que lorsque tu choisis COMMENCER.",
    exact:"bien placés",false:" — FAUX",true:" — VRAI",position:"POSITION",greater:"EST SUPÉRIEURE À LA POSITION",
    allDigits:"SAISIS LES SEPT CHIFFRES",rejected:"CODE REFUSÉ — CONSULTE LES INDICES",
    evidenceTitle:"ÉPREUVE II // EAU PROFONDE",evidenceText:"Trois verrous numériques indépendants ont été ouverts sous pression.",
    complete:"Trois verrous. Trois preuves. Tu n’as pas deviné pour sortir.",released:"Verrou libéré. Le prochain sas attend."
   },
   trial2:{
    progressLabel:"COMPOSANTS EXAMINÉS",chamber:"CHAMBRE",lock:"VERROU",ready:"PRÊT",continue:"CONTINUER",
    title:"EAU PROFONDE",heading:"LE SYSTÈME OBÉIT.",
    intro:"La porte se verrouille derrière toi. L’eau froide monte autour de tes chevilles. Sept commandes se trouvent derrière une grille de protection. Un clavier clignote au-dessus. Une marque de niveau et une date sont gravées dans la vitre. À côté, une inscription plus petite : JE PENSAIS QU’IL L’OUVRIRAIT POUR ELLE.",
    speaker:"« L’eau suit un parcours. Comprends-le, ou tu te noieras ici. » Un silence. « Quelqu’un m’a demandé un jour d’arrêter le test. Je ne savais pas s’il parlait pour lui-même. »",
    system:"SYSTÈME HYDRAULIQUE",status:"NIVEAU DES CHEVILLES",
    inspect:"Examine chaque composant pour suivre le sens de circulation. Les sept chiffres gravés forment le code de sortie dans le même ordre.",
    tap:"TOUCHER POUR EXAMINER",sequence:"ORDRE DES COMMANDES",
    logic:"Commence par le collecteur d’entrée. Suis les flèches décrites lors de l’examen de chaque composant. Le drain final doit être en dernier. Note les sept chiffres gravés dans l’ordre. Les petits numéros à côté des commandes sont des repères d’interface, pas les chiffres gravés.",
    aria:"Séquence hydraulique à sept chiffres",submit:"ENVOYER LA SÉQUENCE",
    record:"Un billet de maintenance plié est coincé derrière le manomètre. SUJET 13 / CYCLE PRÉCÉDENT. La date précède l’accident dont tu te souviens.",
    denied:"ACCÈS REFUSÉ // MONTÉE DES EAUX",
    evidenceTitle:"ÉPREUVE II // EAU PROFONDE",
    evidenceText:"Sept commandes hydrauliques reliées ont été suivies, du collecteur d’entrée au drain final. Séquence finale : 7294183.",
    architect:"Tu as compris la différence entre posséder des chiffres et comprendre leur ordre.",
    info:[
     ["Collecteur d’entrée","La première vanne porte le chiffre 7. Sa flèche pointe vers le FILTRE. Une note griffonnée : COMMENCE LÀ OÙ L’EAU ENTRE."],
     ["Boîtier du filtre","Marqué 2. Le filtre alimente le RÉGULATEUR DE PRESSION, jamais le drain."],
     ["Régulateur de pression","Marqué 9. Une flèche en laiton relie le régulateur au DÉRIVATION."],
     ["Commande de dérivation","Marquée 4. La dérivation redirige le flux vers le RÉSERVOIR."],
     ["Jauge du réservoir","Marquée 1. Une ligne gravée relie le réservoir à la VANNE DE LIBÉRATION. Un coin de papier dépasse derrière la jauge. Examine-la de nouveau pour le récupérer."],
     ["Vanne de libération","Marquée 8. Sa sortie mène au DRAIN FINAL."],
     ["Drain final","Marqué 3. Un avertissement : CE DOIT ÊTRE LA DERNIÈRE COMMANDE."]
    ]
   },
   interludes:{
    1:[
     "La porte s’ouvre lorsque tu appuies sur la plaque sous la poignée. Tu tirais dessus. Le haut-parleur dit : « Tu as fait la même chose la dernière fois. » Tu demandes ce qu’il veut dire. Il ne répond pas.",
     {warning:"Tu regardes de nouveau l’avertissement. Le haut-parleur s’active. « Tu regardais le mur. » Tu fixes la porte. « Il y a beaucoup d’inscriptions », dis-tu. « Oui », répond-il. « Beaucoup. »",default:"Une bande de papier est coincée dans le cadre. On peut y lire : IL TE DIT TOUJOURS DE TIRER. Tu la replies dans ta paume avant que la caméra ne pivote."},
     {hidden:"Trois coups légers viennent du tuyau à côté de toi. Tu les as entendus dans la première pièce. Tu réponds en frappant à ton tour. Derrière le mur, une femme inspire brusquement. Puis le silence.",default:"Le passage sent l’isolant humide. Une étroite fenêtre d’inspection a été peinte de l’autre côté."},
     "De l’eau coule sous la porte suivante. Une étiquette de maintenance a été arrachée, laissant un rectangle propre sur le métal. Au-dessus : CHAMBRE 02. La serrure se referme derrière toi."
    ],
    2:[
     "L’eau s’évacue si vite que tes chaussures collent au sol. Tu entends quelqu’un essayer une poignée de l’autre côté de la porte. Quand tu appelles, le bruit cesse.",
     {record:"Tu as gardé le registre de service. Il porte le même numéro de sujet que la porte derrière toi : 13. La date est antérieure à ton dernier souvenir précis. Tu caches le papier dans ta manche.",default:"Une trappe de service est restée ouverte. À l’intérieur, un dossier occupe l’espace laissé vide par un document retiré."},
     "Derrière la porte s’étend un couloir bordé de carreaux vert hôpital. Un chariot est appuyé contre le mur. Une de ses roues est mouillée. L’odeur du désinfectant te rappelle la douleur derrière ton oreille.",
     {hidden:"Trois coups résonnent dans le cadre du chariot. Tu t’accroupis. Une femme murmure : « Ne parle pas du registre devant les caméras. » Des pas approchent et elle se tait.",default:"Une femme pleure quelque part au-delà des lumières. Tu suis le son jusqu’à une porte marquée INFIRMERIE."},
     "Sur un bracelet accroché à la porte : DR MARA VOSS. Une heure manuscrite indique 22 h 46. Le haut-parleur dit : « Dis-moi ce qui lui est arrivé. »"
    ],
    3:[
     "Le rapport de cas disparaît dans une fente du bureau. Une imprimante se met en marche derrière le mur. Elle s’arrête après une seule ligne : EXAMEN ACCEPTÉ.",
     {precise:"Tu as remarqué le nom manquant dans le registre des témoins. Une page glisse sous le rapport : TÉMOIN QUATRE — DOSSIER RETENU. La signature est barrée, mais pas la date.",default:"Une fine bande de papier accompagne le rapport : RÉPONSE DU SUJET ENREGISTRÉE. Aucune explication n’est fournie."},
     {hidden:"Trois coups retentissent sous le bureau. Tu réponds avant de pouvoir te retenir. Une femme murmure : « Voss t’a laissé le choix. Ne le laisse pas choisir à ta place. » La connexion se coupe.",default:"Le couloir de l’hôpital est maintenant désert. Le chariot a disparu. Tu ne retrouves plus la porte par laquelle tu es entré."},
     "La chambre suivante contient une chaise et trois interrupteurs. À côté se trouve un porte-bloc portant ton numéro de sujet. La première question a déjà reçu une réponse, écrite d’une main qui ressemble à la tienne."
    ]
   },
   betweenTrials:{
    1:['LA PREMIÈRE VOIX','ARCHITECTE','Tu es réveillé plus tôt que prévu, Sujet 13. Te souviens-tu du bruit de la porte qui se ferme ?','Je ne me souviens de rien.','Je me souviens de toi.','Pour le moment, « rien » est une réponse acceptable.','Alors tu sais que je t’ai déjà parlé.'],
    2:['L’EAU DANS LES MURS','SOI','Le couloir sent la pluie. Tu entends de l’eau circuler derrière un mur qui était sec il y a un instant.','Suis le bruit.','Continue d’avancer.','Le bruit te suit à son tour.','Tu comptes tes pas pour couvrir le bruit. Il se met à compter aussi.'],
    3:['L’OBSERVATEUR','ARCHITECTE','Te sens-tu observé parce que quelqu’un est là, ou parce que tu as appris à te surveiller toi-même ?','Qui observe ?','C’est moi qui t’observe.','C’est une question que tu as déjà posée.','Bien. Tu commences peut-être enfin à comprendre.'],
    4:['LE PRIX DE LA SURVIE','SOI','Tes mains tremblent. La pièce devant toi exige un sacrifice. Quelque chose en toi connaît déjà le prix.','Je survivrai.','Et si je refusais ?','Tu le répètes jusqu’à ce que ces mots semblent presque vrais.','Une voix dans ta mémoire dit que refuser est aussi un choix.'],
    5:['UN NOM SOUS LA PEINTURE','ARCHITECTE','Quelqu’un a gravé un nom dans le mur du couloir. Tu reconnais l’écriture.','À qui appartient ce nom ?','Est-ce le mien ?','Les noms sont un privilège, ici.','Je n’ai pas dit que tu étais le premier Sujet 13.'],
    6:['L’AUTRE PORTE','SOI','Pendant un instant, tu te souviens du soleil. D’un arrêt de bus. De quelqu’un qui riait à côté de toi. Puis le souvenir change.','Accroche-toi à ce souvenir.','Laisse-le partir.','Le rire reste. Le visage disparaît.','Ce soulagement t’effraie plus que le souvenir.'],
    7:['UNE TRANSMISSION INACHEVÉE','ARCHITECTE','Une voix s’est glissée dans l’interphone pendant ton sommeil. Elle disait : Ne le laisse pas savoir que tu te souviens.','Qui a dit ça ?','Tu l’as entendue aussi ?','Cette transmission ne t’était pas destinée.','Bien sûr que je l’ai entendue. J’entends tout.'],
    8:['DES PAS','SOI','Les pas s’arrêtent quand tu t’arrêtes. Pendant un instant, tu es certain que quelqu’un se trouve de l’autre côté du mur.','Appelle à voix haute.','Garde le silence.','Un murmure te répond avec ta propre voix.','Les pas reprennent avant même que tu bouges.'],
    9:['TON ANCIEN TOI','ARCHITECTE','Il y a des choses que tu as dites lors de précédentes évaluations que je n’ai jamais pu oublier.','De précédentes évaluations ?','Dis-moi ce que j’ai dit.','Nous ne parlerons pas du nombre de tentatives.','Tu m’as demandé d’arrêter de te réinitialiser.'],
    10:['LE SILENCE RADIO','SOI','Les lumières clignotent selon un motif. On dirait presque un message de quelqu’un qui connaît ce couloir mieux que toi.','Compte les éclairs.','Couvre tes yeux.','Tu en comptes sept. Au huitième, les lumières restent éteintes.','Derrière tes paupières, le motif continue.'],
    11:['LA QUESTION','ARCHITECTE','Si la sortie exigeait que tu abandonnes une autre personne, parlerais-tu encore de liberté ?','Non.','Je ne sais pas.','Alors tu comprends peut-être le but de cet endroit.','L’incertitude est ce qui se rapproche le plus de l’honnêteté chez toi.'],
    12:['LE DERNIER COULOIR','SOI','Tu as déjà parcouru ce couloir. Tu le connais maintenant, sans pouvoir dire comment. La dernière porte ressemble à un souvenir.','Je veux la vérité.','Je veux partir.','Cette pensée affermit tes mains.','Pour la première fois, ce désir ressemble à une décision plutôt qu’à un réflexe.']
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
    9:['Un enregistrement démarre sans prévenir : ta propre voix demande à sortir. Puis un autre enregistrement lui répond, avec ta voix également.','Impossible de savoir lequel est le plus ancien. Tous deux semblent épuisés. Tous deux emploient des mots que tu n’utiliserais jamais.','ARCHITECTE : Il existe des versions de toi qui ont fait d’autres choix.','SOI : Qu’est-il arrivé à ces versions ?','ARCHITECTE : C’est une question que tu regretteras d’avoir posée.'],
    10:['Les haut-parleurs du couloir diffusent le silence. Même tes pas semblent arriver avec un instant de retard.','Tu poses la paume contre le mur. Un faible battement répond de l’autre côté, au rythme de ton cœur, jusqu’à ce que tu t’éloignes.','ARCHITECTE : Le silence est une forme de communication.','SOI : Alors dis-moi ce que tu caches à l’intérieur.','ARCHITECTE : Tu l’as déjà entendu. Tu ne l’as simplement pas compris.'],
    11:['Le panneau de sortie clignote entre deux flèches pointant dans des directions opposées.','Pour la première fois, tu imagines ouvrir une porte et découvrir quelqu’un d’autre prisonnier derrière. Cette pensée est insupportable parce qu’elle te semble familière.','ARCHITECTE : La liberté d’un sujet peut exiger la captivité d’un autre.','SOI : Tu veux que je trouve cela raisonnable.','ARCHITECTE : Je veux savoir si tu le feras.'],
    12:['Le dernier couloir ressemble exactement au premier. La même tache au plafond. Les mêmes trois clics derrière le plâtre.','Tu reconnais les entailles près du sol. C’est ta propre main qui les a faites. Cette certitude s’enracine dans tes os.','ARCHITECTE : Nous sommes arrivés au moment où tu me demandes habituellement de recommencer.','SOI : Pas cette fois.','ARCHITECTE : Tu as déjà dit cela, toi aussi.']
   }
  },
  es:{
   trial2phase:{
    chamber:"CÁMARA",lock:"CERRADURA",ready:"LISTO",continue:"CONTINUAR",
    title:"AGUA ALTA",heading:"TRES CERRADURAS. UNA SALIDA.",
    intro:"El agua se acumula bajo la puerta sellada. El Arquitecto observa el terminal de acceso. «Tres cerraduras. Diez minutos cada una. Fallar te cuesta una vida. Un reinicio cambia el código».",
    descriptions:["","Compara los intentos de acceso anteriores. Cada registro indica cuántos dígitos están en la posición EXACTA. Cada código utiliza los dígitos del 1 al 7 una sola vez.","Encuentra la regla de una progresión de siete números. Los valores vuelven a cero después del 9. Reconstruye la secuencia completa.","Descarta los códigos candidatos usando las afirmaciones. Cada afirmación se verifica con el código correcto."],
    phases:["","DEDUCCIÓN","SECUENCIA","ELIMINACIÓN"],
    machine:"CICLO DE MÁQUINA RECUPERADO",sequence:"Cada dígito siguiente suma la MISMA cantidad, volviendo a cero después del 9. Determina el incremento y completa las siete posiciones. Los dos primeros dígitos están confirmados.",
    rules:"REGLAS DE VALIDACIÓN",enter:"INTRODUCE EL CÓDIGO DE SIETE DÍGITOS",placeholder:"7 DÍGITOS",unlock:"DESBLOQUEAR FASE",begin:"INICIAR FASE",wrong:"Los intentos incorrectos no cuestan una vida. El límite de diez minutos sí. Las fases resueltas se guardan.",
    waiting:"La cuenta atrás solo comienza cuando eliges INICIAR FASE.",
    exact:"en la posición correcta",false:" — FALSO",true:" — VERDADERO",position:"POSICIÓN",greater:"ES MAYOR QUE LA POSICIÓN",
    allDigits:"INTRODUCE LOS SIETE DÍGITOS",rejected:"CÓDIGO RECHAZADO — REVISA LAS PISTAS",
    evidenceTitle:"PRUEBA II // AGUA ALTA",evidenceText:"Se abrieron tres cerraduras numéricas independientes bajo presión.",
    complete:"Tres cerraduras. Tres pruebas. No adivinaste para salir.",released:"Cerradura liberada. La siguiente cámara espera."
   },
   trial2:{
    progressLabel:"COMPONENTES INSPECCIONADOS",chamber:"CÁMARA",lock:"CERRADURA",ready:"LISTO",continue:"CONTINUAR",
    title:"AGUA ALTA",heading:"EL SISTEMA OBEDECE.",
    intro:"La puerta se cierra tras de ti. El agua fría te cubre los tobillos. Siete controles están detrás de una rejilla protectora. Sobre ellos parpadea un teclado. En el cristal hay una marca de altura y una fecha grabadas. A su lado, con letra más pequeña: PENSÉ QUE ÉL LA ABRIRÍA POR ELLA.",
    speaker:"«El agua sigue una ruta. Descúbrela o te ahogarás aquí». Hace una pausa. «Alguien me pidió una vez que detuviera la prueba. No supe si hablaba por sí mismo».",
    system:"SISTEMA HIDRÁULICO",status:"A LA ALTURA DE LOS TOBILLOS",
    inspect:"Inspecciona cada componente para seguir la dirección del flujo. Los siete dígitos grabados forman el código de salida en ese mismo orden.",
    tap:"TOCA PARA INSPECCIONAR",sequence:"SECUENCIA DE CONTROLES",
    logic:"Empieza por el colector de entrada. Sigue las flechas descritas al inspeccionar cada componente. El drenaje final debe ir al último. Anota los siete dígitos grabados en orden. Los números pequeños junto a cada control son etiquetas de interfaz, no los dígitos grabados.",
    aria:"Secuencia hidráulica de siete dígitos",submit:"ENVIAR SECUENCIA",
    record:"Hay una nota de mantenimiento doblada detrás del indicador. SUJETO 13 / CICLO ANTERIOR. La fecha es anterior al accidente que recuerdas.",
    denied:"ACCESO DENEGADO // SUBIDA DEL AGUA",
    evidenceTitle:"PRUEBA II // AGUA ALTA",
    evidenceText:"Se rastrearon siete controles hidráulicos conectados, desde el colector de entrada hasta el drenaje final. Secuencia final: 7294183.",
    architect:"Has descubierto la diferencia entre tener números y comprender su orden.",
    info:[
     ["Colector de entrada","La primera válvula lleva el número 7. Su flecha apunta al FILTRO. Una nota rayada: EMPIEZA DONDE ENTRA EL AGUA."],
     ["Carcasa del filtro","Marcada con un 2. El filtro alimenta el REGULADOR DE PRESIÓN, nunca el desagüe."],
     ["Regulador de presión","Marcado con un 9. Una flecha de latón conecta el regulador con el DESVÍO."],
     ["Control de desvío","Marcado con un 4. El desvío redirige el flujo al DEPÓSITO."],
     ["Indicador del depósito","Marcado con un 1. Una línea grabada conecta el depósito con la VÁLVULA DE LIBERACIÓN. Sobresale una esquina de papel detrás del indicador. Vuelve a inspeccionarlo para recuperarla."],
     ["Válvula de liberación","Marcada con un 8. Su salida conduce al DRENAJE FINAL."],
     ["Drenaje final","Marcado con un 3. Una advertencia: ESTE DEBE SER EL ÚLTIMO CONTROL."]
    ]
   },
   interludes:{
    1:[
     "La puerta se abre cuando pulsas la placa bajo el tirador. Tú estabas tirando de ella. El altavoz dice: «Hiciste lo mismo la última vez». Preguntas qué quiere decir. No responde.",
     {warning:"Vuelves a mirar la advertencia. El altavoz se activa. «Estabas mirando la pared». Mantienes la vista en la puerta. «Hay muchas palabras escritas», dices. «Sí», responde. «Las hay».",default:"Hay una tira de papel encajada en el marco. Dice: SIEMPRE TE DICE QUE TIRES. La doblas y la escondes en la palma antes de que gire la cámara."},
     {hidden:"Tres golpes suaves llegan desde la tubería junto a ti. Los oíste en la primera habitación. Respondes con otros golpes. Tras la pared, una mujer toma aire bruscamente. Después, silencio.",default:"El pasillo huele a aislante húmedo. Hay una estrecha ventana de inspección pintada por el otro lado."},
     "El agua corre bajo la siguiente puerta. Han arrancado una etiqueta de mantenimiento y queda un rectángulo limpio en el metal. Encima pone: CÁMARA 02. La cerradura se cierra a tu espalda."
    ],
    2:[
     "El agua se drena tan rápido que tus zapatos se pegan al suelo. Oyes a alguien al otro lado de la puerta probando el picaporte. Cuando llamas, el ruido se detiene.",
     {record:"Conservaste el registro de servicio. Lleva el mismo número de sujeto que la puerta a tu espalda: 13. La fecha es anterior a tu último recuerdo nítido. Escondes el papel en la manga.",default:"Una trampilla de servicio está abierta. Dentro hay una carpeta y un espacio limpio donde antes había un documento."},
     "Al otro lado de la puerta hay un pasillo revestido de azulejos verde hospital. Un carrito está junto a la pared. Una de sus ruedas está mojada. El olor a desinfectante te recuerda el dolor detrás de la oreja.",
     {hidden:"Tres golpes resuenan en la estructura del carrito. Te agachas. Una mujer susurra: «No menciones el registro delante de las cámaras». Se acercan unos pasos y guarda silencio.",default:"Una mujer llora en algún lugar más allá de las luces. Sigues el sonido hacia una puerta marcada como ENFERMERÍA."},
     "En una pulsera colgada de la puerta pone: DRA. MARA VOSS. Una hora escrita a mano indica 22:46. El altavoz dice: «Dime qué le pasó»."
    ],
    3:[
     "El informe del caso desaparece por una ranura del escritorio. Una impresora se activa detrás de la pared. Se detiene tras una sola línea: REVISIÓN ACEPTADA.",
     {precise:"Notaste el nombre que faltaba en el registro de testigos. Una página se desliza bajo el informe: TESTIGO CUATRO — REGISTRO RETENIDO. La firma está tachada, pero no la fecha.",default:"Una tira de papel acompaña al informe: RESPUESTA DEL SUJETO REGISTRADA. No hay ninguna explicación."},
     {hidden:"Tres golpes suenan bajo el escritorio. Respondes antes de poder contenerte. Una mujer susurra: «Voss te dejó elegir. No dejes que él elija por ti». La conexión se corta.",default:"El pasillo del hospital está vacío. El carrito ha desaparecido. No encuentras la puerta por la que entraste."},
     "La siguiente cámara contiene una silla y tres interruptores. Junto a ella hay una tablilla con tu número de sujeto. La primera pregunta ya está respondida con una letra que se parece a la tuya."
    ]
   },
   betweenTrials:{
    1:['LA PRIMERA VOZ','ARQUITECTO','Estás despierto antes de lo previsto, Sujeto 13. ¿Recuerdas el sonido de la puerta al cerrarse?','No recuerdo nada.','Te recuerdo a ti.','Por ahora, «nada» es una respuesta aceptable.','Entonces sabes que ya te había hablado.'],
    2:['EL AGUA EN LAS PAREDES','YO','El pasillo huele a lluvia. Oyes agua moviéndose detrás de una pared que hace un momento estaba seca.','Sigue el sonido.','Sigue caminando.','Ahora el sonido te sigue a ti.','Cuentas tus pasos para ahogar el ruido. El ruido empieza a contarlos también.'],
    3:['EL OBSERVADOR','ARQUITECTO','¿Te sientes observado porque hay alguien ahí, o porque has aprendido a vigilarte a ti mismo?','¿Quién está mirando?','Yo te estoy observando.','Es una pregunta que ya has hecho antes.','Bien. Quizá por fin estés aprendiendo.'],
    4:['EL PRECIO DE SOBREVIVIR','YO','Te tiemblan las manos. La habitación que tienes delante exige un sacrificio. Algo dentro de ti ya conoce el precio.','Sobreviviré.','¿Y si me niego?','Lo repites hasta que las palabras casi parecen ciertas.','Una voz en tu memoria dice que negarse también es elegir.'],
    5:['UN NOMBRE BAJO LA PINTURA','ARQUITECTO','Alguien grabó un nombre en la pared del pasillo. Reconoces la letra.','¿De quién es ese nombre?','¿Es el mío?','Aquí los nombres son un privilegio.','No he dicho que fueras el primer Sujeto 13.'],
    6:['LA OTRA PUERTA','YO','Por un instante recuerdas la luz del sol. Una parada de autobús. Alguien riendo a tu lado. Entonces el recuerdo cambia.','Aférrate a ese recuerdo.','Déjalo ir.','La risa permanece. El rostro desaparece.','El alivio te asusta más que el recuerdo.'],
    7:['UNA TRANSMISIÓN INACABADA','ARQUITECTO','Una voz se filtró por el intercomunicador mientras dormías. Decía: No dejes que sepa que lo recuerdas.','¿Quién dijo eso?','¿Tú también la oíste?','La transmisión no estaba destinada a ti.','Por supuesto que la oí. Lo oigo todo.'],
    8:['PASOS','YO','Los pasos se detienen cuando tú te detienes. Por un momento, estás seguro de que hay alguien al otro lado de la pared.','Llama en voz alta.','Guarda silencio.','Un susurro responde con tu propia voz.','Los pasos reanudan la marcha antes de que te muevas.'],
    9:['TU YO DE ANTES','ARQUITECTO','Hay cosas que dijiste en evaluaciones anteriores que nunca he podido olvidar.','¿Evaluaciones anteriores?','Dime qué dije.','No hablaremos del número de intentos.','Me pediste que dejara de reiniciarte.'],
    10:['SILENCIO DE RADIO','YO','Las luces parpadean siguiendo un patrón. Casi parece un mensaje de alguien que conoce el pasillo mejor que tú.','Cuenta los destellos.','Cúbrete los ojos.','Cuentas siete. En el octavo, las luces permanecen apagadas.','Detrás de tus párpados, el patrón continúa.'],
    11:['LA PREGUNTA','ARQUITECTO','Si para salir tuvieras que dejar atrás a otra persona, ¿seguirías llamándolo libertad?','No.','No lo sé.','Entonces quizá comprendas el propósito de este lugar.','La incertidumbre es lo más cerca que has estado de la honestidad.'],
    12:['EL ÚLTIMO PASILLO','YO','Ya has recorrido este pasillo. Ahora lo conoces, aunque no sabes explicar cómo. La última puerta parece un recuerdo.','Quiero la verdad.','Quiero marcharme.','Ese pensamiento te afirma las manos.','Por primera vez, el deseo parece una decisión y no un reflejo.']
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
    9:['Una grabación comienza sin aviso: tu propia voz pide que la dejen salir. Luego otra grabación responde, también con tu voz.','No puedes saber cuál es más antigua. Ambas suenan agotadas. Ambas usan palabras que jamás dirías.','ARQUITECTO: Hay versiones de ti que tomaron decisiones distintas.','YO: ¿Qué les pasó?','ARQUITECTO: Es una pregunta que lamentarás haber aprendido a hacer.'],
    10:['Los altavoces del pasillo emiten silencio. Incluso tus pasos parecen llegar con un instante de retraso.','Apoyas la palma contra la pared. Un pulso tenue responde desde el otro lado, siguiendo los latidos de tu corazón hasta que te alejas.','ARQUITECTO: El silencio es una forma de comunicación.','YO: Entonces dime qué escondes dentro de él.','ARQUITECTO: Ya lo has oído. Simplemente no lo entendiste.'],
    11:['El letrero de salida parpadea entre dos flechas que apuntan en direcciones opuestas.','Por primera vez imaginas abrir una puerta y encontrar a otra persona atrapada detrás. La idea es insoportable porque te resulta familiar.','ARQUITECTO: La libertad de un sujeto puede exigir el cautiverio de otro.','YO: Quieres que eso parezca razonable.','ARQUITECTO: Quiero saber si lo harás.'],
    12:['El último pasillo es idéntico al primero. La misma mancha en el techo. Los mismos tres clics detrás del yeso.','Reconoces los arañazos cerca del suelo. Los hizo tu propia mano. La certeza se instala en tus huesos.','ARQUITECTO: Hemos llegado al punto en que normalmente me pides que empiece de nuevo.','YO: Esta vez no.','ARQUITECTO: Eso también lo has dicho antes.']
   }
  }



 };
 const TRIAL3={
  fr:{rooms:[
   {title:"L’INFIRMERIE",lead:"Le couloir de l’hôpital s’achève devant un lit sous une lampe fluorescente. Une femme repose sous un drap. Son bracelet indique DR MARA VOSS. L’Architecte ne dit pas pourquoi tu as été amené ici.",tasks:[["EXAMINER LE CORPS","Une profonde blessure marque l’arrière du crâne de Voss. Le drap est propre près de ses épaules, malgré le sang séché dans ses cheveux. Le corps a été découvert ici ; la blessure a pu être infligée ailleurs."],["EXAMINER LES VÊTEMENTS","Du liquide de refroidissement a imprégné les semelles de ses chaussures. Une marque rectangulaire plus claire entoure son poignet, là où se trouvait une montre."],["LIRE LE REGISTRE DE DÉCOUVERTE","Un membre du personnel a signalé le corps à 22 h 46. C’est l’heure de la découverte, pas nécessairement celle du décès."]]},
   {title:"SALLE DES GÉNÉRATEURS",lead:"La porte résiste contre une bande métallique déformée au sol. Quelque chose de lourd a été traîné. Un tuyau cogne trois fois au plafond, bien que les machines soient silencieuses.",tasks:[["INSPECTER LE SOL","Une grande mare de sang se trouve près du générateur B. De petites gouttes mènent au couloir de service. Une blessure mortelle a pu être infligée ici."],["EXAMINER LE MANOMÈTRE","Un lourd manomètre s’est détaché de son support. Son bord porte des résidus sombres et des fibres provenant d’une manche blanche."],["FOUILLER LE VERROU","Un morceau de manche blanche déchirée est coincé dans la trappe de service. Sa couture a été réparée à la main avec du fil bleu."]]},
   {title:"COULOIR DE LA LINGERIE",lead:"Une roue de chariot grince quelque part derrière la grille verrouillée. À travers la vitre, le couloir semble désert.",tasks:[["SUIVRE LES TRACES DE ROUES","Deux traces de chariot relient l’accès aux générateurs à l’infirmerie. Du liquide de refroidissement du générateur est incrusté dans la trace de la roue gauche."],["EXAMINER LA TRACE DE SANG","Le sang forme des traînées de transfert interrompues, pas une grande mare. Une personne ou un objet ensanglanté a traversé ce passage."],["OUVRIR LE REGISTRE DE SERVICE","Un chariot médical a été emprunté sous le code de sécurité EV-04 à 22 h 23. La signature de retour manque."]]},
   {title:"ARCHIVES DE SÉCURITÉ",lead:"Six écrans brillent. L’un montre une salle des générateurs vide. Un autre montre la même pièce avec une femme debout. Leurs horloges ne sont pas synchronisées.",tasks:[["SYNCHRONISER LES HORLOGES","Une alarme du générateur à 22 h 18 apparaît à 22 h 21 sur le flux de l’infirmerie. La caméra de l’infirmerie avance de trois minutes."],["RÉCUPÉRER LES CONTACTS DE PORTE","Voss est entrée dans la salle des générateurs à 22 h 12. Le passe de sécurité d’Elias Vale l’a ouverte à 22 h 16. Aucun autre badge n’est entré avant l’alarme de 22 h 18."],["RESTAURER LA VIDÉO DU TRANSFERT","À l’heure corrigée de 22 h 24, une silhouette portant un manteau de sécurité pousse un chariot couvert vers l’infirmerie. Son visage est dissimulé."]]},
   {title:"DOSSIERS MÉDICAUX",lead:"Un terminal d’examen verrouillé demande un numéro de dossier. Quelqu’un a gravé sous l’écran : LES HORLOGES NE SONT PAS LE CORPS.",tasks:[["LIRE LE RAPPORT DE BLESSURE","L’examinateur décrit un coup violent porté par derrière. La blessure correspond au bord métallique contondant, pas à une chute sur une surface plane."],["COMPARER LES ESTIMATIONS","La fenêtre estimée du décès est de 22 h 17 à 22 h 19. L’alarme d’urgence du générateur a retenti à 22 h 18. Les deux dossiers réduisent l’intervalle probable."],["EXAMINER LES MAINS","Aucune blessure ne suggère que Voss ait porté elle-même le coup fatal. Le rapport ne permet pas à lui seul d’identifier l’agresseur."]]},
   {title:"LE SECOND RAPPORT",lead:"Un rapport d’enquête repose sur un bureau qui était vide à ton arrivée. L’écriture ressemble à la tienne. La date est celle de demain. Une page manque.",tasks:[["LIRE LA MARGE","Le rapport avertit : NE FAIS PAS CONFIANCE À L’HORLOGE DE L’INFIRMERIE. Son auteur a souligné deux fois l’heure de l’alarme du générateur."],["EXAMINER LA SIGNATURE","Les initiales sont S-13. Une empreinte de pouce tache le papier, mais le scanner refuse d’identifier son propriétaire."],["ÉCOUTER LE DERNIER ENREGISTREMENT","Voss dit : « Elias, pose ça. Nous pouvons encore le signaler. » Un impact métallique suit. L’audio ne contient aucune image ; c’est un élément de preuve, pas un aveu."]]}
  ]},
  es:{rooms:[
   {title:"ENFERMERÍA",lead:"El pasillo del hospital termina junto a una camilla bajo una lámpara fluorescente. Una mujer yace bajo una sábana. Su pulsera dice DRA. MARA VOSS. El Arquitecto no explica por qué te han traído aquí.",tasks:[["EXAMINAR EL CUERPO","Una herida profunda marca la parte posterior del cráneo de Voss. La sábana está limpia junto a sus hombros, a pesar de la sangre seca en su cabello. El cuerpo fue hallado aquí; la lesión pudo producirse en otro lugar."],["REVISAR LA ROPA","El refrigerante ha empapado las suelas de sus zapatos. Una marca rectangular más clara rodea su muñeca, donde antes llevaba un reloj."],["LEER EL REGISTRO DEL HALLAZGO","Un auxiliar registró el cuerpo a las 22:46. Esa es la hora del hallazgo, no necesariamente la hora de la muerte."]]},
   {title:"SALA DE GENERADORES",lead:"La puerta se atasca contra una tira metálica deformada en el suelo. Han arrastrado algo pesado. Una tubería golpea tres veces sobre tu cabeza, aunque la maquinaria está en silencio.",tasks:[["INSPECCIONAR EL SUELO","Hay un gran charco de sangre junto al generador B. Unas gotas más pequeñas conducen al pasillo de servicio. La lesión mortal pudo ocurrir aquí."],["EXAMINAR EL MANÓMETRO","Un pesado manómetro se ha desprendido de su soporte. El borde tiene residuos oscuros y fibras de una manga blanca."],["REGISTRAR EL CIERRE","Un puño de bata blanca rasgado está atrapado en la escotilla de servicio. Su costura fue reparada a mano con hilo azul."]]},
   {title:"PASILLO DE LAVANDERÍA",lead:"Una rueda de carrito chirría en algún lugar tras la verja cerrada. Al mirar por el cristal, el pasillo está vacío.",tasks:[["SEGUIR LAS HUELLAS DE RUEDAS","Dos marcas de carrito conectan el acceso a los generadores con la enfermería. Hay refrigerante del generador incrustado en la huella de la rueda izquierda."],["EXAMINAR EL RASTRO DE SANGRE","La sangre forma marcas de transferencia interrumpidas, no un gran charco. Algo o alguien que sangraba atravesó este pasillo."],["ABRIR EL REGISTRO DE SERVICIO","Se retiró un carrito médico con la anulación de seguridad EV-04 a las 22:23. Falta la firma de devolución."]]},
   {title:"ARCHIVO DE SEGURIDAD",lead:"Seis monitores brillan. Uno muestra una sala de generadores vacía. Otro muestra la misma sala con una mujer dentro. Sus relojes no coinciden.",tasks:[["SINCRONIZAR LOS RELOJES","Una alarma del generador a las 22:18 aparece a las 22:21 en la señal de enfermería. La cámara de enfermería va tres minutos adelantada."],["RECUPERAR LOS CONTACTOS DE PUERTA","Voss entró en la sala de generadores a las 22:12. La anulación de Elias Vale abrió la puerta a las 22:16. Ninguna otra tarjeta entró antes de la alarma de las 22:18."],["RESTAURAR EL VÍDEO DEL TRASLADO","A la hora corregida de las 22:24, una figura con abrigo de seguridad empuja un carrito cubierto hacia la enfermería. Su rostro está oculto."]]},
   {title:"HISTORIAL MÉDICO",lead:"Un terminal de examen sellado solicita un número de expediente. Alguien ha grabado bajo la pantalla: LOS RELOJES NO SON EL CUERPO.",tasks:[["LEER EL INFORME DE LESIONES","El examinador describe un golpe fuerte desde atrás. El patrón coincide con un borde metálico contundente, no con una caída sobre una superficie plana."],["COMPARAR LAS ESTIMACIONES","La ventana estimada de muerte es de 22:17 a 22:19. La alarma de emergencia del generador sonó a las 22:18. Ambos registros reducen el minuto probable."],["EXAMINAR LAS MANOS","No hay lesiones que indiquen que Voss asestara el golpe mortal. El informe no puede identificar por sí solo al atacante."]]},
   {title:"EL SEGUNDO INFORME",lead:"Un informe de investigación está sobre un escritorio que estaba vacío cuando llegaste. La letra se parece a la tuya. La fecha es mañana. Falta una página.",tasks:[["LEER EL MARGEN","El informe advierte: NO CONFÍES EN EL RELOJ DE ENFERMERÍA. Su autor subrayó dos veces la hora de la alarma del generador."],["EXAMINAR LA FIRMA","Las iniciales son S-13. Una huella dactilar mancha el papel, pero el escáner se niega a identificar a su dueño."],["ESCUCHAR LA ÚLTIMA GRABACIÓN","Voss dice: «Elias, suelta eso. Todavía podemos denunciarlo». Después se oye un impacto metálico. El audio no tiene imagen; es una prueba, no una confesión."]]}
  ]}
 };

 function getInterlude(n, flags, fallback){
  const locale=root.ContinuanceI18n?.getLocale?.()||'en';
  const pages=DATA[locale]?.interludes?.[n];
  if(!pages)return fallback;
  return pages.map((item,i)=>{
   if(typeof item==='string')return item;
   if(n===1&&i===1)return flags.warning?item.warning:item.default;
   if(n===1&&i===2)return flags.hidden?item.hidden:item.default;
   if(n===2&&i===1)return flags.record?item.record:item.default;
   if(n===2&&i===3)return flags.hidden&&flags.record?item.hidden:item.default;
   if(n===3&&i===1)return flags.precise?item.precise:item.default;
   if(n===3&&i===2)return flags.hidden&&flags.record&&flags.precise?item.hidden:item.default;
   return item.default||fallback[i];
  });
 }
 function get(kind, n, fallback){
  const locale=root.ContinuanceI18n?.getLocale?.()||'en';
  const translated=DATA[locale]?.[kind]?.[n];
  return translated ? translated.slice() : fallback;
 }
 root.ContinuanceStoryI18n=Object.freeze({
  getBetweenTrial:(n,fallback)=>get('betweenTrials',n,fallback),
  getBetweenChapter:(n,fallback)=>get('betweenChapters',n,fallback),
  getInterlude,
  getTrial:(n,fallback)=>n===3?(TRIAL3[root.ContinuanceI18n?.getLocale?.()||'en']||fallback):DATA[root.ContinuanceI18n?.getLocale?.()||'en']?.['trial'+n]||fallback,
  getTrialValue:(n,key,fallback)=>DATA[root.ContinuanceI18n?.getLocale?.()||'en']?.['trial'+n]?.[key]??fallback,
  getTrialPhase:(n,fallback)=>DATA[root.ContinuanceI18n?.getLocale?.()||'en']?.['trial'+n+'phase']||fallback,
  getTrialPhaseValue:(n,key,fallback)=>DATA[root.ContinuanceI18n?.getLocale?.()||'en']?.['trial'+n+'phase']?.[key]??fallback,
  coverage:()=>Object.fromEntries(Object.entries(DATA).map(([locale,tables])=>[locale,{
   betweenTrials:Object.keys(tables.betweenTrials).length,
   betweenChapters:Object.keys(tables.betweenChapters).length,
   interludes:Object.keys(tables.interludes||{}).length,
   trial2:Object.prototype.hasOwnProperty.call(tables,'trial2')?1:0,
   trial2phase:Object.prototype.hasOwnProperty.call(tables,'trial2phase')?1:0,
   trial3:TRIAL3[locale]?1:0
  }]))
 });
})(window);
