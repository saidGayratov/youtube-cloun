import React from 'react';

const CategoryPills = ({ categories, selectedCategory, onSelectCategory }) => {
  return (
    <div className="sticky top-14 z-30 bg-[#0f0f0f]/95 backdrop-blur-md py-3 px-4 flex items-center gap-3 overflow-x-auto no-scrollbar select-none">
      {categories.map((category) => {
        const isSelected = selectedCategory === category;
        return (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`px-3 py-1.5 rounded-lg text-[14px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
              isSelected
                ? 'bg-[#f1f1f1] text-[#0f0f0f]'
                : 'bg-[#272727] text-[#f1f1f1] hover:bg-[#3f3f3f]'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
};

export default CategoryPills;