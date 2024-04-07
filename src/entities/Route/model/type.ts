import { Dayjs } from 'dayjs';

export interface StateTransition {
	previousState: string;
	currentState: string;
	nextState: string;
}

export interface StageTransition {
	previousStage: string;
	currentStage: string;
	nextStage: string;
}

export interface Stage {
	name: string;
	priority: string;
	dateTo: Dayjs;
	groupId: number;
	states: { name: string }[];
	stateTransitions: StateTransition[];
}

export interface Route {
	title: string;
	stages: Stage[];
	stageTransitions: StageTransition[];
	templateId: number;
}
