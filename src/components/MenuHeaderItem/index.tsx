type MenuHeaderItemProps = {
  optionName: string;
  optionLink: string;
  onNavigate?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
};

export const MenuHeaderItem = ({ optionName, optionLink, onNavigate }: MenuHeaderItemProps) => (
  <a className="nav-link" href={optionLink} onClick={onNavigate}>
    <span aria-hidden="true">#</span>{optionName}
  </a>
);
