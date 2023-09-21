import { 
	useState, 
	createContext, 
	useMemo, 
	PropsWithChildren, 
	Dispatch, 
	SetStateAction, 
	useContext, 
	useCallback, 
} from 'react';

export enum Theme {
    Light = 'app_light_theme',
    Dark = 'app_dark_theme'
}

interface ThemeContextProps {
    theme?: Theme;
    setTheme?: Dispatch<SetStateAction<Theme>>;
}

export const ThemeContext = createContext<ThemeContextProps>({});

const defaultTheme = localStorage.getItem('theme') as unknown as Theme || Theme.Light;

export const ThemeProvider = ({ children }: PropsWithChildren) => {
	const [theme, setTheme] = useState<Theme>(defaultTheme);

	const value = useMemo(() => ({ theme, setTheme }), [theme]);

	return (
		<ThemeContext.Provider value={value}>
			{children}
		</ThemeContext.Provider>
	);
};

interface useThemeResult {
    toggleTheme: () => void;
    theme: Theme;
}

export const useTheme = (): useThemeResult => {
	const { theme, setTheme } = useContext(ThemeContext);

	const toggleTheme = useCallback(() => {
		const newTheme = theme === Theme.Dark ? Theme.Light : Theme.Dark;

		setTheme(newTheme);
		document.body.className = newTheme;
		localStorage.setItem('theme', newTheme);
	}, [setTheme, theme]);

	return { toggleTheme, theme };
};
