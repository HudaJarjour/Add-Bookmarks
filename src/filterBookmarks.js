export default function FilterBookmarks({ bookmarks1, activeCategory,onDelete }) {
  const key = activeCategory||"";
  const list = bookmarks1[key]||[];

  function handleDelete(activeCategory,index){
    if(typeof onDelete==="function") onDelete(activeCategory,index);
  }
  return (
    <>
      {list.map((bookmark, index) => (
        <div key={index}>
          <span className="number">{index + 1}</span>
          <div className="cat">{bookmark.title}</div>
          <button onClick={()=>handleDelete(activeCategory,index)}>Delete</button>
        </div>
      ))}
    </>
  );
}