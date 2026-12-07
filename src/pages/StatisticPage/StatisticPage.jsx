// // components
// import { ContainerComponent } from "../../components/ContainerComponent/ContainerComponent.jsx";
// import { MainTitleComponent } from "../../components/MainTitleComponent/MainTitleComponent.jsx";
// import { ActivityBarChartComponent } from "./components/ActivityCardComponent/components/ActivityBarChartComponent/ActivityBarChartComponent.jsx";
// import { UserComparisonCardComponent } from "./components/UserComparisonCardComponent/UserComparisonCardComponent.jsx";
// import { GeneralStatCardComponent } from "./components/GeneralStatCardComponent/GeneralStatCardComponent.jsx";
// import { BottomCardComponent } from "./components/BottomCardComponent/BottomCardComponent.jsx";
// import { ActivityCardComponent } from "./components/ActivityCardComponent/ActivityCardComponent.jsx";
// // this page
// import style from "./StatisticPage.module.scss";
// import data from "../../data/user.json";
// import { TEXT_DATA } from "./StatisticPage.constants.js";

// const text = { title: "Статистика", subtitle: "Преглядай свою статистику та покращу її" };

export default function StatisticPage () {
    return (
        <h1>статистика</h1>
        // <section className={style.dashboard}>
        //     <ContainerComponent>
        //         <MainTitleComponent text={TEXT_DATA} />

        //         <GeneralStatCardComponent data={data.statistics.overall} />
        //         <ActivityCardComponent data={data.statistics.activityByMonth} />

        //         <div className={style.rightColumn}>
        //             <UserComparisonCardComponent
        //                 title="Найважчі суперники"
        //                 users={data.statistics.topOpponents}
        //                 isPositive={false}
        //             />
        //             <UserComparisonCardComponent
        //                 title="Найкращі партнери"
        //                 users={data.statistics.topPartners}
        //                 isPositive={true}
        //             />
        //         </div>

        //         <BottomCardComponent type="time" data={data.statistics.timeOnCourt} />
        //         <BottomCardComponent type="tournament" data={data.statistics.byTournamentType} />
        //     </ContainerComponent>
        // </section>
    );
};
