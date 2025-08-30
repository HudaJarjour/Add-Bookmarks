import "./App.css";
import { useState,useEffect } from 'react';
import DisplayCategorySuggestion from "./displayCategorySuggestion";

export default function Form({addBookmark,bookmarks}){
    const [title,setTitle]=useState("");
    const [url,setUrl]=useState("");
    const [category,setCategory]=useState("");

    function saveBookmark(){
        if(!title || !url || !category){
        alert("Please Fill All Fields");
        return;
       }
       addBookmark(title,url,category);
       setTitle("");
       setUrl("");
       setCategory("");
    }

    function update(category){
      setCategory(category);
    }

    return(
        <form>
          <h2>Add New Bookmark</h2>
          <input type="text" class="title" placeholder="website Text" value={title} onChange={(e)=>{
            setTitle(e.target.value);
          }}/>
          <input type="url" class="url" placeholder="website URL" value={url} onChange={(e)=>{
            setUrl(e.target.value);
          }}/>
          <div class="category-suggestions">
            <h4>Choose From Categories List Or Add A New One</h4>
            <div>
              <DisplayCategorySuggestion bookmarks={bookmarks} update={update}/>
            </div>
          </div>
          <input type="text" class="category" placeholder="New Category Name" value={category} onChange={(e)=>{
            setCategory(e.target.value);
          }}/>
          <button type="button" onClick={saveBookmark}>Add Bookmark</button>
        </form>
    );
}