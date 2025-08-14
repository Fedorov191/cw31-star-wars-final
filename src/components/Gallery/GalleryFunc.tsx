import {useContext, useState} from "react";
import type {HeroInfo} from "../../utils/sw-types";
import Friend from "../Friend.tsx";
import info from "../../config/sw-config.json";
import {useNavigate} from "react-router-dom";
import {SWContext} from "../../utils/SWContext.ts";

export const friends = info.friends

const GalleryFunc = () => {

    const [friend, setFriend] = useState<HeroInfo|null>(null)
    const navigate = useNavigate();
    const {mainHero, setSelectedFriend} = useContext(SWContext);
    const chooseFriend = (choosen:HeroInfo) => {
        setFriend((prev: never) => prev? null : choosen)
    };

    const btnClick = (friend:HeroInfo)=> {
        setSelectedFriend(friend);
        navigate(`/home/${friend.id}`)
    };

    return (
        <section className="right">
            <h3>Dream Team</h3>
            <div className="gallery">
                {(friend &&
                        <Friend friend={friend} chooseFriend={chooseFriend} size={'big'}/>
                    ) ||
                    info.friends.filter(item => item.id !== mainHero).map((item: HeroInfo, index) =>
                        <Friend key={item.id} friend={item} chooseFriend={btnClick} index={index}
                        />
                    )
                }
            </div>
        </section>
    );
};

export default GalleryFunc;