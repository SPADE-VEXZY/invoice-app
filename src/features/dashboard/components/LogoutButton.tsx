import useTokenStore from "@/stores/useAccountStore"
import { useRouter } from "next/navigation"

const LogoutButton = () => {
  const router = useRouter()
  const {clearToken} = useTokenStore()

  const handleLogout = () => {
    clearToken()
    router.push("/login")
  }

  return (
    <button className="cursor-pointer fixed bottom-0 right-0 mr-10 mb-7" onClick={handleLogout}>Logout</button>
  )
}

export default LogoutButton