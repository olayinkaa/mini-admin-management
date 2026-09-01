"use client";

import { useShallow } from "zustand/react/shallow";
import { Modal } from "@/components/shared/modal";
import { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"; // Update path if needed
import { format, parseISO } from "date-fns";
import useAppStore from "@/store/app-store";
import { EntityType } from "@/types/enum";
import { IUser } from "@/types/response";
import { capitalize } from "@/lib/helpers";
import { Button } from "@/components/ui/themed-button";

export default function UserDetailModal() {
    const { open, handleClose, entity, formData } = useAppStore(
        useShallow((state) => ({
            open: state.isOpen,
            handleClose: state.handleClose,
            formData: state.formData as IUser,
            entity: state.entity,
            openEditModal: state.handleEdit,
        }))
    );

    const date = formData?.createdAt && parseISO(formData?.createdAt);

    // Generate initials for the avatar fallback (e.g., "Olayinka James" -> "OJ")
    const getInitials = (firstName?: string, lastName?: string) => {
        const first = firstName?.[0] || "";
        const last = lastName?.[0] || "";
        return (first + last).toUpperCase() || "U";
    };

    return (
        <Modal
            open={open && entity === EntityType.VIEW_USER}
            onClose={handleClose}
            closeOnBackdrop={false}
            size="xl"
            overlay="medium"
        >
            <Modal.Header className="border-none pb-2">
                <div>
                    <div className="flex items-center gap-3">
                        {/* Avatar Display in Header */}
                        <Avatar className="size-16">
                            <AvatarImage
                                src={formData?.livenessImageUrl ?? undefined}
                                alt="Liveness Image"
                            />
                            <AvatarFallback>
                                {getInitials(formData?.firstName, formData?.lastName)}
                            </AvatarFallback>
                        </Avatar>
                        <Modal.Title className="text-24 font-semibold">
                            User Details
                        </Modal.Title>
                    </div>
                </div>
                <Modal.Close />
            </Modal.Header>
            <hr className="mt-0" />
            <Modal.Content className="py-4">
                <div className="space-y-4">
                    {formData?.firstName && (
                        <DisplayDetail
                            label="First Name"
                            description={formData?.firstName}
                        />
                    )}
                    {formData?.lastName && (
                        <DisplayDetail
                            label="Last Name"
                            description={capitalize(formData?.lastName) || "---"}
                        />
                    )}
                    <DisplayDetail
                        label="Email Address"
                        description={formData?.email || "---"}
                    />
                    <DisplayDetail
                        label="Phone Number"
                        description={formData?.phone || "---"}
                    />
                    <DisplayDetail
                        label="Address"
                        description={formData?.address || "---"}
                    />
                    <DisplayDetail
                        label="User Type"
                        description={capitalize(formData?.userType) || "---"}
                    />

                    {/* --- KYC Verification Statuses --- */}
                    <DisplayDetail
                        label="Liveness Status"
                        description={
                            <Badge
                                variant={
                                    formData?.kyc?.livenessDone
                                        ? "success"
                                        : "destructive"
                                }
                            >
                                {formData?.kyc?.livenessDone ? "Completed" : "Pending"}
                            </Badge>
                        }
                    />
                    <DisplayDetail
                        label="BVN Status"
                        description={
                            <div className="flex items-center gap-2">
                                <span className="font-semibold text-black">
                                    {formData?.bvn || "---"}
                                </span>
                                <Badge
                                    variant={
                                        formData?.kyc?.bvnVerified
                                            ? "success"
                                            : "destructive"
                                    }
                                >
                                    {formData?.kyc?.bvnVerified
                                        ? "Verified"
                                        : "Unverified"}
                                </Badge>
                            </div>
                        }
                    />
                    <DisplayDetail
                        label="NIN Status"
                        description={
                            <div className="flex items-center gap-2">
                                <span className="font-semibold text-black">
                                    {formData?.nin || "---"}
                                </span>
                                <Badge
                                    variant={
                                        formData?.kyc?.ninVerified
                                            ? "success"
                                            : "destructive"
                                    }
                                >
                                    {formData?.kyc?.ninVerified
                                        ? "Verified"
                                        : "Unverified"}
                                </Badge>
                            </div>
                        }
                    />
                    {/* ------------------------------- */}

                    <DisplayDetail
                        label="Created Date"
                        description={
                            (date && format(date, "dd MMM yyyy 'at' HH:mm")) || "---"
                        }
                    />
                </div>
            </Modal.Content>
            <Modal.Footer className="mt-4 flex justify-center border-none bg-slate-200">
                <Button
                    label="Close"
                    variant="slate"
                    onClick={handleClose}
                    className="px-10"
                />
            </Modal.Footer>
        </Modal>
    );
}

function DisplayDetail({
    label,
    description,
}: {
    label: string;
    description: string | ReactNode;
}) {
    return (
        <div className="flex flex-col gap-1 border-b border-dashed pb-4 sm:flex-row sm:items-start sm:justify-between">
            <span className="text-pmd shrink-0 text-slate-800">{label}</span>
            {typeof description === "string" ? (
                <span className="text-plg font-semibold wrap-break-word text-black sm:max-w-[65%] sm:text-right">
                    {description}
                </span>
            ) : (
                description
            )}
        </div>
    );
}
