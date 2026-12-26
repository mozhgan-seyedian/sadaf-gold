"use client"

import { useSelector } from 'react-redux';
import { Handbag } from "lucide-react"
import Link from 'next/link';

export default function Cart() {
    const iconLink = 'relative grid h-11 w-[42px] place-items-center md:w-[38px]';
    
    const count = useSelector((state) =>
        state.cart.items.reduce((total, item) => total + item.q, 0)
    );

    return(
        <Link href="/cart" aria-label={`سبد خرید، ${count} محصول`} className={`${iconLink} col-start-3 row-start-1 justify-self-end`}>
            <Handbag size={20} strokeWidth={1.5} />
            {
                count ?
                    <span className="absolute left-px top-[3px] size-4 rounded-full bg-chocolate text-center text-[10px] leading-4 text-cream md:left-0 md:top-0">
                        {count}
                    </span>
                : ''
            }
        </Link>
    );
}