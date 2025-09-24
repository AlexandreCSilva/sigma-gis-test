from pydantic import BaseModel

class Point(BaseModel):
  latitude: float
  longitude: float
  desc_uso_solo: str