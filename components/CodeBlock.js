"use client";

import { default as SyntaxHighlighter } from "react-syntax-highlighter";
import { a11yDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { copy } from "@stianlarsen/copy-to-clipboard";
import Icons from "./Icons";
import toast from "react-hot-toast";

const CodeBlock = ({ children, lang, title }) => {
    return (
        <div className="overflow-hidden rounded-lg border border-base-content/20 bg-base-100 text-sm">
            <div className="flex items-center justify-between border-b border-base-content/20 px-4 py-2">
                <p className="text-base-content/60">{title}</p>
                <button
                    className="btn btn-square btn-ghost btn-sm text-base-content"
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
                lineNumberStyle={{ color: "#7d7d7d" }}
                PreTag={({ children }) => (
                    <pre
                        style={{
                            display: "block",
                            overflowX: "auto",
                            background: "#2b2b2b",
                            color: "#f8f8f2",
                            padding: "1.25rem",
                        }}
                    >
                        {children}
                    </pre>
                )}
            >
                {children}
            </SyntaxHighlighter>
        </div>
    );
};

export default CodeBlock;
