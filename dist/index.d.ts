declare function sum(...nums: number[]): number;
declare function cloneDeep<O>(obj: O): O;
declare function detectFileType(base64: string): string;
declare function flatten<O>(items: O[]): O[];
type GroupKeyType = number | string | boolean;
declare function groupBy<O extends {
    [key: string]: GroupKeyType;
}>(rows: O[], key: string): {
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
    jsx = "jsx",
    boolean = "boolean"
}
declare enum SortOrder {
    asc = "asc",
    desc = "desc"
}
declare function sortBy<O extends {
    [key: string]: unknown;
}>(rows: O[], key: string, fieldType: FieldType, order: SortOrder): O[];
declare function time(d: DateType): {
    day: string | undefined;
    month: string | undefined;
    date: number;
    year: number;
    hours: number;
    minutes: number;
} | {
    day?: undefined;
    month?: undefined;
    date?: undefined;
    year?: undefined;
    hours?: undefined;
    minutes?: undefined;
};
declare function numericOrNull(value: any): number | null;

export { FieldType, SortOrder, cloneDeep, detectFileType, flatten, groupBy, numericOrNull, randomNumber, randomString, sortBy, sum, time };
