import { Component } from "react";
import { StatHeaderComponent } from "../StatHeaderComponent/StatHeaderComponent.jsx";
import { StatListComponent } from "./components/StatListComponent/StatListComponent.jsx";
import { ChartColumn } from "lucide-react";
import { PieMatchesChartComponent } from "./components/PieMatchesChartComponent/PieMatchesChartComponent.jsx";

import style from "./GeneralStatCardComponent.module.scss";
import cardstyle from "../../StatisticPage.module.scss";

export class GeneralStatCardComponent extends Component {
    render() {
        const { data } = this.props;
        return (
            <article className={cardstyle.card}>
                <StatHeaderComponent titel={"Заголовок"} Icon={ChartColumn}/>

                <PieMatchesChartComponent data={data}/>

                <ul className={style.statsLegend}>
                    <li className={style.legendItem}>
                        <div className={style.legendLabelDiv}>
                            <span className={`${cardstyle.dot} ${cardstyle.winDot}`}></span>
                            <span className={style.legendLabel}>Перемоги</span>
                        </div>
                        <strong className={style.legendValue}>{data.wins}</strong>
                    </li>
                    <li className={style.legendItem}>
                        <div className={style.legendLabelDiv}>
                            <span className={`${cardstyle.dot} ${cardstyle.drawDot}`}></span>
                            <span className={style.legendLabel}>Нічії</span>
                        </div>
                        <strong className={style.legendValue}>{data.draws}</strong>
                    </li>
                    <li className={style.legendItem}>
                        <div className={style.legendLabelDiv}>
                            <span className={`${cardstyle.dot} ${cardstyle.lossDot}`}></span>
                            <span className={style.legendLabel}>Поразки</span>
                        </div>
                        <strong className={style.legendValue}>{data.losses}</strong>
                    </li>
                </ul>

                <StatListComponent data={data}/>
            </article>
        )
    }
}