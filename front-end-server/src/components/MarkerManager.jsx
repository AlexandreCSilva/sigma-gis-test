import React from 'react';
import { Marker, Popup, useMapEvents } from 'react-leaflet';
import { Button } from '@/components/ui/button';

export function MapEventHandler({
  isAddingMarker,
  setAddingMarker,
  setFormInfo,
  setTempMarkerPosition,
}) {
  useMapEvents({
    click: (e) => {
      if (isAddingMarker) {
        const { lat, lng } = e.latlng;
        setFormInfo({
          visible: true,
          position: [lat, lng],
          text: '',
        });
        setTempMarkerPosition([lat, lng]);
        setAddingMarker(false);
      }
    },
  });
  return null;
}

export function AddMarkerCard({ formInfo, setFormInfo, handleExit, handleSave }) {
  return (
    <div className='fixed inset-0 flex items-center justify-center z-[1001]'>
      <div className='p-4 bg-white border border-gray-300 rounded-lg shadow-lg w-full max-w-md'>
        <h3 className='text-lg font-bold mb-2'>Descrição</h3>
        <textarea
          className='w-full h-24 p-2 border rounded resize-none'
          placeholder='Digite a descrição do marcador.'
          value={formInfo.text}
          onChange={(e) => setFormInfo({ ...formInfo, text: e.target.value })}
        />
        <div className='flex justify-between mt-4'>
          <Button onClick={handleExit} className='bg-red-500 hover:bg-red-600'>
            Sair
          </Button>
          <Button onClick={handleSave} className='bg-green-500 hover:bg-green-600'>
            Salvar
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function MarkerManager({
  isAddingMarker,
  setAddingMarker,
  formInfo,
  setFormInfo,
  tempMarkerPosition,
  setTempMarkerPosition,
  savedMarkers,
  handleSave,
  handleExit,
}) {
  return (
    <>
      <MapEventHandler
        isAddingMarker={isAddingMarker}
        setAddingMarker={setAddingMarker}
        setFormInfo={setFormInfo}
        setTempMarkerPosition={setTempMarkerPosition}
      />

      {tempMarkerPosition && (
        <Marker position={tempMarkerPosition}>
          <Popup>{formInfo.text || 'Adicione uma descrição...'}</Popup>
        </Marker>
      )}

      {savedMarkers.map((marker, index) => (
        <Marker key={index} position={marker.position}>
          <Popup>{marker.description}</Popup>
        </Marker>
      ))}

      {formInfo.visible && (
        <AddMarkerCard
          formInfo={formInfo}
          setFormInfo={setFormInfo}
          handleExit={handleExit}
          handleSave={handleSave}
        />
      )}
    </>
  );
}