import { ActivityBarChartComponent } from "./components/ActivityBarChartComponent/ActivityBarChartComponent.jsx";
import { StatHeaderComponent } from "../StatHeaderComponent/StatHeaderComponent.jsx";

import cardStyle from "../../StatisticPage.module.scss"

export const ActivityCardComponent = ({ data }) => {
    return (
        <div className={cardStyle.card}>
            <StatHeaderComponent titel={"Ігрова активність"} badge={"yearToggle"}/>

            <ActivityBarChartComponent data={data}/>
        </div>
    )
};