import { TransferForm } from "@/features/donut-transfer";

import type { TSelectedEmployee } from "../model/modal-give-donut-model";

interface IModalGiveDonutTransferStepProps {
	employee: TSelectedEmployee;
	onBack: VoidFunction;
	onCancel: VoidFunction;
	onError: (message?: string) => void;
	onSuccess: VoidFunction;
}

export function ModalGiveDonutTransferStep({ employee, onBack, onCancel, onError, onSuccess }: IModalGiveDonutTransferStepProps) {
	return <TransferForm id={employee.id} recipient={employee} onBack={onBack} onCancel={onCancel} onSuccess={onSuccess} onError={onError} />;
}
