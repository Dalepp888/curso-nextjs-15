import SideNav from "../components/sidenav";

export default function Layout({ children } : {children: React.ReactNode}){
    return(
        <div className="flex">
            <SideNav/>
            {children}
        </div>
    )
}