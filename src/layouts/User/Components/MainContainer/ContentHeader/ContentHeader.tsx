import cn from 'classnames';

import { ButtonI, ButtonVsLink, ButtonVariant } from 'shared/ui/Button';

import cls from './ContentHeader.module.scss';

export enum ContentHeaderTheme {
	Default = 'default',
}

export interface ContentHeaderProps {
	title: string;
	primaryButton?: ButtonI;
	secondaryButton?: ButtonI;
	backElement?:React.ReactNode; 
	theme?: ContentHeaderTheme;
	className?: string;
}

export const ContentHeader = ({
	className,
	title,
	primaryButton,
	backElement,
	secondaryButton,
	theme = ContentHeaderTheme.Default,
}: ContentHeaderProps) => {
	return (
		<div className={cn(cls.contentHeader, className, cls[theme])}>
			{backElement &&
				<div className={cls.backElement}>{backElement}</div>
			}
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

