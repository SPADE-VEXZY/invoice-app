import Link from "next/link"
import LogoutButton from "./LogoutButton"

const DashboardSection = () => {
  return (
    <section className="m-10">
        <h2>App Modules</h2>
        <div className="grid grid-cols-3 gap-5">
          <Link href={"/dashboard/inventory"} className="bg-slate-100 hover:bg-slate-200 duration-75 p-5 rounded-xl text-center">
            Inventory
          </Link>
          <Link href={"/dashboard/voucher"} className="bg-slate-100 hover:bg-slate-200 duration-75 p-5 rounded-xl text-center">
            Voucher
          </Link>
          <Link href={"/dashboard/profile"} className="bg-slate-100 hover:bg-slate-200 duration-75 p-5 rounded-xl text-center">
            User Profile
          </Link>
        </div>
        
        <LogoutButton/>
    </section>
  )
}

export default DashboardSection