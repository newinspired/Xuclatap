import "../style/evenement.scss";
import calgot from "../assets/calgot.webp";
import a3 from "../assets/a3.JPG";
import a4 from "../assets/a4.JPG";
import menu from "../assets/menu.JPG";



const Evenement = () => {
    return (
        <div className="container-information-evenement">
            <h2>Assemblée Générale</h2>
            <div className="separator"></div>

            <p>Chers Amis des Grands Vinaigres.</p>
            <p>Comme annoncé précédemment, nous vous proposons un nouveau <strong>« apéro tapas dinatoire » vendredi 11 décembre à 19 heures, chez les  Verriers de St André</strong>, au milieu de leurs créations,</p>
            <p>Pour ceux qui ne les connaissent pas, l’adresse est : Parc artisanal 15 66690 St André.</p>
            <p>Le <strong> menu, ci-joint</strong>, est composé de 6 tapas, chacune exhaustée par un vinaigre du Maître Vinaigrier, Sylvain Vivès, Vinaigrerie des Domaines à Corbère et accompagnée d’un vin surprise adapté, élaboré par Claude Oliver du Château du Mas Déu à Trouillas.</p>
            <img src={menu} alt="menu de l'apéro tapas dinatoire" className="image-menu" />
            <p>Il s’agit du 3 ème apéro dinatoire de l’année après celui au Casot de la Farga à Reynès (visite du musée de Céret), puis celui de Banyuls sur Mer au Domaine Tambour (en ouverture de la fête des vendanges).</p>
            <p>Chaque vinaigre sera dégusté, olfactivement et gustativement, préalablement à chaque tapa par notre procédé unique. Les papilles seront réveillées avant un nouveau vinaigre.
                <strong> Le prix a été fixé à 38 €</strong>, tapas, vinaigres, vins et service compris. Vous pouvez faire
                découvrir cette manifestation gastronomique à vos amis.
                <strong> La formule est limitée à 40 participants.</strong> Pour vous inscrire, dépêchez-vous de
                <strong>confirmer votre présence, avant le vendredi 4 décembre, à
                cxgrandsvinaigres@gmail.com</strong>
            </p>
            <div className="images-banquet">
                <img src={a3} alt="photo de l'apéro tapas dinatoire" className="image-banquet" />
                <img src={a4} alt="photo de l'apéro tapas dinatoire" className="image-banquet" />
            </div>
            <p>Nous préparons la suite des <strong>« apéros tapas dinatoires »</strong>  avec la <strong>Vinaigrerie Artisanale du Roussillon à Torreilles et celle de la Guinelle à Cosprons.</strong></p>
            <p>Nous vous invitons aussi à participer le <strong>mercredi 3 février 2027 à 19 heures
                (présence demandée à 18 h 30)</strong> à un <strong>Banquet de Gala</strong>, sur le thème du Repas
                Gastronomique des Français, exhausté par les Grands Vinaigres, au lycée hôtelier
                Christian Bourquin d’Argelès sur Mer, avec les compétences des élèves et de leurs
                Professeurs, celles de nos Maîtres Vinaigriers, des Toques Blanches du Roussillon
                Occitanie et la coordination par Christophe Barnèdes du restaurant le Casot de la
                Farga à Reynès, notre Chef et traiteur spécialiste des assemblages aux Grands
                Vinaigres.
            </p>
            <p>Nous initions aussi une ébauche d'action relative aux <strong>fermentations</strong>, avec un groupe d&#39;une quarantaine de fermenteurs français.</p>
            <div className="evenement-footer">
                <p>Cette année après le <strong>repas calçots de l’assemblée générale</strong> qui est devenu une tradition…</p>
                <img src={calgot} alt="calgot" className="image-banquet" />
                <p>…nous avons profité de deux <strong>apéros tapas dinatoires</strong>, l’un au Casot de la Farga à <strong>Reynès</strong> (visite du musée de Céret), le 18 juillet 2026.</p>
                <p>puis celui de <strong>Banyuls sur Mer au Domaine Tambour</strong> le 9 octobre 2026, en ouverture de la fête des vendanges.</p>
                <p>Notre grand <strong>Chapitre annuel, le 24 octobre 2026</strong>, nous a fait profiter dans le cloître de l’abbaye de ST Génis des Fontaines, d’une cérémonie théâtrale et comique suivie d’un grand Repas Gastronomique des Français exhausté aux Grands Vinaigres et partagé avec les confréries visiteuses.</p>
                <p>En voici le menu…que certains ont manqué et que d’autres gardent en souvenir.</p>
                <p>Nous préparons la suite des<strong>« apéros tapas dinatoires»</strong> avec la <strong>Vinaigrerie Artisanale du Roussillon à Torreilles et celle de la Guinelle à Cosprons.</strong></p>
                <p>Nous vous invitons aussi à participer le <strong>mercredi 3 février 2027 à 19 heures (présence demandée à 18 h 30) à un Banquet de Gala</strong>, sur le thème du Repas Gastronomique des Français, exhausté par les Grands Vinaigres, au lycée hôtelier Christian Bourquin d’Argelès sur Mer, avec les compétences des élèves et de leurs Professeurs, celles de nos Maîtres Vinaigriers, des Toques Blanches du Roussillon Occitanie et la coordination par Christophe Barnèdes du restaurant le Casot de la Farga à Reynès, notre Chef et traiteur spécialiste des assemblages aux Grands Vinaigres.</p>
                <p>Nous initions aussi une ébauche d'action relative aux fermentations, avec un groupe d'une quarantaine de fermenteurs français.</p>
            </div>

            <p><strong>Si nécessaire appelez ou laissez un message au : 06 70  09  89 14</strong></p>
            <p><strong>Confraternellement.</strong></p>
            <p><strong>Jean Luc Vicens</strong></p>


        </div>
    );
}

export default Evenement;

             