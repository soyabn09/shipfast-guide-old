import { default as SyntaxHighlighter } from "react-syntax-highlighter";
import { a11yDark } from "react-syntax-highlighter/dist/esm/styles/hljs";

const DiffBlock = ({
    children,
    lang,
    title,
    added = [],
    removed = [],
    start = 1,
}) => {
    return (
        <div className="overflow-hidden rounded-lg border border-base-content/20 bg-base-100 text-sm">
            <div className="flex items-center justify-between border-b border-base-content/20 px-4 py-2">
                <p className="text-base-content/60">{title}</p>
            </div>
            <SyntaxHighlighter
                style={a11yDark}
                language={lang}
                showLineNumbers={true}
                startingLineNumber={start}
                useInlineStyles={true}
                wrapLines={true}
                lineProps={(lineNumber) => {
                    let style = {};
                    if (added.includes(lineNumber)) {
                        style.backgroundColor = "#00593a";
                    } else if (removed.includes(lineNumber)) {
                        style.backgroundColor = "#690006";
                    }
                    return { style };
                }}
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

export default DiffBlock;
