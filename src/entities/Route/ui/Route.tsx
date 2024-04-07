import { useState } from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';

import { Button, ButtonVariant } from 'shared/ui/Button';
import { Input } from 'shared/ui/Input/UncontrolledInput';
import { CloseButtonIcon } from 'shared/ui/Button/IconButton/CloseIconButton';

import cls from './Route.module.scss';

interface Route {
	id: number;
	points: Record<number, number>;
	title: string;
	coordinates: { top: number, left: number };
}

const initialStatus = {
	id: 0,
	points: {},
	title: '',
	coordinates: { top: 0, left: 0 },
};

export const Route  = ({ setToggle }: { setToggle: () => void }) => {
	const [route, setRoute] = useState({});
	const [steps, setSteps] = useState([]);

	const addStep = () => {
		setSteps(steps => ([...steps, { title: '' }]));
	};

	return (
		<div className={cls.container}>
			<div className={cls.buttonsContainer}>
				<Button onClick={addStep} variant={ButtonVariant.Contained}>
					Добавить шаг
				</Button>
			</div>
			<div className={cls.board}>
				<TransformWrapper
					minScale={0.1}
					limitToBounds={false}
					centerZoomedOut={false}
					doubleClick={{ disabled: true }}
				>
					<TransformComponent wrapperClass={cls.panContainer}>
						<div className={cls.pan}>
							{steps.map((step, i) => <Step key={i} />)}
						</div>
					</TransformComponent>
				</TransformWrapper>
			</div>
			<CloseButtonIcon className={cls.close} onClick={setToggle} />
		</div>
	);
};

export const Step  = () => {
	const [status, setStatus] = useState([]);

	const addStatus = () => {
		setStatus(steps => ([...steps, { title: '' }]));
	};

	return (
		<div className={cls.step}>
			{/* <Input /> */}
			<Button onClick={addStatus} variant={ButtonVariant.Contained}>
				Добавить статус
			</Button>
			<div className={cls.stepContainer}>
				{status.map((status, i) => <Status key={i} />)}
			</div>
		</div>
	);
};


export const Status  = () => {
	const [coord, setCoord] = useState({ top: 0, left: 0 });

	return (
		<div className={cls.statusContainer} style={coord}>
			{/* <Input /> */}
			<div className={cls.status}>

			</div>
		</div>
	);
};
