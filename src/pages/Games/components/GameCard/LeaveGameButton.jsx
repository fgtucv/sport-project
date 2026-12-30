import { useState } from "react";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { leaveFromGameThunk } from "../../../../redux/games/operations.js";
import { selectUserId } from "../../../../redux/auth/selectors.js";
import { Modal } from "../../../../components/Modal/Modal.jsx";

export const LeaveGameButton = ({ gameId, className, children, onLeft }) => {
    const dispatch = useDispatch();

    const [isOpen, setIsOpen] = useState(false);
    const [isLeaving, setIsLeaving] = useState(false);

    const userId = useSelector(selectUserId);

    const handleLeave = async () => {
        try {
            setIsLeaving(true)
            await dispatch(leaveFromGameThunk({ gameId, userId })).unwrap()

            setIsOpen(false);
            onLeft?.();
        } catch (error) {
            toast.error(error.message || "Не вдалось покинути гру")
        } finally {
            setIsLeaving(false)
        }
    }

    return (
        <>
            <button type="button" className={className} disabled={isLeaving} onClick={() => setIsOpen(true)}>
                {children}
            </button>
            <Modal
                isOpen={isOpen}
                title="Покинути гру?"
                message="Ви впевнені, що хочете покинути цю гру?"
                buttons={[
                    {
                        text: "Скасувати",
                        type: "outline",
                        action: () => setIsOpen(false),
                        disabled: isLeaving
                    },
                    {
                        text: isLeaving ? "Покидаємо..." : "Покинути",
                        type: "danger",
                        action: handleLeave,
                        disabled: isLeaving
                    }
                ]}
            />
        </>
    );
};
