import { ArrowRight, LockKeyhole } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import styles from "./AuthPrompt.module.scss";

export function AuthPrompt() {
    return (
        <Link className={styles.prompt} to="/login">
            <LockKeyhole size={15} aria-hidden="true" />
            <span><strong>Увійдіть</strong>, щоб побачити гравців</span>
            <ArrowRight size={15} aria-hidden="true" />
        </Link>
    );
}

export function showAuthPrompt(description) {
    toast("Потрібно увійти", {
        id: "auth-required",
        description,
        icon: <LockKeyhole size={18} aria-hidden="true" />,
        className: styles.notice,
    });
}
