import { useDispatch, useSelector } from "react-redux";

import { ShieldAlert } from "lucide-react";

import { setSport, setMinLevel, setStrict } from "../../../../redux/slices/createEventSlice/createEventSlice.js";

import SectionComponent from "../SectionComponent/SectionComponent.jsx";
import FieldComponent from "../FieldComponent/FieldComponent.jsx";
import InputComponent from "../InputComponent/InputComponent.jsx";
import ToggleComponent from "../ToggleComponent/ToggleComponent.jsx";
import SegmentedControlComponent from "../SegmentedControlComponent/SegmentedControlComponent.jsx";

import { SPORTS } from "../../CreateEventPage.constants.js";
import styles from "./SportLevelSectionComponent.module.scss";

export default function SportLevelSectionComponent() {
  const dispatch = useDispatch();

  const sport = useSelector((s) => s.create.form.sport);
  const levelMin = useSelector((s) => s.create.form.level_min);
  const strictLevel = useSelector((s) => s.create.form.strict_level);

  const onChangeSport = (newSport) => dispatch(setSport(newSport));
  const onChangeMinLevel = (newMinLevel) => dispatch(setMinLevel(newMinLevel));
  const onChangeStrictLevel = (newLevelType) => dispatch(setStrict(newLevelType));

  return (
    <SectionComponent title="Вид спорту та рівень">
      <div className={styles.stack}>
        <SegmentedControlComponent options={SPORTS} value={sport} onChange={onChangeSport} />
        <div className={styles.grid}>
          <div className={styles.toggleWrap}>
            <ToggleComponent
              checked={strictLevel}
              onChange={onChangeStrictLevel}
              label="Суворий рівень"
              hint="Гравці нижчого рівня не зможуть приєднатися"
            />
          </div>
          <FieldComponent label="Мінімальний рівень" icon={ShieldAlert}>
            <InputComponent
              type="number"
              min="1"
              max="7"
              step="0.5"
              value={levelMin}
              onChange={(e) => onChangeMinLevel(Number(e.target.value))}
            />
          </FieldComponent>
        </div>
      </div>
    </SectionComponent>
  );
}
