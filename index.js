const concatenateStrings = (str1, str2) => {

    let concatenated = str1 + str2;
    let result = concatenated.replace(/\s+/g, '');
    return result;
}

const getStringLength = (str) => {
    return str.length;
}

const getStringFromTemplate = (str1, str2) => {
    return `Hello, ${str1} ${str2}!`;
}

const getChar = (str, index) => {
    return str[index - 1];
}

const removeFirstOccurrences = (str, str2) => {
    const index = str.indexOf(str2);
    if (index === -1) {
        return str;
    }
    return str.slice(0, index) + str.slice(index + str2.length);
}

const getRectangleString = (str1, str2) => {
    let result = '';
    for (let i = 0; i < str2; i++) {
        result += '*'.repeat(str1) + '\n';
    }
    return result.trim();
}