import os
import shutil
from fastapi import UploadFile, HTTPException, APIRouter, status
from fastapi.responses import JSONResponse

router = APIRouter(
  prefix="/upload",
  tags=["upload"]
)

UPLOAD_DIRECTORY = os.getenv("UPLOAD_DIRECTORY")

@router.post("/geojson", status_code=status.HTTP_201_CREATED)
async def upload_geojson(file: UploadFile):
  if not file.filename.lower().endswith(('.geojson')):
    raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="O arquivo deve ser do tipo GeoJSON.")

  file_path = os.path.join(UPLOAD_DIRECTORY, file.filename)

  try:
    with open(file_path, "wb") as buffer:
      shutil.copyfileobj(file.file, buffer)
  except Exception as e:
    raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=f"Erro ao salvar o arquivo: {e}")
  finally:
    file.file.close()

  return JSONResponse(status_code=status.HTTP_200_OK, content={"message": f"Arquivo '{file.filename}' salvo com sucesso!"})