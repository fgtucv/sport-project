import { LoadingComponent } from "../../components/LoadingComponent/LoadingComponent.jsx";
import { ErrorComponent } from "../../components/ErrorComponent/ErrorComponent.jsx";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { selectAuthSession } from "../../redux/auth/selectors.js";
import { createEventThunk } from "../../redux/create/operations.js";
import EventTypeSectionComponent from "./components/EventTypeSectionComponent/EventTypeSectionComponent.jsx";
import SportLevelSectionComponent from "./components/SportLevelSectionComponent/SportLevelSectionComponent.jsx";
import DetailsSectionComponent from "./components/DetailsSectionComponent/DetailsSectionComponent.jsx";
import PlayersCountSectionComponent from "./components/PlayersCountSectionComponent/PlayersCountSectionComponent.jsx";
import ParticipantsSectionComponent from "./components/ParticipantsSectionComponent/ParticipantsSectionComponent.jsx";

import styles from "./CreateEventPage.module.scss";

export default function CreateEventPage() {
  const dispatch = useDispatch();

  const session = useSelector(selectAuthSession);
  const { status, error, playersError } = useSelector((state) => state.create);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!session || status === "loading") return;

    try {
      await dispatch(createEventThunk(session.user.id));

      toast.success("Гру успішно створено");
    } catch (error) {
      toast.error(error)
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
