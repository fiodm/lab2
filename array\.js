const phoneBookArray = [
    { name: 'Marcus Aurelius', phone: '+380445554433' },
    { name: 'Veronika', phone: '+380501112233' },
    { name: 'Margarita', phone: '+380671234567' }
];
function findPhoneByNameArray(name) {
    for (let i = 0; i < phoneBookArray.length; i++) {
        if (phoneBookArray[i].name === name) {
            return phoneBookArray[i].phone;
        }
    }
    return 'Not found';
}
console.log(findPhoneByNameArray('Marcus Aurelius')); 
console.log(findPhoneByNameArray('Margarita'));       
console.log(findPhoneByNameArray('Unknown'));         
const phoneBookHash = {};
for (const entry of phoneBookArray) {
    phoneBookHash[entry.name] = entry.phone;
}
function findPhoneByNameHash(name) {
    return phoneBookHash[name] || 'Not found';
}
console.log(findPhoneByNameHash('Marcus')); 
console.log(findPhoneByNameHash('Margarita'));      
console.log(findPhoneByNameHash('lol'));         
