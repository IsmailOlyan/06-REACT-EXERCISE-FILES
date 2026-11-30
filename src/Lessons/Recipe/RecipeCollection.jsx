import { useState } from 'react';

function RecipeCollection() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'breakfast', 'lunch', 'dinner', 'dessert'];

  

  return (
    <div className='min-h-screen py-8 px-4'>

      <div className='max-w-4xl mx-auto'>
        {/* header */}
       <div>
         <h1 className='text-center mb-12'>My Recipe Collection</h1>
        <p className='text-gray-500 '>Find your Favorite Recipes and Cook Now!</p>
       </div>
      </div>

    </div>
  
  );
}

export default RecipeCollection; 