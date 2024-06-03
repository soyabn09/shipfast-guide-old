const Callout = ({ children, type }) => {
    switch (type) {
        case "success":
            return (
                <div className="rounded-r-lg border-l-[3px] border-success/20 bg-success/10 p-4 px-5 text-base">
                    {children}
                </div>
            );
        case "warning":
            return (
                <div className="rounded-r-lg border-l-[3px] border-warning/20 bg-warning/10 p-4 px-5 text-base">
                    {children}
                </div>
            );
        case "error":
            return (
                <div className="rounded-r-lg border-l-[3px] border-error/20 bg-error/10 p-4 px-5 text-base">
                    {children}
                </div>
            );
        default:
            return (
                <div className="rounded-r-lg border-l-[3px] border-info/20 bg-info/10 p-4 px-5 text-base">
                    {children}
                </div>
            );
    }
};

export default Callout;
