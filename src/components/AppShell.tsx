import { PropsWithChildren } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { toggleTheme } from '../hooks/useTheme';

export function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="layout">
      <aside className="sidebar">
        <div>
          <Link to="/" className="brand">Мой трекер задач</Link>
          <p className="sidebarText">Здесь я управляю задачами, слежу за статусами и быстро нахожу нужные записи.</p>
          <nav className="nav">
            <NavLink to="/">Главная</NavLink>
            <NavLink to="/issues">Задачи</NavLink>
            <NavLink to="/create">Новая задача</NavLink>
          </nav>
        </div>
        <button className="themeButton" onClick={toggleTheme}>Сменить тему</button>
      </aside>
      <main className="content">{children}</main>
    </div>
  );
}
