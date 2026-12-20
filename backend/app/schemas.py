from typing import Optional
from pydantic import BaseModel


class CareGuide(BaseModel):
    common_name: str
    scientific_name: str
    temperament: str
    min_tank_liters: int
    temperature_c: str
    ph_range: str
    diet: str
    tank_mates: str
    care_tips: str


class PredictionResponse(BaseModel):
    identified: bool
    confidence: float
    species_key: Optional[str] = None
    message: Optional[str] = None
    care_guide: Optional[CareGuide] = None
