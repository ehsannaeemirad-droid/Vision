import type { NavItem } from "../content/lesson";

export function NavList({
  active,
  items,
  onNavigate,
}: {
  active: string;
  items: NavItem[];
  onNavigate?: (id: string) => void;
}) {
  return (
    <nav className="nav" aria-label="Lesson sections">
      <p className="nav__caption">Contents</p>
      <ol className="nav__list">
        {items.map((item, index) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <a
                className={isActive ? "nav__link is-active" : "nav__link"}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={(event) => {
                  if (!onNavigate) return;
                  event.preventDefault();
                  onNavigate(item.id);
                }}
              >
                <span className="nav__index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="nav__label">{item.label}</span>
                <span className="nav__page">{item.page}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
