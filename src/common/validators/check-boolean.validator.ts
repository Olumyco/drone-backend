export function checkBooleanValidator(data) {
    const { key, obj } = data;

    const prop = obj[key];

    const mappedBooleanObj = {
        'true': true,
        'false': false
    };

    return typeof mappedBooleanObj[prop] === 'boolean' ? mappedBooleanObj[prop] : prop;
}