"use client";

import { default as SyntaxHighlighter } from "react-syntax-highlighter";
import { a11yDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import { copy } from "@stianlarsen/copy-to-clipboard";
import Icons from "./Icons";
import toast from "react-hot-toast";

const DiffBlock = ({ children, lang, title, added = [], removed = [] }) => {
    return (
        <div className="text-sm bg-base-100 rounded-lg overflow-hidden border border-base-content/20">
            <div className="px-4 py-2 flex justify-between items-center border-b border-base-content/20">
                <p className="text-base-content/60">{title}</p>
                <button
                    className="btn btn-sm btn-square text-base-content btn-ghost"
                    onClick={() => copy(children, toast.success("Copied to clipboard!"))}
                >
                    <Icons name="Copy" />
                </button>
            </div>
            <SyntaxHighlighter
                style={a11yDark}
                language={lang}
                showLineNumbers={true}
                useInlineStyles={true}
                wrapLines={true}
                lineProps={lineNumber => {
                    let style = { display: 'block' };
                    if (added.includes(lineNumber)) {
                        style.backgroundColor = '#00593a';
                    } else if (removed.includes(lineNumber)) {
                        style.backgroundColor = '#690006';
                    }
                    return { style };
                }}
                lineNumberStyle={{ color: "#7d7d7d" }}
                PreTag={({ children }) => <pre style={{ display: "block", overflowX: "auto", background: "#2b2b2b", color: "#f8f8f2", padding: "1.25rem" }}>{children}</pre>}
            >
                {children}
            </SyntaxHighlighter>
        </div>
    );
};

export default DiffBlock;
