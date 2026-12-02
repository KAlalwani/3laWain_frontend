function MenuList({ menuItems }) {
  return (
    <ul className="menu-list">
      {menuItems.map((item) => (
        <li key={item.id}>{item.name}: {item.price} BD</li>
      ))}
    </ul>
  );
}
export default MenuList;