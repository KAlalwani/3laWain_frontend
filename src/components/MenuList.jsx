function MenuList({ menuItems = [], isAdmin, onEdit, onDelete }) {
  if (menuItems.length === 0) {
    return <p>No menu items.</p>;
  }

  return (
    <ul className="menu-list">
      {menuItems.map((item) => (
        <li key={item._id || item.id}>
          {item.name}: {item.price} BD
          {isAdmin ? (
            <>
              {" "}
              <button type="button" onClick={() => onEdit(item._id || item.id)}>
                Edit
              </button>
              <button
                type="button"
                onClick={() => onDelete(item._id || item.id)}
              >
                Delete
              </button>
            </>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
export default MenuList;