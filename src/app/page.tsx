'use client'
import { useAuth } from "@/hooks/useAuth";
import Image from "next/image";

export default function Home() {
  const {user, logout, loading} = useAuth()
  if(loading) return <h1>Loading...</h1>
  return (
    <div className="">
        
      {user ?
      <>
      <div className="flex flex-col items-center mt-10 h-auto p-6 ml-auto mr-auto border-2 border-white">
        <h1 className="text-4xl font-bold text-center ">Welcome {user.displayName}</h1>
        <div className="p-3 border-2 border-gray-500 w-screen ">
          <Image src={user.photoURL || ''} alt="user" className="rounded-full" width={80} height={80} />
          <p className="">Name: {user.displayName}</p>
          <p className="">Email:{user.email}</p>
          <p className="">UID:{user.uid}</p>
          <p className="">Email Verified:{user.emailVerified}</p>
          <p className="">Photo URL:{user.photoURL?.slice(0, 10)}...</p>
          <p  className="overflow-x-auto relative w-full" >Token:{user.token}</p>
        </div>
        <button className="bg-blue-500 text-white p-2 rounded-md" onClick={() => logout()}>Sign Out</button>
      </div>
      </> : <h1>Please login</h1>}
    </div>
  );
}
