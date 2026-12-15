const levels = ['A2','B1','B2']
const descriptions = ['Желания, советы и первые формы','Сомнения, чувства и цели','Оттенки смысла и согласование времён']
const rows = s => s.trim().split('\n').map(line => line.split('|'))
const persons = ['je','tu','il','nous','vous','ils']
const tables = [
`parler parle parles parle parlions parliez parlent
finir finisse finisses finisse finissions finissiez finissent
prendre prenne prennes prenne prenions preniez prennent
venir vienne viennes vienne venions veniez viennent
boire boive boives boive buvions buviez boivent
être sois sois soit soyons soyez soient
avoir aie aies ait ayons ayez aient
aller aille ailles aille allions alliez aillent
faire fasse fasses fasse fassions fassiez fassent`,
`pouvoir puisse puisses puisse puissions puissiez puissent
savoir sache saches sache sachions sachiez sachent
vouloir veuille veuilles veuille voulions vouliez veuillent
devoir doive doives doive devions deviez doivent
voir voie voies voie voyions voyiez voient
croire croie croies croie croyions croyiez croient`,
`valoir vaille vailles vaille valions valiez vaillent
falloir — — faille — — —
pleuvoir — — pleuve — — —`]
const rules = [
`После il faut que (нужно), je veux que (хочу), j’aimerais que (хотелось бы), il vaut mieux que (лучше бы) ставьте subjonctif. Так же выражают чувства и оценку с je suis content que, je suis triste que, c’est dommage que.
Il faut que tu partes. — Тебе нужно уехать.
J’aimerais que vous m’aidiez. — Я хотел бы, чтобы вы мне помогли.
Il vaut mieux que nous partions tôt. — Нам лучше уехать пораньше.
Je suis content que tu sois là. — Я рад, что ты здесь.
Если хотите сами что-то сделать, используйте инфинитив. Сравните Je veux partir (хочу уехать) и Je veux que tu partes (хочу, чтобы ты уехал).
В утверждениях после je pense que, je crois que, je sais que, je suis sûr que и j’espère que нужен indicatif. J’espère que tu viendras. — Надеюсь, ты придёшь.`,
`Воля и просьба (exiger, demander, souhaiter, avoir envie, avoir besoin + que), необходимость (il faut que, il est nécessaire / indispensable / important / utile que) требуют subjonctif.
Так же выражают чувства и оценку с être heureux / content / triste / surpris / déçu que, regretter que, craindre que, avoir peur que, c’est dommage / incroyable / scandaleux que.
Уверенность и вероятность в утверждении → indicatif (je crois que, je pense que, je sais que, je suis sûr que, il est certain que, il est probable que, il me semble que, j’espère que).
Сомнение и возможность → subjonctif (je doute que, il est possible que, il se peut que, il est peu probable que). При отрицании мнения или вопросе с инверсией так часто подчёркивают сомнение.
Penses-tu qu’elle vienne ? — Ты думаешь, она придёт?
Je ne crois pas qu’il soit prêt. — Не думаю, что он готов.
Ставьте subjonctif после pour que, afin que (цель), avant que, jusqu’à ce que (время), à condition que (условие), sans que, bien que (хотя). Если действует тот же человек, используйте pour, avant de, sans с инфинитивом.
Je regrette de partir. — Мне жаль уезжать.
Je regrette que tu partes. — Мне жаль, что ты уезжаешь.
Для уже совершившегося действия возьмите avoir или être в subjonctif présent и participe passé.
Je suis content que tu aies réussi. — Я рад, что у тебя получилось.`,
`При главном глаголе в настоящем или будущем используйте subjonctif présent для одновременного или будущего действия, passé для предшествующего или завершённого к сроку. В passé ставьте avoir или être в subjonctif и добавляйте participe passé. С être учитывайте род и число (elles soient arrivées). У местоименных глаголов проверьте роль se (elles se soient amusées, но elles se soient parlé).
Il faudrait que nous ayons fini avant ce soir. — Нужно, чтобы к вечеру мы уже закончили.
После il vaut mieux que, il suffit que, il importe que, il est temps que, il est normal que нужен subjonctif. Он же обычен с douter que, nier que, il semble que. После se douter que, il paraît que и il me semble que выбирайте indicatif.
Je me doute qu’il est là. — Я догадываюсь, что он здесь.
Je doute qu’il soit là. — Сомневаюсь, что он здесь.
Союзы с subjonctif выражают цель или опасение (afin que, pour que, de peur que, de crainte que), время (avant que, jusqu’à ce que, en attendant que), условие (à condition que, pourvu que, à moins que), уступку (bien que, quoique). После sans que тоже нужен subjonctif. После même si и après que выбирайте indicatif. При одном исполнителе возможны pour, sans, avant de с инфинитивом.
После craindre que, avant que, à moins que факультативное ne explétif ничего не отрицает. Отличайте ne… pas (не) от ne… que (только).
Je crains qu’il ne vienne. — Боюсь, что он придёт.
Обобщение с où que, qui que, quoi que и quel que требует subjonctif. Согласуйте quel с существительным.
Quelles que soient vos raisons, je vous écoute. — Какими бы ни были ваши причины, я вас слушаю.
При поиске по желаемому признаку или субъективной оценке возможен subjonctif.
Je cherche quelqu’un qui sache lire cette carte. — Ищу того, кто сумеет прочитать эту карту.
C’est le plus beau film que j’aie vu. — Это самый красивый фильм, который я видел.
Самостоятельно встречаются Qu’il entre ! (Пусть войдёт!), Vive la République ! (Да здравствует республика!), que je sache (насколько я знаю), coûte que coûte (любой ценой). В литературе достаточно узнавать qu’il fût (imparfait) и qu’il eût fini (plus-que-parfait).`]
// Выражение, пример, пояснение. Знак + отмечает subjonctif.
const triggers = [
rows(`+Il faut que|Il faut que tu ouvres la porte.|Это необходимость.
Je pense que|Je pense que tu as raison.|Мнение высказано утвердительно.
+Je veux que|Je veux que tu viennes.|Желание касается другого человека.
J’espère que|J’espère que tu viendras.|После j’espère que нужен indicatif.
Je sais que|Je sais que tu es là.|Говорящий уверен в факте.
+Il vaut mieux que|Il vaut mieux que nous partions.|Это совет.
Je crois que|Je crois que tu as faim.|Это утвердительное мнение.
+C’est dommage que|C’est dommage que tu partes.|Это эмоциональная оценка.
+Je suis content que|Je suis content que tu sois là.|Говорящий выражает радость.
Je veux + действие самого говорящего|Je veux partir.|При том же подлежащем после vouloir нужен инфинитив.`),
rows(`Il est probable que|Il est probable qu’il viendra.|Вероятность здесь выражена с indicatif.
+Je doute que|Je doute qu’il vienne.|Это прямое сомнение.
+Il se peut que|Il se peut qu’il pleuve.|Речь о возможности.
Je suis sûr que|Je suis sûr que tout ira bien.|Это уверенность.
+Bien que|Bien qu’il soit tard, je reste.|Это союз уступки с subjonctif.
Il me semble que|Il me semble que tu as raison.|Здесь передано личное мнение в утвердительной форме.
+Pour que|Je reste pour que tu puisses dormir.|Цель касается другого лица.
Avant de|Je lis avant de dormir.|Перед действием того же лица стоит de и инфинитив.
+Je regrette que|Je regrette que tu partes.|Это сожаление.
+Il est peu probable que|Il est peu probable qu’il neige.|Малая вероятность сближается с сомнением.`),
rows(`Je me doute que|Je me doute qu’il sait tout.|Se douter означает «догадываться».
+Je doute que|Je doute qu’il sache tout.|Douter выражает сомнение.
Il paraît que|Il paraît que le chat dort.|Передаётся сообщение о факте.
+À moins que|Je pars à moins qu’il ne pleuve.|Это условие со значением «если только не».
Même si|Même si tu es prêt, attends.|После même si ставится indicatif.
+Quoi que|Quoi que tu fasses, je reste.|Значение «что бы ни».
Il me semble que|Il me semble que tout va bien.|Личное мнение выражено утвердительно.
+En attendant que|Je lis en attendant que tu reviennes.|Ожидаемое событие после этого союза требует subjonctif.
+Pourvu que|Pourvu que le train arrive !|Это пожелание.
Sans + действие того же лица|Il part sans payer.|После sans здесь нужен инфинитив.`)]
// Основа, окончание и отвлекающая основа.
const forms = [
rows(`parler|tu|parl|es|parle
finir|il|finiss|e|fin
prendre|nous|pren|ions|prenn
venir|vous|ven|iez|vienn
boire|ils|boiv|ent|buv
faire|je|fass|e|fais
aller|nous|all|ions|aill
prendre|je|prenn|e|pren
venir|je|vienn|e|ven
boire|nous|buv|ions|boiv`),
rows(`pouvoir|je|puiss|e|pouv
savoir|je|sach|e|sav
vouloir|nous|voul|ions|veuill
devoir|vous|dev|iez|doiv
voir|nous|voy|ions|voi
croire|je|croi|e|croy
vouloir|je|veuill|e|voul
devoir|ils|doiv|ent|dev
voir|je|voi|e|voy
croire|nous|croy|ions|croi`),
rows(`valoir|il|vaill|e|val
falloir|il|faill|e|fall
pleuvoir|il|pleuv|e|pleu
recevoir|ils|reçoiv|ent|recev
recevoir|nous|recev|ions|reçoiv
savoir|vous|sach|iez|sav
vouloir|vous|voul|iez|veuill
faire|nous|fass|ions|fais
pouvoir|ils|puiss|ent|pouv
valoir|ce vieux tableau|vaill|e|val`)]
const errors = [
rows(`Le chat veut que je * son serveur.|suis|sois|Être с je даёт sois.
Il faut que j’* trois mains pour ce gâteau.|ai|aie|У avoir с je форма aie.
Le chat veut que j’* au marché pour lui.|vais|aille|Aller с je даёт aille.
Il faut que nous * plus rapides que la pizza.|sommes|soyons|Être с nous даёт soyons.
Je crois que le frigo * faim.|ait|a|Утвердительное croire que требует indicatif.
Il faut que le chat * un passeport.|a|ait|У avoir с il форма ait.
J’espère que le canapé * plus bavard demain.|soit|sera|После j’espère que нужен indicatif, здесь futur simple.
Le chien veut que tu * ses devoirs.|fais|fasses|После veut que у faire основа fass-.`),
rows(`Je doute que le poisson * danser.|peut|puisse|После doute que нужен subjonctif от pouvoir.
Il est probable que le chat * maire demain.|soit|sera|Вероятность с il est probable que требует indicatif.
Le chat est triste que nous ne * pas partager la dernière frite.|veuillions|voulions|У vouloir с nous основа voul-.
Je suis désolé * en retard à mon propre anniversaire.|que je sois|d’être|При том же подлежащем: être désolé de + инфинитив.
Le chat exige que vous * sur le tapis.|dormez|dormiez|После требования нужен subjonctif с окончанием -iez.
Je suis ravi que le chien * son examen hier.|a réussi|ait réussi|Радость по поводу завершённого действия требует subjonctif passé.
Il me semble que ma soupe * trop vite.|refroidisse|refroidit|В этом утверждении нужен indicatif.
Bien que nous * cuisiner, le chat commande une pizza.|savons|sachions|После bien que у savoir основа sach-.`),
rows(`Quelles que * ses excuses, le chat doit payer.|soit|soient|Excuses во множественном числе.
Même si le frigo * vide, il chante.|soit|est|Même si требует indicatif.
Je crains que le chat * mon avocat.|ne devient|ne devienne|После craindre нужен subjonctif, а ne здесь не отрицает действие.
Je suis surpris que les tortues * avant nous hier.|soient arrivés|soient arrivées|С être причастие согласуется с tortues.
Quoi que vous *, le perroquet répète tout.|direz|disiez|После quoi que нужен subjonctif от dire.
Je me doute que le chien * mon code secret.|connaisse|connaît|Se douter выражает догадку с indicatif.
Il est temps que la cafetière * des vacances.|prend|prenne|Il est temps que требует subjonctif.
Je suis ravi que les chats * hier au musée.|se soient amusé|se soient amusés|У s’amuser причастие согласуется с подлежащим (les chats → amusés).`)]
const letters = [
`Salut ! Pour notre voyage, je veux [partir|pars|После veux при том же подлежащем нужен инфинитив.] tôt. Je pense que tu [as|aies|Утвердительное мнение требует indicatif.] déjà ton billet. Il faut que tu [prennes|prends|После il faut que у prendre основа prenn- и окончание -es.] ton passeport. Il vaut mieux que nous [allions|allons|Совет требует subjonctif от aller.] à la gare en bus. J’aimerais que vous [fassiez|faites|После просьбы у faire основа fass-.] les courses avant le départ. Je sais que le café [est|soit|Это известный факт.] fermé le matin. Je veux que tout le monde [ait|a|После желания с другим подлежащим нужна форма ait.] de quoi manger. Je suis content que tu [sois|es|Эмоция требует subjonctif.] du voyage ! J’espère que le train [sera|soit|После j’espère que подходит futur simple.] à l’heure. Il faut que nous [finissions|finissons|С nous добавьте -ions к finiss-.] nos valises ce soir. À demain !`,
`Bonjour à tous ! Je souhaite que notre jardin [devienne|devient|Это пожелание.] un lieu de rencontre. Il est indispensable que nous [fassions|faisons|Необходимость требует subjonctif.] un plan. Je doute que la mairie [puisse|peut|После сомнения нужна форма puisse.] tout financer. Il est probable que les voisins [seront|soient|После il est probable que нужен indicatif.] disponibles samedi. Je suis heureuse que vous [ayez reçu|avez reçu|Радость по поводу уже полученного письма требует passé.] mon message hier. Avant de [commencer|commencez|С тем же исполнителем нужен инфинитив.], je voudrais que chacun [choisisse|choisit|Желание относится к другому лицу.] une tâche. Bien que le terrain [soit|est|Уступка с bien que требует subjonctif.] petit, on peut y installer deux bancs pour que les enfants [puissent|peuvent|Цель с pour que требует subjonctif.] se reposer. Je pense que nous [avons|ayons|Утвердительное мнение требует indicatif.] assez de bois. Attendons jusqu’à ce que le gardien [ouvre|ouvrira|После jusqu’à ce que нужен subjonctif.] le portail. J’espère que tout [ira|aille|После j’espère que нужен indicatif.] bien !`,
`Madame, Monsieur, je vous écris au sujet de la nouvelle bibliothèque de notre quartier. Bien que le bâtiment [soit|est|Bien que вводит уступку с subjonctif.] magnifique, plusieurs lecteurs ont déjà signalé des difficultés. Je suis déçue que la direction [ait supprimé|a supprimé|Сожаление касается уже принятого решения.] les horaires du soir dès la première semaine. Il me semble que cette décision [est|soit|Это личное мнение в утвердительной форме.] particulièrement injuste pour les personnes qui travaillent loin du centre et rentrent tard chez elles.
Je me doute que vous [avez|ayez|Se douter передаёт догадку.] un budget limité. Pourtant, je doute que la fermeture à dix-sept heures [permette|permet|Сомнение требует subjonctif.] de réaliser des économies importantes. Avant de [modifier|modifiez|После avant de нужен инфинитив.] le règlement, pourquoi ne pas consulter les habitants ? Il suffit que chaque lecteur [reçoive|reçoit|Il suffit que требует subjonctif.] un court questionnaire pour que nous [puissions|pouvons|Это цель с другим действующим лицом.] comparer les besoins des familles, des étudiants et des retraités.
Je crains que les jeunes [ne perdent|ne perdront|Выразите опасение, что молодёжь потеряет привычку. Здесь ne не отрицает действие.] l’habitude de lire si les portes restent fermées après les cours. Même si votre équipe [fait|fasse|После même si нужен indicatif.] déjà beaucoup, il importe que nous [trouvions|trouvons|После il importe que нужен subjonctif.] ensemble une solution durable. Quelles que [soient|soit|Согласуйте с contraintes.] les contraintes, nous pourrions ouvrir deux soirs par semaine à titre expérimental pendant trois mois. À la fin de cette période, un bilan public donnerait à chacun une idée précise du nombre de visites et du coût réel de cette expérience.
Je suis heureuse que plusieurs associations [aient proposé|ont proposé|Радость относится к уже сделанному предложению.] leur aide lors de la réunion de mardi dernier. Elles sont prêtes à accueillir les visiteurs en attendant que la mairie [recrute|recrutera|После en attendant que нужен subjonctif.] du personnel. J’espère que vous [accepterez|acceptiez|После j’espère que нужен indicatif.] de discuter de cette idée avec nous lors du prochain conseil de quartier. Je vous remercie de votre attention et reste à votre disposition pour organiser une rencontre.`]
const translations = [
rows(`Я хочу уехать.|Je veux partir.|Je veux pars.|После veux нужен инфинитив.
Тебе нужно взять билет.|Il faut que tu prennes ton billet.|Il faut que tu prends ton billet.|После il faut que нужна форма prennes.
Думаю, вы правы. (vous)|Je pense que vous avez raison.|Je pense que vous ayez raison.|Утвердительное мнение требует indicatif.
Я рад, что ты здесь.|Je suis content que tu sois là.|Je suis content que tu es là.|После выражения радости нужен subjonctif.`),
rows(`Сомневаюсь, что он сможет прийти.|Je doute qu’il puisse venir.|Je doute qu’il peut venir.|Сомнение требует subjonctif.
Я остаюсь, чтобы вы могли отдохнуть.|Je reste pour que vous puissiez vous reposer.|Je reste pour que vous pouvez vous reposer.|У действий разные исполнители, цель выражается через pour que.
Мне жаль, что она уехала.|Je regrette qu’elle soit partie.|Je regrette qu’elle soit parti.|С être согласуйте причастие с elle.
Хотя уже поздно, мы остаёмся.|Bien qu’il soit tard, nous restons.|Bien qu’il est tard, nous restons.|После bien que нужен subjonctif.`),
rows(`Хотя он устал, он работает.|Bien qu’il soit fatigué, il travaille.|Bien qu’il est fatigué, il travaille.|После bien que нужен subjonctif.
Уходите, пока не поздно. Используйте ne explétif.|Partez avant qu’il ne soit trop tard.|Partez avant qu’il ne sera trop tard.|После avant que нужен subjonctif.
Что бы вы ни делали, я останусь.|Quoi que vous fassiez, je resterai.|Quoique vous fassiez, je resterai.|В значении «что бы ни» пишите два слова.
Сомневаюсь, что они уже приехали.|Je doute qu’ils soient déjà arrivés.|Je doute qu’ils aient déjà arrivé.|Arriver спрягается с être.
Я разочарован тем, что они отказались.|Je suis déçu qu’ils aient refusé.|Je suis déçu qu’ils ont refusé.|Действие завершилось до реакции.
Это единственный человек, который может нам помочь. Выберите вариант с subjonctif.|C’est le seul qui puisse nous aider.|C’est le seul qui peut nous aider.|Вариант с puisse подчёркивает исключительность. Peut стоит в indicatif.`)]
const extra = [
[],
rows(`Je souhaite … plus tôt.|partir|pars|Тот же исполнитель, поэтому нужен инфинитив.
Je voudrais que tu … ici.|restes|rester|Желание относится к другому человеку.
Il est possible qu’il … demain.|vienne|viendra|Возможность требует subjonctif.
Je sais que vous … prêts.|êtes|soyez|Это известный факт.
Il sort sans … de bruit.|faire|fait|После sans нужен инфинитив.
Il se peut que nous … tort.|ayons|avons|Возможность выражается с subjonctif.`),
rows(`Je suis ravi qu’elle … mon colis hier. (recevoir)|ait reçu|a reçu|Завершённое действие после эмоции требует subjonctif passé.
Je regrette que tu … seul hier. (manger)|aies mangé|as mangé|После сожаления ставьте avoir в subjonctif.
Je doute qu’il … malade hier. (être)|ait été|soit été|У être вспомогательный глагол avoir.
Je suis surpris que vous … la réponse hier. (savoir)|ayez su|avez su|Форма passé для vous начинается с ayez.
Je suis ravi qu’elles … hier. (se baigner)|se soient baignées|se soient baigné|Согласуйте причастие с elles.
Je regrette qu’il … tout refaire hier. (falloir)|ait fallu|soit fallu|Безличный falloir образует passé с avoir.
Je suis désolé que tu … partir si tôt hier. (devoir)|aies dû|aies du|Причастие dû здесь пишется с циркумфлексом.
Lis-le ! → Il exige que tu … avant ce soir. (lire, passé)|l’aies lu|l’as lu|Прочтение должно завершиться к сроку.
Je crains qu’il ne parte.|ne explétif|отрицание|Говорящий боится отъезда.
Il ne lit que le soir.|ограничение|отрицание|Ne… que означает «только».
Il ne part pas.|отрицание|ne explétif|Ne… pas отрицает действие.`)]
const examples = [
['Il faut que tu parles au chat.','Je veux qu’il finisse sa soupe.','Il faut que nous prenions le train.','Je veux que vous veniez avec nous.','Il faut qu’ils boivent de l’eau.','Il faut que je fasse les courses.','Il vaut mieux que nous allions à pied.','Il faut que je prenne mon sac.','Tu veux que je vienne ?','Il faut que nous buvions de l’eau.'],
['Ouvre la porte pour que je puisse entrer.','Il faut que je sache la vérité.','Il suffit que nous voulions la même chose.','Je doute que vous deviez payer.','Allume la lumière pour que nous voyions mieux.','Tu veux que je croie cette histoire ?','Il suffit que je veuille sortir pour que le chat se cache.','Je doute qu’ils doivent partir.','Il faut que je voie ce film.','Il veut que nous croyions son histoire.'],
['Je doute qu’il vaille ce prix.','Je crains qu’il faille tout refaire.','Partons avant qu’il pleuve.','Je veux qu’ils reçoivent une réponse.','Il faut que nous recevions le colis demain.','Je veux que vous sachiez tout.','Je doute que vous vouliez rester.','Il faut que nous fassions une pause.','Je reste pour qu’ils puissent sortir.','Il faut que ce vieux tableau vaille au moins cent euros.']]
