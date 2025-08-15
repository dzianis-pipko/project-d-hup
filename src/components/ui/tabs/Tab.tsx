interface TabProps {
  label: string;
  icon?: string;
  children: React.ReactNode;
}

const Tab: React.FC<TabProps> = ({ children }) => <div>{children}</div>;

export default Tab;
