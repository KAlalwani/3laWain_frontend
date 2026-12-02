function MenuList({ menuItems = [], isAdmin, onEdit, onDelete }) {
  if (menuItems.length === 0) {
    return <p>No menu items.</p>;
  }

  return (
    <ul className="mb-4">
      {menuItems.map((item) => (
        <li key={item._id || item.id} className="mb-3 rounded-lg border border-slate-200 bg-white p-4 flex flex-wrap items-center gap-2">
          {item.name}: {item.price} BD
          {item.description ? <span>{item.description}</span> : null}
          {isAdmin ? (
            <>
              {" "}
              <button type="button" onClick={() => onEdit(item._id || item.id)}>
                Edit
              </button>
              <button
                type="button"
                className="border-red-600 bg-white text-red-600 hover:bg-red-50"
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