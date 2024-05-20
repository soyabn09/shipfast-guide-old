const CodeInline = ({ children }) => {
    return (
        <code className="text-sm bg-base-100 font-mono rounded px-1.5 py-1 select-all text-[#EB5757]">
            {children}
        </code>
    );
};

export default CodeInline;
