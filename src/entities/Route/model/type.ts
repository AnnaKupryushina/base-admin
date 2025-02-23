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

export interface StateI {
  id: string;
  title: string;
  points: string[];
  coord?: Coordinates;
}

export interface Stage {
  id: string;
  title: string;
  dateTo: string;
  states: string[]; //StateI
}

export interface Route {
  title: string;
  order: string[];
  values: Record<string, Stage>;
  templateId: number;
  stateTransitions: { start: string; end: string }[];
}

export enum Side {
  Top,
  Right,
  Bottom,
  Left,
}
