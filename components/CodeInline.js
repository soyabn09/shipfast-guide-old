const CodeInline = ({ children }) => {
    return (
        <code className="select-all rounded bg-base-100 px-1.5 py-1 font-mono text-sm text-[#EB5757]">
            {children}
        </code>
    );
};

export default CodeInline;
