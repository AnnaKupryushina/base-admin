import cls from './Toggle.module.scss';

interface ToggleProps {
	checked: boolean;
	onChange: (checked: boolean) => void;
}

const Toggle = ({ checked, onChange }: ToggleProps) => {
	const handleChange = () => {
		onChange(!checked);
	};

	return (
		<label className={cls.toggle}>
			<input type="checkbox" checked={checked} onChange={handleChange} />
			<span className={cls.slider}></span>
		</label>
	);
};

export default Toggle;
