import UserDetailModal from "./_components/user-detail-modal";
import UserHeader from "./_components/user-header";
import UserTable from "./_components/user-table";

export default function Home() {
    return (
        <section>
            <UserHeader />
            <UserTable />
            <UserDetailModal />
        </section>
    );
}
