import { useDispatch, useSelector } from "react-redux";

import { Calendar, Clock, MapPin, Euro } from "lucide-react";

import {
  setStartTime,
  setStartDate,
  setDuration,
  setPrice,
  setLocation,
  setCourt
} from "../../../../redux/slices/createEventSlice/createEventSlice.js";

import SectionComponent from "../SectionComponent/SectionComponent.jsx";
import FieldComponent from "../FieldComponent/FieldComponent.jsx";
import InputComponent from "../InputComponent/InputComponent.jsx";

import { DURATIONS } from "../../CreateEventPage.constants.js";
import styles from "./DetailsSectionComponent.module.scss";

export default function DetailsSectionComponent() {
  const dispatch = useDispatch();

  const date = useSelector((s) => s.create.form.started_at_date);
  const time = useSelector((s) => s.create.form.started_at_time);
  const duration = useSelector((s) => s.create.form.duration_time);
  const price = useSelector((s) => s.create.form.price);
  const location = useSelector((s) => s.create.form.location);
  const court = useSelector((s) => s.create.form.court);

  const onChangeStartDate = (newStartDate) => dispatch(setStartDate(newStartDate));
  const onChangeStartTime = (newStartTime) => dispatch(setStartTime(newStartTime));
  const onChangeDuration = (newDuration) => dispatch(setDuration(newDuration));
  const onChangePrice = (newPrice) => dispatch(setPrice(newPrice));
  const onChangeLocation = (newLocation) => dispatch(setLocation(newLocation));
  const onChangeCourt = (newCourt) => dispatch(setCourt(newCourt));

  return (
    <SectionComponent title="Деталі">
      <div className={styles.grid}>
        <FieldComponent label="Дата" icon={Calendar}>
          <InputComponent
            type="date"
            value={date || ""}
            onChange={(e) => onChangeStartDate(e.target.value)}
            required
          />
        </FieldComponent>
        <FieldComponent label="Час початку" icon={Clock}>
          <InputComponent
            type="time"
            step="1800"
            value={time || ""}
            onChange={(e) => onChangeStartTime(e.target.value)}
            required
          />
        </FieldComponent>
        <FieldComponent label="Тривалість" icon={Clock}>
          <InputComponent
            as="select"
            value={duration || ""}
            onChange={(e) => onChangeDuration(e.target.value)}
          >
            {DURATIONS.map((d) => (
              <option key={d} value={d}>
                {d} хв
              </option>
            ))}
          </InputComponent>
        </FieldComponent>
        <FieldComponent label="Ціна (€)" icon={Euro}>
          <InputComponent
            type="number"
            min="0"
            step="0.5"
            placeholder="6.00"
            value={price || ""}
            onChange={(e) => onChangePrice(e.target.value !== "" ? Number(e.target.value) : "")}
          />
        </FieldComponent>
        <FieldComponent label="Місце проведення" icon={MapPin}>
          <InputComponent
            type="text"
            placeholder="Padel Oviedo"
            value={location || ""}
            onChange={(e) => onChangeLocation(e.target.value)}
            required
          />
        </FieldComponent>
        <FieldComponent label="Корт" icon={MapPin}>
          <InputComponent
            type="text"
            placeholder="Корт 3"
            value={court || ""}
            onChange={(e) => onChangeCourt(e.target.value)}
          />
        </FieldComponent>
      </div>
    </SectionComponent>
  );
}
