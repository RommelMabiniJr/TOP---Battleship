const Ship = (length = 0) => {
  let numOfHits = 0;

  const hit = () => {
    numOfHits += 1;
  }
  
  const isSunk = () => numOfHits >= length;
  

  return {
    isSunk,
    hit
  }
}

export default Ship;