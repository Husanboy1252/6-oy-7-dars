// ======================
// 1. function + interface
// ======================

interface Calc {
  (nums: number[]): number;
}

const sumNums: Calc = (nums) => {
  let s = 0;

  for (const n of nums) {
    s += n;
  }

  return s;
};

console.log(sumNums([1, 2, 3]));


// ======================
// 2. string length array
// ======================

interface LenCalc {
  (list: string[]): number[];
}

const findLengths: LenCalc = (list) => {
  const out: number[] = [];
  for (const v of list) {
    out.push(v.length);
  }
  return out;
};

console.log(findLengths(["a", "ab", "abc", "abcd"]));

// ======================
// 3. tuple
// ======================

let info: [string, number, string];
info = ["ali", 33, "footballplayer"];
console.log(info);

// ======================
// 4. type alias (tuple)
// ======================

type CarTuple = [string, string, number];

const bmw: CarTuple = ["BMW", "X5", 2022];
const toyota: CarTuple = ["Toyota", "Camry", 2023];
const tesla: CarTuple = ["Tesla", "Model 3", 2023];

const cars = { bmw, toyota, tesla };
console.log(cars);

// ======================
// 5. type alias (object)
// ======================

type Car = {
  make: string;
  model: string;
  year?: number;
};

const byd: Car = {
  make: "BYD",
  model: "BYD",
};

console.log(byd);

// ======================
// 6. books
// ======================

type Book = {
  title: string;
  author: string;
  pages: number;
};

let library: Book[] = [];

function addBook(data: [string, string, number]): Book[] {
  const book: Book = {
    title: data[0],
    author: data[1],
    pages: data[2],
  };
  library.push(book);
  return library;
}

addBook(["book1", "author1", 100]);
addBook(["book2", "author2", 200]);
addBook(["book3", "author3", 300]);
addBook(["book4", "author4", 400]);

console.log(addBook(["book5", "author5", 500]));

// ======================
// 7. union types
// ======================

function identifyValue(x: string | number) {
  if (typeof x === "string") {
    return { message: x.length };
  }
  return { message: x * 2 };
}

console.log(identifyValue("ali"));
console.log(identifyValue(12));

// ----------------------

function checkPasswordType(pwd: string | number): { message: string } {
  return {
    message: typeof pwd === "string" ? "password is string" : "password is number",
  };
}

console.log(checkPasswordType("ali11"));
console.log(checkPasswordType(12222));

// ======================
// 8. primitive types
// ======================

type BoolFn = (v: boolean) => { message: string };

const answerCheck: BoolFn = (v) => {
  return { message: v ? "yes" : "no" };
};

console.log(answerCheck(true));
console.log(answerCheck(false));

// ----------------------

function checkAny(val: any) {
  if (val === null || typeof val === "undefined") {
    return { message: "value was empty, set to 1" };
  }
  return { message: "value exists: " + val };
}

console.log(checkAny(undefined));
console.log(checkAny(null));
console.log(checkAny(12));

// ======================
// 9. void & never
// ======================

function printYesNo(v: boolean): void {
  console.log(v ? "yes" : "no");
}

printYesNo(true);
printYesNo(false);

function endless(): never {
  let i = 0;
  while (true) {
    console.log(i);
    i++;
  }
}

// ======================
// HOMEWORK
// ======================

// 1. uppercase keys

function toUpperKeys(obj: Record<string, any>) {
  const r: Record<string, any> = {};
  for (const k in obj) {
    r[k.toUpperCase()] = obj[k];
  }
  return r;
}

console.log(
  toUpperKeys({ name: "ali", age: 25, country: "Uzbekistan" })
);

// 2. fizzbuzz

function fizzbuzz(n: number): string[] {
  const out: string[] = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) out.push("FizzBuzz");
    else if (i % 3 === 0) out.push("Fizz");
    else if (i % 5 === 0) out.push("Buzz");
    else out.push(String(i));
  }
  return out;
}

console.log(fizzbuzz(15));

// 3. permutations

function perm(str: string): string[] {
  if (str.length === 1) return [str];

  const res: string[] = [];

  for (let i = 0; i < str.length; i++) {
    const ch = str[i]!;
    const rest = str.slice(0, i) + str.slice(i + 1);
    const temp = perm(rest);
    for (const t of temp) {
      res.push(ch + t);
    }
  }
  return res;
}

console.log(perm("abc"));

// 4. json diff

function diff(a: Record<string, any>, b: Record<string, any>) {
  const r: Record<string, any> = {};
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);

  for (const k of keys) {
    if (a[k] !== b[k]) {
      r[k] = [a[k], b[k]];
    }
  }
  return r;
}

console.log(
  diff(
    { name: "Ali", age: 25 },
    { name: "Ali", age: 26 }
  )
);

// 5. sort ips

function sortIps(arr: string[]) {
  return arr.sort();
}

console.log(
  sortIps(["192.168.1.1", "10.0.0.1", "172.16.0.1"])
);

// 6. string compress

function compressText(s: string): string {
  if (!s) return "";

  let out = "";
  let cnt = 1;

  for (let i = 1; i < s.length; i++) {
    if (s[i] === s[i - 1]) cnt++;
    else {
      out += s[i - 1]! + cnt;
      cnt = 1;
    }
  }

  return out + s[s.length - 1]! + cnt;
}

console.log(compressText("aaabbcdd"));
console.log(compressText("hhhello"));

// 7. sudoku

function sudoku(board: number[][]): boolean {
  for (let i = 0; i < 9; i++) {
    const r = new Set<number>();
    const c = new Set<number>();

    for (let j = 0; j < 9; j++) {
      const rv = board[i]?.[j];
      const cv = board[j]?.[i];

      if (rv && r.has(rv)) return false;
      if (cv && c.has(cv)) return false;

      if (rv) r.add(rv);
      if (cv) c.add(cv);
    }
  }
  return true;
}

// 8. anagrams

function group(words: string[]): string[][] {
  const map: Record<string, string[]> = {};

  for (const w of words) {
    const k = w.split("").sort().join("");
    if (!map[k]) map[k] = [];
    map[k].push(w);
  }

  return Object.values(map);
}

console.log(group(["eat", "tea", "tan", "ate", "nat", "bat"]));

