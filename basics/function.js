var createProfile = function (name, age, city) {
    if (city === void 0) { city = 'Kathmandu'; }
    return "Name:".concat(name, ",Age:").concat(age, ",city:").concat(city);
};
console.log(createProfile('sujit', 22, 'Kathmandu'));
console.log(createProfile('Prayush', 21));
