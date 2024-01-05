import { SelectItem } from 'shared/ui/Select/type';

export enum BusinessProcess {
	ServiceNote,
	AcquisitionRequest,
	Message,
	Task,
}

export const businessProcessOptions: SelectItem<BusinessProcess>[] = [
	{ value: BusinessProcess.ServiceNote, label: 'Служебная записка'},
	{ value: BusinessProcess.AcquisitionRequest, label: 'Заявка на приобретение'},
	{ value: BusinessProcess.Message, label: 'Послание'},
];

export const communicationProcessOptions: SelectItem<BusinessProcess>[] = [
	{ value: BusinessProcess.Task, label: 'Задача'},
];
