import React from "react";
import BusinessTypeHeader from "./_components/business-type-header";
import BusinessTypeTable from "./_components/business-type-table";

export default function BusinessTypePage() {
    return (
        <section>
            <BusinessTypeHeader />
            <BusinessTypeTable />
        </section>
    );
}
