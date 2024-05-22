"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Combobox, ComboboxInput, ComboboxButton, ComboboxOptions, ComboboxOption } from "@headlessui/react";
import { tsdocs } from "../content";

const Search = () => {
    const { push } = useRouter();
    const [options, setOptions] = useState([]);

    const handleInputChange = (e) => {
        filterOptions(e.target.value);
    };

    const filterOptions = (query) => {
        if (query == undefined || query == "") {
            setOptions([]); // Clear options if query is empty or undefined
            return;
        }

        const filteredOptions = [];

        const filterRecursively = (docsArray, isSubOption = false) => {
            docsArray.forEach((option) => {
                if (option.title.toLowerCase().includes(query.toLowerCase()) ||
                    option.slug.toLowerCase().includes(query.toLowerCase())) {
                    filteredOptions.push({ ...option, isSubOption });
                }
                if (option.sub) {
                    filterRecursively(option.sub, true);
                }
            });
        };

        filterRecursively(tsdocs);

        setOptions(filteredOptions);
    };

    const handleSelectionChange = (change) => {
        if (change == undefined || change == "") return;
        const selected = options.find((option) => option.slug == change);
        push(selected.href);
    };

    return (
        <div className="z-50 max-md:hidden fixed top-6 right-6" >
            <div className="items-center justify-start gap-4 lg:gap-12">
                <div className="w-72 z-10">
                    <div className="relative">
                        <div className="relative w-full cursor-default rounded-lg bg-base-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-base-100/20 focus-visible:ring-opacity-75 focus-visible:ring-offset-2 focus-visible:ring-offset-primary sm:text-sm group">
                            <Combobox onChange={handleSelectionChange}>
                                <ComboboxInput onChange={handleInputChange} className="bg-base-100 w-full py-3 pl-10 pr-3 text-sm leading-5 text-base-content border border-base-content/20 rounded-lg focus:ring-0 focus:outline-primary" placeholder="Search" />
                                <ComboboxButton data-headlessui-state="" className="absolute inset-y-0 left-0 flex items-center pl-3 text-sm">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-base-content/80"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg>
                                </ComboboxButton>
                                <ComboboxOptions as="ul" className="z-50 absolute mt-1 max-h-96 w-full overflow-auto rounded-lg bg-base-100 py-1 text-base shadow-lg ring-1 ring-base-content ring-opacity-20 focus:outline-none sm:text-sm">
                                    {options.map((option) => (
                                        <ComboboxOption as="li" key={option.slug} value={option.slug} className="relative cursor-pointer select-none py-2 px-4 text-base-content-secondary data-[focus]:bg-[#4a4949]">
                                            <p className={option.isSubOption ? "border-l border-base-content/20 pl-3 ml-3 truncate font-normal" : "truncate font-normal"}>{option.title}</p>
                                        </ComboboxOption>
                                    ))}
                                </ComboboxOptions>
                            </Combobox>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
};

export default Search;
