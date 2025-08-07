import { ValidationArguments, ValidatorConstraint, ValidatorConstraintInterface } from "class-validator";

@ValidatorConstraint({ name: 'IsNullableDate', async: true })
export class IsNullableDate implements ValidatorConstraintInterface {
    validate(value: any, args: ValidationArguments) {
        return value === null || value instanceof Date;
    }

    defaultMessage(args: ValidationArguments) {
        return `${args.property} must be a Date or null`;
    }
}