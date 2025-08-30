import logo from './logo.svg';
import './App.css';
import Container from '@mui/material/Container';
import Form from './Form';
import DisplayBookmarks from './display';
import { useState,useEffect } from 'react';
import DisplayCategoryButtons from './displayCategoryButtons';
import FilterBookmarks from './filterBookmarks';

function App() {
  const [bookmarks,setBookmarks]=useState({});
  const [show,setShow]=useState(true);
  const [activeCategory,setActiveCategory]=useState(null);

  useEffect(()=>{
    const stored=JSON.parse(localStorage.getItem("bookmarks")) || {};
    setBookmarks(stored);
  },[]);

  function addBookmark(title,url,category){
    const updated={...bookmarks};
    if(!updated[category])updated[category]=[];
    updated[category].push({title,url});
    setBookmarks(updated);
    localStorage.setItem("bookmarks",JSON.stringify(updated));
    setShow(true);
  }

  function deleteBookmark(category,index){
    const updated={...bookmarks};
     updated[category] = updated[category].filter((_, i) => i !== index);
    setBookmarks(updated);
     if (updated[category].length === 0) delete updated[category];
      setShow(true);
    localStorage.setItem("bookmarks",JSON.stringify(updated));
    setActiveCategory(null);
  }

  function showAll(){
     setShow(true);
     setActiveCategory(null);
     localStorage.removeItem("active-category");
  }

  return(
    <>
      <h1>Bookmarks Manager Application</h1>
      <Container maxWidth="lg">
        <Form addBookmark={addBookmark} bookmarks={bookmarks}/>
        <h2 className="all" onClick={showAll}>Show All Bookmarks</h2>
        <div className="category-buttons">
          <h4>Filter Bookmarks By Added Categories</h4>
          {/* مرّر setActiveCategory بدل ما ترسم أي شيء هنا */}
          <div>
            <DisplayCategoryButtons
              bookmarks={bookmarks}
              setShow={setShow}
              setActiveCategory={setActiveCategory}
              activeCategory={activeCategory}
            />
          </div>
        </div>

        <div className="bookmarks">
          {
      show?<DisplayBookmarks bookmarks={bookmarks} onDelete={deleteBookmark}/>
      :<FilterBookmarks bookmarks1={bookmarks} activeCategory={activeCategory} onDelete={deleteBookmark}/>
          }
        </div>
      </Container>
    </>
  );
}
export default App;