import { icons } from 'lucide-react';

const Icons = ({ name, width = 18, className = "" }) => {
    const LucideIcon = icons[name];

    return <LucideIcon width={width} height={24} className={className} />;
};

export default Icons;
