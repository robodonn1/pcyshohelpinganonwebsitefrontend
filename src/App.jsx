import { Navigate, Outlet, Route, Routes } from "react-router-dom"
import HomePage from "./pages/HomePage/HomePage";
import PostsFeed from "./pages/PostsFeed/PostsFeed";
import LogInPage from "./pages/LogInPage/LogInPage";
import { useEffect, useState } from "react";
import axios from "axios";
import Header from "./components/HeaderBlock/Header";
import Footer from "./components/FooterBlock/Footer";
import CreatePostPage from "./pages/CreatePostPage/CreatePostPage";
import AboutPage from "./pages/AboutPage/AboutPage";
import PostPage from "./pages/PostsFeed/PostPage";
import UserProfile from "./pages/UserProfile/UserProfile";
import ConfidentialForm from "./pages/AddConfidentialPage/AddConfidentialPage";
import DoctorConfidentialPage from "./pages/AddDoctorConfidentialPage/DoctorConfidentialPage";
import SignUpPage from "./pages/LogInPage/SignUpPage";
import AdminUsersPage from "./pages/AdminPanel/AdminUsersPage/AdminUsersPage";
import AdminUserPostsPage from "./pages/AdminPanel/AdminUserPostsPage/AdminUserPostsPage";
import AdminUserFavoritesPage from "./pages/AdminPanel/AdminUserFavoritesPage/AdminUserFavoritesPage";
import AdminUserDetailPage from "./pages/AdminPanel/AdminUserDetailPage/AdminUserDetailPage";
import AdminAllPostsPage from "./pages/AdminPanel/AdminAllPostsPage/AdminAllPostsPage";
import AdminCategoriesPage from "./pages/AdminPanel/AdminCategoriesPage/AdminCategoriesPage";
import AdminTagsPage from "./pages/AdminPanel/AdminTagsPage/AdminTagsPage";
import AdminIssuersPage from "./pages/AdminPanel/AdminIssuersPage/AdminIssuersPage";
import AdminReactionsPage from "./pages/AdminPanel/AdminReactionsPage/AdminReactionsPage";
import AdminLicensesPage from "./pages/AdminPanel/AdminLicensesPage/AdminLicensesPage";
import AdminHeader from "./pages/AdminPanel/AdminHeader/AdminHeader";

function HeaderAndFooter() {
    const [user, setUser] = useState();
    const [loading, setLoading] = useState(false);

    const getUser = async () => {
        try {
            setLoading(true);
            const res = await axios.get('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/users/curUser', { withCredentials: true });

            if (res.data.success)
                setUser(res.data);
            else
                setUser({ isGuest: true });

        } catch (e) {
            console.log(e);
            setUser({ isGuest: true });
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        const handleUserUpdate = () => {
            getUser();
        };

        setTimeout(() => handleUserUpdate(), 1000 * 60);
        handleUserUpdate();
    }, []);

    return (
        <>
            <Header user={user} loading={loading} handleUserUpdate={getUser} />
            <Outlet context={{ user, handleUserUpdate: getUser }} />
            <Footer />
        </>
    );
}

function App() {

    return (
        <>
            <Routes>
                <Route path="/" element={<HeaderAndFooter />} >
                    <Route index element={<Navigate to="/home" replace />} />

                    <Route path="home" element={<HomePage />} />

                    <Route path="feed" element={<PostsFeed />} />

                    <Route path="login" element={<LogInPage />} />
                    <Route path="signup" element={<SignUpPage />} />

                    <Route path="about" element={<AboutPage />} />

                    <Route path="/user">
                        <Route index element={<Navigate to='/home' />} />

                        <Route path=":id" >
                            <Route index element={<UserProfile />} />

                            <Route path="addConfidential" element={<ConfidentialForm />} />

                            <Route path="addDoctor" element={<DoctorConfidentialPage />} />
                        </Route>
                    </Route>

                    <Route path="/post">
                        <Route index element={<Navigate to="/home" replace />} />

                        <Route path="create" element={<CreatePostPage />} />

                        <Route path=":id">
                            <Route index element={<PostPage />} />

                            <Route path="edit" element={<CreatePostPage />} />
                        </Route>
                    </Route>

                    <Route path="/admin" element={<AdminHeader />}>
                        <Route index element={<Navigate to="users" replace />} />
                        <Route path="users" >
                            <Route index element={<AdminUsersPage />} />
                            <Route path=":userId">
                                <Route index element={<AdminUserDetailPage />} />
                                <Route path="posts" element={<AdminUserPostsPage />} />
                                <Route path="favorites" element={<AdminUserFavoritesPage />} />
                            </Route>
                        </Route>
                        <Route path="posts">
                            <Route index element={<AdminAllPostsPage />} />
                        </Route>

                        <Route path="categories" element={<AdminCategoriesPage />} />
                        <Route path="tags" element={<AdminTagsPage />} />
                        <Route path="issuers" element={<AdminIssuersPage />} />
                        <Route path="reactions" element={<AdminReactionsPage />} />
                        <Route path="licenses" element={<AdminLicensesPage />} />
                    </Route>

                    {/* <Route path="*" element={<Navigate to="/home" replace />} /> */}
                </Route>
            </Routes>
        </>
    )
}

export default App
