import { useTheme } from 'App/providers/ThemeProvider/ui/ThemeProvider';

export const ThemeSwitcher = () => {
    const { toggleTheme } = useTheme();

    return (
        <button onClick={toggleTheme}>Toggle Theme</button>
    );
}
