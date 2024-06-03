"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import config from "@/config";
import Icons from "@/components/Icons";
import logo from "@/app/icon.png";
import { jsdocs, external } from "../content";

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(true);
    const pathname = usePathname() ?? "/";

    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };

    useEffect(() => {
        setIsOpen(true);
    }, [pathname]);

    return (
        <>
            <div
                className={`fixed z-50 sm:hidden ${isOpen ? "left-5 top-5" : "right-5 top-5"}`}
            >
                <button
                    onClick={toggleSidebar}
                    className="btn btn-square btn-ghost btn-sm bg-base-100"
                >
                    <Icons name="Menu" width="20" />
                </button>
            </div>
            <div
                className={`transform overflow-y-auto overflow-x-visible pb-12 ${isOpen ? "-translate-x-full" : "w-full translate-x-0"} fixed z-40 flex h-full flex-col border-r border-base-content/10 bg-base-100 p-4 transition-all sm:w-64 sm:translate-x-0`}
            >
                <div className="grid gap-2 py-4">
                    <div className="flex items-center space-x-2 rounded-lg">
                        <Link
                            href="/"
                            className="hover:bg-hover cursor-pointer rounded-lg p-2"
                        >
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
                    {jsdocs.map((item, index) => (
                        <div key={index}>
                            <NavLink href={item.href} isActive={pathname === item.href}>
                                <Icons name={item.icon} />
                                <span className="text-sm font-semibold">{item.title}</span>
                            </NavLink>
                            {item.sub && (
                                <div className="my-1">
                                    {item.sub.map((subItem, subIndex) => (
                                        <SubLink
                                            key={subIndex}
                                            href={subItem.href}
                                            isActive={pathname === subItem.href}
                                        >
                                            <span>{subItem.title}</span>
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
        <Link
            className={`flex items-center space-x-3 ${isActive ? "text-base-content" : "text-base-content/50"} rounded-lg px-2 py-1.5 transition-all duration-150 ease-in-out hover:text-base-content active:text-base-content`}
            href={href}
        >
            {children}
        </Link>
    );
};

const SubLink = ({ href, isActive, children }) => {
    return (
        <Link
            className={`ml-[17px] flex items-center border-l pl-[21px] text-sm ${isActive ? "border-base-content text-base-content" : "border-l-base-content/10 text-base-content/50 hover:border-l-base-content/50"} space-x-3 py-1.5 transition-all duration-150 ease-in-out hover:text-base-content active:border-l-base-content active:text-base-content`}
            href={href}
        >
            {children}
        </Link>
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
                    className="hover:bg-hover active:bg-active flex items-center justify-between rounded-lg px-2 py-1.5 text-base-content/60 transition-all duration-150 ease-in-out hover:text-base-content active:text-base-content"
                >
                    <div className="flex items-center space-x-3">
                        <Icons name={link.icon} />
                        <span className="text-sm font-medium">{link.text}</span>
                    </div>
                    <p>↗</p>
                </Link>
            ))}
        </div>
    );
};

export default Sidebar;
