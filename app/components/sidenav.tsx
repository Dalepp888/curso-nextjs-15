'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from 'clsx'

export default function SideNav(){

    const pathname = usePathname()

    return(
        <div className="flex flex-col space-y-2">
            <Link href={'/'}
            className={clsx(
                'text-amber-400',
                {'border-blue-600 border-2': pathname === "/"}
            )}
            >Home</Link>
            <Link href={'/dashboard'}
            className={clsx(
                'text-amber-400',
                {'border-blue-600 border-2': pathname === "/dashboard" }
            )}
            >Dashboard</Link>
            <Link href={'/dashboard/customers'}
            className={clsx(
                'text-amber-400',
                {'border-blue-600 border-2': pathname === "/dashboard/customers"}
            )}
            >Customers</Link>
            <Link href={'/dashboard/invoices'}
            className={clsx(
                'text-amber-400',
                {'border-blue-600 border-2': pathname === "/dashboard/invoices"}
            )}
            >Invoices</Link>
        </div>
    )
}