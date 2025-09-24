import React from 'react';

export default function PercentageInfoCard({ percentageInfo }) {
  return (
    <div className='absolute top-2 right-2 z-[1000] max-w-[320px] transition-all'>
      <div className='p-4 overflow-y-auto w-auto h-auto bg-white rounded shadow'>
        {!percentageInfo ? (
          <p>Clique nas propriedades da legenda para mais informações.</p>
        ) : (
          <div>
            {percentageInfo.error ? (
              <p className='text-red-500'>{percentageInfo.error}</p>
            ) : (
              <>
                <h2 className='font-bold'>{percentageInfo.property_name}</h2>
                <p>Área: {percentageInfo.property_area_ha} ha</p>
                <p>Porcentagem: {percentageInfo.percentage}%</p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}