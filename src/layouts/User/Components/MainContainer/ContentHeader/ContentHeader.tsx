import cn from 'classnames';

import { Button, ButtonVsLink } from 'shared/ui/Button/ButtonVsLink/ButtonVsLink';
import { ButtonVariant } from 'shared/ui/Button/Button';

import cls from './ContentHeader.module.scss';

export enum ContentHeaderTheme {
	Default = 'default',
}

export interface ContentHeaderProps {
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

