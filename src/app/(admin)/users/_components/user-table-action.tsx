import { Eye, MoreVertical, Trash2 } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EntityType } from "@/types/enum";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { ApiError } from "@/types/type";
import ConfirmAlert from "@/components/shared/alert/confirm-alert";
import useAppStore from "@/store/app-store";
import { userMutation } from "@/services/mutation";
import { IUser } from "@/types/response";
import { toast } from "sonner";

export default function UserTableAction({ data }: { data: IUser }) {
    const openViewModal = useAppStore((state) => state.handleEdit);

    const [showAlert, setShowAlert] = useState(false);

    const { mutate: deleteUser, isPending } = useMutation<any, ApiError<any>, any>(
        userMutation.deleteUser
    );

    const handleDeleteUser = () => {
        deleteUser(
            {
                id: data?.id,
            },
            {
                onSuccess: (res) => {
                    toast.success("User successfully deleted");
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
                            openViewModal({
                                entity: EntityType.VIEW_USER,
                                data,
                            });
                        }}
                    >
                        <Eye className="group-hover:text-primary! size-3.5" />
                        <span className="group-hover:text-primary! text-black">
                            View Details
                        </span>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        className="group hover:bg-primary-200! flex cursor-pointer items-center gap-2"
                        onClick={() => setShowAlert(true)}
                    >
                        <Trash2 />
                        <span>Delete User</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <ConfirmAlert
                open={showAlert}
                title={"Delete User"}
                description={"Are you sure you want to delete this user?"}
                handleSubmit={handleDeleteUser}
                handleClose={() => setShowAlert(false)}
                isPending={isPending}
            />
        </>
    );
}
