import { Link } from 'react-router-dom';
import cn from 'classnames';

import { Button, ButtonVariant } from '../../Button/Button';

import cls from './ContentHeader.module.scss';

interface Button {
	text: string;
	onClick?: () => void;
	route?: string;
}

export enum ContentHeaderTheme {
    Default = 'default',
}

interface ContentHeaderProps {
    title: string;
	primaryButton?: Button;
	secondaryButton?: Button;
    theme?: ContentHeaderTheme;
	className?: string;
}

export const ContentHeader = ({
	className,
	title,
	primaryButton,
	secondaryButton,
	theme = ContentHeaderTheme.Default,
}: ContentHeaderProps) => {
	return (
		<div className={cn(cls.contentHeader, className, cls[theme])}>
			{title &&
				<div className={cls.title}>{title}</div>
			}
			<div className={cls.buttons}>
				<ButtonVsLink
					buttonInfo={secondaryButton}
					variant={ButtonVariant.Outlined}
				/>
				<ButtonVsLink
					buttonInfo={primaryButton}
					variant={ButtonVariant.Contained}
				/>
			</div>
		</div>
	);
};

const ButtonVsLink = ({ buttonInfo, variant }: { buttonInfo: Button, variant: ButtonVariant }) => { //move to shared
	return (
		<>
			{buttonInfo &&
				<>
					{buttonInfo.onClick &&
						<Button
							variant={variant}
							onClick={buttonInfo.onClick}
						>
							{buttonInfo.text}
						</Button>
					}
					{buttonInfo.route &&
						<Link to={buttonInfo.route}>
							<Button
								variant={variant}
							>
								{buttonInfo.text}
							</Button>
						</Link>
					}
				</>
			}
		</>
	);
};
