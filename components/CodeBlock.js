"use client";

import { default as SyntaxHighlighter } from "react-syntax-highlighter";
import { a11yDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { copy } from "@stianlarsen/copy-to-clipboard";
import Icons from "./Icons";
import toast from "react-hot-toast";
import { twMerge } from "tailwind-merge";

function CodeBlock({ children, lang, title }) {
  const handleCopy = () => {
    copy(children);
    toast.success("Copied to clipboard!");
  };

  return (
    <div className="overflow-hidden rounded-lg border border-base-content/20 bg-base-100 text-sm">
      <div className="flex items-center justify-between border-b border-base-content/20 px-4 py-2">
        <p className="text-base-content/60">{title}</p>
        <button
          className="btn btn-square btn-ghost btn-sm text-base-content"
          onClick={handleCopy}
        >
          <Icons name="Copy" />
        </button>
      </div>
      <SyntaxHighlighter
        style={a11yDark}
        language={lang}
        showLineNumbers
        useInlineStyles
        wrapLines
        lineNumberStyle={{ color: "#7d7d7d" }}
        PreTag={({ children, ...props }) => (
          <pre
            className={twMerge(
              "block overflow-x-auto bg-[#2b2b2b] p-5 text-[#f8f8f2]",
            )}
            {...props}
          >
            {children}
          </pre>
        )}
      >
        {children}
      </SyntaxHighlighter>
    </div>
  );
}

export default CodeBlock;
