export function sum(...nums: number[]): number {
  try {
    return nums.reduce(
      (previousValue: number, currentValue: number) => previousValue + currentValue,
      0,
    );
  } catch (e) {
    return 0;
  }
}

export function multiply(...nums: number[]): number {
  try {
    return nums.reduce(
      (previousValue: number, currentValue: number) => previousValue * currentValue,
      0,
    );
  } catch (e) {
    return 0;
  }
}

export function capitalize(item: string): string {
  try {
    if (!item?.length) {
      return item;
    }

    let fL = item.slice(0,1);
    let otherL = item.slice(1);
    let capitalized = `${fL.toUpperCase()}${otherL}`;
    return capitalized;
  } catch (e) {
    return item;
  }
}

export function startCase(sentence: string): string {
  try {
    let words = sentence.split(" ");
    for (let i = 0; i < words.length; i++) {
      words[i] = capitalize(words[i]);
    }
    return words.join(" ");
  } catch (e) {
    return sentence;
  }
}

export function cloneDeep<O>(obj: O): O {
  try {
    if (obj === null || typeof obj !== "object") {
      return obj;
    }

    if (Array.isArray(obj)) {
      return obj.map((item) => cloneDeep(item)) as O;
    }

    const clonedObj: { [key: string]: unknown } = {};
    for (const key in obj) {
      if (obj?.hasOwnProperty(key)) {
        clonedObj[key] = cloneDeep(obj[key]);
      }
    }
    return clonedObj as O;
  } catch (e) {
    return obj;
  }
}

export function detectFileType(base64: string) {
  try {
    // List of common file signatures (magic numbers)
    const signatures = {
      'JVBERi0': 'pdf',
      'R0lGODdh': 'gif',
      'R0lGODlh': 'gif',
      'iVBORw0KGgo': 'png',
      '/9j/': 'jpeg',
      'UEsDBBQ': 'spreadsheetml'
    };
    
    for (const [signature, mimeType] of Object.entries(signatures)) {
      if (base64.startsWith(signature)) {
        return mimeType;
      }
    }
  } catch (e) {

  }
  
  return ''; // default if unknown
}

export function hasAInB<T>(objA: Partial<T>, objB: T): boolean {
  try {
    const keysA = Object.keys(objA) as (keyof T)[];
    for (let key of keysA) {
      if (!objA?.hasOwnProperty(key)) {
        return false;
      }

      if (!objB?.hasOwnProperty(key)) {
        return false;
      }

      if (objA[key] !== objB[key]) {
        return false;
      }
    }

    return true;
  } catch (e) {
    return false;
  }
}

export function filter<T>(items: T[], object: Partial<T>): T[] {
  try {
    const filtered: T[] = [];
    for (let item of items) {
      if (hasAInB(object, item)) {
        filtered.push(item);
      }
    }
    return filtered; 
  } catch (e) {
    return [];
  }
}

type MultiArray<O> = (O | MultiArray<O>)[];

export function flatten<O>(items: MultiArray<O>): O[] {
  try {
    if (items.length === 0) {
      return [];
    }

    const [item, ...rest] = items;
    if (Array.isArray(item)) {
      return [...flatten(item), ...flatten(rest)];
    }

    if (typeof item === "string") {
      const s = item as string;
      return [s.trim() as O, ...flatten(rest)];
    }

    return [item, ...flatten(rest)];
  } catch (e) {
    return [];
  }
};

function createCollection<T, O>(): Map<T, O[]> {
  return new Map<T, O[]>();
}

type GroupKeyType = number | string | boolean;

export function groupBy<O, K extends keyof O>(rows: O[], key: K) {
  let groupCollection = createCollection<GroupKeyType, O>();
  let groups: [GroupKeyType, O[]][] = [];

  try {
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      const target: GroupKeyType = row[key] as GroupKeyType;

      if (!groupCollection.has(target)) {
        groupCollection.set(target, []);
      }

      const groupItems = groupCollection.get(target) as O[];
      groupItems.push(row);
    }

    groups = [...groupCollection.entries()];
  } catch (e) {

  } finally {
    return { groups, groupCollection };
  }
};

export function randomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * max) + min;
};

export function randomString(length: number): string {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export type DateType = number | string | Date;

export enum FieldType {
  number = "number",
  string = "string",
  date = "date",
  boolean = "boolean"
}

export enum SortOrder {
  asc = "asc",
  desc = "desc"
}

export function sortBy<O, K extends keyof O>(rows: O[], key: K, fieldType: FieldType, order: SortOrder = SortOrder.asc): O[] {
  try {
    switch (fieldType) {
      case FieldType.number: {
        return rows.sort((a: O, b: O) => {
          const x = (a[key] || 0) as number;
          const y = (b[key] || 0) as number;
          return order === SortOrder.asc
            ? x - y
            : y - x;
        });
      }

      case FieldType.string: {
        return rows.sort((a: O, b: O) => {
          const x = (a[key] || '') as string;
          const y = (b[key] || '') as string;
          return order === SortOrder.asc
            ? x.localeCompare(y)
            : y.localeCompare(x);
        });
      }

      case FieldType.date: {
        const _sortableRows: O[] = [];
        const _unsortableRows: O[] = [];

        rows.forEach((r) => {
          const t = new Date(r[key] as DateType).getTime();

          if (isNaN(t)) {
            _unsortableRows.push(r);
            return {};
          }

          _sortableRows.push(r);
        });

        const _sortedRows = _sortableRows.sort((a, b) => {
          const x = new Date(a[key] as DateType).getTime();
          const y = new Date(b[key] as DateType).getTime();

          return order === SortOrder.asc
            ? x - y
            : y - x;
        });

        return [..._sortedRows, ..._unsortableRows];
      }

      case FieldType.boolean: {
        return rows.sort((a: O, b: O) => {
          const x = Number(a[key]);
          const y = Number(b[key]);
          return order === SortOrder.asc
            ? x - y
            : y - x;
        });
      }

      default: {
        return rows;
      }
    }
  } catch (e) {
    return rows;
  }
}

const WeekMap = new Map<number, string>([
  [0, 'Sunday'],
  [1, 'Monday'],
  [2, 'Tuesday'],
  [3, 'Wednesday'],
  [4, 'Thursday'],
  [5, 'Friday'],
  [6, 'Saturday']
]);

const MonthMap = new Map<number, string>([
  [0, 'January'],
  [1, 'February'],
  [2, 'March'],
  [3, 'April'],
  [4, 'May'],
  [5, 'June'],
  [6, 'July'],
  [7, 'August'],
  [8, 'September'],
  [9, 'October'],
  [10, 'November'],
  [11, 'December'],
]);

export function time(d: DateType) {
  try {
    const _da = new Date(d);
    const day = WeekMap.get(_da.getDay());
    const month = MonthMap.get(_da.getMonth());
    const date = _da.getDate();
    const year = _da.getFullYear();
    const hours = _da.getHours();
    const minutes = _da.getMinutes();
    const seconds = _da.getSeconds();
    return {
      day,
      month,
      date,
      year,
      hours,
      minutes,
      seconds,
    };
  } catch (e) {
    return {};
  }
};

export function numericOrNull(value: any): number | null {
  if ([null, undefined, ''].includes(value)) {
    return null;
  }

  if (isNaN(value)) {
    return null;
  }

  return Number(value);
};
