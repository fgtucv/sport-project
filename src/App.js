import { lazy, Suspense, useEffect } from 'react';

import { Routes, Route, } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { Toaster } from 'sonner';

import { setSession } from './redux/slices/authSlice/authSlice.js';
import { getProfileThunk } from './redux/slices/authSlice/authThunks.js';

import { subscribeToAuthService } from './api/services/authService.js';

import { LayoutComponent } from "./components/LayoutComponent/LayoutComponent.jsx";
import { PrivateRouteComponent } from "./components/PrivateRouteComponent/PrivateRouteComponent.jsx";
import { RestrictedRouteComponent } from "./components/RestrictedRouteComponent/RestrictedRouteComponent.jsx";
import { LoadingPage } from './pages/LoadingPage/LoadingPage.jsx';

const CreateEventPage = lazy(() => import("./pages/CreateEventPage/CreateEventPage.jsx"));
const HomePage = lazy(() => import("./pages/HomePage/HomePage.jsx"));
const MyEventPage = lazy(() => import("./pages/MyEventPage/MyEventPage.jsx"));
const SingleMyEventPage = lazy(() => import("./pages/SingleMyEventPage/SingleMyEventPage.jsx"));
const ProfilePage = lazy(() => import("./pages/ProfilePage/ProfilePage.jsx"));
const LoginPage = lazy(() => import("./pages/Authentication/pages/LoginPage/LoginPage.jsx"));
const RegisterPage = lazy(() => import("./pages/Authentication/pages/RegisterPage/RegisterPage.jsx"));
const StatisticPage = lazy(() => import("./pages/StatisticPage/StatisticPage.jsx"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage/NotFoundPage.jsx"));

// function test() {
//   SignInService({ email: "fgtucv947@gamil.com", password: "SuperSigma977"})
// }

// test()

function App() {
  const dispatch = useDispatch();
  const userId = useSelector((state) => state.auth.session?.user?.id);
  const initialized = useSelector((state) => state.auth.initialized);
  const isAuth = Boolean(userId);

  useEffect(() => {
    return subscribeToAuthService(dispatch, setSession)
  }, [dispatch]);

  useEffect(() => {
    if (userId) dispatch(getProfileThunk(userId));
  }, [userId, dispatch])

  return (
    <Suspense fallback={<LoadingPage />}>
      <Toaster position='top-right' richColors closeButton/>
      <Routes>
        <Route path="/loading" element={<LoadingPage/>}/>

        <Route element={<LayoutComponent />}>

          <Route path="/" element={<HomePage />} />

          <Route element={<PrivateRouteComponent isAuth={isAuth} initialized={initialized} />}>
            <Route path="/create-event" element={<CreateEventPage />} />
            <Route path="/my-events" element={<MyEventPage />} />
            <Route path="/my-events/:eventId" element={<SingleMyEventPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/statistic" element={<StatisticPage />} />
          </Route>

        </Route>

        <Route element={<RestrictedRouteComponent isAuth={isAuth} initialized={initialized} />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
};

export default App;