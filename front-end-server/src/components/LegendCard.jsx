import React from 'react';

export default function LegendCard({
  legendItems,
  activeLegendItem,
  setActiveLegendItem,
  handleLegendClick,
}) {
  return (
    <div className='absolute bottom-2 right-2 z-[1000] max-w-[320px] transition-all'>
      <div className='p-4 overflow-y-auto w-auto h-auto bg-white rounded shadow'>
        {legendItems.map((item, index) => (
          <div
            key={index}
            className={`flex items-center my-2 cursor-pointer transition-all duration-200 ${
              activeLegendItem && activeLegendItem !== item.name ? 'opacity-30' : 'opacity-100'
            }`}
            onMouseEnter={() => setActiveLegendItem(item.name)}
            onMouseLeave={() => setActiveLegendItem(null)}
            onClick={() => handleLegendClick(item.name)}
          >
            <span
              className='inline-block w-4 h-4 mr-2 rounded-full border border-gray-300'
              style={{ backgroundColor: item.color }}
            ></span>
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}