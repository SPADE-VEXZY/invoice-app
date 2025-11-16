import AuthLayout from "@/components/AuthLayout"
import ProfileSection from "../components/ProfileSection"
import BreadCrumb from "@/components/BreadCrumb"

const ProfilePage = () => {
  return (
    <AuthLayout className="m-5">
        <BreadCrumb currentPage="Profile Module" />
        <ProfileSection/>
    </AuthLayout>
  )
}

export default ProfilePage