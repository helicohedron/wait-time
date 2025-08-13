# @helicohedron/wait-time

Function that calculates the total wait time for a set of customers in a queue to all pass through. It takes in an array of customers and a certain number of counters/ gates. Customers are represented by a number indicating the length of time (seconds) it takes for the person to pass through the counter/gate. The number of counters/ gates is represented by a number.

## Install

```bash
npm i @helicohedron/wait-time
```

## Usage

```js
import { waitTime } from '@helicohedron/wait-time';

console.log(waitTime([10, 2, 3, 3], 2)); 
```

- Queue of customers is represented by the array [10, 2, 3, 3]. Each number represents (in seconds) the amount of time it takes for them to pass through a counter/ gate.
- The number of the array presents the total number of counters/ gates.


## Contributing

Pull requests are welcome. For major changes, please open an issue first
to discuss what you would like to change.

Please make sure to update tests as appropriate.

## License

Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies.

[ISC](https://opensource.org/license/isc-license-txt)