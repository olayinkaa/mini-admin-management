import { Eye, MoreVertical, Trash2 } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EntityType } from "@/types/enum";
import {  useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { ApiError } from "@/types/type";
import ConfirmAlert from "@/components/shared/alert/confirm-alert";
import useAppStore from "@/store/app-store";
import { BusinessTypeMutation } from "@/services/mutation";
import { IBusinessType } from "@/types/response";
import { toast } from "sonner";

export default function BusinessTypeTableAction({ data }: { data: IBusinessType }) {
    const openEditModal = useAppStore((state) => state.handleEdit);

    const [showAlert, setShowAlert] = useState(false);

    const { mutate: deleteBusinessType, isPending } = useMutation<any, ApiError, any>(
        BusinessTypeMutation.deleteBusinessType
    );

    const handleDeleteBusinessType = () => {
        deleteBusinessType(
            {
                id: data?.id,
            },
            {
                onSuccess: () => {
                    toast.success("Business type successfully deleted");
                    setShowAlert(false);
                },

                onError: (err) => {
                    const apiData = err.response?.data;
                    const errorMessage =
                        apiData?.message || "An error occurred. Please try again.";
                    toast.error(errorMessage);
                },
            }
        );
    };

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger>
                    <MoreVertical />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="-mt-5 mr-8 w-52">
                    <DropdownMenuItem
                        className="hover:bg-primary-200! group flex cursor-pointer items-center gap-2"
                        onClick={() => {
                            openEditModal({
                                entity: EntityType.EDIT_BUSINESS_TYPE,
                                data,
                            });
                        }}
                    >
                        <Eye className="group-hover:text-primary! size-3.5" />
                        <span className="group-hover:text-primary! text-black">
                            Edit Business Type
                        </span>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        className="group hover:bg-primary-200! flex cursor-pointer items-center gap-2"
                        onClick={() => setShowAlert(true)}
                    >
                        <Trash2 />
                        <span>Delete Business Type</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <ConfirmAlert
                open={showAlert}
                title={"Delete Business Type"}
                description={"Are you sure you want to delete?"}
                handleSubmit={handleDeleteBusinessType}
                handleClose={() => setShowAlert(false)}
                isPending={isPending}
            />
        </>
    );
}
