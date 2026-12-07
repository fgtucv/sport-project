import { LoadingComponent } from "../../components/LoadingComponent/LoadingComponent.jsx";
import { ErrorComponent } from "../../components/ErrorComponent/ErrorComponent.jsx";
import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { toast } from "sonner";

import { createEventThunk } from "../../redux/slices/createEventSlice/createEventThunk.js";

import EventTypeSectionComponent from "./components/EventTypeSectionComponent/EventTypeSectionComponent.jsx";
import SportLevelSectionComponent from "./components/SportLevelSectionComponent/SportLevelSectionComponent.jsx";
import DetailsSectionComponent from "./components/DetailsSectionComponent/DetailsSectionComponent.jsx";
import PlayersCountSectionComponent from "./components/PlayersCountSectionComponent/PlayersCountSectionComponent.jsx";
import ParticipantsSectionComponent from "./components/ParticipantsSectionComponent/ParticipantsSectionComponent.jsx";

import styles from "./CreateEventPage.module.scss";

export default function CreateEventPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { session, initialized } = useSelector((state) => state.auth);
  const { status, error, playersError } = useSelector((state) => state.create);

  useEffect(() => {
    if (initialized && !session) navigate("/login");
  }, [initialized, navigate, session]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!session || status === "loading") return;

    const result = await dispatch(createEventThunk());
    if (createEventThunk.fulfilled.match(result)) {
      toast.success("Ви успішно створили гру");
      if (!result.payload.playersError && result.payload.playersAdded) {
        toast.success("Всіх гравців успішно додано");
      }
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Створити подію</h1>

        <form onSubmit={handleSubmit} className={styles.form}>
          <EventTypeSectionComponent />
          <SportLevelSectionComponent />
          <DetailsSectionComponent />
          <PlayersCountSectionComponent />
          <ParticipantsSectionComponent />

          {status === "loading" && <LoadingComponent title="Створюємо подію…" compact />}
          {status === "failed" && <ErrorComponent title="Не вдалося створити подію" error={error} compact />}
          {status === "succeeded" && playersError && (
            <ErrorComponent
              title="Гру створено, але не вдалося додати гравців"
              error={playersError}
              compact
            />
          )}
          <button type="submit" className={styles.submit} disabled={!session || status === "loading"}>
            Створити
          </button>
        </form>
      </div>
    </div>
  );
}
