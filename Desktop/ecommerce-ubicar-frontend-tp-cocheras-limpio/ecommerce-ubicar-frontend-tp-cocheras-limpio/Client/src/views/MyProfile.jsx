import React from 'react'
import ProfileSidebar from '../components/myProfile/ProfileSideBar';
import ProfileInfo from '../components/myProfile/ProfileInfo';
import SecurityCard from '../components/myProfile/SecurityCard';
import NotificationCard from '../components/myProfile/NotificationCard';
import UserPanel from '../components/myProfile/UserPanel';
import SellerPanel from '../components/myProfile/SellerPanel';
import AdminPanel from '../components/myProfile/AdminPanel';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

const MyProfile = ({ user, setUser }) => {

    const navigate = useNavigate()

    function handleLogout() {
        localStorage.removeItem("token")
        setUser(null)
        navigate("/")
    }

  return (
    <>
    <main className="min-h-screen bg-gray-50 px-8 py-10">
      <div className="max-w-6xl mx-auto grid grid-cols-[260px_1fr] gap-8">
        <ProfileSidebar user={user} onLogout={handleLogout} />

        <section className="space-y-8">
          <ProfileInfo user={user} />

          <div className="grid grid-cols-2 gap-8">
            <SecurityCard />
            <NotificationCard />
          </div>
            {user.role === "USER" && <UserPanel />}
            {user.role === "SELLER" && <SellerPanel />}
            {user.role === "ADMIN" && <AdminPanel />}
        </section>
      </div>
    </main>
    <Footer />
    </>
  )
}

export default MyProfile;
