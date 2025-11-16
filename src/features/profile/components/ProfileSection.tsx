"use client"

import { fetchProducts, profileApiUrl } from "@/services/product"
import useSWR from "swr"

const ProfileSection = () => {

    const {data, isLoading} = useSWR(`${profileApiUrl}/show`, fetchProducts)
    const profileData = data?.data
    console.log(profileData)

  return (
    <section className="">
        <h3 className="font-bold text-2xl mb-5 text-gray-800">User Profile</h3>
    </section>
  )
}

export default ProfileSection