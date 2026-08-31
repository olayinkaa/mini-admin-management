import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Loader } from "@/components/icons";

interface IProps {
    open: boolean;
    isPending: boolean;
    handleClose: () => void;
    handleSubmit: () => void;
    title?: string;
    description?: string;
}

export default function ConfirmAlert({
    open,
    handleClose,
    handleSubmit,
    isPending,
    title,
    description,
}: IProps) {
    return (
        <div>
            <AlertDialog open={open} onOpenChange={handleClose}>
                <AlertDialogContent className="flex flex-col items-center justify-center text-center">
                    <AlertDialogHeader className="flex! flex-col items-center! justify-center! gap-4">
                        <AlertDialogTitle className="text-h3! font-bold">
                            {title || "Confirm Details"}
                        </AlertDialogTitle>
                        <AlertDialogDescription className="flex flex-col space-y-2">
                            <span className="text-h5 font-medium">
                                {description ||
                                    "Would you like to proceed to submit the form ?"}
                            </span>
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel
                            disabled={isPending}
                            onClick={(e) => {
                                e.preventDefault();
                                handleClose();
                            }}
                        >
                            Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                            disabled={isPending}
                            onClick={(e) => {
                                e.preventDefault();
                                handleSubmit();
                            }}
                        >
                            {isPending ? (
                                <div className="flex items-center gap-2">
                                    <Loader className="text-background animate-spin" />
                                    <div className="flex items-center">
                                        <span className="capitalize">Processing...</span>
                                    </div>
                                </div>
                            ) : (
                                "Submit"
                            )}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
