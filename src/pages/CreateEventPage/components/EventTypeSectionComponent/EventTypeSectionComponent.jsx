import { useDispatch, useSelector } from "react-redux";

import { setType } from "../../../../redux/slices/createEventSlice/createEventSlice.js";

import SectionComponent from "../SectionComponent/SectionComponent.jsx";
import SegmentedControlComponent from "../SegmentedControlComponent/SegmentedControlComponent.jsx";

import { EVENT_TYPES } from "../../CreateEventPage.constants.js";


export default function EventTypeSectionComponent() {
  const dispatch = useDispatch();

  const eventType = useSelector((s) => s.create.form.type)

  const onChange = (newType) => dispatch(setType(newType));

  return (
    <SectionComponent title="Тип події">
      <SegmentedControlComponent
        options={EVENT_TYPES}
        value={eventType}
        onChange={onChange}
      />
    </SectionComponent>
  );
}
