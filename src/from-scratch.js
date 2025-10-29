// find

const getUserById = (user,id) => { 
  return user.find(user => user.id === id);
};

// findIndex
const getIndexOfApple = (array) => {
  return array.findIndex(item => item.name ===`apple`);
 };

// reduce
const getSquaredTotal = (array) => {
  const square =(a)=>a*a;
  const sum = array.reduce((accumulator, currentVal) => accumulator + square(currentVal), 0);
  return sum ;
 };
// every
const hasOnlyEvenNumbers = (array) => { 
  if(!array||array.length ===0){
    return false;
  }
  return array.every(current => current%2===0);
};

// some
const anyGreaterThan10 = (array) => {
  return array.some(current => current >10);
 };

// Use your judgement to decide which array method to use!
const roundAll = (array) => {
  return array.map(current => Math.round(current));
 };

const onlyStrings = (array) => { 
  return array.filter(current => typeof current === "string");
};

const stringsToLength = (array) => {
  return array.map(current => current.length);
};

const totalGreaterThanGiven = (array, num) => {
  if(!array||array.length ===0){
    return false;
  }
  const sum = array.reduce((current,add)=>current+add);
  return sum>num;
 };

const numberOfLongWords = (array) => { 
  const longWords = array.filter(current=>current.length > 4);
  if (!longWords||longWords.length ===0){
    return 0;
  }
  return longWords.length;
};

const numberOfCharacters = (str) => {
  if(str.length === 0){
    return {};
  }
  const newArr = str.split('');
  const frequencies = newArr.reduce((frequencies, currentChar) => {
  if (!frequencies[currentChar]) {
    frequencies[currentChar] = 1;
  } else {
    frequencies[currentChar]++;
  }
  return frequencies;
}, {});
  return frequencies;
 };

const removeJerkFromCompany = (array) => {
  const filter=  array.filter(current =>current.personality !=="jerk");
  array.length = 0;
  array.push(...filter);
 };

const chosenCoordinates = (array, num) => {
  return array.find(current => current[0]+current[1]===num);
 };

// Sorting Functions
const sortWords = (array) => { 
  let sorted = [...array].sort();
  return sorted;
};

const sortNumbers = (array) => {
  let sorted = [...array].sort((a,b)=>a-b);
  return sorted;
 };

const sortNumbersBetter = (array,bool) => { 
  let toBeSorted = [...array];
  if(bool){
    return toBeSorted.sort((a,b)=>b-a);
  }    
  return toBeSorted.sort((a,b)=>a-b);
  
};

const sortUsersByOrder = (array) => { 
  let sorted = [...array];
  return sorted.sort((a,b)=>a.order-b.order);
};

const sortUsersByName = (array) => {
  // return [...array].sort((a, b) => {
  //   const nameCompare = a.name.localeCompare(b.name); // <- no sensitivity option
  //   if (nameCompare === 0) {
  //     return a.order - b.order;
  //   }
  //   return nameCompare;
  const sorted = [...array].sort((a, b) => {
    if (a.name < b.name){
      return -1;
    } else if (a.name > b.name){
      return 1;
    }
    return 0;
  })

  return sorted;
  };

module.exports = {
  getUserById,
  getSquaredTotal,
  hasOnlyEvenNumbers,
  getIndexOfApple,
  numberOfCharacters,
  anyGreaterThan10,
  roundAll,
  removeJerkFromCompany,
  onlyStrings,
  chosenCoordinates,
  stringsToLength,
  totalGreaterThanGiven,
  numberOfLongWords,
  sortWords,
  sortNumbers,
  sortNumbersBetter,
  sortUsersByOrder,
  sortUsersByName,
};
