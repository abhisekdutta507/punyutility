declare function sum(...nums: number[]): number;
declare function cloneDeep<O>(obj: O): O;
declare function detectFileType(base64: string): string;
type MultiArray<O> = (O | MultiArray<O>)[];
declare function flatten<O>(items: MultiArray<O>): O[];
type GroupKeyType = number | string | boolean;
declare function groupBy<O, K extends keyof O>(rows: O[], key: K): {
    groups: [GroupKeyType, O[]][];
    groupCollection: Map<GroupKeyType, O[]>;
};
declare function randomNumber(min: number, max: number): number;
declare function randomString(length: number): string;
type DateType = number | string | Date;
declare enum FieldType {
    numeric = "numeric",
    string = "string",
    date = "date",
    boolean = "boolean"
}
declare enum SortOrder {
    asc = "asc",
    desc = "desc"
}
declare function sortBy<O, K extends keyof O>(rows: O[], key: K, fieldType: FieldType, order: SortOrder): O[];
declare function time(d: DateType): {
    day: string | undefined;
    month: string | undefined;
    date: number;
    year: number;
    hours: number;
    minutes: number;
    seconds: number;
} | {
    day?: undefined;
    month?: undefined;
    date?: undefined;
    year?: undefined;
    hours?: undefined;
    minutes?: undefined;
    seconds?: undefined;
};
declare function numericOrNull(value: any): number | null;

export { FieldType, SortOrder, cloneDeep, detectFileType, flatten, groupBy, numericOrNull, randomNumber, randomString, sortBy, sum, time };
export type { DateType };
