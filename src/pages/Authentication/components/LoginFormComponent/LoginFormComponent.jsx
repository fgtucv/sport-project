import { useState } from 'react';

import { useNavigate } from 'react-router-dom';


import { SignInService } from '../../../../api/services/authService.js';

import { FormFieldComponent } from '../FormFieldComponent/FormFieldComponent.jsx';
import { PasswordFieldComponent } from '../PasswordFieldComponent/PasswordFieldComponent.jsx';
import { CheckboxComponent } from '../CheckboxComponent/CheckboxComponent.jsx';
import { AuthSwitchComponent } from '../AuthSwitchComponent/AuthSwitchComponent.jsx';
import { DividerComponent } from '../DividerComponent/DividerComponent.jsx';
import { GoogleButtonComponent } from '../GoogleButtonComponent/GoogleButtonComponent.jsx';

import style from './LoginFormComponent.module.scss';
import { toast } from 'sonner';

export const LoginFormComponent = () => {
    const navigation = useNavigate();

    const [formData, setFormData] = useState({ email: "", password: "" });


    const changeHandler = (event) => {
        const { name, value } = event.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    const signIn = async (event) => {
        event.preventDefault();

        try {
            await SignInService(formData);

            navigation("/");
        } catch (e) {
            if (e.message === "Invalid login credentials") {
                toast.error("Неправельний логін або пароль");
                return
            }
            console.log(e.message);
        }
    };

    return (
        <div className={style.inner}>
            <h2 className={style.title}>З поверненням 👋</h2>
            <h3 className={style.subtitle}>
                Увійдіть, щоб переглянути свої ігри та статистику
            </h3>

            <form className={style.form} onSubmit={signIn}>
                <FormFieldComponent
                    label="Електронна пошта"
                    id="email"
                    name="email"
                    type="email"
                    placeholder="name@example.com"
                    onChange={changeHandler}
                    value={formData.email}
                />
                <PasswordFieldComponent
                    label="Пароль"
                    id="password"
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={changeHandler}
                    forgotHref="/forgot"
                />
                <CheckboxComponent id="remember" name="remember" label="Запам’ятати мене" />

                <button className={style.submitBtn} type="submit">Увійти</button>

                <AuthSwitchComponent text="Немає акаунту?" linkText="Реєстрація" href="/register" />
            </form>

            <DividerComponent>або</DividerComponent>
            <GoogleButtonComponent />
        </div>
    );
}