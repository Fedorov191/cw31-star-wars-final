import {useEffect, useState} from "react";
import {getRandomIndex} from "../../utils/tools.ts";
import {baseUrl} from "../../utils/constants.ts";


const FarGalaxyFunc = () => {
   const initialInfo = {
       title: "",
       release_date: "",
       episode_id: 0,
       opening_crawl: "LOADING...."
   }
    const[info, setInfo] = useState(initialInfo);

    useEffect(() => {
        const ep = getRandomIndex(1, 5);
        (async () => {
            try {
                const response = await fetch(baseUrl + "films" + "/" + ep);
                if (!response.ok) throw "Bad request";
                const data = await response.json();
                localStorage.setItem('farGalaxy', JSON.stringify(data))
                setInfo( {
                    title: data.title,
                    release_date: data.release_date,
                    episode_id: data.episode_id,
                    opening_crawl: data.opening_crawl
                })
            } catch (e) {
                console.log(e)
            }
        })();

    }, []);
    useEffect(() => {
        return () => {
            localStorage.removeItem('farGalaxy')
        }
    }, []);
    return (
        <p className="farGalaxy">
            Title: <span>{info.title}</span><br/>
            Episode: <span>{info.episode_id}</span><br/>
            Release_date: <span>{info.release_date}</span><br/>
            <span>{info.opening_crawl}</span>
        </p>
    );
};

export default FarGalaxyFunc;