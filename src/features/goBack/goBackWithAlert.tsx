import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Button, ButtonVariant, ButtonSize } from 'shared/ui/Button';
import { Modal } from 'shared/ui/Modal/Modal';
import Close from 'shared/assets/icons/close.svg';
import GoBack from 'shared/assets/icons/goBack.svg';

import cls from './goBackWithAlert.module.scss';

interface GoBackWithAlertProps {
  checkHasChanged: () => boolean;
  alertMessage: string;
}

const GoBackWithAlert = ({ checkHasChanged, alertMessage }: GoBackWithAlertProps) => {
  const navigate = useNavigate();
  const [showAlert, setShowAlert] = useState(false);

  const handleGoBack = () => {
    if (checkHasChanged()) {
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
      <Button onClick={handleGoBack} variant={ButtonVariant.Clear} size={ButtonSize.XS}>
        <GoBack />
      </Button>
      <Modal isOpen={showAlert}>
        <div className={cls.header}>
          <Button onClick={handleCancelBack} variant={ButtonVariant.Clear} size={ButtonSize.S}>
            <Close />
          </Button>
        </div>
        <p>{alertMessage}</p>
        <div className={cls.container}>
          <Button onClick={handleConfirmBack} variant={ButtonVariant.Contained} size={ButtonSize.M}>
            Да
          </Button>
          <Button onClick={handleCancelBack} variant={ButtonVariant.Outlined} size={ButtonSize.M}>
            Нет
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default GoBackWithAlert;
