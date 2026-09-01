import BusinessTypeHeader from "./_components/business-type-header";
import BusinessTypeTable from "./_components/business-type-table";
import CreateBusinessTypeModal from "./_components/create-business-type-modal";
import EditBusinessTypeModal from "./_components/edit-business-type-modal";

export default function BusinessTypePage() {
    return (
        <section>
            <BusinessTypeHeader />
            <BusinessTypeTable />
            <CreateBusinessTypeModal />
            <EditBusinessTypeModal />
        </section>
    );
}
