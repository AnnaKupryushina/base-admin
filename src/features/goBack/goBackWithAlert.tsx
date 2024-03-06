import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Button, ButtonVariant, ButtonSize } from 'shared/ui/Button';
import { Modal } from 'shared/ui/Modal/Modal';
import GoBack from 'shared/assets/icons/goBack.svg';
import { Button, ButtonVariant, ButtonSize } from 'shared/ui/Button';
import { Modal } from 'shared/ui/Modal/Modal';
import GoBack from 'shared/assets/icons/goBack.svg';

interface GoBackWithAlertProps {
	hasChanged: boolean;
	alertMessage: string;
}

const GoBackWithAlert = ({ hasChanged, alertMessage }: GoBackWithAlertProps) => {
	const navigate = useNavigate();
	const [showAlert, setShowAlert] = useState(false);

	const handleGoBack = () => {
		if (hasChanged) {
			setShowAlert(true);
		} else {
			navigate(-1);
		}
	};

	const handleConfirmBack = () => {
		navigate(-1);
		setShowAlert(false);
	};

	const handleCancelBack = () => {
		setShowAlert(false);
	};

	return (
		<div>
			<div className="navigation">
				<Button onClick={handleGoBack} variant={ButtonVariant.Clear} size={ButtonSize.XS}>
					<GoBack />
				</Button>
			</div>
			<Modal isOpen={showAlert}>
				<p>{alertMessage}</p>
				<Button onClick={handleConfirmBack} variant={ButtonVariant.Contained} size={ButtonSize.S}>
			<Modal isOpen={showAlert}>
				<p>{alertMessage}</p>
				<Button onClick={handleConfirmBack} variant={ButtonVariant.Contained} size={ButtonSize.S}>
                        Да
				</Button>
				<Button onClick={handleCancelBack} variant={ButtonVariant.Outlined} size={ButtonSize.S}>
				</Button>
				<Button onClick={handleCancelBack} variant={ButtonVariant.Outlined} size={ButtonSize.S}>
                        Нет
				</Button>
			</Modal>

		</div>
	);
};

export default GoBackWithAlert;