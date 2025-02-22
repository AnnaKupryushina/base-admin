import { Link } from 'react-router-dom';

import { Button, ButtonVariant } from '../Button';

export interface ButtonI {
  text: string;
  onClick?: () => void;
  route?: string;
}

export const ButtonVsLink = ({ buttonInfo, variant }: { buttonInfo: ButtonI; variant: ButtonVariant }) => {
  return (
    buttonInfo && (
      <>
        {buttonInfo.onClick && (
          <Button variant={variant} onClick={buttonInfo.onClick}>
            {buttonInfo.text}
          </Button>
        )}
        {buttonInfo.route && (
          <Link to={buttonInfo.route}>
            <Button variant={variant}>{buttonInfo.text}</Button>
          </Link>
        )}
      </>
    )
  );
};
