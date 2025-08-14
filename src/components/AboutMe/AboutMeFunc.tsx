import {useContext, useEffect, useState} from "react";
import type {HeroInfo} from "../../utils/sw-types";
import {getInfo} from "../../utils/tools.ts";
import {baseUrl} from "../../utils/constants.ts";
import {SWContext} from "../../utils/SWContext.ts";


const AboutMeFunc = () => {

    const {selectedFriend} = useContext(SWContext);
    const [heroInfo, setHeroInfo] = useState<HeroInfo>({
        message:"LOADING...........WAIT!"
    })

    // useEffect(() => {
    //     const randId = getRandomIndex(1, 70)
    // const setHero = async (randId:number) => {
    //     try {
    //         const data = await getInfo(baseUrl + "/peoples/" + randId) as HeroInfo
    //         setHeroInfo(data) ;
    //     } catch (e) {
    //         console.log(e)
    //         setHeroInfo({message: "Something went wrong!"})
    //     }
    // }
    //     setHero(randId);
    // }, []);


    useEffect(() => {
        let cancelled = false;

        const load = async () => {
            try {

                const path = selectedFriend?.path || "peoples/1";
                const data = await getInfo(`${baseUrl}/${path}`) as HeroInfo;
                if (!cancelled) setHeroInfo(data);
            } catch (e) {
                if (!cancelled) setHeroInfo({message: "Something went wrong!"});
            }
        };

        setHeroInfo({message: "LOADING...........WAIT!"});
        load();
        return () => {
            cancelled = true;
        };
    }, [selectedFriend]);

    return (
        <div>
            {(heroInfo as any).message
                ? <p>{(heroInfo as any).message}</p>
                : Object.entries(heroInfo)
                    .filter(([k]) => k !== "edited" && k !== "created")
                    .map(([k, v]) => <p key={k}>{k}: {String(v)}</p>)
            }
        </div>
    );
};

export default AboutMeFunc;