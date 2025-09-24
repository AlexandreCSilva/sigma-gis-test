import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Button } from '@/components/ui/button';
import axios from 'axios';
import LegendCard from './LegendCard';
import PercentageInfoCard from './PercentageInfoCard';
import MarkerManager from './MarkerManager';

export default function MapViewer({ fileName, onGoBack }) {
  const [geojson, setGeojson] = useState(null);
  const [legendItems, setLegendItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeLegendItem, setActiveLegendItem] = useState(null);
  const [percentageInfo, setPercentageInfo] = useState(null);

  const [isAddingMarker, setAddingMarker] = useState(false);
  const [formInfo, setFormInfo] = useState({
    visible: false,
    position: [0, 0],
    text: '',
  });
  const [tempMarkerPosition, setTempMarkerPosition] = useState(null);
  const [savedMarkers, setSavedMarkers] = useState([]);

  useEffect(() => {
    const fetchGeojson = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/geojson/${fileName}`);
        const parsedGeojson = typeof response.data === 'string' ? JSON.parse(response.data) : response.data;
        setGeojson(parsedGeojson);
        const propertiesMap = new Map();
        if (parsedGeojson && parsedGeojson.features) {
          parsedGeojson.features.forEach(feature => {
            if (feature.properties && feature.properties.desc_uso_solo && feature.properties.rgb) {
              propertiesMap.set(feature.properties.desc_uso_solo, feature.properties.rgb);
            }
          });
        }
        const items = Array.from(propertiesMap, ([name, color]) => ({ name, color }));
        setLegendItems(items);
      } catch (err) {
        setError(err.message || 'Erro ao carregar o GeoJSON.');
      } finally {
        setLoading(false);
      }
    };
    fetchGeojson();
  }, [fileName]);

  const handleLegendClick = async (propertyName) => {
    setActiveLegendItem(propertyName);
    setPercentageInfo(null);
    try {
      const response = await axios.get(`http://localhost:8000/geojson/percentage/${fileName}/${propertyName}`);
      setPercentageInfo(response.data);
    } catch (err) {
      setPercentageInfo({ error: 'Erro ao carregar os dados de porcentagem.' });
    }
  };

  const geojsonStyle = (feature) => {
    const isFeatureActive = feature.properties.desc_uso_solo === activeLegendItem;
    const color = feature.properties.rgb || '#ccc';
    return {
      fillColor: color,
      weight: 1,
      opacity: 1,
      color: 'black',
      fillOpacity: isFeatureActive || !activeLegendItem ? 0.7 : 0.1,
    };
  };

  const handleSave = async () => {
    const pointData = {
      latitude: tempMarkerPosition[0],
      longitude: tempMarkerPosition[1],
      desc_uso_solo: formInfo.text,
    };
    try {
      await axios.post(`http://localhost:8000/geojson/points/${fileName}`, pointData);
      if (formInfo.text.trim()) {
        setSavedMarkers([
          ...savedMarkers,
          {
            position: tempMarkerPosition,
            description: formInfo.text,
          },
        ]);
      }
      setFormInfo({ visible: false, position: [0, 0], text: '' });
      setTempMarkerPosition(null);
    } catch (error) {
      alert('Erro ao salvar o ponto. Tente novamente.');
    }
  };

  const handleExit = () => {
    setFormInfo({ visible: false, position: [0, 0], text: '' });
    setTempMarkerPosition(null);
    setAddingMarker(false);
  };

  if (loading)
    return (
      <div className='flex items-center justify-center min-h-screen'>
        Carregando mapa...
      </div>
    );
  if (error)
    return (
      <div className='flex items-center justify-center min-h-screen text-red-500'>
        Erro: {error}
      </div>
    );

  return (
    <div className='flex w-full h-screen relative'>
      <PercentageInfoCard percentageInfo={percentageInfo} />
      <LegendCard
        legendItems={legendItems}
        activeLegendItem={activeLegendItem}
        setActiveLegendItem={setActiveLegendItem}
        handleLegendClick={handleLegendClick}
      />
      <div className='flex-grow h-full'>
        <MapContainer center={[-20.47, -49.57]} zoom={13} className='h-full w-full'>
          <TileLayer
            url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
            attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
          />
          {geojson && <GeoJSON data={geojson} style={geojsonStyle} />}
          <MarkerManager
            isAddingMarker={isAddingMarker}
            setAddingMarker={setAddingMarker}
            formInfo={formInfo}
            setFormInfo={setFormInfo}
            tempMarkerPosition={tempMarkerPosition}
            setTempMarkerPosition={setTempMarkerPosition}
            savedMarkers={savedMarkers}
            handleSave={handleSave}
            handleExit={handleExit}
          />
        </MapContainer>
        {!formInfo.visible && (
          <div className='absolute top-2 left-12 z-[1000] flex flex-col gap-2'>
            <Button
              onClick={() => setAddingMarker(true)}
              disabled={isAddingMarker}
            >
              {!isAddingMarker
                ? 'Adicionar Marcador'
                : 'Clique onde deseja adicionar o marcador'}
            </Button>
          </div>
        )}
        <Button
          onClick={onGoBack}
          className='absolute bottom-2 left-2 z-[1000]'
        >
          Voltar
        </Button>
      </div>
    </div>
  );
}