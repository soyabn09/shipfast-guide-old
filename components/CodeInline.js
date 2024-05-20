const CodeInline = ({ children }) => {
    return (
        <code className="text-sm bg-base-100 font-mono rounded px-1.5 py-1 text-base-content select-all">
            {children}
        </code>
    );
};

export default CodeInline;
