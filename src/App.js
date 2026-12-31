import { lazy, Suspense, useEffect } from 'react';

import { Routes, Route, } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { Toaster } from 'sonner';

import { setSession } from './redux/auth/slice.js';
import { getProfileThunk } from './redux/auth/operations.js';

import { subscribeToAuthService } from './api/services/auth.js';

import { LayoutComponent } from "./components/LayoutComponent/LayoutComponent.jsx";
import { PrivateRouteComponent } from "./components/PrivateRouteComponent/PrivateRouteComponent.jsx";
import { RestrictedRouteComponent } from "./components/RestrictedRouteComponent/RestrictedRouteComponent.jsx";
import { LoadingPage } from './pages/LoadingPage/LoadingPage.jsx';
import { SignOutLoader } from './components/SignOutLoader/SignOutLoader.jsx';

const CreateEventPage = lazy(() => import("./pages/CreateEventPage/CreateEventPage.jsx"));
const Games = lazy(() => import("./pages/Games/Games.jsx"));
const FindGamesPage = lazy(() => import("./pages/Games/pages/FindGamesPage/FindGamesPage.jsx"));
const MyGamesPage = lazy(() => import("./pages/Games/pages/MyGamesPage/MyGamesPage.jsx"));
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
  const isSigningOut = useSelector((state) => state.auth.isSigningOut);
  const isAuth = Boolean(userId);

  useEffect(() => {
    return subscribeToAuthService(dispatch, setSession)
  }, [dispatch]);

  useEffect(() => {
    if (userId) dispatch(getProfileThunk(userId));
  }, [userId, dispatch])

  return (
    <>
      {isSigningOut && <SignOutLoader />}
      <Suspense fallback={<LoadingPage />}>
        <Toaster position='top-right' richColors closeButton/>
        <Routes>
          <Route path="/loading" element={<LoadingPage/>}/>

          <Route element={<LayoutComponent />}>

            <Route path="/" element={<Games />}>
              <Route index element={<FindGamesPage />} />
              <Route element={<PrivateRouteComponent isAuth={isAuth} initialized={initialized} />}>
                <Route path="my-events" element={<MyGamesPage />} />
              </Route>
            </Route>

            <Route element={<PrivateRouteComponent isAuth={isAuth} initialized={initialized} />}>
              <Route path="/create-event" element={<CreateEventPage />} />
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
    </>
  );
};

export default App;