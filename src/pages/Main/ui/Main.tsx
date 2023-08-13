import { useState } from 'react';
//import { Loader } from 'shared/ui/Loader';
import { Modal } from 'shared/ui/Modal/Modal';

export const Main = () => {
	const [open, setIsOpen] = useState(false);

	return (
		<>
			<button onClick={() => setIsOpen(true)}>toggle</button>
			<Modal isOpen={open} onClose={() => setIsOpen(false)} >4</Modal>
		</>
	);
};
