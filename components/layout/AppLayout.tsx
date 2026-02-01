import Topbar from "@/components/layout/Topbar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen flex-col">
            <Topbar />
            <main className="flex-1">{children}</main>
        </div>
    );
}
