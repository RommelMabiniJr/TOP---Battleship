const Ship = (length) => {
  let numOfHits = 0;

  const hit = () => {
    numOfHits = numOfHits++;
  }
  
  const isSunk = () => false;

  return {
    isSunk,
    hit
  }
}

export default Ship;