import {useEffect, useState} from "react";
import {getInfo} from "../../utils/tools.ts";
import {baseUrl} from "../../utils/constants.ts";


const ContactFunc = () => {
   const [planets, setPlanets] = useState<Array<string>>([])

    useEffect(() => {
        const curr = localStorage.getItem('planets')
        if(curr) setPlanets(JSON.parse(curr)) ;
        else {
            getInfo(baseUrl + "/planets").then((data) => {
                const info = data as Record<string, string>[];
                const planets = info.map(item => item.name);
                setPlanets(planets);
                localStorage.setItem('planets', JSON.stringify(planets))
                localStorage.setItem('timestamp', new Date().getTime().toString())
            })
                .catch(() => setPlanets([]))
        }
    }, []);

    return (
        <div className="container_cont">
            {planets.length > 1 &&
                <form className={"contact_form"}>
                    <label htmlFor="fname">First Name</label>
                    <input type="text" id="fname" name="firstname" placeholder="Your name.."/>

                    <label htmlFor="lname">Last Name</label>
                    <input type="text" id="lname" name="lastname" placeholder="Your last name.."/>

                    <label htmlFor="planets">Planet</label>
                    <select id="planets" name="planets">
                        {planets.map(planet =>
                            <option key={planet} value={planet}>{planet}</option>)}
                    </select>

                    <label htmlFor="subject">Subject</label>
                    <textarea id="subject" name="subject" placeholder="Write something.."
                    ></textarea>

                    <button type="submit" className={'submit-btn'}>Submit</button>

                </form>
            }
            {planets.length === 0 &&
                <h3>{planets[0]}</h3>}

        </div>

    );
};

export default ContactFunc;