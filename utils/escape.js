
const assertIsString = (str) => {
  if (str === undefined || input === null) throw new TypeError(`${input} is not a String`);
  if (str.constructor.name !== 'String') throw new TypeError(`${input.constructor.name} is not a String constructor`);
}

const escapeStr = (str) => {
  assertIsString(str);
  return (str.replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\//g, '&#x2F;')
    .replace(/\\/g, '&#x5C;')
    .replace(/`/g, '&#96;'));
}

module.exports = {
  assertIsString,
  escapeStr
}
