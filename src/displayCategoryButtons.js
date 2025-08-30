import { useState } from "react";

export default function DisplayCategoryButtons({ bookmarks, setShow, setActiveCategory,activeCategory}){
  return (
    <>
      {Object.keys(bookmarks).map((category, index) => (
        <span
          key={index}
          onClick={() => {
            setActiveCategory(category);
            setShow(false);            // لتلوين الزر فقط
            setActiveCategory(category);    // نحدّد التصنيف في الأب
            localStorage.setItem("active-category", category);
            // if (typeof setShow === "function") setShow(); // يُظهر القسم السفلي فقط
          }}
          className={activeCategory === category ? "active" : ""}
        >
          {category}
        </span>
      ))}
    </>
  );
}