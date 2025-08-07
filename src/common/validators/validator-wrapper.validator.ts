import { registerDecorator, ValidationOptions } from 'class-validator';

export function ValidatorWrapper(validatorImpl: any, validationOptions?: ValidationOptions) {
  return (object: any, propertyName: string) => {
    registerDecorator({
      name: 'ValidatorWrapper',
      target: object.constructor,
      propertyName,
      constraints: [],
      options: validationOptions,
      validator: validatorImpl
    });
  };
}