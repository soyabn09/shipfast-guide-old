"use client";

import { useState, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import config from "@/config";
import Icon from "./Icons";
import logo from "@/app/icon.png";
import { docs, external } from "@/libs/content";

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(true);
    const searchParams = useSearchParams();
    const pathname = usePathname();

    console.log(pathname);

    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };

    useEffect(() => {
        setIsOpen(true);
    }, [searchParams]);

    return (
        <>
            <div className={`fixed z-50 sm:hidden ${isOpen ? "left-5 top-5" : "right-5 top-5"}`}>
                <button onClick={toggleSidebar} className="btn btn-sm btn-ghost btn-square bg-base-100">
                    <Icon name="Menu" width="20" />
                </button>
            </div>
            <div className={`overflow-y-auto overflow-x-visible pb-12 transform ${isOpen ? "-translate-x-full" : "w-full translate-x-0"} fixed z-40 flex h-full flex-col  border-r border-base-content/10 bg-base-100 p-4 transition-all sm:w-64 sm:translate-x-0`}>
                <div className="grid gap-2 py-4">
                    <div className="flex items-center space-x-2 rounded-lg">
                        <Link href="/" className="rounded-lg p-2 hover:bg-hover cursor-pointer">
                            <Image
                                src={logo}
                                alt={`${config.appName} logo`}
                                loading="lazy"
                                width={24}
                                height={24}
                                decoding="async"
                                data-nimg="1"
                                className="scale-110"
                                style={{ color: "transparent" }}
                            />
                        </Link>
                    </div>
                    <div>
                        <NavLink href="/" isActive={pathname === "/"}>
                            <Icon name="Play" />
                            <span className="text-sm font-semibold">Introduction</span>
                        </NavLink>
                    </div>
                    {docs.map((item, index) => (
                        <div key={index}>
                            <NavLink href={item.sidebar.href} isActive={pathname === item.sidebar.href}>
                                <Icon name={item.sidebar.icon} />
                                <span className="text-sm font-semibold">{item.sidebar.title}</span>
                            </NavLink>
                            {item.sub && (
                                <div className="my-1">
                                    {item.sub.map((subItem, subIndex) => (
                                        <SubLink key={subIndex} href={subItem.sidebar.href} isActive={pathname === subItem.sidebar.href}>
                                            <span>{subItem.sidebar.title}</span>
                                        </SubLink>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
                <div className="mb-4 border-t border-base-content/10"></div>
                <ExternalLinks />
            </div>
        </>
    );
};

const NavLink = ({ href, isActive, children }) => {
    return (
        <a
            className={`flex items-center space-x-3 ${isActive ? "text-base-content" : "text-base-content/50"} rounded-lg px-2 py-1.5 transition-all duration-150 ease-in-out hover:text-base-content active:text-base-content`}
            href={href}
        >
            {children}
        </a>
    );
};

const SubLink = ({ href, isActive, children }) => {
    return (
        <a
            className={`ml-[17px] pl-[21px] flex items-center border-l text-sm ${isActive ? "text-base-content border-base-content" : "text-base-content/50 border-l-base-content/10 hover:border-l-base-content/50"} py-1.5 transition-all duration-150 ease-in-out hover:text-base-content active:text-base-content active:border-l-base-content space-x-3`}
            href={href}
        >
            {children}
        </a>
    );
};

const ExternalLinks = () => {
    return (
        <div className="grid gap-1">
            {external.map((link, index) => (
                <Link
                    key={index}
                    href={link.href}
                    target={link.target}
                    className="flex items-center justify-between rounded-lg px-2 py-1.5 transition-all duration-150 ease-in-out text-base-content/60 hover:bg-hover hover:text-base-content active:bg-active active:text-base-content"
                >
                    <div className="flex items-center space-x-3">
                        <Icon name={link.icon} />
                        <span className="text-sm font-medium">{link.text}</span>
                    </div>
                    <p>↗</p>
                </Link>
            ))}
        </div>
    );
};

export default Sidebar;
