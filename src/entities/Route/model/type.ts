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

interface Coordinates {
	top: number;
	left: number;
}

// interface Status {
// 	id: number;
// 	points: Record<number, number>;
// 	title: string;
// 	coordinates: { top: number, left: number };
// }


export interface StateI {
	id: string;
	title: string; //name переименовать в title чтобы одинаково
	points: string[]; //
	coord?: Coordinates;
}

export interface Stage {
	id: string;
	title: string; //name переименовать в title
	//priority: string; //?
	dateTo: Dayjs;
	//groupId: number; //?
	//states: { name: string, stateTransitions: StateTransition[] }[]; //переименовать в статус? перенести стрелки сюда
	states: StateI[];
	//stateTransitions?: StateTransition[];
	//points: string[]; //
}

export interface Route {
	title: string;
	//stages?: Stage[];
	//stageTransitions: StageTransition[];
	order: string[]; //
	values: Record<string, Stage>; //
	templateId: number;
	stateTransitions: { start: string, end: string }[];
}

export enum Side {
	Top,
	Right,
	Bottom,
	Left
}
