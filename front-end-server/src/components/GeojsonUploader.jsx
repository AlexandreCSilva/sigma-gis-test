import React, { useState } from 'react';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function GeojsonUploader({ onFileUploaded }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.name.endsWith('.geojson')) {
      setFile(selectedFile);
      setStatus(`Arquivo selecionado: ${selectedFile.name}`);
    } else {
      setFile(null);
      setStatus('Por favor, selecione um arquivo .geojson.');
    }
  };

  const handleUpload = async () => {
    if (!file) {
      alert('Nenhum arquivo GeoJSON selecionado.');
      return;
    }

    setLoading(true);
    setStatus('Enviando arquivo...');
    
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post('http://localhost:8000/upload/geojson', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const data = response.data;

      if (response.status === 200) {
        setStatus('Upload concluído com sucesso!');
        onFileUploaded(file.name);
      } else {
        setStatus(`Erro no upload: ${data.detail || 'Erro desconhecido'}`);
      }
    } catch (error) {
      setStatus(`Erro de rede: ${error.response?.data?.detail || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <Card className="w-full max-w-md p-6">
        <CardHeader>
          <CardTitle className="text-center">Jogue o arquivo aqui!</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Input
                id="geojson-file"
                type="file"
                accept=".geojson"
                onChange={handleFileChange}
              />
            </div>
            <Button onClick={handleUpload} disabled={!file || loading}>
              {loading ? 'Carregando...' : 'Upload'}
            </Button>
          </div>
          <p className="mt-4 text-center text-sm text-muted-foreground">{status}</p>
        </CardContent>
      </Card>
    </div>
  );
}