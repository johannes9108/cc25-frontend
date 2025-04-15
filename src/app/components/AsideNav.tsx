"use client";
import "../globals.css";
import Link from "next/link";

export default function AsideNav() {
    return(
        <ul className="aside-nav">
            <li key="api"><Link href="/api">API</Link></li>
            <li key="produkter"><Link href="/produkter">Produkter</Link></li>
            <li key="publicera"><Link href="/publicera">Publicera</Link></li>
            <li key="inställningar"><Link href="/inställningar">Inställningar</Link></li>
        </ul>
    )
}