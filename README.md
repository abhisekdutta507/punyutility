# Puny Utility

A simple library to make coding life easy. It is light weight & do not make your project heavy.

  * [sum](#sum)
  * [randomNumber](#)
  * [randomString](#)
  * [cloneDeep](#clonedeep)
  * [detectFileType](#)
  * [flatten](#)
  * [groupBy](#)
  * [sortBy](#)
  * [time](#)
  * [numericOrNull](#)

## Documentation

In the documentation we will go through the utilities available in the library.

### sum

Find sum on n numbers.

```ts
import { sum } from "punyutility";

const s = sum(1, 2, 3, 4); // 10

// or

const s = sum(...[1, 2, 3, 4]); // 10
```

### cloneDeep

The lightest code block for creating deep copy of objects & arrays.

```ts
import { cloneDeep } from "punyutility";

const itemA = {
  name: "Raja",
  address: {
    city: "Kolkata",
    state: "West Bengal"
  }
};

const itemsB = cloneDeep(itemA);
```
