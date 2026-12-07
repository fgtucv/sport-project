import { Component } from "react";
import { MdOutlineTimer } from "react-icons/md";
import { CgTrophy } from "react-icons/cg";
import { StatHeaderComponent } from "../StatHeaderComponent/StatHeaderComponent.jsx";
import { BottomCardItemComponent } from "./components/BottomCardItemComponent/BottomCardItemComponent.jsx";

import cardStyle from "../../StatisticPage.module.scss";
import style from "./BottomCardComponent.module.scss";

export class BottomCardComponent extends Component {
    render() {
        const { type, data } = this.props;

        if (type === "time") {
            const dataArray = [data.fastestMatch, data.longestMatch]
            return (
                <article className={cardStyle.card}>
                    <StatHeaderComponent titel={"Час на корті"} Icon={MdOutlineTimer} />

                    <ul className={style.matchList}>
                        {
                            dataArray.map((match) => {
                                return <BottomCardItemComponent type={type} data={match} />
                            })
                        }
                    </ul>

                    <div className={style.averageTimeBlock}>
                        <span className={style.averageLabel}>Середній час</span>
                        <time className={style.averageTime}>14:57 <small>хв</small></time>
                    </div>
                </article>
            )
        } else if (type === "tournament") {
            return (
                <article className={cardStyle.card}>
                    <StatHeaderComponent titel={"Турніри"} Icon={CgTrophy} />

                    <ul className={style.tournamentList}>
                        {
                            data.map((tournament) => {
                                return <BottomCardItemComponent type={type} data={tournament} />
                            })
                        }
                    </ul>
                </article>
            )
        }
    }
}