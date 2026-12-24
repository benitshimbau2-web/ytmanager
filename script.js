/* LE CERVEAU : les bibliothèques de ton IA */

/* 1. Histoires, règles, héros et buts */
    /* Les histoires toutes prêtes, rangées par catégorie : ville, savoir, fantastique */
    const HISTOIRES_PAR_CATEGORIE={
ville:[
["Dans cette ville, les souvenirs se vendent au marché.",
"Lina, dix-neuf ans, vend le souvenir de son premier baiser pour payer son loyer.","+Le soir, elle ne sait même plus qu’il lui manque.","Puis un garçon arrive devant sa maison avec des fleurs.","Il dit qu’il l’aime, mais elle ne le reconnaît pas.","+Alors elle retourne au marché pour racheter son souvenir.","*Le marchand secoue la tête : quelqu’un l’a déjà acheté.","*Elle suit cette personne à travers toute la ville, jusqu’à la fontaine.","C’est le garçon qui l’a racheté, pour le garder en sécurité.","+Il lui propose de le reprendre.","Elle répond : non, je préfère en créer un nouveau avec toi."],
["Dans cette ville, un compteur au poignet indique combien de fois tu peux encore mentir.",
"Sam en a reçu cent à sa naissance, et il ne lui en reste qu’un.","+Il a tout gaspillé pour des devoirs oubliés et des retards au travail.","Un soir, sa petite sœur lui demande si leur chien va revenir.","Sam regarde son poignet et hésite.","+S’il ment maintenant, il ne pourra plus jamais mentir de sa vie.","*Alors il sort dans la nuit et fouille chaque rue du quartier.","*Il appelle, il court, il demande à tous les voisins.","À l’aube, il entend un aboiement près du jardin.","+Il rentre avec le chien dans les bras.","Et son dernier mensonge, il ne l’a jamais utilisé."],
["Dans cette ville, la nuit a été interdite.",
"Des lampes géantes brillent sans arrêt, et personne n’a jamais vu une étoile.","+Noé, réparateur de lampes, trouve un vieux carnet dans son atelier.","Sur la première page, un dessin montre un ciel noir rempli de lumières.","Le carnet dit qu’un bouton caché éteint toute la ville.","+Il le cherche pendant des jours.","*La police des lampes le suit dans chaque rue.","*Il se cache dans la bibliothèque et découvre enfin le plan.","À minuit, il appuie sur le bouton.","+Les habitants sortent, terrorisés.","Puis ils lèvent la tête, et plus personne ne veut rallumer."],
["Dans cette ville, chaque lettre arrive dix ans avant d’être écrite.",
"Un matin, Inès reçoit un message signé de sa propre main.","Une seule phrase : ne prends surtout pas la voiture rouge.","+Elle rit et range la lettre dans un tiroir.","+Les années passent, et elle n’y pense plus.","*Le jour de ses trente ans, son mari lui offre un cadeau surprise.","Devant la maison, une voiture rouge l’attend.","+Elle refuse de monter et ils partent à pied.","Sur la route, ils trouvent un enfant perdu que personne n’aurait vu en voiture.","*L’enfant tient une enveloppe.","Elle est adressée à Inès, et elle n’est pas encore écrite."],
["Dans cette ville, quand tu tombes amoureux, tu commences à flotter.",
"Les couples heureux dorment attachés à leur lit.","+Malik, lui, n’a jamais quitté le sol.","Un jour, il rencontre Jade près de la fontaine.","Ils parlent jusqu’au soir, et ses pieds restent par terre.","+Il est déçu et rentre chez lui.","*Les semaines passent, ils cuisinent, ils se disputent, ils rient.","*Jamais il ne décolle.","Un matin, Jade tombe malade, et il reste à côté d’elle.","+Quand elle ouvre les yeux, elle sourit et montre ses pieds.","Il flottait depuis des heures sans même le remarquer."],
["Dans cette ville, il est interdit de demander l’heure.",
"Toutes les horloges ont disparu il y a quarante ans.","+Zoé, douze ans, trouve une montre dans la forêt.","Elle avance à l’envers et affiche un compte à rebours.","Le maire veut la confisquer immédiatement.","+Zoé s’enfuit avec la montre dans la poche.","*Une vieille dame lui explique le secret.","*Quand le compte arrivera à zéro, la ville oubliera tout encore une fois.","Il reste une minute, et Zoé casse la montre.","+Soudain, toutes les horloges réapparaissent.","Et la vieille dame reconnaît enfin sa petite-fille."]],
savoir:[
["Est-ce que tu savais que la pieuvre a trois cœurs ?","Deux envoient le sang vers ses branchies.","Le troisième le pousse dans le reste du corps.","+Quand elle nage, ce troisième cœur arrête de battre.","+C’est pour cela qu’elle préfère souvent ramper.","*Son sang est bleu, car il transporte l’oxygène avec du cuivre.","La prochaine fois que tu en vois une, pense à ses trois cœurs."],
["Est-ce que tu savais qu’un jour sur Vénus dure plus qu’une année là-bas ?","Vénus tourne sur elle-même très lentement.","Un tour complet lui prend environ deux cent quarante-trois jours terrestres.","+Elle fait le tour du Soleil en environ deux cent vingt-cinq jours.","+Elle tourne aussi à l’envers par rapport à la Terre.","*Là-bas, le Soleil se lève donc à l’ouest.","Imagine attendre aussi longtemps pour finir une seule journée."],
["Est-ce que tu savais que le miel peut se conserver pendant des siècles ?","Il contient très peu d’eau et beaucoup de sucre.","Les microbes ont donc du mal à s’y développer.","+Il est aussi acide, ce qui le protège encore plus.","+Les abeilles ajoutent une enzyme qui produit un peu d’eau oxygénée.","*S’il durcit, ce n’est pas grave : il cristallise simplement.","Garde le pot bien fermé, et il t’attendra très longtemps."]],
fantastique:[
["Un horloger possède une montre qui arrête le temps dix secondes.","Il s’en sert pour rattraper les tasses qui tombent.","+Un soir, il voit une voiture foncer vers un enfant.","Il arrête le temps et court.","Mais l’enfant est trop loin pour dix secondes.","+Il casse alors le verre et tourne les aiguilles à la main.","*Chaque seconde volée lui prend une année de vie.","*Ses cheveux blanchissent pendant qu’il avance.","Il atteint l’enfant juste à temps.","Des années plus tard, un jeune horloger vient lui offrir une montre."],
["Au cœur de la forêt, un arbre choisit un gardien tous les cent ans.","Cette fois, il choisit Léo, qui a peur du noir.","+Les villageois rient.","La nuit, une ombre attaque les racines.","Léo veut s’enfuir.","+Puis il entend l’arbre pleurer.","*Il allume une petite lampe et avance en tremblant.","*Devant la lumière, l’ombre devient toute petite.","Ce n’était qu’un chien perdu et affamé.","Léo est resté gardien, avec son nouveau chien."],
["Une cartographe dessine une île qui n’existe pas.","Le lendemain, l’île apparaît dans la mer.","+Elle ajoute un château, puis une rivière.","Tout devient réel.","Alors le roi exige une montagne d’or.","+Elle refuse.","*Il lui arrache la carte et dessine lui-même.","*Son dessin est si mauvais que l’or a la forme d’un canard.","La cartographe efface le château du roi.","Et depuis, l’île appartient à tout le monde."]]};
    /* Phrases ajoutées pour rallonger les histoires */
    const PHRASES_EN_PLUS={"ville": [["*Elle découvre alors qu’elle a vendu bien d’autres souvenirs.", "*Le rire de sa mère, son premier chien, le nom de sa rue.", "*Ce soir-là, elle comprend que certaines choses ne devraient jamais avoir de prix."], ["*Il pense à toutes les fois où il a menti pour rien.", "*S’il dit la vérité, sa sœur pleurera toute la nuit.", "*S’il ment, il doit réussir à rendre ce mensonge vrai."], ["*Le bouton se trouve sous la plus grande lampe, au centre de la place.", "*Il faut monter trois cents marches sans se faire voir.", "*Noé grimpe, les jambes tremblantes, pendant que les sirènes hurlent."], ["*Puis d’autres lettres arrivent, toutes plus étranges.", "*L’une lui dit de sourire à un inconnu, une autre de garder un vieux parapluie.", "*Inès n’obéit qu’à moitié, sans imaginer où cela la mènera."], ["*Malik se demande s’il est capable d’aimer quelqu’un.", "*Jade, elle, flotte un peu, et essaie de le cacher.", "*Elle remplit ses poches de cailloux pour ne pas lui faire de peine."], ["*La nuit, Zoé entend la montre chuchoter son nom.", "*Dans les rues, des inconnus commencent à la suivre.", "*Personne ne veut se souvenir de ce qui s’est passé ce jour-là."]], "savoir": [["*Elle possède aussi environ cinq cents millions de neurones.", "*La plupart se trouvent dans ses bras, qui réagissent presque tout seuls.", "*Et elle peut changer de couleur en moins d’une seconde."], ["*Pourtant, Vénus est la planète la plus chaude du système solaire.", "*Sa surface atteint environ quatre cent soixante degrés.", "*Son atmosphère très épaisse retient la chaleur comme une serre géante."], ["*Pour remplir un seul pot, les abeilles visitent des millions de fleurs.", "*Une abeille ne fabrique qu’une toute petite goutte de miel dans sa vie.", "*Attention : il ne faut jamais en donner à un bébé de moins d’un an."]], "fantastique": [["*Il sait que personne ne se souviendra de son geste.", "*Ses mains tremblent, son dos se courbe, mais il continue."], ["*Chaque nuit, l’ombre revient un peu plus grande.", "*Léo comprend qu’elle grandit quand il a peur."], ["*Les habitants viennent lui demander des maisons, des ponts et des jardins.", "*La cartographe dessine jour et nuit sans jamais rien faire payer."]]};
    Object.keys(PHRASES_EN_PLUS).forEach(m=>PHRASES_EN_PLUS[m].forEach((x,i)=>HISTOIRES_PAR_CATEGORIE[m][i].splice(-1,0,...x)));
    // Histoires vraies affichées dans la case « Histoire fantastique »
    HISTOIRES_PAR_CATEGORIE.fantastique=[["Tout ce qu’il touchait se changeait en or.", "Tout ce qu’il touchait se changeait en or : sa nourriture, son vin et même sa propre fille.", "\n\nIl s’appelait Midas, roi de Phrygie, et d’après la légende grecque, il rêvait d’être le plus riche du monde.", "Un jour, il rend service au dieu Dionysos, qui lui offre un vœu.", "Midas répond sans hésiter : que tout ce que je touche devienne de l’or.", "+\n\nAu début, c’est un miracle. Une branche, une pierre, une porte : tout brille.", "Puis il a faim. Le pain durcit entre ses dents.", "Il a soif, et le vin devient du métal.", "Enfin, sa fille court l’embrasser, et se fige en statue d’or.", "*\n\nCe dernier détail vient d’une version écrite bien plus tard, mais c’est lui qui a marqué les esprits.", "*Au milieu de son palais étincelant, l’homme le plus riche du monde n’a plus rien.", "^\n\nDésespéré, il supplie Dionysos de reprendre son cadeau.", "^Le dieu lui ordonne d’aller se laver dans la rivière Pactole.", "^Midas plonge les mains dans l’eau, et le pouvoir le quitte.", "^Depuis, raconte-t-on, cette rivière transporte des paillettes d’or.", "~\n\nOn pourrait croire qu’il a retenu la leçon. Mais plus tard, il ose contredire le dieu Apollon pendant un concours de musique.", "~Pour le punir, Apollon lui fait pousser des oreilles d’âne.", "~Midas les cache sous un bonnet. Seul son barbier connaît le secret, qu’il finit par murmurer dans un trou creusé dans la terre.", "~Des roseaux poussent à cet endroit, et le vent leur fait répéter la vérité.", "\n\nEt toi, quel vœu aurais-tu fait à sa place ?"], ["Il a vendu la tour Eiffel.", "Il a vendu la tour Eiffel à un homme qui l’a vraiment payé, puis il a voulu recommencer.", "\n\nIl s’appelait Victor Lustig, et c’était l’un des plus grands escrocs de son époque.", "En 1925, à Paris, il lit que l’entretien de la tour coûte une fortune.", "Une idée lui vient : se faire passer pour un responsable du gouvernement.", "+\n\nIl invite des marchands de ferraille dans un grand hôtel et leur confie un secret : la tour va être démolie.", "Un certain André Poisson mord à l’hameçon.", "Il paie, et ajoute même un pot-de-vin.", "Lustig file aussitôt à Vienne.", "*\n\nIl attend le scandale, mais rien ne vient : sa victime a trop honte pour porter plainte.", "*Alors il revient à Paris et tente le même coup.", "*Cette fois, la police est prévenue, et il doit fuir aux États-Unis.", "^\n\nLà-bas, il vend une boîte censée copier les billets de banque.", "^Il ose même escroquer Al Capone, le gangster le plus redouté de Chicago.", "~\n\nPuis il se lance dans la fausse monnaie, et inonde le pays de faux billets.", "~En 1935, il est arrêté. Il s’évade de prison avec une corde faite de draps, avant d’être repris.", "~On l’envoie à Alcatraz, et il meurt en 1947.", "\n\nL’homme qui avait vendu un monument a fini sans rien."], ["Il a mis son adversaire K.-O. en 13 secondes.", "Il a mis son adversaire K.-O. en 13 secondes, mais au combat suivant, c’est lui qui a abandonné.", "\n\nIl s’appelait Conor McGregor, un Irlandais qui parlait aussi fort qu’il frappait.", "En décembre 2015, il affronte José Aldo, invaincu depuis dix ans.", "Un seul coup de poing gauche, et tout est fini.", "+\n\nMcGregor se croit intouchable.", "Trois mois plus tard, il accepte de combattre Nate Diaz, deux catégories de poids au-dessus.", "Diaz a été prévenu à peine onze jours avant.", "*\n\nAu premier round, McGregor domine et le fait saigner.", "*Mais il frappe de toutes ses forces, et il s’épuise.", "^\n\nAu deuxième round, ses bras deviennent lourds. Diaz le touche, encore et encore.", "^Au sol, Diaz l’étrangle, et McGregor tape pour abandonner.", "~\n\nBeaucoup pensent alors que son règne est terminé.", "~Pourtant, il exige une revanche, au même poids.", "~Il change sa préparation et travaille son endurance.", "~En août 2016, après cinq rounds d’une guerre terrible, les juges lui donnent la victoire.", "\n\nSa défaite venait surtout d’un excès de confiance."], ["Il avait 21 ans quand un clan entier a décidé de le tuer.", "Il avait 21 ans quand un clan entier a décidé de le tuer, mais c’est lui qui est reparti vivant.", "Ils étaient environ soixante-dix, selon la légende.", "Il s’appelait Miyamoto Musashi.", "Au Japon, il avait déjà battu les maîtres de l’école Yoshioka.", "+Pour se venger, leurs élèves lui tendent un piège près d’un grand pin.", "D’habitude, Musashi arrivait en retard.", "Cette fois, il arrive très en avance et se cache.", "+Quand ses ennemis sont là, il surgit et attaque leur chef.", "Puis il s’enfuit à travers les rizières en combattant avec deux sabres.", "+Il deviendra le samouraï le plus célèbre du Japon."], ["Elle est tombée du ciel.", "Elle est tombée du ciel, d’environ trois mille mètres, et elle s’est réveillée vivante.", "Elle s’appelait Juliane Koepcke.", "En 1971, la foudre frappe son avion au-dessus de la forêt du Pérou.", "+Attachée à son siège, elle tombe d’environ trois mille mètres.", "Blessée et seule, elle n’a presque rien à manger.", "Mais son père lui avait appris une chose : suivre l’eau pour trouver des hommes.", "+Elle marche dans les ruisseaux, au milieu des insectes et des caïmans.", "Après une dizaine de jours, des bûcherons la découvrent.", "+Sur les quatre-vingt-douze personnes à bord, elle est la seule survivante."], ["Il a continué la guerre tout seul.", "Il a continué la guerre tout seul, pendant près de trente ans après la paix.", "Il s’appelait Hiroo Onoda, soldat japonais.", "En 1944, on l’envoie sur une île des Philippines avec un ordre : ne jamais se rendre.", "+La guerre se termine en 1945.", "Mais lui n’y croit pas et reste caché dans la jungle.", "+Il pense que les tracts annonçant la paix sont un piège.", "Les années passent, et ses compagnons disparaissent un à un.", "En 1974, son ancien chef vient sur l’île.", "+Il lui ordonne enfin d’arrêter.", "Onoda dépose alors les armes."], ["La glace a écrasé son navire.", "La glace a écrasé son navire, mais il n’a perdu aucun de ses hommes.", "Il s’appelait Ernest Shackleton.", "En 1915, son bateau est bloqué en Antarctique, puis il coule.", "+Vingt-huit hommes se retrouvent sur la banquise, loin de tout secours.", "Ils rejoignent une île déserte avec leurs canots.", "Shackleton repart alors avec cinq hommes chercher de l’aide.", "+Ils traversent environ mille trois cents kilomètres d’océan déchaîné.", "Puis il franchit des montagnes gelées à pied.", "+Il revient chercher les autres, et tous sont sauvés."], ["Son ami a coupé la corde.", "Son ami a coupé la corde, et pourtant il est rentré vivant.", "Il s’appelait Joe Simpson.", "En 1985, il se casse la jambe sur une montagne du Pérou.", "+Son ami Simon essaie de le descendre dans la tempête.", "Mais Joe se retrouve suspendu dans le vide.", "Simon, entraîné vers la chute, coupe la corde.", "+Joe tombe dans une crevasse.", "Tout le monde le croit mort.", "+Pourtant, il trouve une sortie et rampe pendant trois jours.", "Il atteint le camp juste avant le départ de son ami."]];
    /* Règles étranges pour inventer une histoire */
    const REGLES_DE_LA_VILLE=[
["personne ne peut mentir","Chaque mensonge fait sonner toutes les cloches","dire la vérité risque de blesser quelqu’un"],
["il est interdit de courir","Des policiers surveillent chaque trottoir","il faut arriver avant eux en marchant"],
["les miroirs ont été confisqués","Personne ne connaît son propre visage","le seul miroir restant est chez le maire"],
["on ne dort qu’une fois par mois","Les lumières et les magasins ne ferment jamais","la fatigue commence à brouiller les rues"],
["chaque mot coûte une pièce","Les habitants se parlent surtout avec les mains","sa bourse est presque vide"],
["la pluie tombe de bas en haut","Les parapluies se portent sous les pieds","une tempête se prépare sous la place"],
["les maisons changent de place chaque nuit","Chaque matin, tout le monde cherche sa porte","la bonne maison ne s’arrête qu’une minute"],
["personne ne vieillit","Les anniversaires sont interdits depuis un siècle","fêter un seul anniversaire relance le temps"],
["les ombres ont leur propre volonté","Certaines partent se promener sans prévenir","son ombre refuse de suivre"],
["la musique est interdite","Des micros écoutent derrière chaque fenêtre","il faut traverser la ville sans un bruit"],
["chaque habitant reçoit un seul vœu","La plupart le gardent toute leur vie","son vœu a disparu de son coffre"],
["les portes ne s’ouvrent qu’avec un compliment","Les gens polis vont partout","la dernière porte a déjà tout entendu"],
["les rêves passent à la télévision","Tous les voisins regardent ce que tu as rêvé","son rêve révèle son plan à toute la rue"],
["les couleurs disparaissent après minuit","Tout devient gris jusqu’au matin","l’objet à retrouver n’est reconnaissable qu’à sa couleur"],
["les animaux sont les maires","Un vieux chat signe toutes les lois","il faut convaincre un chat de très mauvaise humeur"],
["on doit marcher à reculons le lundi","Les chutes font partie du programme","justement, c’est lundi"],
["les secrets poussent dans les jardins","Il suffit d’une fleur pour tout savoir","son propre secret vient de fleurir"],
["le soleil se loue à l’heure","Les quartiers pauvres restent souvent dans la nuit","il ne reste qu’une heure de lumière"],
["les lettres se livrent toutes seules","Elles volent jusqu’à la bonne fenêtre","une lettre très importante fuit son destinataire"],
["chaque promesse devient un bracelet","Plus on promet, plus les bras sont lourds","une promesse oubliée bloque le chemin"]];
    /* Les personnages principaux : prénom, métier, il ou elle */
    const LISTE_HEROS=[["Lina","boulangère","elle"],["Sam","facteur","il"],["Inès","fleuriste","elle"],["Hugo","réparateur de vélos","il"],["Zoé","écolière","elle"],["Malik","pêcheur","il"],["Jade","pompière","elle"],["Noé","horloger","il"],["Sara","bibliothécaire","elle"],["Tom","jardinier","il"],["Nina","peintre","elle"],["Yanis","cuisinier","il"]];
    /* Le problème du héros et son objectif */
    const PROBLEMES_DU_HEROS=[["son chien disparaît","retrouver son chien"],["sa petite sœur tombe malade","trouver le remède pour sa sœur"],["une lettre annonce le départ de son meilleur ami","retenir son meilleur ami"],["la montre de son grand-père est volée","récupérer la montre"],["un enfant perdu frappe à sa porte","ramener l’enfant chez lui"],["la fontaine de la place s’arrête","sauver l’eau du quartier"],["le gâteau du mariage de sa mère disparaît","sauver le mariage de sa mère"],["sa maison reçoit un ordre de démolition","sauver sa maison"],["une carte au trésor tombe du grenier","trouver le trésor de sa famille"],["son grand amour oublie son prénom","rendre la mémoire à la personne aimée"]];
    HISTOIRES_PAR_CATEGORIE.ville=[["Dans cette ville, chaque habitant possède un double qui vit quelque part.", "Sauf moi.", "Tous les jours, à 17 heures précises, tout le monde retrouve son double pour commencer une deuxième vie.", "Mon voisin part jouer au football avec le sien.", "+Le jardinier ouvre un deuxième magasin avec le sien.", "Et même mamie retrouve un autre papi pour aller danser !", "Pendant ce temps, moi, je reste seul à la maison.", "*J’ai longtemps cru que la magie de cette ville m’avait oublié.", "Mais un jour, j’ai compris : mon double était caché dans les sourires que je donnais aux autres.", "+Alors j’ai décidé de sortir et de rire avec mes voisins.", "Finalement, je n’avais pas besoin d’une deuxième vie : j’avais une ville entière avec qui partager la mienne !", "Abonne-toi pour découvrir d’autres histoires incroyables !"], ["Dans cette ville, chaque personne reçoit une mission secrète le jour de ses 18 ans.", "+Le facteur doit livrer une lettre à un inconnu.", "Le maire doit passer une journée déguisé en poulet sans se faire reconnaître !", "*Même ma grand-mère a dû apprendre le hip-hop à des adolescents !", "Mais moi, j’ai reçu une mission très étrange : rendre heureux cent habitants.", "Au début, je ne savais pas comment faire.", "Alors j’ai aidé mon voisin et offert des fleurs aux personnes âgées.", "+Petit à petit, les sourires se sont multipliés.", "Au centième sourire, j’ai découvert la vraie raison de ces missions.", "Les petits gestes peuvent rendre le monde meilleur.", "Abonne-toi pour découvrir d’autres histoires incroyables !"], ["Dans cette ville, tout le monde flotte à un mètre du sol.", "Sauf moi.", "Le boulanger sert son pain en faisant des pirouettes.", "Mon voisin tond sa pelouse sans jamais toucher l’herbe.", "+Et mamie fait la course avec les pigeons, et elle gagne !", "Moi, je marche, et mes chaussures s’usent toutes seules.", "+À l’école, on m’appelait le caillou.", "*J’ai essayé les ballons, les ressorts et même un ventilateur géant.", "*Le ventilateur m’a surtout envoyé dans la fontaine.", "Puis un jour, une tempête s’est levée sur la ville.", "Tous les habitants se sont envolés comme des feuilles.", "J’étais le seul à rester debout.", "+J’ai pris une longue corde et je les ai rattrapés un par un.", "^Le maire était accroché à une girouette, en caleçon à pois.", "^Mamie, elle, voulait faire un deuxième tour.", "Depuis ce jour, plus personne ne m’appelle le caillou.", "On m’appelle l’ancre, et c’est le plus beau des surnoms.", "Abonne-toi pour découvrir d’autres histoires incroyables !"], ["Dans cette ville, tout le monde connaît la date de son plus beau jour.", "Sauf moi.", "Elle s’affiche sur le bras à la naissance.", "Mon voisin attend un mardi de juillet depuis vingt ans.", "+La boulangère a déjà préparé sa robe.", "+Et le maire refuse de sortir avant le sien !", "Mon bras à moi est complètement vide.", "*Alors je pensais qu’il ne m’arriverait jamais rien de beau.", "*Pendant que les autres attendaient, je devais bien m’occuper.", "J’ai appris à cuisiner, j’ai adopté un chien, j’ai planté un jardin.", "^Le soir, les voisins venaient goûter ma soupe.", "^Certains oubliaient même de regarder leur bras.", "Un matin, le maire m’a demandé pourquoi je souriais tout le temps.", "J’ai regardé autour de moi et j’ai compris.", "Les autres attendaient leur plus beau jour.", "Moi, j’en vivais un presque chaque matin.", "Abonne-toi pour découvrir d’autres histoires incroyables !"], ["Dans cette ville, tout le monde oublie tout à minuit.", "Sauf moi.", "Chaque matin, mon voisin se présente avec le même grand sourire.", "+Le facteur redécouvre qu’il a peur des chiens.", "Et papi demande mamie en mariage tous les jours !", "Au début, je trouvais ça très drôle.", "+Puis je me suis senti terriblement seul.", "*Personne ne se souvenait de mes blagues, ni de mon anniversaire.", "Alors j’ai acheté un énorme carnet.", "J’y ai noté les belles choses que chacun avait faites.", "^Chaque matin, je déposais une page devant chaque porte.", "^Le facteur a appris qu’il avait sauvé un chaton.", "La boulangère a pleuré en lisant qu’elle avait nourri tout le quartier.", "*Petit à petit, les habitants se sont mis à écrire eux aussi.", "Aujourd’hui, ils oublient toujours à minuit.", "Mais ils se réveillent en sachant qu’ils sont aimés.", "Abonne-toi pour découvrir d’autres histoires incroyables !"], ["Dans cette ville, chaque habitant a un nuage au-dessus de la tête.", "Sauf moi.", "Quand le voisin est content, son nuage lance des confettis.", "+Quand le maire est vexé, il neige dans son bureau.", "Et quand mamie s’énerve, tout le quartier sort les parapluies !", "Moi, personne ne sait jamais ce que je ressens.", "+Alors personne ne vient me voir quand je suis triste.", "*J’ai même essayé de me promener avec du coton collé sur un bâton.", "Ça n’a trompé personne.", "Un soir, une petite fille pleurait sous une énorme averse.", "Tout le monde fuyait pour ne pas être mouillé.", "Moi, je me suis assis à côté d’elle.", "^Je ne savais pas quoi faire, alors je suis simplement resté.", "^Au bout d’une heure, un petit rayon de soleil est apparu.", "Elle m’a demandé ce que je ressentais, moi.", "C’était la première fois qu’on me posait la question.", "Finalement, pas besoin de nuage quand quelqu’un prend le temps de demander.", "Abonne-toi pour découvrir d’autres histoires incroyables !"]];
    /* Histoires complètes « Dans cette ville » */
    const HISTOIRES_DE_VILLE=[["Dans cette ville, les lampadaires s’allument quand quelqu’un fait une bonne action.", "La rue de Nour, elle, restait noire depuis des années.", "Un soir d’hiver, elle porta les courses d’un vieux voisin.", "Une lampe s’alluma.", "Le lendemain, un enfant répara le banc, et une deuxième lampe brilla.", "Bientôt, chacun voulut aider quelqu’un.", "+La boulangère offrit du pain chaud.", "+Le facteur lut les lettres à ceux qui ne voyaient plus.", "Au printemps, la rue était si claire qu’on y dînait tous ensemble."], ["Dans cette ville, un vieil horloger répare tout, sauf sa propre montre.", "Elle s’est arrêtée le jour où sa femme est partie.", "Sa petite voisine, Lila, la trouva au fond d’un tiroir.", "Elle ne savait rien des montres, mais elle savait écouter.", "Chaque après-midi, elle lui demanda de raconter un souvenir.", "+Leur premier bal.", "+La recette de la tarte aux prunes.", "Au dernier souvenir, le vieil homme remonta lui-même la montre.", "Elle repartit, et lui aussi."], ["Dans cette ville, les lettres sans adresse finissent chez Sami, le facteur.", "Un matin, il en trouva une écrite par un enfant.", "« Pour quelqu’un qui est seul. »", "Sami pensa à madame Rose, qui n’ouvrait plus ses volets.", "Il glissa la lettre sous sa porte.", "Le soir, les volets s’ouvrirent.", "+Elle cherchait un crayon pour répondre.", "+L’enfant reçut six pages et un dessin de chat.", "Depuis, chaque samedi, ils boivent un chocolat ensemble."], ["Dans cette ville, plus personne ne plantait de fleurs.", "Le sol était trop dur, disait-on.", "Inès, huit ans, planta quand même une graine entre deux pavés.", "Chaque matin, elle lui versa le fond de sa gourde.", "Un voisin apporta un peu de terre.", "+Un autre fabriqua une petite barrière.", "+Le maire détourna même son vélo.", "En juin, un grand tournesol regardait la place.", "L’année suivante, il y en avait à toutes les fenêtres."], ["Dans cette ville, un boulanger laisse chaque soir un pain sur son rebord.", "Il ne sait pas qui le prend.", "Une nuit de neige, il resta éveillé.", "Il vit un jeune garçon, pieds mouillés, qui emportait le pain en disant merci à la porte.", "Le boulanger ne cria pas.", "Il ouvrit et mit deux bols sur la table.", "+Le garçon s’appelait Adam.", "+Il apprit à pétrir avant l’été.", "Aujourd’hui, c’est Adam qui pose le pain sur le rebord."], ["Dans cette ville, la vieille cloche n’avait pas sonné depuis vingt ans.", "Marius voulait l’entendre avant de ne plus entendre du tout.", "Son petit-fils monta au clocher avec de l’huile et un chiffon.", "Il frotta la rouille pendant trois dimanches.", "+Les voisins lui passaient des outils.", "+La fleuriste apporta une corde neuve.", "Le quatrième dimanche, la cloche sonna.", "Toute la place sortit.", "Marius ferma les yeux et sourit."], ["Dans cette ville, une pianiste jouait la fenêtre fermée.", "Elle croyait que personne n’aimait sa musique.", "Un été, la chaleur l’obligea à ouvrir.", "Quand elle termina, elle entendit des applaudissements dans la cour.", "Le lendemain, des chaises étaient installées sous sa fenêtre.", "+Un voisin apporta de la limonade.", "+Un petit garçon demanda une leçon.", "Depuis, le vendredi soir, la cour entière l’attend."], ["Dans cette ville, un chien jaune attendait tous les jours à l’arrêt de bus.", "Les gens passaient sans le voir.", "Zoé, elle, lui parlait en rentrant de l’école.", "Un soir de pluie, elle remarqua un nom sur son vieux collier.", "Avec son père, elle chercha dans tout le quartier.", "+Ils posèrent des affiches.", "+Ils interrogèrent le marchand de journaux.", "Ils trouvèrent un monsieur qui pleurait en ouvrant sa porte.", "Le chien, lui, remuait déjà la queue."], ["Dans cette ville, les voisins ne se disaient plus bonjour.", "Un samedi, une panne coupa toute l’électricité.", "Karim sortit une bougie et une grande marmite de soupe froide.", "Sa voisine apporta un réchaud.", "Un autre arriva avec une guitare.", "+Les enfants jouèrent aux ombres sur le mur.", "+Un grand-père raconta sa jeunesse.", "Quand la lumière revint, personne ne rentra.", "Ils l’éteignirent et continuèrent la fête."], ["Dans cette ville, un peintre ne vendait jamais ses tableaux.", "Il peignait les gens qu’il croisait, puis cachait les toiles.", "Un jour d’orage, sa cave prit l’eau.", "Les voisins accoururent pour sauver ses affaires.", "En remontant les toiles, chacun se reconnut.", "+La marchande se vit en train de rire.", "+Le balayeur se vit beau pour la première fois.", "Ils les accrochèrent dans la rue.", "Le peintre pleura de joie."]];HISTOIRES_DE_VILLE.push(["Dans cette ville, la grande horloge de la place s’est tue un matin de printemps.", "Tout le monde leva la tête, étonné.", "Sans elle, le boulanger rata sa première fournée.", "Le facteur sonna aux portes à l’heure du déjeuner.", "La pharmacienne ouvrit sa boutique au milieu de la nuit.", "Personne ne savait plus quand se retrouver.", "Les enfants arrivèrent en retard à l’école.", "Le maire annonça qu’on la remplacerait par un écran tout neuf.", "Au fond de la foule, une petite fille nommée Alma serra les poings.", "Cette horloge, c’était son grand-père qui l’avait réparée toute sa vie.", "Petite, elle l’attendait en bas de la tour avec un goûter.", "Il redescendait les mains noires et le sourire aux lèvres.", "Il disait qu’une ville a besoin d’un cœur qui bat.", "Depuis sa mort, plus personne ne montait là-haut.", "Le soir, Alma ouvrit la vieille boîte à outils.", "Elle y trouva une clé rouillée et un carnet rempli de dessins.", "Sur la première page, son grand-père avait écrit : « Écoute-la avant de la toucher. »", "Alma ne comprenait pas encore.", "Elle marcha jusqu’à la tour et poussa la porte, qui grinça.", "Il y avait cent douze marches.", "Elle les compta une par une, sa lampe à la main.", "En haut, les roues dormaient sous la poussière.", "Certaines étaient plus grandes qu’elle.", "Elle eut envie de tout démonter, puis elle relut la phrase du carnet.", "Alma s’assit et écouta.", "Elle entendit le vent, les pigeons, puis un tout petit frottement.", "Le lendemain, elle demanda de l’aide à sa voisine, une ancienne couturière.", "La vieille dame avait des doigts fins et beaucoup de patience.", "Ensemble, elles retirèrent des plumes coincées entre deux roues.", "Le boulanger les vit passer et apporta des brioches chaudes.", "Le facteur trouva de l’huile dans son garage.", "Trois écoliers vinrent frotter le cuivre.", "La fleuriste balaya les marches.", "Le voisin grognon, qui ne parlait à personne, répara la rambarde.", "On se racontait des histoires en travaillant, et la tour résonnait de rires.", "Chaque soir, la petite équipe grandissait.", "Mais un ressort était cassé, et aucun magasin n’en vendait plus.", "Alma feuilleta le carnet jusqu’à la dernière page.", "Une enveloppe y était collée, avec un ressort neuf.", "Dessous, quelques mots : « Pour le jour où tu seras prête. »", "Alma resta longtemps sans parler.", "Son grand-père savait qu’un jour elle monterait à son tour.", "Sa voisine lui prit doucement la main.", "Le dimanche, le maire arriva avec les ouvriers et le grand écran.", "Toute la place était là.", "Alma posa le ressort, respira et tourna la clé.", "Pendant quelques secondes, rien ne bougea.", "Puis la grande aiguille avança.", "La cloche sonna, et tout le monde applaudit.", "Le maire retira son chapeau et renvoya le camion.", "Ce soir-là, les voisins dînèrent tous ensemble sur la place.", "Alma regarda le ciel et murmura merci.", "Depuis, chaque premier dimanche du mois, elle monte là-haut avec les enfants.", "Et avant de toucher à quoi que ce soit, ils écoutent."]);const HISTOIRE_LONGUE=HISTOIRES_DE_VILLE[HISTOIRES_DE_VILLE.length-1];HISTOIRES_PAR_CATEGORIE.ville=HISTOIRES_DE_VILLE;

/* 2. Histoires « Dans cette ville » avec leurs scènes */
/* Chaque plan : [phrase, réglages]
   l=lieu, c=caméra (haut, large, gros, fin), a=acteurs "nom:action:objet", f=foule "nombre:action:objet",
   o=objets au sol [nom,x,z,nombre], r=retour dans le passé (rembobine, horloge, calendrier) */
window.HISTOIRES=[
{titre:'La clé du boulanger',plans:[
['Dans cette ville, tout le monde doit se baisser devant la boulangerie.',{c:'haut',f:'16:se penche:pain',o:[['boutique',0,-4]]}],
['Sauf moi.',{c:'gros',a:['moi:sourit:pain'],f:'8:surpris:pain',o:[['boutique',0,-4]]}],
['Chaque matin, mamie se penche avec sa canne et repart avec mal au dos.',{c:'large',a:['mamie:se penche:canne'],o:[['boutique',0,-4]]}],
['Le jardinier a même installé un coussin pour ses genoux.',{c:'large',a:['jardinier:s’agenouille'],o:[['coussin',0,1],['boutique',0,-4]]}],
['Moi, je prends ma baguette et je repars bien droit.',{c:'gros',a:['moi:marche:pain'],f:'5:choqué',o:[['boutique',0,-4]]}],
['Un matin, je demande au boulanger d’où vient cette règle.',{c:'large',a:['moi:parle','boulanger:réfléchit'],o:[['boutique',0,-4]]}],
['Il y a des années, il a perdu sa clé devant la porte.',{c:'large',r:'rembobine',a:['boulanger:surpris'],o:[['cle',.6,1],['boutique',0,-4]]}],
['Les clients se sont baissés pour l’aider, et personne ne s’est arrêté.',{c:'haut',r:'suite',a:['boulanger:se penche'],f:'12:se penche',o:[['boutique',0,-4]]}],
['Alors je cherche, et je trouve la clé sous une pierre.',{c:'gros',a:['moi:joie:cle'],o:[['pierre',.9,.8],['boutique',0,-4]]}],
['Maintenant, mamie n’a plus mal au dos, et le jardinier a rangé son coussin.',{c:'large',a:['mamie:joie','jardinier:sourit'],o:[['boutique',0,-4]]}],
['Abonne-toi pour découvrir la prochaine règle de cette ville.',{c:'fin',a:['moi:salue'],f:'16:joie:pain',o:[['boutique',0,-4]]}]]},
{titre:'La ville aux parapluies',plans:[
['Dans cette ville, tout le monde marche sous un parapluie, même en plein soleil.',{c:'haut',f:'16:marche:parapluie'}],
['Sauf moi.',{c:'gros',a:['moi:sourit'],f:'8:surpris:parapluie'}],
['Chaque matin, mamie tient son parapluie d’une main et ses courses de l’autre.',{c:'large',a:['mamie:attend:parapluie']}],
['Le facteur, lui, fait tomber ses lettres à chaque porte.',{c:'large',a:['facteur:se penche:parapluie'],o:[['lettre',.5,1,5]]}],
['Moi, je me promène les mains libres et je salue tout le monde.',{c:'gros',a:['moi:salue'],f:'6:choqué:parapluie'}],
['Un jour, je demande au maire pourquoi.',{c:'large',a:['moi:parle','maire:réfléchit:parapluie']}],
['Autrefois, un pot de fleurs qui fuyait l’arrosait chaque matin.',{c:'large',r:'horloge',a:['maire:surpris'],o:[['pot',0,0]]}],
['Il a ouvert son parapluie, et toute la ville l’a imité.',{c:'haut',r:'suite',a:['maire:fier:parapluie'],f:'14:marche:parapluie',o:[['pot',0,0]]}],
['Alors je monte chercher le pot et je le répare.',{c:'gros',a:['moi:fier:pot']}],
['Maintenant, mamie a une main libre, et le facteur garde toutes ses lettres.',{c:'large',a:['mamie:joie','facteur:sourit:lettre']}],
['Abonne-toi pour découvrir la prochaine règle de cette ville.',{c:'fin',a:['moi:salue'],f:'16:joie'}]]},
{titre:'Le saut de la fontaine',plans:[
['Dans cette ville, tout le monde saute en passant devant la fontaine.',{c:'haut',l:'fontaine',f:'16:saute'}],
['Sauf moi.',{c:'gros',l:'fontaine',a:['moi:sourit'],f:'8:saute'}],
['Chaque matin, mamie prend son élan avec sa canne.',{c:'large',l:'fontaine',a:['mamie:saute:canne']}],
['Le boulanger saute si haut que son pain s’envole.',{c:'large',l:'fontaine',a:['boulanger:saute:pain']}],
['Moi, je passe tranquillement, et tout le monde me regarde.',{c:'gros',l:'fontaine',a:['moi:marche'],f:'8:choqué'}],
['Un matin, je demande au jardinier d’où vient cette habitude.',{c:'large',l:'fontaine',a:['moi:parle','jardinier:réfléchit']}],
['Il y a longtemps, la fontaine fuyait et une grande flaque barrait le chemin.',{c:'large',l:'fontaine',r:'calendrier',a:['jardinier:surpris'],o:[['flaque',0,1]]}],
['Tout le monde sautait par-dessus, puis l’habitude est restée.',{c:'haut',l:'fontaine',r:'suite',f:'12:saute',o:[['flaque',0,1]]}],
['Alors je bouche la fuite avec une grosse pierre.',{c:'gros',l:'fontaine',a:['moi:fier:pierre']}],
['Maintenant, mamie marche doucement, et le boulanger garde son pain.',{c:'large',l:'fontaine',a:['mamie:sourit:canne','boulanger:joie:pain']}],
['Abonne-toi pour découvrir la prochaine règle de cette ville.',{c:'fin',l:'fontaine',a:['moi:salue'],f:'16:joie'}]]}];
/* [titre, lieu, règle, geste, objet, phrase A, A, phrase B, B, "à qui", témoin, cause, objet du passé, solution, objet solution, bénéfices] */
[
['Les chapeaux','ville','tout le monde porte un chapeau.','marche','chapeau','Mamie en porte un si grand qu’elle ne voit plus la route.','mamie','Le facteur retient le sien à chaque porte.','facteur','au maire','maire','Un oiseau lui avait pris pour cible le sommet du crâne.','oiseau','Je construis un nid à l’oiseau, loin du maire.','nid','Mamie voit enfin la route, et le facteur a les mains libres.'],
['Les fleurs','jardin','tout le monde se promène avec une fleur.','marche','fleur','Mamie en change chaque matin, même sous la pluie.','mamie','Le jardinier n’a plus une minute pour se reposer.','jardinier','au boulanger','boulanger','Un jour, il a caché une odeur de pain brûlé avec une fleur.','pain','Alors je répare son minuteur.','horloge','Mamie garde ses fleurs au jardin, et le jardinier peut enfin se reposer.'],
['Le banc','centre-ville','personne n’ose s’asseoir.','attend','','Mamie attend le bus debout, appuyée sur sa canne.','mamie','Le facteur mange son repas sur un pied.','facteur','au maire','maire','Autrefois, il s’est assis sur un banc fraîchement peint.','seau','Je pose une pancarte qui annonce que la peinture est sèche.','pancarte','Mamie peut s’asseoir, et le facteur mange tranquillement.'],
['La cloche','ville','tout le monde danse quand la cloche sonne.','danse','','Mamie danse même avec son panier plein.','mamie','Le boulanger lâche ses pains à chaque coup.','boulanger','au jardinier','jardinier','Une abeille était entrée dans sa chemise au moment de la cloche.','cloche','J’installe une ruche bien loin du clocher.','ruche','Mamie garde ses courses, et le boulanger garde ses pains.'],
['Les bougies','maison','tout le monde garde une lampe allumée en plein jour.','marche','lampe','Mamie cherche des piles du matin au soir.','mamie','Le maire signe ses papiers d’une seule main.','maire','au facteur','facteur','Un soir, il a perdu une lettre dans le noir.','lettre','Alors je retrouve la lettre derrière une armoire.','lettre','Mamie range ses piles, et le maire retrouve ses deux mains.'],
['Le chant','marché','tout le monde chante pour acheter une pomme.','chante','pomme','Mamie s’entraîne toute la nuit.','mamie','Le facteur chante si faux qu’il repart les mains vides.','facteur','au jardinier','jardinier','Le marchand entendait mal, et il fallait chanter fort pour commander.','pomme','Je lui offre un carnet pour noter les commandes.','carnet','Mamie dort la nuit, et le facteur peut enfin manger des pommes.'],
['Le ballon','campagne','chacun attache un ballon à son poignet.','marche','ballon','Mamie s’accroche à toutes les branches.','mamie','Le boulanger fait éclater le sien devant le four.','boulanger','au maire','maire','Un jour de brouillard, sa fille s’est perdue dans la foule.','ballon','Alors je plante un grand drapeau sur la place.','drapeau','Mamie passe sous les arbres, et le boulanger travaille en paix.'],
['Les pieds nus','plage','tout le monde marche avec ses chaussures à la main.','marche','chaussure','Mamie se pique les pieds sur les coquillages.','mamie','Le facteur court en sautillant sur le sable chaud.','facteur','au boulanger','boulanger','Autrefois, une grande marée avait trempé toute la rue.','flaque','Je construis un petit muret contre les vagues.','pierre','Mamie remet ses chaussures, et le facteur cesse de sautiller.'],
['Le seau','désert','tout le monde transporte un seau d’eau.','marche','seau','Mamie s’arrête tous les dix pas.','mamie','Le jardinier renverse le sien sur ses cactus.','jardinier','au maire','maire','Le puits se trouvait alors très loin des maisons.','seau','Alors je répare la vieille pompe de la place.','pierre','Mamie avance légère, et le jardinier arrose sans effort.'],
['Le livre','bibliothèque','tout le monde lit en marchant.','marche','livre','Mamie se cogne dans les étagères.','mamie','Le boulanger oublie ses pains dans le four.','boulanger','au facteur','facteur','Un hiver, la seule lampe pour lire se déplaçait de maison en maison.','lampe','J’installe des lampes près de chaque fauteuil.','lampe','Mamie lit assise, et le boulanger surveille enfin son four.'],
['La révérence','château','tout le monde s’incline devant une chaise vide.','se penche','','Mamie s’incline dix fois avant le petit déjeuner.','mamie','Le facteur fait tomber son courrier à chaque fois.','facteur','au jardinier','jardinier','Un roi fatigué y avait oublié sa couronne, puis il est parti.','couronne','Je rapporte la couronne au musée.','couronne','Mamie reste droite, et le facteur ne perd plus son courrier.'],
['Les clés','atelier','tout le monde porte une clé géante.','marche','cle','Mamie la traîne derrière elle en soupirant.','mamie','Le maire ne passe plus les portes.','maire','au boulanger','boulanger','Les serrures de la ville étaient autrefois énormes et rouillées.','cle','Alors je pose une petite serrure neuve sur chaque porte.','cle','Mamie marche sans soupirer, et le maire entre enfin chez lui.'],
['La neige','neige','tout le monde saute avant d’ouvrir sa porte.','saute','','Mamie glisse presque chaque matin.','mamie','Le boulanger fait voler sa farine partout.','boulanger','au maire','maire','Un hiver, une congère bloquait toutes les entrées.','pierre','Je place un abri au-dessus des portes.','pancarte','Mamie reste debout, et le boulanger garde sa farine.'],
['Le silence du café','café','tout le monde salue sa tasse avant de boire.','salue','tasse','Mamie boit toujours son thé froid.','mamie','Le facteur arrive en retard à cause de ses longs bonjours.','facteur','au jardinier','jardinier','La serveuse s’appelait Tasse, et les clients la saluaient.','tasse','Je retrouve une photo d’elle et je l’accroche au mur.','carnet','Mamie boit chaud, et le facteur arrive à l’heure.'],
['La forêt','forêt','tout le monde chante avant d’entrer dans les bois.','chante','','Mamie perd sa voix chaque semaine.','mamie','Le jardinier chante si longtemps qu’il n’entre jamais.','jardinier','au maire','maire','Il chantait autrefois pour prévenir un bûcheron qui travaillait là.','pierre','Alors je pose une clochette à l’entrée.','cloche','Mamie garde sa voix, et le jardinier entre enfin dans les bois.'],
['La pomme','marché','tout le monde porte une pomme sur la tête.','attend','pomme','Mamie n’ose plus tourner le cou.','mamie','Le facteur passe sa tournée à ramasser la sienne.','facteur','au boulanger','boulanger','Un marchand sans panier posait ainsi ses fruits pour les compter.','pomme','Je lui tresse un grand panier.','panier','Mamie tourne la tête, et le facteur finit sa tournée.'],
['Le réveil','maison','tout le monde dort avec son réveil dans les bras.','attend','horloge','Mamie sursaute à chaque tic-tac.','mamie','Le boulanger part travailler en serrant le sien.','boulanger','au facteur','facteur','Une nuit, un chat avait fait tomber tous les réveils.','horloge','Alors je fabrique une étagère bien haute.','pierre','Mamie dort en paix, et le boulanger retrouve ses deux mains.']
].forEach(([titre,l,regle,geste,obj,pa,a,pb,b,qui,t,cause,oc,sol,os,fin])=>{
  const P=(x,y)=>[x,y],foule=n=>n+':'+geste+(obj?':'+obj:'');
  window.HISTOIRES.push({titre,plans:[
    P('Dans cette ville, '+regle,{l,c:'haut',f:foule(16)}),
    P('Sauf moi.',{l,c:'gros',a:['moi:sourit'],f:foule(8)}),
    P(pa,{l,c:'large',a:[a+':'+geste+(obj?':'+obj:'')]}),
    P(pb,{l,c:'large',a:[b+':'+geste+(obj?':'+obj:'')]}),
    P('Moi, je ne fais jamais comme eux, et tout le monde me regarde.',{l,c:'gros',a:['moi:marche'],f:'8:surpris'}),
    P('Un matin, je demande '+qui+' d’où vient cette habitude.',{l,c:'large',a:['moi:parle',t+':réfléchit']}),
    P(cause,{l,c:'large',r:['rembobine','horloge','calendrier'][window.HISTOIRES.length%3],a:[t+':surpris'],o:[[oc,.8,1]]}),
    P('Depuis ce jour, toute la ville a fait pareil.',{l,c:'haut',r:'suite',f:foule(14)}),
    P(sol,{l,c:'gros',a:['moi:fier'],o:[[os,.9,1]]}),
    P(fin,{l,c:'large',a:[a+':joie',b+':sourit']}),
    P('Abonne-toi pour découvrir la prochaine règle de cette ville.',{l,c:'fin',a:['moi:salue'],f:'16:joie'})]})});
{const P=(t,p)=>[t,p],F='20:marche:chapeau',M='mamie:attend:chapeaugrand';
window.HISTOIRES[window.HISTOIRES.findIndex(h=>h.titre=='Les chapeaux')]={titre:'Les chapeaux',plans:[
P('Dans cette ville, tout le monde porte un chapeau.',{c:'haut',f:F}),
P('Au marché, au café, sur les bancs, personne ne sort la tête nue.',{c:'large',f:F}),
P('Sauf moi.',{c:'gros',a:['moi:sourit'],f:'14:marche:chapeau'}),
P('Mamie a choisi le plus grand chapeau de toute la ville.',{c:'gros',a:[M]}),
P('Il lui tombe jusqu’au nez, et elle doit le soulever pour voir la route.',{c:'gros',a:[M]}),
P('Le facteur, lui, retient le sien à chaque coup de vent, et ses lettres s’envolent.',{c:'large',a:['facteur:se penche:chapeau'],o:[['lettre',.6,3,5]]}),
P('Le boulanger dort même avec son chapeau, au cas où.',{c:'large',a:['boulanger:attend:chapeau']}),
P('Moi, je me promène tête nue, et les gens me regardent comme si j’étais en pyjama.',{c:'gros',a:['moi:marche'],f:'14:surpris:chapeau'}),
P('Un matin, je demande au maire d’où vient cette habitude.',{c:'large',a:['moi:parle','maire:réfléchit:chapeau'],decor:'chapeau'}),
P('Il baisse la voix et me raconte le jour où tout a commencé.',{c:'gros',a:['maire:réfléchit:chapeau']}),
P('Un oiseau avait fait son nid juste à côté de sa fenêtre.',{c:'large',r:'rembobine',a:['maire:surpris'],o:[['nid',1.4,2],['oiseau',1.4,2]]}),
P('Chaque fois que le maire sortait, l’oiseau lui piquait le sommet du crâne.',{c:'gros',r:'suite',x:'pique',a:['maire:surpris']}),
P('Il a mis un chapeau, et toute la ville a cru que c’était la nouvelle mode.',{c:'haut',r:'suite',f:F}),
P('Alors je prends le nid tout doucement, et je l’emporte loin des maisons.',{c:'large',x:'porte'}),
P('L’oiseau me suit, s’installe dans son nouveau coin, et se met à chanter.',{c:'large',o:[['nid',0,2],['oiseau',0,2]],a:['moi:sourit']}),
P('Puis je reviens en ville, et le maire retire son chapeau.',{c:'large',x:'retour'}),
P('Plus rien ne lui tombe sur la tête.',{c:'gros',a:['maire:joie']}),
P('Maintenant, mamie voit toute la rue sans rien soulever.',{c:'gros',a:['mamie:joie']}),
P('Le facteur garde toutes ses lettres, et le boulanger dort enfin tête nue.',{c:'large',a:['facteur:joie:lettre','boulanger:sourit']}),
P('Abonne-toi pour découvrir la prochaine règle de cette ville.',{c:'fin',a:['moi:salue'],f:'24:marche'})]};}

{const P=(t,p)=>{p.l='plage';return[t,p]},F='18:marche:chaussure',S=[['coquillage',-1.6,2.4,9],['coquillage',-1,1.4,7]],m=['mamie:pique:chaussure'],f=['facteur:sautille:chaussure'];
window.HISTOIRES[window.HISTOIRES.findIndex(h=>h.titre=='Les pieds nus')]={titre:'Les pieds nus',plans:[
P('Dans cette ville, tout le monde marche pieds nus, ses chaussures à la main.',{c:'haut',f:F}),
P('Sur la plage, dans le sable et même sur les rochers, personne ne les enfile.',{c:'large',f:F}),
P('Sauf moi.',{c:'gros',a:['moi:marche'],f:F}),
P('Chaque matin, mamie traverse un tapis de coquillages pour aller chercher son pain.',{c:'large',a:m,o:S}),
P('Aïe ! Un pas, elle se pique. Deux pas, elle lève le pied en criant.',{c:'gros',a:m,o:S}),
P('Le facteur, lui, fait sa tournée sur le sable brûlant.',{c:'large',a:f}),
P('Il saute d’un pied sur l’autre, tellement vite qu’on dirait qu’il danse.',{c:'gros',a:f}),
P('Moi, je marche tranquillement avec mes chaussures, et tout le monde me regarde.',{c:'gros',a:['moi:marche'],f:'12:surpris:chaussure'}),
P('Un matin, je demande au boulanger d’où vient cette habitude.',{c:'large',a:['moi:parle','boulanger:réfléchit:chaussure']}),
P('Il pose ses souliers et me raconte une très vieille histoire.',{c:'gros',a:['boulanger:réfléchit:chaussure']}),
P('Autrefois, une grande marée avait envahi toute la rue.',{c:'large',r:'rembobine',a:['boulanger:surpris'],o:[['flaque',0,1],['flaque',-2,0],['flaque',2,-1]]}),
P('Pour garder leurs chaussures au sec, les habitants les ont prises à la main.',{c:'haut',r:'suite',f:F,o:[['flaque',0,1],['flaque',3,0]]}),
P('Depuis, la mer est repartie, mais personne n’a pensé à les remettre.',{c:'large',r:'suite',f:F}),
P('Alors je ramasse de grosses pierres, une par une.',{c:'large',a:['moi:s’agenouille'],o:[['pierre',.8,2.6,4]]}),
P('Je construis un petit muret pour arrêter les vagues.',{c:'large',a:['moi:fier'],o:[['pierre',-3,0,14],['pierre',-2.8,-.1,13]]}),
P('Puis j’invite tout le monde à essayer. Mamie enfile la première chaussure.',{c:'gros',a:['mamie:joie']}),
P('Elle marche sur les coquillages sans rien sentir.',{c:'large',a:['mamie:marche'],o:S}),
P('Le facteur cesse de sautiller et termine enfin sa tournée à l’heure.',{c:'large',a:['facteur:marche']}),
P('Et la rue reste sèche, même quand la mer monte.',{c:'haut',f:'20:marche',o:[['pierre',-4,-3,20]]}),
P('Abonne-toi pour découvrir la prochaine règle de cette ville.',{c:'fin',a:['moi:salue'],f:'20:joie'})].map((p,n)=>(p[1].v=9,p))};}

{const X={
'Les fleurs':['Au marché comme à l’école, chacun serre sa fleur et ne la lâche jamais.','Quand la sienne fane, elle retourne vite au jardin en chercher une autre.','Il en a planté partout, mais il en manque encore tous les soirs.','Les mains libres, je peux aider les passants, mais personne n’ose me demander.','Depuis, il a peur que quelqu’un sente encore son erreur de ce matin-là.','Désormais, son pain sort doré du four, et il n’a plus rien à cacher.'],
'Le banc':['Les bancs de la place restent vides, et tout le monde reste planté debout.','Ses jambes tremblent, mais elle refuse de s’asseoir avant les autres.','Il pose son courrier par terre, faute de pouvoir s’installer quelque part.','Parfois, je montre le banc du doigt, et les gens reculent comme devant un monstre.','Il a gardé une grande trace verte sur son pantalon pendant toute la journée.','Le bois est sec depuis des années, il suffisait simplement de le dire.'],
'La cloche':['Dès le premier coup, la place entière se met à tourner et à sauter.','Ses pommes de terre roulent partout, mais elle continue de danser.','Il ramasse ses miches, puis la cloche sonne et tout recommence.','Je reste immobile au milieu de la foule, et je compte les coups.','Il gigotait pour chasser l’abeille, et ses voisins ont cru à une fête.','La cloche sonne maintenant l’heure, et les abeilles bourdonnent loin de là.'],
'Les bougies':['Dans chaque pièce, les habitants avancent leur lampe devant eux, même à midi.','Sa maison est pleine de piles usées, rangées dans des bocaux.','À force d’écrire d’une main, il signe maintenant tout de travers.','J’ouvre simplement les volets, et la lumière du jour entre chez moi.','Il a cherché cette lettre toute la nuit, à tâtons, sans jamais la revoir.','La lettre était importante : sa sœur lui annonçait qu’elle allait bien.'],
'Le chant':['Au marché, chaque client chante sa commande le plus fort possible.','Le matin, sa voix est tellement cassée qu’elle ne peut plus dire bonjour.','Les oiseaux s’envolent dès qu’il ouvre la bouche devant les fruits.','Moi, je montre la pomme du doigt, et je paie sans un seul couplet.','Les clients ont pris l’habitude de chanter, et personne n’a plus osé parler.','Le marchand relit son carnet en souriant, sans avoir à tendre l’oreille.'],
'Le ballon':['Dans les champs, on repère chaque habitant grâce au ballon qui flotte sur sa tête.','Son fil s’emmêle, et elle doit tourner sur elle-même pour se libérer.','Il recommence chaque fois avec un ballon neuf, qui éclate à son tour.','Mes deux poignets sont libres, et je passe partout sans rien accrocher.','Depuis ce jour, il voulait voir sa fille de très loin, à chaque instant.','Le drapeau se voit de tous les champs, et plus personne ne se perd.'],
'Le seau':['Sous le soleil, toute la ville avance en file, un seau à la main.','Elle pose sa charge, souffle un moment, puis la reprend en grimaçant.','Ses cactus n’ont pourtant presque jamais soif, mais c’est l’habitude.','Moi, je marche les mains vides, et j’arrive toujours le premier à la place.','Chacun gardait de l’eau sur soi, de peur d’en manquer en plein chemin.','L’eau coule enfin près des portes, fraîche et claire, à toute heure.'],
'Le livre':['Dans les allées, les lecteurs avancent le nez dans leurs pages sans regarder devant.','Elle demande pardon à chaque meuble, sans quitter son chapitre des yeux.','Une odeur de brûlé remplit la rue chaque fois qu’il arrive à la fin.','Moi, je lève la tête, et je les évite les uns après les autres.','Pour finir une histoire, il fallait suivre la lumière, le livre ouvert.','Le soir, chacun s’installe au chaud et tourne ses pages tranquillement.'],
'La révérence':['Toute la journée, les habitants se courbent devant ce siège où personne n’est assis.','Son dos craque si fort que les voisins l’entendent depuis leur fenêtre.','Les enveloppes glissent, se mélangent, et il doit tout recommencer.','Moi, je passe devant la chaise en restant bien droit, les yeux curieux.','Les habitants saluaient la couronne, puis ils ont continué à saluer le siège.','Au musée, chacun peut admirer la couronne sans se plier en deux.'],
'Les clés':['Dans chaque rue, on entend les énormes clés cogner contre les murs.','Ses bras lui font si mal qu’elle s’arrête à tous les coins.','La sienne est tellement large qu’il reste bloqué devant son propre bureau.','Ma clé tient dans ma poche, et je rentre chez moi sans effort.','Il fallait toute cette taille pour faire tourner les vieux mécanismes.','Chaque porte s’ouvre maintenant avec une clé légère comme une cuillère.'],
'La neige':['Devant chaque maison, les habitants bondissent avant même de toucher la poignée.','Elle retombe sur la glace et s’accroche à son voisin pour se relever.','Son sac se soulève avec lui, et un nuage blanc couvre toute la rue.','J’ouvre ma porte calmement, et je garde mes deux pieds sur le sol.','Il fallait passer par-dessus le tas blanc pour sortir de chez soi.','L’abri garde le seuil bien dégagé, même pendant les grandes tempêtes.'],
'Le silence du café':['À chaque table, on s’incline poliment vers sa tasse avant la première gorgée.','Elle dit bonjour, demande des nouvelles, et le thé attend toujours.','Il raconte toute sa matinée à son café, pendant que le courrier patiente.','Moi, je bois aussitôt, bien chaud, sous les regards choqués de la salle.','Puis elle est partie vivre ailleurs, mais les bonjours sont restés.','Sous la photo, chacun peut la saluer une fois, puis boire tranquille.'],
'La forêt':['À la lisière, les voix montent ensemble avant que les pieds avancent.','Elle répète son refrain jusqu’à n’avoir plus qu’un petit souffle.','Il invente sans cesse un couplet de plus, et la nuit tombe.','Moi, je passe entre les arbres en silence, et j’écoute les oiseaux.','Sans cette chanson, un tronc aurait pu tomber sur les promeneurs.','La clochette tinte une seule fois, et le sentier est ouvert à tous.'],
'La pomme':['Dans les allées du marché, chacun avance raide avec un fruit sur les cheveux.','Pour regarder à gauche, elle doit tourner tout son corps très lentement.','Au moindre coup de vent, son fruit roule et il court derrière.','Moi, je garde ma pomme dans la main, et je la croque.','Les passants ont cru que c’était élégant, et ils l’ont tous copié.','Les fruits voyagent bien au fond du panier, et les têtes sont libres.'],
'Le réveil':['Du salon à la chambre, les habitants serrent leur réveil contre leur cœur.','Elle n’ose même plus éternuer, de peur de le faire sonner.','Il pétrit sa pâte avec une seule main, et ses pains sont tout plats.','Moi, je pose le mien sur la table, et je dors très bien.','Au matin, personne ne s’est levé à l’heure, et tous ont eu peur.','L’étagère est hors de portée du chat, et la maison reste calme.']};
Object.assign(X,{
'La clé du boulanger':['Devant la porte, les clients font la file et se courbent tous, les uns après les autres.','Sa canne tremble, et elle met un long moment avant de se redresser.','Il le pose au même endroit chaque matin, juste à côté de la vitrine.','Mon pain est encore chaud, et mon dos ne me fait pas mal.','Ce jour-là, il a fouillé partout, mais la petite clé dorée restait introuvable.','Je la soulève bien haut pour que toute la rue puisse enfin la voir.'],
'La ville aux parapluies':['Dans les rues, les toiles bleues se cognent alors que le ciel reste clair.','Elle doit poser ses sacs chaque fois qu’elle veut chercher ses clés.','Il essaie de ramasser le courrier, mais son autre main reste toujours prise.','Je sens la chaleur sur mon visage, et cela me fait le plus grand bien.','Chaque matin, il ressortait trempé, sans comprendre d’où venaient toutes ces gouttes.','Le pot ne laisse plus tomber une seule goutte sur les passants.'],
'Le saut de la fontaine':['Grands et petits bondissent ensemble, dès qu’ils arrivent près du bassin.','Après chaque saut, elle doit s’arrêter pour reprendre son souffle un long moment.','Ses miches retombent par terre, et il doit retourner devant son four.','Je regarde le sol : il est parfaitement sec, sans le moindre obstacle.','L’eau coulait jour et nuit, et personne ne savait comment l’arrêter.','La pierre tient bien en place, et plus une goutte ne s’échappe.']});
window.HISTOIRES.forEach(h=>{const x=X[h.titre];if(!x)return;
  const n=[];h.plans.forEach(([t,p],i)=>{
    if(h.titre=='La pomme'){if(p.f)p.f=p.f.replace(':pomme',':pommetete');if(p.a)p.a=p.a.map(a=>a.replace(':pomme',':pommetete'))}
    if(h.titre=='Le banc')p.debout=true;
    if(h.titre=='La révérence'&&p.f)p.o=[...(p.o||[]),['chaise',0,0]];
    if(h.titre=='La cloche'&&p.f)p.o=[...(p.o||[]),['clocher',0,-5]];
    n.push([t,p]);const k=[0,2,3,4,6,8].indexOf(i);
    if(k>=0)n.push([x[k],{...p,c:k==0?'large':k==3?'large':'gros',r:p.r?'suite':undefined}])});
  h.plans=n})}
window.HISTOIRES.forEach((h,n)=>h.plans.forEach(p=>p[1].v=n+1));
/* Le réveil : texte réécrit pour que chaque phrase se voie à l'écran */
window.HISTOIRES[window.HISTOIRES.findIndex(h=>h.titre=='Le réveil')]={titre:'Le réveil',plans:[
['Dans cette ville, tout le monde dort avec son réveil dans les bras.','immeuble'],
['Sauf moi.','saufMoi'],
['Mamie, elle, sursaute à chaque tic-tac.','sursaut'],
['Elle n’ose même plus éternuer, de peur de le faire sonner.','eternue'],
['Le boulanger, lui, pétrit sa pâte d’une seule main.','petrit'],
['Résultat : tous ses pains sont plats.','plats'],
['Moi, je pose mon réveil sur la table, et je dors très bien.','pose'],
['Et quand je sors les mains vides, tout le monde me regarde.','regards'],
['Alors je demande au facteur d’où vient cette habitude.','demande'],
['Il me répond : une nuit, un chat a fait tomber tous les réveils.','chat'],
['Au matin, personne ne s’est levé à l’heure, et toute la ville a couru.','panique'],
['Depuis ce jour, plus personne ne lâche son réveil.','serre'],
['Alors je fabrique une étagère bien haute.','fabrique'],
['Mamie y pose son réveil, hors de portée du chat.','range'],
['Cette nuit-là, elle dort enfin sur ses deux oreilles.','paix'],
['Et le boulanger, avec ses deux mains, fait des pains bien ronds.','ronds'],
['Abonne-toi pour découvrir la prochaine règle de cette ville.','fin']
].map(([t,scene])=>[t,{scene,l:'maison'}])};
/* la cause est racontée par la personne interrogée */
window.HISTOIRES.forEach(h=>h.plans.forEach((p,i)=>{if(['rembobine','horloge','calendrier'].includes(p[1].r)&&!/raconte|répond/.test(p[0]+(h.plans[i-1]||[''])[0]))p[0]='Il me répond : '+p[0][0].toLowerCase()+p[0].slice(1);delete p[1].r}));
/* Bibliothèque « Dans cette ville » : 20 histoires. Ligne = phrase|qui action objet… ; * = foule */
(()=>{const T=`
# La ville qui répète;ville
Dans cette ville, chaque habitant copie le dernier geste qu’il voit.|* salue
Un matin, le boulanger éternue en plein marché.|boulanger surpris pain
Aussitôt, toute la rue éternue avec lui.|* se penche
Moi, je dois livrer un gâteau sans le renverser.|moi marche
Mais le facteur trébuche juste devant moi.|facteur se penche lettre
Je ferme les yeux et j’avance à l’aveugle.|moi marche|* surpris
Gâteau sauvé ! Alors je saute de joie.|moi saute
Toute la ville saute, et la table du gâteau s’envole.|* saute
Depuis, on me demande de fêter mes victoires assis.|moi attend|maire parle
Le maire décide d’utiliser ce pouvoir pour faire travailler les gens.|maire fier
Il prend un balai, et toute la ville balaie avec lui.|* se penche
En une heure, les rues brillent comme jamais.|* joie
Puis il se gratte le nez, et il continue.|maire réfléchit|* réfléchit
Il se gratte tant que plus personne ne peut s’arrêter.|* choqué
Je ferme les yeux et je m’approche de lui.|moi marche
Devant tout le monde, je m’allonge et je fais semblant de dormir.|moi attend
Le maire me voit, bâille, et m’imite aussitôt.|maire se penche
Toute la ville s’endort d’un seul coup, au milieu de la place.|* attend
Moi, je reprends mon gâteau, et je le mange tranquillement.|moi joie pain
# Le mensonge visible;centre-ville
Dans cette ville, à chaque mensonge, un ballon pousse à ton poignet.|* marche ballon
Le maire en a tellement qu’il touche à peine le sol.|maire saute ballon
Moi, je n’en ai jamais eu un seul.|moi fier
Puis mamie me demande si j’aime sa soupe.|mamie parle
Je réponds qu’elle est délicieuse.|moi sourit
Un ballon apparaît. Mamie le regarde.|moi surpris ballon|mamie choqué
Alors j’avoue : sa soupe a le goût de chaussette.|moi parle chaussure
Le ballon éclate, et mamie éclate de rire.|mamie joie
C’était sa lessive. La soupe était dans l’autre casserole.|mamie parle|moi choqué
Le soir, c’est la grande élection du nouveau maire.|* marche
Le maire promet des vacances. Un énorme ballon apparaît.|maire parle ballon
Il promet moins d’impôts, et il décolle pour de bon.|maire surpris ballon
On me pousse sur l’estrade à sa place.|moi surpris
Je promets seulement de faire de mon mieux.|moi parle
Aucun ballon. La ville entière applaudit.|* joie
Mais mamie me demande si je suis content d’être élu.|mamie parle
Je dis que oui, je suis ravi, vraiment ravi.|moi sourit ballon
Un ballon géant me soulève devant tout le monde.|moi choqué ballon
Depuis, je gouverne la ville depuis les nuages.|moi attend ballon|* salue
# La pluie des humeurs;ville
Dans cette ville, le temps suit l’humeur du maire.|* marche parapluie
Quand il boude, il pleut. Quand il rit, il fait soleil.|maire sourit
Aujourd’hui, c’est mon pique-nique, et il pleure.|maire attend|moi choqué
Je lui raconte une blague. Il neige.|moi parle|maire réfléchit
Je danse devant lui. Il grêle.|moi danse|* surpris
Je lui offre une simple tarte aux pommes.|maire surpris pomme
Grand soleil ! Toute la ville applaudit.|* joie
Mais il mange trop vite et se brûle la langue.|maire saute
Mon pique-nique a fini sous un orage.|moi attend parapluie
La ville, trempée, décide d’engager un clown.|* marche parapluie
Le clown, c’est moi, parce que personne d’autre ne veut.|moi surpris
Je jongle, je tombe, je chante faux sous la pluie.|moi danse|maire attend
Le maire ne bouge pas, et il neige sur la mairie.|maire réfléchit
Alors je renonce et je m’assois à côté de lui.|moi attend|maire attend
Je lui dis que moi aussi, j’ai eu une mauvaise journée.|moi parle
Il me raconte que personne ne l’invite jamais.|maire parle
Je lui tends mon dernier sandwich sous le parapluie.|moi sourit pain
Le soleil revient, et un arc-en-ciel traverse la ville.|* joie
Depuis, on l’invite partout, surtout avant les vacances.|maire danse|* danse
# Le mot interdit;maison
Dans cette ville, dire « dodo » endort tous ceux qui l’entendent.|* attend
Les parents ont des bouchons d’oreilles dans chaque poche.|mamie sourit
Moi, je passe mon examen dans dix minutes.|moi marche livre
Un perroquet se pose à la fenêtre et crie le mot.|moi surpris
Le maître s’écroule, les élèves aussi.|* se penche
Je suis le seul éveillé, avec toutes les réponses sur le bureau.|moi réfléchit lettre
Je pourrais copier. Je préfère les réveiller.|moi fier horloge
Le maître ouvre un œil et me met zéro pour le bruit.|maire choqué|moi choqué
Depuis, je révise avec le perroquet.|moi parle livre
Le lendemain, le perroquet s’échappe vers le centre de la ville.|moi choqué
Il crie le mot devant la boulangerie. Le boulanger tombe.|boulanger se penche
Il le crie à la poste. Le facteur ronfle debout.|facteur attend lettre
Je cours derrière lui avec un coussin.|moi marche coussin
Le maire prépare justement son grand discours.|maire parle
Le perroquet se pose sur sa tête et ouvre le bec.|maire choqué
Je lance le coussin. Je rate le perroquet.|moi surpris|maire se penche coussin
Alors je lui apprends vite un autre mot : debout !|moi parle
Il hurle debout, et toute la ville se réveille en sursaut.|* saute
Maintenant, il sert de réveil, et plus personne ne l’aime.|* choqué
# Les ombres en retard;centre-ville
Dans cette ville, les ombres font tout avec une minute de retard.|* marche
Le facteur salue, son ombre salue bien après.|facteur salue
Personne n’y fait attention, jusqu’au vol de la boulangerie.|boulanger choqué pain
Le voleur a disparu, mais son ombre est encore là.|* surpris
Elle prend un pain, et part vers la fontaine.|moi marche
Je la suis sans faire de bruit.|moi attend
Elle entre chez le maire, puis s’assoit à table.|maire surpris pain
Le maire jure qu’il n’a rien fait.|maire parle
Une minute plus tard, son ombre avale la dernière miette.|maire choqué|* choqué
Le lendemain, je décide de tendre un piège à l’ombre.|moi réfléchit
Je pose un pain bien chaud sur un banc.|moi se penche pain
Puis je me cache et j’attends une minute entière.|moi attend
L’ombre arrive, regarde à droite, puis à gauche.|moi surpris
Je bondis dessus, mais on n’attrape pas une ombre.|moi saute
Alors j’appelle le maire, juste sous le grand soleil.|moi parle|maire marche
Il s’arrête à midi, et son ombre disparaît sous ses pieds.|maire surpris
Sans ombre, plus de voleur, et plus de miettes.|boulanger joie pain
Mais le soir, elle revient, énorme, et elle a très faim.|* choqué
Depuis, le maire ne sort plus qu’à midi pile.|maire attend horloge
# Le prix d’un sourire;marché
Dans cette ville, on paie tout avec des sourires.|* sourit pomme
Les enfants sont riches, et les grincheux ont faim.|jardinier attend
Mon voisin n’a pas souri depuis dix ans.|jardinier réfléchit
Je lui fais des grimaces. Rien.|moi danse|jardinier attend
Je glisse sur une peau de banane. Toujours rien.|moi se penche
Alors je m’assois, et je partage mon pain avec lui.|moi parle pain|jardinier surpris pain
Il sourit si fort que le marché s’arrête.|jardinier joie|* surpris
Ce sourire vaut toute la boulangerie.|boulanger choqué
Il n’a acheté qu’un pain : un pour moi.|jardinier sourit pain
La nouvelle se répand : mon voisin sait enfin sourire.|* marche
Le maire arrive avec un grand sac pour le taxer.|maire fier
Il réclame la moitié de chaque sourire pour la mairie.|maire parle
Mon voisin redevient sérieux comme une pierre.|jardinier attend pierre
Plus de sourires, et le marché s’arrête complètement.|* attend
Les enfants n’ont plus rien, les vendeurs non plus.|* choqué
Alors tout le marché fait des grimaces au maire.|* danse
Il résiste, il tremble, puis il explose de rire.|maire joie
Il rit tellement qu’il rembourse tout le monde.|* joie pomme
Il n’a gardé qu’un seul sourire, en cachette.|maire sourit
# La gravité du lundi;ville
Dans cette ville, le lundi, on ne pèse presque plus rien.|* saute
Les habitants attachent des pierres à leurs chaussures.|* marche pierre
Moi, j’ai oublié les miennes.|moi saute|* surpris
Je m’envole au-dessus de la boulangerie.|moi joie ballon|boulanger choqué
Le facteur me lance une lettre. Elle s’envole aussi.|facteur surpris lettre
Le maire me lance un seau. Il monte avec moi.|maire surpris seau
Mamie, elle, sort sa canne à pêche et m’attrape.|mamie fier
Me voilà sauvé, accroché comme un gros poisson.|moi sourit|mamie joie
Depuis, elle me demande un euro par lundi.|mamie parle
Le lundi suivant, mamie ouvre un commerce.|mamie fier
Elle attrape les voisins qui s’envolent avec sa canne.|mamie marche canne
Les prix montent encore plus vite que les gens.|* saute
Je décide de fabriquer des chaussures en plomb pour tous.|moi réfléchit chaussure
Je les distribue gratuitement sur la place.|moi parle chaussure|* joie
Plus personne ne s’envole, et mamie est ruinée.|mamie choqué
Mais le mardi, la gravité revient à la normale.|* se penche
Avec ces chaussures, plus personne ne peut bouger.|* choqué
Mamie revient avec un chariot et des prix encore plus hauts.|mamie joie
Elle vend maintenant des chaussettes légères, un euro pièce.|mamie sourit|moi choqué
# La fleur de vérité;jardin
Dans cette ville, les fleurs répètent tout ce qu’elles entendent.|* marche fleur
On chuchote, on se méfie, on ne dit rien près d’un pot.|* attend
Je répète ma demande en mariage devant le miroir.|moi parle fleur
J’oublie la rose sur la table.|moi marche
Le facteur l’emporte et fait toute sa tournée.|facteur marche fleur
Toute la ville entend ma déclaration.|* surpris
Quand j’arrive chez elle, on m’attend déjà en chantant.|* chante fleur
Elle dit : la fleur l’a mieux dit que toi.|moi choqué
Puis elle dit oui… à condition que je le redise.|moi s’agenouille|* joie
Le jour du mariage, les fleurs sont partout dans la salle.|* marche fleur
Elles ont tout entendu pendant la préparation.|* surpris
La rose du maire répète qu’il déteste les mariages.|maire choqué fleur
Le bouquet de mamie avoue qu’elle a raté le gâteau.|mamie surpris fleur
Toute la salle commence à se disputer.|* parle
Je ramasse les fleurs et je cours dehors.|moi marche fleur
Puis je leur chante la seule chanson que je connais.|moi chante fleur
Elles la répètent en chœur, et les disputes s’arrêtent.|* chante fleur
Ma fiancée sourit : voilà une chorale gratuite.|moi fier|* joie
Depuis, nos fleurs chantent faux tous les matins.|moi choqué fleur
# Le temps à vendre;centre-ville
Dans cette ville, on peut acheter des minutes en bocal.|* marche horloge
Le maire en achète tant que ses journées durent une semaine.|maire fier horloge
Moi, j’ai raté le dernier bus d’une minute.|moi choqué
Il me reste une pièce. J’achète cette minute.|moi parle horloge
Tout se fige, et je cours après le bus.|moi saute
En chemin, je vois mamie tomber.|mamie se penche canne
Je peux monter, ou la rattraper.|moi réfléchit
Je rattrape mamie. Le bus part.|moi fier|mamie surpris
Elle sort un bocal d’une heure entière : garde la monnaie.|mamie joie horloge
Le lendemain, je veux vendre une minute à mon tour.|moi parle horloge
La boutique exige une minute heureuse, bien fraîche.|moi réfléchit
Je ferme un bocal pendant que je ris avec mamie.|mamie joie|moi joie
Le maire veut l’acheter pour une fortune.|maire fier horloge
Il me propose mille pièces, puis dix mille.|maire parle
Avec ça, je pourrais prendre un taxi toute ma vie.|moi surpris
Je regarde mamie, qui m’attend pour la soupe.|mamie attend
Je range le bocal dans ma poche, sans le vendre.|moi fier
Le maire s’en va, avec des années entières mais aucun ami.|maire attend
Moi, j’ai raté encore le bus, et je m’en moque.|moi danse|mamie danse
# La ville sans non;café
Dans cette ville, personne n’a le droit de dire non.|* salue tasse
Le serveur apporte douze cafés à qui en veut un.|* surpris tasse
Mon voisin me demande mon lit. Puis ma maison.|jardinier parle|moi choqué
Je dois répondre sans ce petit mot.|moi réfléchit
Alors je dis : oui, si tu la portes toi-même.|moi parle
Il attrape le mur et tire de toutes ses forces.|jardinier se penche
Toute la ville vient l’aider, car nul ne peut refuser.|* se penche
La maison avance jusqu’à son jardin.|* joie
Il me demande de la reprendre. J’ai dit : oui, demain.|jardinier choqué|moi sourit
Le soir, le maire veut utiliser la règle contre moi.|maire fier
Il me demande toutes mes économies.|maire parle|moi choqué
Je réponds : oui, si tu comptes chaque pièce à voix haute.|moi parle
Il commence à compter devant toute la ville.|maire réfléchit
Il compte jusqu’au matin, sans avoir le droit de refuser une erreur.|* attend
Chacun lui demande de recommencer, et il doit obéir.|* parle
Il recommence trois fois, les yeux à moitié fermés.|maire se penche
À bout de forces, il supprime la règle.|maire choqué
Le premier mot que toute la ville crie, c’est non.|* joie
Depuis, personne ne veut plus rien, et le café a fermé.|moi choqué tasse
# Le hoquet géant;campagne
Dans cette ville, un hoquet fait trembler toutes les maisons.|* surpris
Ce matin, c’est le boulanger qui l’a attrapé.|boulanger saute pain
Les tasses tombent, les cloches sonnent seules.|* saute
On lui fait boire de l’eau. Il hoquette plus fort.|boulanger choqué seau
On lui fait peur. Il rit.|maire danse|boulanger sourit
Je lui annonce que son pain est brûlé.|moi parle|boulanger choqué
Silence. Le hoquet est parti.|* joie
Il court au four : le pain brûle vraiment.|boulanger marche pain
En le voyant, il hoquette de nouveau.|* surpris
La nuit, son hoquet revient, plus fort que jamais.|boulanger choqué
Les lits sautent d’un étage à l’autre.|* saute
Le maire veut l’envoyer loin dans la campagne.|maire parle
Je dis qu’un boulanger qui tremble, ça peut servir.|moi réfléchit
On lui confie la pâte à pain de toute la région.|boulanger surpris pain
Un hoquet, et mille pains sont pétris d’un coup.|* joie pain
La ville devient riche en une seule semaine.|maire joie
Puis mamie lui offre un verre de sirop de grand-mère.|mamie sourit tasse
Le hoquet disparaît, et la fortune avec lui.|maire choqué
Depuis, toute la ville essaie de lui faire peur.|* danse|boulanger sourit
# Le chien maire;centre-ville
Dans cette ville, le premier qui s’assoit sur le trône devient maire.|* attend
Personne n’y va, c’est trop de travail.|* marche
Ce matin, un chien s’y est endormi.|* surpris
Sa première loi : une saucisse pour chaque habitant.|* joie
La deuxième : tout le monde doit courir après les balles.|* saute ballon
Le facteur ne veut plus jamais travailler avec ce maire.|facteur choqué lettre
Je dois faire descendre le chien sans le vexer.|moi réfléchit
Je lance la balle. Il court, et je tombe assis sur le trône.|moi surpris
Depuis, je signe des lois, et le chien se moque de moi.|moi attend lettre|* sourit
Le chien nomme le facteur ministre des balles.|facteur surpris ballon
La mairie se remplit de saucisses jusqu’aux fenêtres.|* joie
Un chat se présente alors pour reprendre le trône.|* surpris
La ville doit choisir entre les deux candidats.|* attend
Le chien promet des promenades. Le chat ne promet rien.|moi réfléchit
On me demande d’organiser le vote.|moi fier lettre
Je pose une saucisse d’un côté, un coussin de l’autre.|moi se penche coussin
Le chien choisit la saucisse, et il abandonne le trône.|* joie
Le chat s’endort sur le coussin, et ne signe jamais rien.|* choqué
C’est le meilleur maire que la ville ait jamais eu.|* joie|moi sourit
# Les rêves projetés;maison
Dans cette ville, les rêves s’affichent sur le mur de la chambre.|* surpris
Chacun dort avec les volets fermés.|mamie attend lampe
Une nuit, les miens passent sur la mairie.|moi choqué
On m’y voit danser en couche avec le maire.|moi danse|maire choqué
Le lendemain, on me montre du doigt.|* sourit
Le maire me convoque, rouge de colère.|maire parle
Je lui propose de dormir sur place ce soir.|moi parle lampe
Son rêve à lui : il danse en couche, encore mieux.|maire danse|* joie
Depuis, c’est la fête officielle de la ville.|* danse
Le mois suivant, la mairie vend des billets pour mes nuits.|maire fier lettre
Toute la ville s’installe devant mon mur.|* attend
Je dois rêver sur commande, et je n’arrive plus à dormir.|moi choqué lampe
Mamie me prépare une tisane et une berceuse.|mamie chante tasse
Je m’endors enfin, et je rêve de la mairie.|moi attend coussin
Dans mon rêve, le maire compte les billets en cachette.|maire surpris
La salle entière se tourne vers lui.|* choqué
Il jure que ce n’est qu’un rêve.|maire parle
Mais on trouve l’argent dans ses chaussures.|maire choqué chaussure
Il doit rembourser en dansant, tous les soirs.|maire danse|* joie
# La clé de tout;atelier
Dans cette ville, chaque habitant a une seule clé pour toute sa vie.|* marche cle
Celui qui la perd dort dehors.|jardinier attend
Mamie a perdu la sienne un soir d’hiver.|mamie choqué
Je lui propose ma maison, mais elle refuse.|moi parle|mamie attend
Je fouille la neige, la fontaine et le marché.|moi se penche
Rien. Alors je lime une cuillère pendant toute la nuit.|moi fier cle
La porte s’ouvre ! Mamie me serre dans ses bras.|mamie joie|moi joie
Puis elle retrouve sa clé dans son chignon.|mamie surpris cle
Depuis, ma cuillère ouvre aussi le frigo du maire.|maire choqué|moi sourit
Toute la ville apprend que je fabrique des clés.|* marche cle
Les gens perdent exprès les leurs pour essayer les miennes.|* joie
Je lime des cuillères, des fourchettes et même une louche.|moi fier cle
Mais mes clés ouvrent toutes les portes à la fois.|moi choqué
Le maire rentre et trouve mamie dans son fauteuil.|maire surpris|mamie sourit
Le facteur découvre un inconnu dans son lit.|facteur choqué
Tout le monde crie et me court après.|* marche
Je me cache chez mamie, mais sa porte est ouverte aussi.|moi surpris
Alors elle propose de ne plus jamais fermer.|mamie parle
Depuis, on dîne chaque soir chez un voisin différent.|* joie pain
# La pomme du courage;forêt
Dans cette ville, manger la pomme dorée enlève toute peur.|* attend pomme
Elle pousse au milieu d’une forêt que personne n’ose traverser.|* choqué
Moi, j’ai peur de parler à ma voisine.|moi attend
Je pars la nuit avec une petite lampe.|moi marche lampe
Je saute un ravin et j’évite un sanglier.|moi saute
J’arrive enfin : l’arbre est vide.|moi choqué
Je rentre, couvert de boue, et je frappe chez elle.|moi parle
Elle sourit : après tout ça, tu as encore besoin d’une pomme ?|moi surpris
J’avais traversé toute la forêt sans y penser.|moi fier|* joie
Le lendemain, ma voisine veut goûter la pomme elle aussi.|moi surpris
Il n’y en a plus, et elle a peur des araignées.|moi réfléchit
Je ramasse une pomme ordinaire au marché.|moi se penche pomme
Je la peins en doré, en cachette.|moi fier pomme
Elle la croque, gonfle la poitrine et sort sans hésiter.|mamie fier pomme
Elle chasse une araignée, puis le sanglier, puis le maire.|maire choqué
Toute la ville veut la même pomme.|* joie
Je dois avouer que c’est de la peinture.|moi parle
Elle réfléchit, puis hausse les épaules.|mamie réfléchit
Le courage était déjà là, et moi, je dois repeindre cent pommes.|moi choqué pomme
# Le silence payant;bibliothèque
Dans cette ville, chaque mot coûte une pièce.|* attend livre
Les bavards sont ruinés, les timides sont riches.|maire fier
Il me reste trois pièces pour sauver la fête.|moi réfléchit
Le chapiteau va tomber sur le maire.|maire sourit|moi choqué
Je crie : attention, maire, recule !|moi saute
Trois pièces. Il s’écarte juste à temps.|maire surpris
Il veut me remercier, mais se retient : ça coûte cher.|maire réfléchit
Puis il vide son sac pour dire un seul mot : merci.|maire parle|moi surpris
Avec son argent, j’ai enfin raconté toute ma vie.|moi parle|* se penche
Une semaine plus tard, le maire veut un nouvel impôt.|maire fier
Il parle pendant deux heures pour l’expliquer.|maire parle
La note est tellement grosse qu’il devient pauvre.|maire choqué
Il ne peut plus payer un seul mot.|maire attend
Il essaie de mimer son impôt avec les bras.|maire danse
La ville croit qu’il propose un concours de danse.|* danse
Tout le monde danse gratuitement toute la nuit.|* joie
Le maire gagne le premier prix : trois pièces.|maire surpris
Il les utilise aussitôt pour dire : au secours.|maire choqué
Moi, je le regarde sans rien dire, c’est moins cher.|moi sourit
# La neige en bonbons;neige
Dans cette ville, quand il neige, les flocons sont sucrés.|* joie
Les enfants sortent avec des seaux.|* se penche seau
Le maire décide de tout garder pour lui.|maire fier seau
Il enferme la neige dans sa maison jusqu’au plafond.|maire joie
Moi, je n’ai pas eu un seul flocon.|moi attend
Puis le soleil se lève.|* surpris
La montagne de sucre fond en sirop collant.|maire choqué
Le maire reste collé à sa chaise trois jours.|maire attend
Nous, on lui apporte des crêpes à tremper.|* joie|moi sourit
Quand il se décolle enfin, le maire a une nouvelle idée.|maire réfléchit
Il veut vendre son sirop aux habitants.|maire fier seau
Il installe une boutique au milieu de la neige.|maire parle
Personne ne veut d’un sirop qui sent la chaussette.|* choqué
Il neige de nouveau, encore plus fort.|* joie
Les enfants roulent une énorme boule de neige sucrée.|* se penche
Elle dévale la rue droit sur sa boutique.|maire surpris
Je crie attention, mais il refuse de lâcher sa caisse.|moi saute
Le voilà bonhomme de neige, avec la carotte sur le nez.|maire attend
Les enfants disent que c’est son meilleur discours.|* joie|moi sourit
# Le miroir en avance;maison
Dans cette ville, les miroirs montrent ce que tu feras dans une heure.|* surpris
On se regarde avant chaque décision.|mamie réfléchit
Ce matin, le mien me montre couvert de farine.|moi choqué
Je reste chez moi pour l’éviter.|moi attend
Le boulanger frappe : il a besoin d’aide.|boulanger parle
Je refuse, puis je vois ses fours pleins et la file dehors.|* attend pain
J’enfile un tablier.|moi fier
Un sac éclate, et me voilà tout blanc.|moi surpris|boulanger joie
Dans le miroir, une heure plus tard, je souris.|moi sourit pain
Depuis, je consulte le miroir avant chaque geste.|moi réfléchit
Il me montre en train de tomber, alors je ne bouge plus.|moi attend
Il me montre immobile pendant toute la journée.|moi choqué
Mamie dit qu’un miroir ne sait pas tout.|mamie parle
Elle le retourne contre le mur.|mamie fier
Je ne sais plus ce qui va m’arriver.|moi surpris
Je sors, je glisse, et je tombe dans la fontaine.|moi se penche
Ma voisine rit et m’aide à me relever.|moi joie
Jamais le miroir ne m’avait montré d’aussi bon moment.|moi sourit fleur
Je lui ai offert une cagoule, au cas où il insisterait.|moi fier
# La ville à l’envers;centre-ville
Dans cette ville, le premier avril, les grands obéissent aux petits.|* salue
Le maire doit aller à l’école.|maire marche livre
Le facteur doit manger ses légumes.|facteur choqué
Ma petite sœur devient directrice de tout.|moi surpris
Elle m’ordonne de construire une piscine de purée.|moi se penche seau
La ville entière y saute.|* saute
À minuit, les grands reprennent le pouvoir.|maire fier horloge
Je cours la punir, mais elle avait tout prévu.|moi marche
Sa dernière loi : ranger la purée est pour les grands.|moi choqué|* choqué
L’année suivante, ma petite sœur prépare le retour.|moi surpris
Elle fait voter les enfants en secret.|* parle
Désormais, le premier avril durera toute la semaine.|* joie
Le maire doit faire la sieste et finir sa soupe.|maire choqué
Le facteur distribue des bonbons à la place du courrier.|facteur sourit
La ville n’a jamais été aussi joyeuse.|* danse
Puis les enfants doivent payer les factures.|* choqué lettre
Ils lisent les chiffres et deviennent tout pâles.|* réfléchit lettre
Ma sœur me rend les pouvoirs en pleurant.|moi fier lettre
Je lui rends la semaine suivante la purée à ranger.|moi sourit seau
# La lune en panne;campagne
Dans cette ville, c’est un habitant qui allume la lune chaque soir.|* attend lampe
Ce soir, il est malade, et la nuit est noire.|* surpris
Le boulanger rentre dans le maire.|boulanger se penche|maire choqué
On me confie la manivelle.|moi fier
Je tourne trop fort : il fait jour à minuit.|* choqué horloge
Les coqs chantent, les enfants partent à l’école.|* marche
Je tourne à l’envers, tout doucement.|moi réfléchit
La lune revient, un peu de travers.|* joie
Depuis, toute la ville dort la tête penchée.|* se penche
La nuit d’après, tout le monde veut essayer la manivelle.|* marche
Le boulanger tourne vite pour avoir plus de matins.|boulanger joie pain
Le maire tourne en arrière pour dormir davantage.|maire sourit
La lune monte, descend et fait des loopings.|* choqué
Les coqs ne savent plus quand chanter.|* surpris
J’arrache la manivelle des mains du maire.|moi saute|maire choqué
Elle casse, et la lune reste coincée à l’envers.|moi choqué
Je grimpe sur le toit et je la redresse à la main.|moi fier
Elle me remercie en éclairant seulement ma maison.|moi surpris lampe
Toute la ville dort désormais dans mon jardin.|* attend coussin`;
const L=['ville','centre-ville','jardin','maison','marché','campagne','bibliothèque','atelier','neige','café','forêt'];
const H=window.HISTOIRES;H.length=0;
T.trim().split(/\n# |^# /).filter(Boolean).forEach((bloc,n)=>{
  const [tete,...lignes]=bloc.split('\n'),[titre,lieu]=tete.split(';');
  H.push({titre,plans:lignes.map((ligne,i)=>{
    const [texte,...roles]=ligne.split('|'),p={l:L.includes(lieu)?lieu:'ville',v:n+1,c:i==0?'haut':i==lignes.length-1?'fin':i%2?'large':'gros'};
    roles.forEach(r=>{const [qui,brut,objet]=r.replace('se penche','se_penche').split(' '),fin=brut.replace('_',' ')+(objet?':'+objet:'');
      if(qui==='*')p.f=(p.c==='gros'?8:16)+':'+fin;else(p.a=p.a||[]).push(qui+':'+fin)});
    const cites=[[/\bmaire\b/i,'maire','surpris'],[/facteur/i,'facteur','surpris'],[/boulanger(?!ie)/i,'boulanger','surpris'],[/mamie/i,'mamie','sourit'],[/voisin|jardinier/i,'jardinier','attend'],[/(^|[\s,:])(je|j’|moi|me|mon|ma)([\s’]|$)/i,'moi','surpris']];
    cites.forEach(([re,nom,geste])=>{if(re.test(texte)&&(p.a||[]).length<2&&!(p.a||[]).some(x=>x.startsWith(nom+':')))(p.a=p.a||[]).push(nom+':'+geste)});
    if(p.c!=='haut'&&p.c!=='fin'&&(!p.a||p.a.length>1))p.c='large';
    if(titre==='La lune en panne'&&i!==4&&i!==5)p.nuit=1;
    p.t=titre;return[texte,p]})})});
})();


