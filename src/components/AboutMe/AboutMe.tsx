import {Component} from "react";
import type {HeroInfo} from "../../utils/sw-types";
import {getInfo, getRandomIndex} from "../../utils/tools.ts";
import {baseUrl} from "../../utils/constants.ts";


class AboutMe extends Component<object, {heroInfo:HeroInfo}> {
    constructor(props:object) {
        super(props);
        this.state = {
            heroInfo: {
                message:"LOADING...........WAIT!"
            }
        }
    }
    async componentDidMount() {
        const randId = getRandomIndex(1, 70)
        try {
            const data = await getInfo(baseUrl + "/peoples/" + randId) as HeroInfo
            this.setState({heroInfo: data})
        } catch (e) {
             console.log(e)

            this.setState({heroInfo:{
                message: "Something went wrong!"
            }})
        }
    }

    render() {
        return (
            <div>
                {this.state.heroInfo.message &&
                    <p>{this.state.heroInfo.message}</p>
                 ||
                    Object.entries(this.state.heroInfo).filter(item => item[0]!="edited"&&item[0]!="created")
                        .map(item =>
                    <p>{item[0]}: {item[1]}</p>
                    )
                }
            </div>
        );
    }
}

export default AboutMe;