"use client"

import { UserRound } from "lucide-react"
import { useSelector } from 'react-redux';
import Link from 'next/link';

export default function AuthCheck() {
    const iconLink = 'relative grid h-11 w-[42px] place-items-center md:w-[38px]';
    
    const isAuthenticated = useSelector(
        (state) => state.auth.isAuthenticated
    );

    return(
        isAuthenticated ? (
            <Link href="/profile" aria-label="حساب کاربری" className={`${iconLink} col-start-3 row-start-1 justify-self-start`}>
                <UserRound size={20} strokeWidth={1.5}/>
            </Link>
        )
        :
        (
            <Link href="/login" aria-label="ورود" className={`${iconLink} col-start-3 row-start-1 justify-self-start`}>
                <UserRound size={20} strokeWidth={1.5}/>
            </Link>
        )
    );
}