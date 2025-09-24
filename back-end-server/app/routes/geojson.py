import os
import uuid
import json
from fastapi import HTTPException, APIRouter, status
from fastapi.responses import JSONResponse
import pandas as pd
import geopandas as gpd
from app import models

router = APIRouter(
  prefix="/geojson",
  tags=["geojson"]
)

UPLOAD_DIRECTORY = os.getenv("UPLOAD_DIRECTORY")

@router.post("/points/{file_name}", status_code=status.HTTP_201_CREATED)
async def save_point(file_name: str, point: models.Point):
  file_path = os.path.join(UPLOAD_DIRECTORY, file_name)

  if not os.path.exists(file_path):
    raise HTTPException(
      status_code=status.HTTP_404_NOT_FOUND, 
      detail=f"Arquivo '{file_name}' não encontrado."
    )

  try:
    gdf = gpd.read_file(file_path)
    crs = gdf.crs
    
    new_point_gdf = gpd.GeoDataFrame(
      [{
        "id": str(uuid.uuid4()),
        "latitude": point.latitude,
        "longitude": point.longitude,
        "desc_uso_solo": point.desc_uso_solo
      }],
      geometry=gpd.points_from_xy([point.longitude], [point.latitude]),
      crs=crs
    )

    updated_gdf = pd.concat([gdf, new_point_gdf], ignore_index=True)
    
    updated_gdf.to_file(file_path, driver="GeoJSON")

    return JSONResponse(content={"message": "Ponto salvo com sucesso!"})

  except Exception as e:
    raise HTTPException(
      status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
      detail=f"Erro ao salvar o ponto: {e}"
    )
  
@router.get("/points/{file_name}")
async def list_points(file_name: str):
  file_path = os.path.join(UPLOAD_DIRECTORY, file_name)

  if not os.path.exists(file_path):
    raise HTTPException(
      status_code=status.HTTP_404_NOT_FOUND,
      detail=f"Arquivo '{file_name}' não encontrado."
    )

  try:
    gdf = gpd.read_file(file_path)

    points_gdf = gdf[gdf.geometry.type == 'Point']
    
    return JSONResponse(content=json.loads(points_gdf.to_json()))

  except Exception as e:
    raise HTTPException(
      status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
      detail=f"Erro ao carregar os pontos: {e}"
    )

@router.get("/{file_name}", status_code=status.HTTP_200_OK)
async def get_geojson(file_name: str):
  file_path = os.path.join(UPLOAD_DIRECTORY, file_name)

  if not os.path.exists(file_path):
    raise HTTPException(
      status_code=status.HTTP_404_NOT_FOUND, 
      detail=f"Arquivo '{file_name}' não encontrado."
    )

  try:
    gdf = gpd.read_file(file_path)

    return JSONResponse(content=gdf.to_json())
  except Exception as e:
    raise HTTPException(
      status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
      detail=f"Erro ao processar o arquivo GeoJSON: {e}"
    )
  

@router.get("/percentage/{file_name}/{property_name}", status_code=status.HTTP_200_OK)
async def calculate_percentage(file_name: str, property_name: str):
  file_path = os.path.join(UPLOAD_DIRECTORY, file_name)

  if not os.path.exists(file_path):
    raise HTTPException(
      status_code=status.HTTP_404_NOT_FOUND,
      detail=f"Arquivo '{file_name}' não encontrado."
    )

  try:
    gdf = gpd.read_file(file_path)

    gdf_converted = gdf.to_crs(epsg=3857)

    gdf_converted['area_m2'] = gdf_converted.geometry.area

    total_area_m2 = gdf_converted['area_m2'].sum()
    
    filtered_gdf = gdf_converted[gdf_converted['desc_uso_solo'] == property_name]
    
    property_area_m2 = filtered_gdf['area_m2'].sum()
    
    percentage = (property_area_m2 / total_area_m2) * 100 if total_area_m2 > 0 else 0

    property_area_ha = property_area_m2 / 10000
    total_area_ha = total_area_m2 / 10000

    return JSONResponse(content={
      "property_name": property_name,
      "property_area_ha": round(property_area_ha, 2),
      "total_area_ha": round(total_area_ha, 2),
      "percentage": round(percentage, 2)
    })

  except Exception as e:
    raise HTTPException(
      status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
      detail=f"Erro ao calcular a porcentagem: {e}"
    )