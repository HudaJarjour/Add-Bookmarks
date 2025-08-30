export default function DisplayCategorySuggestion({bookmarks,update}){
   return(
    <>
      {Object.keys(bookmarks).map((category,index)=>{
        return(
            <span key={index} onClick={()=>{
                update(category);
            }}>{category}</span>
        );
      })}
    </>
   );
}