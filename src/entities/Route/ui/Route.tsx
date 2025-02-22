import { useState, MouseEvent, useReducer, useInsertionEffect, useEffect } from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { FormProvider, UseFormReturn } from 'react-hook-form';
import { v4 as uuidv4 } from 'uuid';
import { useSelector } from 'react-redux';
import { useXarrow } from 'react-xarrows';

import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';
import { Button, ButtonVariant, DeleteButtonIcon } from 'shared/ui/Button';
import { CloseButtonIcon } from 'shared/ui/Button/IconButton/CloseIconButton';
import { Select } from 'shared/ui/Select/ControlledSelect';
import { EditableTextField } from 'features/EditableTextField/EditableTextField'; //
import { useToggle } from 'shared/lib/hooks/useToggle';
import { Input } from 'shared/ui/Input/ControlledInput';
import { Points } from 'entities/Points/ui/Points'; //
import { Arrows } from 'entities/Arrow/ui/Arrows'; //
import { arrowsSlice } from 'entities/Arrow/model/slice/ArrowSlice';
import { getArrows } from 'entities/Arrow/model/slice/selectors';

import { Route as RouteType, Side, Stage as StageType, StateI } from '../model/type';

import cls from './Route.module.scss';

const stopPropagation = (event: MouseEvent) => {
  event.stopPropagation();
};

const DOUBLE_CLICK = { disabled: true };

interface RouteProps {
  methods?: UseFormReturn<FormData>;
  initialValues?: RouteType;
  setToggle: () => void;
}

export const Route = ({ setToggle, methods, initialValues }: RouteProps) => {
  const dispatch = useAppDispatch();
  const updateXarrow = useXarrow();

  const arrows = useSelector(getArrows);

  const [title, setTitle] = useState('');
  const [steps, setSteps] = useState([]);

  const addStep = () => {
    setSteps(steps => [...steps, uuidv4()]);
  };

  const removeStep = (id: string) => {
    setSteps(steps => [...steps.filter(step => step !== id)]);
    dispatch(arrowsSlice.actions.removeArrow({ id }));
  };

  useEffect(() => {
    updateXarrow();
  }, [arrows, updateXarrow]);

  return (
    <FormProvider {...methods}>
      <div className={cls.container}>
        <div className={cls.buttonsContainer}>
          <Button onClick={addStep} variant={ButtonVariant.Contained}>
            Добавить этап
          </Button>
          <EditableTextField
            className={cls.routeTitle}
            value={title}
            onChange={setTitle}
            placeholder="Название этапа"
            onMouseDown={stopPropagation}
          />
        </div>
        <div className={cls.board}>
          <TransformWrapper
            minScale={0.1}
            limitToBounds={false}
            centerZoomedOut={false}
            doubleClick={DOUBLE_CLICK}
            onWheel={updateXarrow}
            onWheelStop={updateXarrow}
            onPanning={updateXarrow}>
            <TransformComponent wrapperClass={cls.panContainer}>
              <div className={cls.pan}>
                {steps.map(step => (
                  <Stage key={step} id={step} removeStep={removeStep} />
                ))}
              </div>
            </TransformComponent>
          </TransformWrapper>
        </div>
        <Arrows arrows={arrows} />
        <CloseButtonIcon className={cls.close} onClick={setToggle} />
      </div>
    </FormProvider>
  );
};

function reducer(state: StageType, action: { type: string; payload: string }) {
  if (action.type === 'setTitle') {
    return {
      ...state,
      title: action.payload,
    };
  } else if (action.type === 'setStatus') {
    return {
      ...state,
      states: [...state.states, action.payload],
    };
  } else if (action.type === 'removeStatus') {
    return {
      ...state,
      states: state.states.filter(state => state !== action.payload),
    };
  } else if (action.type === 'setDate') {
    return {
      ...state,
      dateTo: action.payload,
    };
  }
}

export const Stage = ({ id, removeStep }: { id: string; removeStep: (id: string) => void }) => {
  const [step, dispatch] = useReducer(reducer, { id, title: '', dateTo: '', states: [] });

  const changeTitle = (status: string) => dispatch({ type: 'setTitle', payload: status });

  const addStatus = () => dispatch({ type: 'setStatus', payload: uuidv4() });

  const setDate = (date: string) => dispatch({ type: 'setDate', payload: date });

  const removeStatus = (id: string) => dispatch({ type: 'removeStatus', payload: id });

  const appDispatch = useAppDispatch();

  const onRemove = (id: string) => {
    removeStatus(id);
    appDispatch(arrowsSlice.actions.removeArrow({ id }));
  };

  const remove = () => {
    removeStep(id);

    step.states.forEach(id => {
      appDispatch(arrowsSlice.actions.removeArrow({ id }));
    });
  };

  return (
    <div className={cls.step}>
      <DeleteButtonIcon className={cls.deleteButton} onClick={remove} />
      <EditableTextField
        value={step.title}
        onChange={changeTitle}
        placeholder="Название стадии"
        onMouseDown={stopPropagation}
      />
      <Input value={step.dateTo} onChange={setDate} type="date" placeholder="Дата до" />
      <Select //нужен эндпоинт для получения отделов
        options={[]}
        label="Добавить отдел"
      />
      <Button className={cls.addStatusButton} onClick={addStatus} variant={ButtonVariant.Contained}>
        Добавить статус
      </Button>
      <div className={cls.stepContainer}>
        {step.states.map(status => (
          <Status key={status} id={status} removeStatus={onRemove} />
        ))}
      </div>
    </div>
  );
};

const pointsInitial = {
  1: '',
  2: '',
  3: '',
  4: '',
  5: '',
  6: '',
  7: '',
  8: '',
};

function statusReducer(state: StateI, action: { type: string; payload: string | { side: Side } }) {
  if (action.type === 'setTitle' && typeof action.payload === 'string') {
    return {
      ...state,
      title: action.payload,
    };
  }
}

export const Status = ({ id, removeStatus }: { id: string; removeStatus: (id: string) => void }) => {
  const [step, dispatch] = useReducer(statusReducer, { id, title: '', points: [], coord: { top: 0, left: 0 } });
  const [togglePoints, setToggle] = useToggle(false);

  const changeTitle = (title: string) => dispatch({ type: 'setTitle', payload: title });

  return (
    <div
      className={cls.statusContainer}
      style={step.coord}
      onMouseOver={setToggle}
      onMouseOut={setToggle}
      onMouseDown={stopPropagation}>
      <DeleteButtonIcon className={cls.deleteButton} onClick={() => removeStatus(id)} />
      <Points togglePoints={togglePoints} parentId={id} />
      <EditableTextField
        className={cls.statusTitle}
        value={step.title}
        onChange={changeTitle}
        placeholder="Название статуса"
      />
    </div>
  );
};
