"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import React from 'react';

const MyLink = ({href,text}) => {
    const pathname = usePathname()
    
    return (
        <Link href={href} className={`${pathname === href && 'pb-2 border-b-2 border-blue-400 border-solid '}`}>{text}</Link>
    );
};

export default MyLink;