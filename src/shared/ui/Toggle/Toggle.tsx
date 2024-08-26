import cn from 'classnames';

import cls from './Toggle.module.scss';

interface ToggleProps {
	checked: boolean | null;
	onChange: (checked: boolean) => void;
	isIntermediate?: boolean;
}

export const Toggle = ({
	checked,
	onChange,
	isIntermediate = false,
}: ToggleProps) => {
	const handleChange = () => {
		// if (isIntermediate) {

		// }
		onChange(!checked);
	};

	return (
		<label className={cls.toggle}>
			<input type='checkbox' checked={checked ?? false} onChange={handleChange} />
			<span className={cn(cls.slider, { [cls.intermediate]: isIntermediate } )}></span>
		</label>
	);
};
