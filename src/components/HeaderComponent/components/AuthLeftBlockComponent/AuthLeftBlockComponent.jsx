import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { LogOut } from "lucide-react";
import { toast } from "sonner";

import { signOutThunk } from "../../../../redux/auth/operations.js";
import notFoundAvatar from "../../../../assets/userNotFound.svg";
import style from "./AuthLeftBlockComponent.module.scss";

export const AuthLeftBlockComponent = () => {
    const dispatch = useDispatch();
    const avatar = useSelector((state) => state.auth.profile?.avatar_url) || notFoundAvatar;
    const [open, setOpen] = useState(false);
    const wrapper = useRef(null);
    const trigger = useRef(null);

    useEffect(() => {
        if (!open) return;

        function closeOutside(event) {
            if (!wrapper.current?.contains(event.target)) setOpen(false);
        }

        document.addEventListener("pointerdown", closeOutside);
        document.addEventListener("focusin", closeOutside);
        return () => {
            document.removeEventListener("pointerdown", closeOutside);
            document.removeEventListener("focusin", closeOutside);
        };
    }, [open]);

    function closeMenu() {
        setOpen(false);
        trigger.current?.focus();
    }

    async function handleSignOut() {
        closeMenu();
        const result = await dispatch(signOutThunk());
        if (signOutThunk.rejected.match(result)) {
            toast.error("Не вдалося вийти з акаунта. Спробуйте ще раз.");
        }
    }

    return (
        <div ref={wrapper} className={style.account}
            onKeyDown={(event) => {
                if (open && event.key === "Escape") closeMenu();
            }}>
            <button type="button" ref={trigger} className={style.avatarButton}
                aria-label="Меню акаунта" aria-expanded={open}
                onClick={() => setOpen((value) => !value)}>
                <img className={style.avatar} src={avatar} alt="" />
            </button>
            {open && (
                <div className={style.dropdown}>
                    <button type="button" className={style.signOut} onClick={handleSignOut}>
                        <LogOut size={18} aria-hidden="true" />
                        Вийти
                    </button>
                </div>
            )}
        </div>
    );
};
