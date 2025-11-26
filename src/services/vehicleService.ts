// Servicio para consumir la API de NHTSA

const API_BASE_URL = 'https://vpic.nhtsa.dot.gov/api/vehicles';

export interface VehicleMake {
  MakeId: number;
  MakeName: string;
}

export interface ApiResponse {
  Count: number;
  Message: string;
  SearchCriteria: string;
  Results: VehicleMake[];
}

// Obtener marcas de vehículos de tipo "car"
export const getMakesForCar = async (): Promise<VehicleMake[]> => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/GetMakesForVehicleType/car?format=json`
    );

    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }

    const data: ApiResponse = await response.json();
    return data.Results;
  } catch (error) {
    console.error('Error fetching vehicle makes:', error);
    throw error;
  }
};

export interface VehicleType {
  VehicleTypeId: number;
  VehicleTypeName: string;
}

export interface VehicleTypeApiResponse {
  Count: number;
  Message: string;
  SearchCriteria: string;
  Results: VehicleType[];
}

// Obtener tipos de vehículo para una marca (por MakeId)
export const getVehicleTypesForMakeId = async (
  makeId: number
): Promise<VehicleType[]> => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/GetVehicleTypesForMakeId/${makeId}?format=json`
    );

    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }

    const data: VehicleTypeApiResponse = await response.json();
    return data.Results;
  } catch (error) {
    console.error('Error fetching vehicle types:', error);
    throw error;
  }
};
