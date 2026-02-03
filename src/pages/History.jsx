
import "../style/history.scss";

import antoineCleopatreImg from "../assets/marc-antoine-cleopatre.jpg";
import louispasteurImg from "../assets/louis-pasteur.jpg";

const History = () => {
    return (
        <div>
            <main >
                <section className="part-zero-history">
                    <h2>
                        LES MYSTERES DU VINAIGRE
                    </h2>
                    <div className="separator"></div>
                    <p>
                        Pour mieux comprendre l’évolution du vinaigre à travers les siècles, nous vous proposons une présentation chronologique de son histoire.
                    </p>
                </section>

                <section className="part-one-history">
                    <h2>
                        Le vinaigre dans l’Histoire
                    </h2>
                    <div className="separator"></div>
                    <h3>
                        Le blanchiment des <strong>fausses accusations</strong>
                    </h3>

                    <p>
                        Dans les sociétés, comme la nôtre, issues des civilisations judéo-chrétiennes, le vinaigre souffre injustement d’une mauvaise image gravée dans l’inconscient collectif, suite à une erreur historique,. Sa belle origine qui en est le <strong>"vin"</strong> a disparu sous la laideur de l’<strong>"aigre"</strong>. Seule l’impression violente d’agression acide demeure. Il n’existe plus qu’à assimiler tous les vinaigres au mauvais vin et au vinaigre ménager d’alcool blanc industriel.. 
                    </p>

                    <p>
                        Il n’en était pas ainsi dans l’Antiquité. L’humanité utilisait le vinaigre aux fins bénéfiques les plus diverses, dès 5000 av. J.C. à Babylone, puis en Egypte et enfin en Chine. Dans l’<strong>Antiquité gréco-romaine</strong>, le vinaigre était reconnu pour ses <strong>qualités médicales et désaltérantes</strong>. La Bible, dès -1150 av. J.C., rapporte ses utilisations alimentaire et symbolique, ainsi que son efficacité dans la dissolution de blocs de calcaire par des soldats, avant Hannibal qui s’ouvrira ainsi un passage à travers les Alpes. 
                    </p>

                    <p>
                        Pline nous rapporte que pour impressionner son amant Antoine, Cléopâtre lui affirma qu’elle allait consommer seule, au second service, pour 10 000 000 de sesterces, environ 7 600 000 € !!!. Elle se fit apporter en fin de ce repas un vase rempli de vinaigre dans lequel elle plongea <strong>l’une des deux plus grosses perles</strong> de grands rois d’Orient. Après dissolution elle avala le mélange. Il était dit que cela facilitait la digestion, mais à quel prix ! 
                    </p>
                    <div className="container-antoine-cleopatre">
                        <img src={antoineCleopatreImg} alt="Image représentant Cléopâtre et Marc Antoine"/>
                        <p><strong>Marc Antoine et Cléopâtre </strong></p>
                    </div>
                </section>

                <section className="part-two-history">
                    <p>
                        Les Romains, consommaient la <strong>"Posca"</strong>, eau coupée de vinaigre pour la désinfecter. Le vinaigre était ainsi réputé pour donner <strong>force et courage</strong> aux légionnaires romains qui en buvaient avant les batailles, comme plus tard pour les samouraïs japonais. 
                    </p>
                    <p>
                        Dans les Evangiles, le grand vin de Cana devint grand vinaigre quand il fut élevé sur la croix, dans la dernière boisson donnée à Jésus. De là provient la mauvaise image, d’une torture infligée au crucifié en lui faisant boire du vinaigre. C’était tout le contraire. Il ne s’agissait pas de vinaigre, mais de la « Posca » des légionnaires romains présents et donc d’un <strong>geste de compassion et de respect</strong>, à l’égard de celui qui allait mourir, par le don d’un produit de valeur réservé aux combattants.
                    </p>
                    <p>
                        La science alchimique l’a toujours considéré comme <strong>le grand agent de la transmutation</strong>. La Corporation des Maîtres Vinaigriers apparue au XIV° siècle à Orléans, a moralisé la profession et bénéficié d’un monopole royal de production.
                    </p>

                    <h2>
                        Les découvertes scientifiques
                    </h2>
                    <div className="separator"></div>
                    <h3>
                        La fin des fausses croyances
                    </h3>

                    <p>
                         Au XXI° siècle il est encore communément cru que le vinaigre nait de la masse gélatineuse située au fond du récipient, appelée faussement « mère » et transmise précieusement après partage à ses héritiers, car sans elle il ne pourrait pas y avoir de vinaigre. En 1822, le scientifique, botaniste et mycologue sud-africain, <strong>Christiaan Hendrik Persoon</strong>, reprend les idées de Fabroni et de Chaptal, qui attribuent la production de vinaigre au voile qui se forme à la surface du vin laissé à l’air libre.  Croyant être en présence d’un champignon, il lui donne le nom de <strong>Mycoderma Acéti</strong>. 
                    </p>
                    <div className="container-text-louis-pasteur">
                        <div className="container-louis-pasteur">
                            <img src={louispasteurImg} alt="Portrait de Louis Pasteur"></img>
                            <p><strong>Louis Pasteur</strong></p>
                        </div>
                        <div className="container-p-louis-pasteur">
                            <p>
                                Puis est venu Louis Pasteur. Il démontre en 1864 que le vinaigre est soumis à 4 agents indispensables. Il provient de l’oxydation de l’alcool par l’oxygène de l’air sous l’action d’un ferment appelé aujourd’hui bactérie Acétobacter, d’un millième de millimètre (contrairement aux défenseurs de la génération spontanée), qui trouve naturellement une nourriture sucrée et azotée dans le vin et aime une température de 15°C à 35°C. 
                            </p>
                            <p>
                                Ainsi vint le temps des illusions perdues, lorsqu’il démontrera que la soi-disant « mère » était inerte, cimetière des cadavres des bactéries productrices du vinaigre. La « vraie mère » consiste dans un voile de couleurs variables flottant à la surface du liquide alcoolisé, formé par les bactéries vivantes en plein travail de production de vinaigre.
                            </p>
                            <p>
                                Il ne faut pas confondre <strong>la mère</strong> et <strong>la lie du vinaigre</strong>, matière collée aux parois, dont certains vinaigriers extraient un produit remarquable.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="part-three-history">
                    <h2>
                        Le pouvoir gastronomique des vinaigres traditionnels
                    </h2>
                    <div className="separator"></div>

                    <p>
                        Aujourd’hui dans toutes nos régions, les grands vinaigres de vin, cidre, bière, jus de fruits fermentés divers, nous invitent à les connaître. Chaque jour nous découvrons l’intérêt d’associer tel ou tel vinaigre à tel ou tel plat. La variété doit être défendue et le consommateur doit avoir envie de choisir un bon vinaigre bénéfique <strong>au goût et à la santé</strong>. Nous vous proposerons des recettes provenant de grands chefs cuisiniers, par leurs Maitres Vinaigriers.
                    </p>

                    <p>
                        On doit le choisir comme on le fait avec un bon vin en l’associant à un plat, de sa préparation  à sa cuisson jusqu’à  son utilisation à table. Le vinaigre constitue un <strong>exhausteur de goût naturel</strong>. Le terroir, la pluie et le soleil font grandir les plantes fruitières et pousser leurs feuilles. Les outils utilisés, la science et le labeur humain, soutenus par le vent qui assainit et transporte les micro-organismes, donnent le fruit et l(enrichissent en sucre. Viendra le moment pour le Maître Vinaigrier de laisser le temps à la bactérie Acétobacter, de parfaire la transmutation en vinaigre.
                    </p>
                    

                    
                    <img></img>


                    <p>
                        La plupart des vinaigreries artisanales françaises utilise la <strong>méthode traditionnelle</strong> et naturelle dite d’Orléans dite par certains « passive » : une barrique non bouchée, du vin, de l’air, de la chaleur naturelle, des bactéries …partout et du <strong>temps laissé au temps</strong>. Cette méthode prend le temps, car le contact se limite à sa surface égale au diamètre de la barrique. Elle est aussi utilisée en Asie, en Chine et au Japon. Par ailleurs, Pasteur a inventé un perfectionnement de la <strong>méthode Orléanaise</strong>, qui n’en modifie pas les qualités organoleptiques. 
                    </p>
                    <p>
                        On utilise de larges cuves plates, peu profondes, couvertes pour éviter les pertes par évaporation, dans lesquelles on introduit (produit issu d’une fermentation) ou l’on prélève (liquide acétifié) la solution par la partie inférieure. La faible épaisseur du liquide favorise son aération et permet à la bactérie introduite par ensemencement d’agir plus rapidement. Deux ouvertures latérales assurent la circulation de l’air. La température la plus favorable va de 15 à 20°C, le vinaigre est ainsi d’aussi bonne qualité que celui obtenu à partir du <strong>procédé d’Orléans</strong>. Lorsque le liquide a atteint le degré d’acidité désiré, on arrête l’opération et les cuves, complètement nettoyées, sont remises au travail. On évite ainsi le développement des anguillules, qui, dans les vinaigreries d’Orléans, entravent ou arrêtent complètement l’acétification. Enfin on peut acétifier, par ce procédé, de l’alcool étendu aussi bien que du vin. 
                    </p>

                    <p>
                        Certains utilisent une <strong>méthode dite « Allemande »</strong>, trois fois plus rapide, qu’ils disent active et qui serait utilisée en Allemagne, Pays Baltes et Europe Centrale, dans un appareil constitué de deux réservoirs superposés pour accélérer la transformation en vinaigre. On verse dans le réservoir supérieur, à travers une épaisseur de copeaux de hêtre, un produit sucré et alcoolisé qui profite des micro bulles d’oxygène qui s’y trouvent et s’écoule transformé en vinaigre dans le réservoir inférieur. En Afrique du Nord et au Liban, les copeaux seraient remplacés par des pois chiches secs. On pourrait aussi utiliser des billes en terre cuite.
                    </p>

                    <p>
                        Il faut savoir que pour la plupart, les industriels, et malheureusement  des artisans, utilisent la méthode excessivement accélérée, de <strong>la fermentation immergée</strong>, en recourant à un acétateur. L’apport d’oxygène est réalisé par injection à la base d’une grande cuve, de milliards de bulles d’air, les plus petites possibles. Ce vinaigre peut ainsi être produit en moins de 36 heures, alors que la méthode orléanaise exige plusieurs mois.
                    </p>

                    <p>
                        Ainsi, faut-il se méfier du label bio (= vie, nature) qui peut cacher des pratiques industrielles par un  artisan. Il suffit d’acheter du vin ou des fruits bio, d’en mettre 200 litres de jus dans un acétateur et d’en obtenir 200 litres de vinaigres bio 36 heures plus tard. 
                    </p>

                    <p>
                        En conclusion, soyez prudents en faisant confiance aux Maîtres Vinaigriers qui présenteront en leur boutique l’affiche nominative, portant l’année en cours, indiquant qu’ils ont pris l’engagement suivant : 
                    </p>

                    <h2>
                        Pour l’élaboration naturelle et traditionnelle du vinaigre :
                    </h2>

                    <div className="separator"></div>

                    <ul>
                    <li>
                        <strong>Utilisation exclusive de la méthode orléanaise</strong> avec fermentation,
                        sans procédé non naturel.
                    </li>
                    <li>
                        <strong>Exclusion de l’utilisation de tout autre procédé</strong> : acétateur,
                        cuve close réfrigérée et oxygénée, etc.
                    </li>
                    </ul>

                    <p>
                        Pour l’aromatisation du vinaigre : utilisation exclusive de la plante, de la fleur ou du fruit.
                    </p>


                </section>

            </main>
        </div>
    );

}

export default History;