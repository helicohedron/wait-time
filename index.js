function lowestValueCounter(obj) {
  const valuesArray = Object.values(obj);
  const keysArray = Object.keys(obj);
  const lowestValue = Math.min(...valuesArray);
  let index = valuesArray.indexOf(lowestValue);

  return keysArray[index];
}

function highestValueCounter(obj) {
  const valuesArray = Object.values(obj);
  const keysArray = Object.keys(obj);
  const highestValue = Math.max(...valuesArray);
  let index = valuesArray.indexOf(highestValue);

  return keysArray[index];
}

export function waitTime(customers, counters) {
  if (counters === 1) {
    let totalWaitTime = customers.reduce((previous, current) => previous + current);
    return totalWaitTime;
  }
  
  if (counters < 1) {
    return `Invalid number of entrance counters.`;
  }
  
  const queue = {};
  for (let i = 1; i <= counters; i++) {
    queue['Counter' + i] = 0;
  }

  const customersLength = customers.length;

  for (let count = 0; count < customersLength; count++) {
    let nextCustomer = customers.shift();
    let availableCounter = lowestValueCounter(queue);
    queue[availableCounter] += nextCustomer; 
  }

  return queue[highestValueCounter(queue)];

}

