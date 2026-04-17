"use client"

import React, { useEffect, useState } from "react";
import { HashLoader } from "react-spinners";

import useApps from "@/hooks/useApps";
import AppCard from "@/components/ui/AppCard";
import Link from "next/link";


const TendingApps = () => {
  

    const {apps, loading} = useApps()
    console.log(apps, loading);
    
  console.log(loading, 'loading')
  return <div>
    <h2>Apps LIst : {apps.length}</h2>
    {loading ? <div className="flex justify-center items-center"><HashLoader color="#FF8811" /></div>: <div className="container mx-auto grid grid-cols-4 gap-10">
        {apps.slice(0,8).map((app, index)=><AppCard key={index} app={app}/>)}
    </div>}
    <div className="flex justify-center items-center mt-10">
        <Link href={'/apps'}>
        <button className="btn bg-purple-500 font-bold text-white text-xl py-4 px-6">View All</button>
    </Link>
    </div>

  </div>;
};

export default TendingApps;
