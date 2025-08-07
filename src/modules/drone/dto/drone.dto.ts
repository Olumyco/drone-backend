import { IsEnum, IsNotEmpty, IsNumber, IsString, IsUUID, Matches, Max, MaxLength, Min } from "class-validator";
import { ModelWeightType, State } from "../interfaces/drone.interface";

export class CreateDroneDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    serialNumber: string;

    @IsEnum([...Object.values(ModelWeightType)])
    @IsNotEmpty()
    model: ModelWeightType;

    @IsNumber()
    @IsNotEmpty()
    @Max(500)
    weightLimitInGram: number;

    @IsNumber()
    @IsNotEmpty()
    @Min(0)
    @Max(100)
    batteryCapacityInPercentage: number;
  
    @IsEnum([...Object.values(State)])
    @IsNotEmpty()
    state: State;
}

export class CreateMedicationDto {
    @IsUUID()
    @IsNotEmpty()
    droneId: string;

    @IsString()
    @IsNotEmpty()
    @Matches(/^[\w\-]+$/, { message: 'Invalid name. Only letters, numbers, hypen and underscored are allowed' })
    name: string;

    @IsNumber()
    @IsNotEmpty()
    @Max(500)
    weightInGram: number;

    @IsString()
    @IsNotEmpty()
    @Matches(/^[A-Z0-9_]+$/, { message: 'Invalid name. Only Capital letters, numbers, and underscored are allowed' })
    code: string;

    @IsString()
    @IsNotEmpty()
    imageFilename: string;
}
