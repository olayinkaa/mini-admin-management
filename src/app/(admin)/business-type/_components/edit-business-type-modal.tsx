"use client";

import { Modal } from "@/components/shared/modal";
import useAppStore from "@/store/app-store";
import { EntityType } from "@/types/enum";
import { useShallow } from "zustand/react/shallow";
import { SubmitHandler, useForm } from "react-hook-form";
import TextField from "@/components/forms/rhf/text-field";
import { Button } from "@/components/ui/themed-button";
import {
    BusinessTypeInputs,
    BusinessTypeSchema,
} from "@/validators/business-type-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { BusinessTypeMutation } from "@/services/mutation";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { useEffect } from "react";

const initialValues = {
    type: "",
    description: "",
};

export default function EditBusinessTypeModal() {
    const { open, handleClose, entity, formData } = useAppStore(
        useShallow((state) => ({
            open: state.isOpen,
            handleClose: state.handleClose,
            entity: state.entity,
            formData: state.formData,
        }))
    );

    const { handleSubmit, reset, control } = useForm({
        resolver: zodResolver(BusinessTypeSchema),
        mode: "onChange",
        defaultValues: initialValues,
    });

    const onClose = () => {
        handleClose();
        reset();
    };

    const { mutate: editBusinessType, isPending } = useMutation(
        BusinessTypeMutation.editBusinessType
    );

    useEffect(() => {
        if (formData) {
            reset({
                type: formData?.type,
                description: formData?.description,
            });
        }
    }, [formData, reset]);

    const processForm: SubmitHandler<BusinessTypeInputs> = (data) => {
        editBusinessType(
            {
                data,
                id: formData?.id,
            },
            {
                onSuccess: () => {
                    toast.success("Business type updated successfully");
                    onClose();
                },
                onError: (error) => {
                    toast.error("Failed to update business type");
                    console.log(error);
                },
            }
        );
    };

    return (
        <Modal
            open={open && entity === EntityType.EDIT_BUSINESS_TYPE}
            onClose={onClose}
            closeOnBackdrop={false}
            size="lg"
            overlay="medium"
        >
            <Modal.Header className="border-none pb-2">
                <Modal.Title className="text-plg font-semibold">
                    Edit Business Type
                </Modal.Title>
                <Modal.Close />
            </Modal.Header>
            <Modal.Content className="grid gap-4">
                <div>
                    <TextField
                        label="Business Type"
                        name="type"
                        control={control}
                        placeholder="Enter business type"
                        autoComplete="off"
                    />
                </div>
                <div>
                    <TextField
                        label="Business Type Description"
                        name="description"
                        control={control}
                        placeholder="Enter business type description"
                        autoComplete="off"
                    />
                </div>
            </Modal.Content>
            <Modal.Footer className="mt-2 flex justify-between border-none bg-slate-200">
                <Button
                    label="Cancel"
                    variant="slate"
                    size={"md"}
                    onClick={onClose}
                    className="px-10"
                    disabled={isPending}
                />
                <Button
                    label="Create"
                    variant="dark"
                    className="px-10"
                    size={"md"}
                    onClick={handleSubmit(processForm)}
                    isLoading={isPending}
                />
            </Modal.Footer>
        </Modal>
    );
}
