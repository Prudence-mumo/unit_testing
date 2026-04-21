function greet(name) {
return name || "Guest";
}
test('returns Guest when name is empty', () => {
    // Arrange
    const name = "";
    // Act
    const result = greet(name);
    // Assert
    expect(result).toBe("Guest");
    });

function toggle(value) {
return !value;
}
test('toggles boolean value', () => {
    // Arrange
    const input = true;
    // Act
    const result = toggle(input);
    // Assert
    expect(result).toBe(false);
});

function addItem(arr, item) {
arr.push(item);
return arr;
}
test('adds item to array', () => {
    // Arrange
    const arr = [6,7,8];
    const item= 9;
    // Act      
    const result = addItem(arr, item);
    // Assert
    expect(result).toEqual([6,7,8,9]);
    });

function removeItem(arr, item) {
return arr.filter(i => i !== item);
}
test('removes item from array', () => {
    // Arrange
    const arr = [1,2,3,4];
    const item = 3
    // Act
    const result = removeItem(arr, item);
    // Assert
    expect(result).toEqual([1,2,4]);
});

function isValidPassword(password) {
return password.length >= 6;
}
test('returns true for valid password length', () => {
    // Arrange
    const password = "Jesus Christ";
    // Act
    const result = isValidPassword(password);
    // Assert
    expect(result).toBe(true);
});




// Write at least 5 test cases for each function using the AAA pattern.


// function isValidPassword(password) {return password.length >= 6;}

function isValidPassword(password) {
return password.length >= 6;
}
test('return true for 12 characters', () => {
    // Arrange
    const password = "Alishia Mareo";
    //Act
    const result = isValidPassword(password);
    //Assert
    expect(result).toBe(true);
});

test('return true for 16 characters', () => {
    // Arrange
    const password = "Alishia Mareo Papeturo";
    //Act
    const result = isValidPassword(password);
    //Assert
    expect(result).toBe(true);
});

test('return true for 7 characters', () => {
    // Arrange
    const password = "Alish12";
    //Act
    const result = isValidPassword(password);
    //Assert
    expect(result).toBe(true);
});

test('return true for 6 characters', () => {
    // Arrange
    const password = "Mare12";
    //Act
    const result = isValidPassword(password);
    //Assert
    expect(result).toBe(true);
});

test('return false for empty string', () => {
    // Arrange
    const password = "";
    //Act
    const result = isValidPassword(password);
    //Assert
    expect(result).toBe(false);
});



//function containsWord(sentence, word) {return sentence.includes(word); }

function containsWord(sentence, word) {
return sentence.includes(word);
}
test('returns true when word is present', () => {
    // Arrange
    const sentence = "Hello world";
    const word = "world";
    // Act
    const result = containsWord(sentence, word);
    //Assert
    expect(result).toBe(true);
});

test('returns false when word is missing', () => {
    // Arrange
    const sentence = "I love dancing";
    const word = "skating";
    // Act
    const result = containsWord(sentence, word);
    //Assert
    expect(result).toBe(false);
});

test('returns false when word has different casing', () => {
    // Arrange
    const sentence = "I love dancing";
    const word = "Dancing";
    // Act
    const result = containsWord(sentence, word);
    //Assert
    expect(result).toBe(false);
});

test('returns true in an empty word string', () => {
    // Arrange
    const sentence = "Happiness";
    const word = "";
    // Act
    const result = containsWord(sentence, word);
    //Assert
    expect(result).toBe(true);
});

test('returns true if there is a space in between words', () => {
    // Arrange
    const sentence = "Pure happiness";
    const word = " ";
    // Act
    const result = containsWord(sentence, word);
    //Assert
    expect(result).toBe(true);
    });

test('returns false when searching for a space in a word that has none', () => {
    // Arrange
    const sentence = "Happiness";
    const word = " ";
    // Act
    const result = containsWord(sentence, word);
    //Assert
    expect(result).toBe(false);
});

test('returns true when a word matches exactly', () => {
    // Arrange
    const sentence = "Happiness";
    const word = "Happiness";
    // Act
    const result = containsWord(sentence, word);
    //Assert
    expect(result).toBe(true);
});



// function addItem(arr, item) {arr.push(item);return arr;}

function addItem(arr, item) {
arr.push(item);
return arr;
}
test('adding another item to an existing array', () => {
    //Arrange
    const arr = ['Okra', 'Spinach'];
    const item = 'Kales';
    //Act
    const result = addItem(arr, item);
    //Assert
    expect(result).toEqual(['Okra', 'Spinach', 'Kales']);
});

test('adding an item if it exists in an existing array', () => {
    //Arrange
    const arr = ['Okra', 'Spinach'];
    const item = 'Spinach';
    //Act
    const result = addItem(arr, item);
    //Assert
    expect(result).toEqual(['Okra', 'Spinach', 'Spinach']);
});

test('adding an item to an empty array', () => {
    //Arrange
    const arr = [];
    const item = 'Spinach';
    //Act
    const result = addItem(arr, item);
    //Assert
    expect(result).toEqual(['Spinach']);
});

test('adding an object to the array', () => {
    //Arrange
    const arr = [{Product: "Laptop", Price: 115000}];
    const item = {Product: "Mouse", Price: 5000};
    //Act
    const result = addItem(arr, item);
    //Assert
    expect(result).toEqual([{Product: "Laptop", Price: 115000}, {Product: "Mouse", Price: 5000}]);
});

test('adding null as a valid item', () => {
    //Arrange
    const arr = [7];
    const item = null;
    //Act
    const result = addItem(arr, item);
    //Assert
    expect(result).toEqual([7, null]);
});

