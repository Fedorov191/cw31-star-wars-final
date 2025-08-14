
import japan from '../../images/swcj25-badge-art-01-featured_9e32eb7e.jpeg'
import japan1 from '../../images/swcj-badgeart-detail-vader-helmet_9f27bc67.jpeg'
import japan2 from '../../images/swcj-badgeart-detail-armor-weapons_34dd55e9.jpeg'
import japan3 from '../../images/swcj-badgeart-detail-moon-flowers_e8af9b67.jpeg'

import style from './starWars.module.css'

const StarWars = () => {
    return (
        <div className={style.swContainer}>
            <img className={style["jap_main_pic"]} src={japan} alt=""/>
            <p className={(style.par)}>
                Meet the artist, TAKUMI, and get a sneak peek of the first five characters: Ahsoka, Darth Vader, Luke
                Skywalker, Yoda, and the Mandalorian and Grogu
            </p>
            <p className={style.par}>
                TAKUMI sees many influences of Japanese culture in both the storytelling and aesthetic of Star Wars,
                citing the connection between samurai and Jedi or the references to Jidai-geki (period dramas) and Akira
                Kurosawa. His favorite scene demonstrating this cultural bond is the final battle between Qui-Gon Jinn
                and Darth Maul in Star Wars: The Phantom Menace, when the Jedi meditates behind the laser barrier before
                re-engaging the Sith Lord. “It reminded me of Bushido,” he says, “where it’s not just about the combat
                skills but also about mental discipline, moral code, and integrity.
            </p>
            <div className={style.galContainer}>
                <img className={style.imgSwGal} src={japan1} alt=""/>
                <img className={style.imgSwGal} src={japan2} alt=""/>
                <img className={style.imgSwGal} src={japan3} alt=""/>
            </div>
        </div>

    );
};

export default StarWars;