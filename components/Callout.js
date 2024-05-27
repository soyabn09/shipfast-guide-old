const Callout = ({ children, type }) => {
    switch (type) {
        case "success":
            return (
                <div className="p-4 px-5 rounded-r-lg bg-success/10 text-base border-l-[3px] border-success/20">
                    {children}
                </div>
            );
        case "warning":
            return (
                <div className="p-4 px-5 rounded-r-lg bg-warning/10 text-base border-l-[3px] border-warning/20">
                    {children}
                </div>
            );
        case "error":
            return (
                <div className="p-4 px-5 rounded-r-lg bg-error/10 text-base border-l-[3px] border-error/20">
                    {children}
                </div>
            );
        default:
            return (
                <div className="p-4 px-5 rounded-r-lg bg-info/10 text-base border-l-[3px] border-info/20">
                    {children}
                </div>
            );
    }
};

export default Callout;
