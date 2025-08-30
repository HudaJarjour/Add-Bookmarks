export default function DisplayBookmarks({bookmarks,onDelete}){
  
  function handleDelete(category,index){
      if(typeof onDelete==="function"){
      onDelete(category,index);
  }
  }

  
    return(
        <>
          {Object.entries(bookmarks).map(([category,categoryBookmark])=>
          categoryBookmark.map((bookmark,index)=>
            <div key={`${category}-${index}`}>
                <div className="cat">{category}</div>
                <div className="link">
                    <a href={bookmark.url} target="_blank">{bookmark.title}</a>
                </div>
                <button onClick={()=>handleDelete(category,index)}>Delete</button>
            </div>
          )
        )}
        </>
    );
}