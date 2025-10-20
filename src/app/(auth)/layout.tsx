import { Children } from "react";

interface Props {
    children: React.ReactNode;
};

const Layout = ({children}: Props) => {
    return (
        <div className="bg-muted flex min-h-svh flex-col items-center justify-center p-4 md:p-6 font-sans">
         <div className="w-full max-w-md">
            {children}
         </div>
        </div>
    )
} 

export default Layout;
