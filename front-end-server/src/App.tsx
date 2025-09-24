import React, { useState } from 'react';
import GeojsonUploader from './components/GeojsonUploader';
import MapViewer from './components/MapViewer';

function App() {
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  const handleFileUploaded = (fileName: string) => {
    setUploadedFileName(fileName);
  };

  const handleGoBack = () => {
    setUploadedFileName(null);
  };

  return (
    <div className="h-scren w-screen">
      {uploadedFileName
        ? <MapViewer fileName={uploadedFileName} onGoBack={handleGoBack}/>
        : <GeojsonUploader onFileUploaded={handleFileUploaded} />
      }
    </div>
  );
}

export default App;